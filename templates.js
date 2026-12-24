/* Khung bài mẫu (template) cho IELTS Writing Task 1, Task 2 và Speaking.
   Mỗi khung: các phần, mỗi phần gồm câu khung (thay chữ trong [ ] bằng nội dung của đề) và ghi chú tiếng Việt. */
window.TEMPL = [
// ================= WRITING TASK 1 =================
{ id: 't1-line', grp: 'Writing Task 1', n: 'Line graph (biểu đồ đường)', match: /line/i, words: '160–180 từ · 4 đoạn',
  parts: [
    ['Mở bài (1 câu, viết lại đề)', 'The line graph illustrates [what is measured] in [place/group] between [year] and [year].', 'Đổi "shows" → illustrates/compares; đổi "the number of" → how many…'],
    ['Overview (2 câu, quan trọng nhất)', 'Overall, [series A] increased significantly over the period, while [series B] declined. It is also clear that [series A] remained the highest throughout / [series C] overtook [series B] in [year].', 'Chỉ nêu xu hướng chung + điểm nổi bật nhất, KHÔNG đưa số liệu chi tiết.'],
    ['Thân bài 1 (nhóm tăng)', 'In [year], [series A] stood at [number], before rising steadily to [number] in [year]. [Series C] followed a similar pattern, climbing from [number] to [number], and it peaked at [number] in [year].', 'Dùng: rose/increased/climbed + steadily/sharply/slightly; peaked at; reached.'],
    ['Thân bài 2 (nhóm giảm / dao động)', 'By contrast, [series B] began at [number] and fell gradually to [number] by [year]. After that, it levelled off / fluctuated between [number] and [number] until the end of the period.', 'Dùng: fell/dropped/declined; levelled off; fluctuated; by contrast; meanwhile.']
  ] },
{ id: 't1-bar', grp: 'Writing Task 1', n: 'Bar chart (biểu đồ cột)', match: /bar/i, words: '160–180 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'The bar chart compares [what is measured] in [categories/groups] in [year(s)].', ''],
    ['Overview', 'Overall, [category A] had the highest [figure], whereas [category D] had the lowest. In addition, [men/the 2025 figures] were generally higher than [women/the 2015 figures].', 'So sánh cao nhất – thấp nhất, và nhóm nào nhìn chung lớn hơn.'],
    ['Thân bài 1', '[Category A] recorded the highest figure, at [number], which was almost double that of [category B] ([number]). [Category C] came next, with [number].', 'Dùng: twice as many as; slightly more than; came second.'],
    ['Thân bài 2', 'The figures for [category D] and [category E] were much lower, at [number] and [number] respectively. Interestingly, [one notable difference/exception].', 'respectively = lần lượt theo thứ tự; chỉ ra 1 ngoại lệ đáng chú ý.']
  ] },
{ id: 't1-pie', grp: 'Writing Task 1', n: 'Pie chart (biểu đồ tròn)', match: /pie/i, words: '160–180 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'The pie charts compare the proportion of [what] spent on/accounted for by [categories] in [year] and [year].', 'Dùng proportion / percentage / share.'],
    ['Overview', 'Overall, [category A] made up the largest share in both years, while the proportion of [category B] fell considerably. [Category C] saw the most significant growth.', ''],
    ['Thân bài 1', 'In [year 1], [category A] accounted for [x%] of the total, compared with [y%] for [category B]. By [year 2], the figure for [category A] had risen to [x%].', 'Dùng: accounted for; made up; comprised; had risen/fallen to (quá khứ hoàn thành).'],
    ['Thân bài 2', 'The remaining categories changed less dramatically. [Category C] grew slightly from [x%] to [y%], whereas [category D] remained stable at [z%].', '']
  ] },
{ id: 't1-table', grp: 'Writing Task 1', n: 'Table (bảng số liệu)', match: /table|mixed/i, words: '160–180 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'The table gives information about [what] in [places/groups] in [years].', ''],
    ['Overview', 'Overall, [row A] had the highest figures throughout, while [row B] saw the most dramatic change. Most [countries/categories] experienced an increase over the period.', 'Không mô tả từng ô; chọn xu hướng và điểm cao nhất.'],
    ['Thân bài 1', 'In [year 1], [row A] stood at [number], significantly higher than [row B] ([number]). By [year 2], the figure for [row A] had grown to [number].', ''],
    ['Thân bài 2', '[Row C], on the other hand, rose more slowly, from [number] to [number], and [row D] was the only one to decline, falling to [number] in [year].', '']
  ] },
{ id: 't1-process', grp: 'Writing Task 1', n: 'Process (quy trình)', match: /process/i, words: '160–180 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'The diagram illustrates how [product] is made/recycled/produced.', ''],
    ['Overview', 'Overall, there are [number] main stages in the process, beginning with [first stage] and ending with [last stage].', 'Process luôn dùng bị động (is collected, are sorted).'],
    ['Thân bài 1 (nửa đầu)', 'First, [raw material] is collected and transported to [place]. Next, it is [sorted/washed]. After that, [step 3].', 'Dùng: first, next, after that, once…, at this stage.'],
    ['Thân bài 2 (nửa sau)', 'Following this, the [material] is [heated/pressed] in order to [purpose]. Finally, [last step], and the [product] is ready to be [sold/used].', 'Dùng: following this, subsequently, finally.']
  ] },
{ id: 't1-map', grp: 'Writing Task 1', n: 'Map (bản đồ thay đổi)', match: /map/i, words: '160–180 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'The maps show the changes that took place in [place] between [year] and [year].', ''],
    ['Overview', 'Overall, [place] became much more [developed/residential], with [the farm/forest] being replaced by [houses/facilities], while [the school/road] remained.', 'Tóm tắt thay đổi lớn nhất + cái gì giữ nguyên.'],
    ['Thân bài 1 (phía bắc + trung tâm)', 'In the north, the [farm] was demolished/cleared to make way for [new houses]. The [school] in the centre was expanded / extended.', 'Bị động quá khứ: was built, was replaced, was converted into.'],
    ['Thân bài 2 (phía đông, nam, tây)', 'To the east, half of the [forest] was converted into [a park], and a new [supermarket] was constructed in the south. However, the [road to town] in the west remained unchanged.', 'Vị trí: to the north of, next to, opposite, in the south-east corner.']
  ] },
// ================= WRITING TASK 2 =================
{ id: 't2-opinion', grp: 'Writing Task 2', n: 'Opinion (agree or disagree)', match: /opinion/i, words: '260–290 từ · 4 đoạn',
  parts: [
    ['Mở bài (2 câu)', 'It is often argued that [paraphrase the statement]. I completely agree / disagree with this view because [reason 1] and [reason 2].', 'Câu 2 là thesis: nêu RÕ quan điểm ngay từ mở bài.'],
    ['Thân bài 1 (lý do 1)', 'The main reason why I believe this is that [reason 1]. This is because [explanation]. For example, [specific example]. As a result, [consequence].', 'Cấu trúc PEEL: Point – Explain – Example – Link.'],
    ['Thân bài 2 (lý do 2)', 'Another reason is that [reason 2]. If [situation], [result]. In Vietnam, for instance, [example]. Therefore, [link back to your opinion].', 'Dùng 1 câu điều kiện và 1 ví dụ thực tế.'],
    ['Kết bài (2 câu)', 'In conclusion, I firmly believe that [restate opinion] because [reason 1] and [reason 2]. [Optional: recommendation / prediction].', 'Không thêm ý mới.']
  ] },
{ id: 't2-partly', grp: 'Writing Task 2', n: 'Opinion: đồng ý một phần', match: null, words: '260–290 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'Some people believe that [statement]. While I accept that [one side] to some extent, I believe that [your main view].', 'Dùng khi muốn trình bày hai mặt nhưng vẫn có quan điểm.'],
    ['Thân bài 1 (mặt bạn chấp nhận)', 'On the one hand, it is true that [point]. This is because [explanation]. For example, [example].', ''],
    ['Thân bài 2 (quan điểm chính)', 'On the other hand, I would argue that [your main view] is more important, since [reason]. [Example]. Consequently, [result].', ''],
    ['Kết bài', 'In conclusion, although [concession], I believe that [main view] because [summary of reason].', '']
  ] },
{ id: 't2-discuss', grp: 'Writing Task 2', n: 'Discussion (discuss both views)', match: /discussion/i, words: '260–290 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'People have different views about whether [topic]. This essay will discuss both sides before explaining why I believe [your opinion].', 'Đề có "give your own opinion" thì BẮT BUỘC nêu ý kiến.'],
    ['Thân bài 1 (quan điểm A)', 'On the one hand, some people argue that [view A]. They believe this because [reason]. For instance, [example].', 'Trình bày khách quan: some people argue, supporters claim.'],
    ['Thân bài 2 (quan điểm B + ý kiến bạn)', 'On the other hand, others believe that [view B]. In my opinion, this view is more convincing because [reason]. For example, [example].', 'Có thể nêu ý kiến ở thân bài 2 hoặc trong kết bài.'],
    ['Kết bài', 'In conclusion, while there are good arguments for [view A], I believe that [view B / your opinion] because [main reason].', '']
  ] },
{ id: 't2-adv', grp: 'Writing Task 2', n: 'Advantages and disadvantages', match: /advantage/i, words: '260–290 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'Nowadays, [trend] is becoming increasingly common. Although this has some drawbacks, I believe the benefits are more significant. / This essay will examine the advantages and disadvantages of this development.', 'Nếu đề hỏi "Do the advantages outweigh…?" phải trả lời rõ.'],
    ['Thân bài 1 (lợi ích)', 'The main advantage of [trend] is that [benefit 1]. This means that [explanation]. In addition, [benefit 2]. For example, [example].', ''],
    ['Thân bài 2 (bất lợi)', 'However, there are also some disadvantages. The most serious one is that [drawback]. [Explanation]. This could lead to [consequence].', ''],
    ['Kết bài', 'In conclusion, [trend] brings both benefits and drawbacks. In my view, the advantages outweigh the disadvantages because [reason].', '']
  ] },
{ id: 't2-problem', grp: 'Writing Task 2', n: 'Problem and solution / Causes and solutions', match: /problem/i, words: '260–290 từ · 4 đoạn',
  parts: [
    ['Mở bài', '[Problem] has become a serious issue in many countries. This essay will outline the main causes / problems of this and suggest some possible solutions.', ''],
    ['Thân bài 1 (nguyên nhân / vấn đề)', 'There are several reasons for this problem. Firstly, [cause 1], which means that [effect]. Secondly, [cause 2]. For example, [example].', 'Dùng: due to, as a result of, this leads to.'],
    ['Thân bài 2 (giải pháp)', 'There are a number of steps that could be taken to tackle this. Firstly, governments should [solution 1], so that [result]. Furthermore, individuals could [solution 2].', 'Mỗi nguyên nhân nên có giải pháp tương ứng.'],
    ['Kết bài', 'In conclusion, [problem] is caused by [cause 1] and [cause 2]. However, if [solutions] are put in place, the situation could improve significantly.', '']
  ] },
{ id: 't2-two', grp: 'Writing Task 2', n: 'Two-part question (2 câu hỏi)', match: /two-part/i, words: '260–290 từ · 4 đoạn',
  parts: [
    ['Mở bài', 'These days, [trend]. There are several reasons for this, and I believe it is a [positive/negative] development.', 'Trả lời ngắn gọn CẢ HAI câu hỏi ngay ở mở bài.'],
    ['Thân bài 1 (trả lời câu hỏi 1)', 'There are two main reasons why [trend]. The first is that [reason 1]. Another factor is [reason 2]. For example, [example].', ''],
    ['Thân bài 2 (trả lời câu hỏi 2)', 'In my opinion, this is a [positive/negative] development because [reason]. [Explanation and example].', ''],
    ['Kết bài', 'In conclusion, [trend] happens mainly because of [reason 1] and [reason 2], and I believe it is a [positive/negative] development because [reason].', '']
  ] },
// ================= SPEAKING =================
{ id: 's-p1', grp: 'Speaking', n: 'Part 1: trả lời ngắn (2–3 câu)', match: null, words: '15–25 giây mỗi câu',
  parts: [
    ['Công thức A – R – E', 'Answer: Yes, I really enjoy [activity]. / Reason: That’s mainly because [reason]. / Example or detail: For example, last weekend I [specific detail].', 'Không trả lời cụt "Yes, I do." cũng đừng nói quá dài.'],
    ['Câu mở để có thời gian nghĩ', 'Well, to be honest… / That’s an interesting question… / Actually, I’ve never really thought about it, but…', 'Dùng thay cho "uh… um…".'],
    ['Khi câu trả lời là "không"', 'Not really, to be honest. I’m more into [other thing], because [reason].', ''],
    ['So sánh quá khứ – hiện tại', 'When I was a child, I used to [old habit], but these days I [new habit] because [reason].', 'Dùng used to và hiện tại đơn để thể hiện ngữ pháp.']
  ] },
{ id: 's-p2', grp: 'Speaking', n: 'Part 2: nói 2 phút theo cue card', match: null, words: '1 phút chuẩn bị · nói 1,5–2 phút',
  parts: [
    ['Câu mở', 'I’d like to talk about [topic], which/who [short description].', 'Ghi chú 1 phút: 4–6 từ khóa cho 4 ý của cue card.'],
    ['Ý 1 + 2 (what / when / where)', 'It was about [time] ago when I [situation]. At that time, I was [context], so [what happened].', 'Kể chuyện dùng quá khứ đơn, quá khứ tiếp diễn.'],
    ['Ý 3 (how / what you did)', 'What I remember most is that [detail]. I also [detail], and to be honest, I was a bit [feeling] at first.', 'Thêm cảm xúc và chi tiết cụ thể (màu sắc, âm thanh, con người).'],
    ['Ý cuối (explain why)', 'The reason why [this is important / I like it] is that [reason]. It taught me that [lesson], and I think I’ll remember it for a long time.', 'Kết bằng bài học hoặc cảm nghĩ, nói đến khi giám khảo dừng.']
  ] },
{ id: 's-p3', grp: 'Speaking', n: 'Part 3: thảo luận (ý kiến sâu hơn)', match: null, words: '30–45 giây mỗi câu',
  parts: [
    ['Công thức O – R – E – C', 'Opinion: I’d say that [opinion]. / Reason: The main reason is that [reason]. / Example: For example, in Vietnam, [example]. / Contrast: Having said that, [other side].', 'Part 3 cần lý giải và ví dụ chung cho xã hội, không chỉ bản thân.'],
    ['Khi câu hỏi khó', 'That’s a tricky question. I suppose it depends on [factor]. For instance, [situation A], whereas [situation B].', ''],
    ['So sánh quá khứ – tương lai', 'In the past, people tended to [habit]. Nowadays, however, [change]. In the future, I think [prediction], mainly because [reason].', 'Dùng nhiều thì: tended to, nowadays, will probably.'],
    ['Câu nối hữu ích', 'On the other hand… / Not only that, but… / As a result… / It’s also worth mentioning that…', '']
  ] }
];
