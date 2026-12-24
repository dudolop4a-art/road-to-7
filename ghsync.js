/* ☁️ Tự đồng bộ tiến độ giữa các máy qua GitHub Gist (bí mật) của chính người dùng.
   Mỗi mục tiến độ có thời điểm sửa riêng; khi đồng bộ, bản sửa sau cùng của từng mục được giữ. */
(function () {
  const PRE = 'ieltsgym:', META = 'ieltsgym:_sync', TK = 'road70:ghtoken', GID = 'road70:ghgist', LAST = 'road70:ghlast', SEEN = 'road70:ghseen';
  const DESC = 'Road to 7.0 – tiến độ học (tự đồng bộ)', FILE = 'road70-progress.json', API = 'https://api.github.com';
  const ls = localStorage, $ = id => document.getElementById(id);
  const meta = () => { try { return JSON.parse(ls.getItem(META) || '{}'); } catch (e) { return {}; } };
  const token = () => ls.getItem(TK) || '';
  let busy = false, err = '', timer = 0;

  async function gh(path, opt = {}) {
    const r = await fetch(API + path, Object.assign({}, opt, { headers: Object.assign({ Authorization: 'Bearer ' + token(), Accept: 'application/vnd.github+json' }, opt.body ? { 'Content-Type': 'application/json' } : {}) }));
    if (r.status === 401) throw new Error('Mã khóa không đúng hoặc đã hết hạn. Tạo mã mới rồi kết nối lại.');
    if (r.status === 403 || r.status === 404) throw new Error('Mã khóa chưa có quyền "gist". Khi tạo mã nhớ tick ô gist.');
    if (!r.ok) throw new Error('GitHub báo lỗi ' + r.status);
    return r.status === 204 ? null : r.json();
  }
  function localSnap() { const m = meta(), out = {};
    for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (!k || k.indexOf(PRE) !== 0 || k === META) continue; const key = k.slice(PRE.length); out[key] = { t: m[key] || 1, v: ls.getItem(k) }; }
    for (const key in m) if (!(key in out) && m[key]) out[key] = { t: m[key], v: null };
    return out; }
  async function readRemote(id) { const g = await gh('/gists/' + id); const f = g.files && g.files[FILE]; if (!f) return {};
    let txt = f.content; if (f.truncated && f.raw_url) txt = await (await fetch(f.raw_url)).text();
    try { return (JSON.parse(txt) || {}).keys || {}; } catch (e) { return {}; } }
  async function writeRemote(id, keys) { await gh('/gists/' + id, { method: 'PATCH', body: JSON.stringify({ files: { [FILE]: { content: JSON.stringify({ v: 1, saved: new Date().toISOString(), keys }) } } }) }); }
  function applyKey(key, x) { const m = meta(); if (x.v == null) ls.removeItem(PRE + key); else ls.setItem(PRE + key, x.v); m[key] = x.t; ls.setItem(META, JSON.stringify(m)); }

  async function sync(opts = {}) {
    if (!token() || !ls.getItem(GID) || busy || !navigator.onLine) return; busy = true; status('Đang đồng bộ…');
    try { const id = ls.getItem(GID), R = await readRemote(id), L = localSnap(); let changedLocal = false, changedRemote = false; const out = Object.assign({}, R);
      for (const key of new Set([...Object.keys(R), ...Object.keys(L)])) { const r = R[key], l = L[key], rt = r ? r.t : 0, lt = l ? l.t : 0;
        if (opts.takeRemote ? r : rt > lt) { if (!l || l.v !== r.v) { applyKey(key, r); changedLocal = true; } }
        else if (lt > rt) { out[key] = l; changedRemote = true; } }
      if (changedRemote) await writeRemote(id, out);
      ls.setItem(LAST, String(Date.now())); ls.setItem(SEEN, String(maxMeta())); err = '';
      if (changedLocal) { const n = +(sessionStorage.getItem('road70:ghrl') || 0); if (Date.now() - n > 15000) { sessionStorage.setItem('road70:ghrl', Date.now()); location.reload(); return; } }
    } catch (e) { err = e.message || String(e); }
    busy = false; status(); }
  const maxMeta = () => Object.values(meta()).reduce((a, b) => Math.max(a, +b || 0), 0);

  async function connect(tk) { ls.setItem(TK, tk.trim()); status('Đang kết nối…');
    try { const list = await gh('/gists?per_page=100'); const g = (list || []).find(x => x.description === DESC && x.files && x.files[FILE]);
      if (g) { ls.setItem(GID, g.id); const take = confirm('Trên GitHub đã có tiến độ học từ máy khác.\n\nBấm OK để dùng tiến độ đó cho máy này (nên chọn nếu máy này mới cài).\nBấm Hủy để gộp: mục nào sửa sau cùng thì giữ mục đó.'); await sync({ takeRemote: take }); }
      else { const ng = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: DESC, public: false, files: { [FILE]: { content: JSON.stringify({ v: 1, saved: new Date().toISOString(), keys: localSnap() }) } } }) }); ls.setItem(GID, ng.id); ls.setItem(LAST, String(Date.now())); ls.setItem(SEEN, String(maxMeta())); err = ''; }
    } catch (e) { ls.removeItem(TK); ls.removeItem(GID); err = e.message || String(e); }
    status(); draw(); }
  function disconnect() { if (!confirm('Ngắt đồng bộ trên máy này? Tiến độ trong máy vẫn giữ nguyên.')) return; [TK, GID, LAST, SEEN].forEach(k => ls.removeItem(k)); err = ''; draw(); }

  function status(msg) { const s = $('ghStat'); if (!s) return; if (msg) { s.textContent = msg; return; }
    const last = +ls.getItem(LAST) || 0; s.innerHTML = err ? '⚠️ ' + err : token() ? '✅ Đang bật tự đồng bộ' + (last ? ' · lần cuối ' + new Date(last).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date(last).toLocaleDateString('vi-VN') : '') : ''; }
  function draw() { const bk = document.querySelector('.bk'); if (!bk) return; let box = $('ghBox'); if (!box) { bk.insertAdjacentHTML('afterend', '<div id="ghBox" style="margin-top:14px;padding:12px 14px;border:1px solid var(--line,#ddd);border-radius:12px;background:var(--soft,#f5f0e6)"></div>'); box = $('ghBox'); }
    const sy = $('syNote'); if (sy) sy.style.display = 'none';
    if (token() && ls.getItem(GID)) box.innerHTML = '<b>☁️ Tự đồng bộ qua GitHub</b><p class="note" style="margin:4px 0 8px">Học trên máy nào cũng được, tiến độ tự đồng bộ giữa điện thoại và máy tính.</p><div class="row" style="gap:8px;flex-wrap:wrap"><button id="ghNow">🔄 Đồng bộ ngay</button><button id="ghOff">Ngắt kết nối</button><button id="ghManual" style="background:transparent;border:0;text-decoration:underline;color:inherit;opacity:.75"></button></div><p class="note" id="ghStat" style="margin:8px 0 0"></p>';
    else box.innerHTML = '<b>☁️ Bật tự đồng bộ giữa điện thoại và máy tính (làm 1 lần trên mỗi máy)</b><ol style="margin:6px 0 8px;padding-left:20px;line-height:1.7"><li>Bấm <a href="https://github.com/settings/tokens/new?scopes=gist&description=Road%20to%207.0%20sync" target="_blank" rel="noopener">tạo mã khóa trên GitHub</a> (đăng nhập GitHub nếu được hỏi).</li><li>Ô <b>Expiration</b> chọn <b>No expiration</b>. Ô <b>gist</b> đã được tick sẵn. Kéo xuống bấm <b>Generate token</b>.</li><li>Bấm nút copy cạnh mã vừa hiện (bắt đầu bằng <code>ghp_</code>), dán vào ô dưới → <b>Kết nối</b>.</li></ol><p class="note" style="margin:0 0 8px">Lưu mã vào Zalo "Cloud của tôi" để dán trên máy kia. Đừng gửi mã cho người khác.</p><div class="row" style="gap:8px;flex-wrap:wrap"><input id="ghTok" type="password" placeholder="ghp_…" autocomplete="off" style="flex:1;min-width:200px"><button class="p" id="ghGo">Kết nối</button></div><p class="note" id="ghStat" style="margin:8px 0 0"></p>';
    status(); tidy(); }
  function tidy(show) { const on = !!(token() && ls.getItem(GID)), bk = document.querySelector('.bk'); if (!bk) return; const card = bk.closest('.card'), h3 = card && card.querySelector('h3'), note = card && card.querySelector(':scope > p.note');
    const hide = on && !show; ['bkSave', 'bkLoad', 'bkCopy', 'bkPaste'].forEach(id => { const b = $(id); if (b) b.style.display = hide ? 'none' : ''; }); if (note) note.style.display = hide ? 'none' : '';
    if (h3) h3.textContent = on ? 'Đồng bộ & cập nhật' : 'Sao lưu tiến độ';
    const m = $('ghManual'); if (m) m.textContent = hide ? 'Hiện sao lưu thủ công (dự phòng)' : 'Ẩn sao lưu thủ công'; }
  document.addEventListener('click', e => { if (e.target.id === 'ghGo') { const v = ($('ghTok') || {}).value || ''; if (!/^(ghp_|github_pat_)\w+/.test(v.trim())) { err = 'Mã khóa phải bắt đầu bằng ghp_'; status(); return; } connect(v); }
    if (e.target.id === 'ghNow') sync(); if (e.target.id === 'ghOff') disconnect(); if (e.target.id === 'ghManual') { const b = $('bkSave'); tidy(b && b.style.display === 'none'); } });

  // Tự đồng bộ: khi mở app, khi quay lại app, mỗi 3 phút, và vài giây sau khi có thay đổi.
  addEventListener('load', () => { draw(); setTimeout(sync, 1200); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(); else if (maxMeta() > (+ls.getItem(SEEN) || 0)) sync(); });
  addEventListener('online', () => sync());
  setInterval(() => { if (!timer && maxMeta() > (+ls.getItem(SEEN) || 0)) timer = setTimeout(() => { timer = 0; sync(); }, 5000); }, 4000);
  setInterval(sync, 3 * 60 * 1000);
  new MutationObserver(() => { if (document.querySelector('.bk') && !$('ghBox')) draw(); }).observe(document.body, { childList: true, subtree: true });
})();
