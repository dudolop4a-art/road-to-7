/* Kỹ năng IELTS: Writing Task 1, Task 2, Speaking – dàn bài, cụm từ, bài mẫu (band khoảng 7, tự viết), checklist tự chấm. */
window.WCHECK = {
  t1: ['Câu mở diễn đạt lại đề bằng từ của mình (không chép nguyên văn).', 'Có đoạn Overview nêu 2 xu hướng/đặc điểm chính, KHÔNG có số liệu chi tiết.', 'Thân bài có số liệu cụ thể và có so sánh (higher than, twice as much as…).', 'Không nêu ý kiến cá nhân, không giải thích nguyên nhân.', 'Dùng đúng thì (quá khứ cho năm đã qua, hiện tại cho dữ liệu không có thời gian, tương lai cho dự báo).', 'Từ 150 từ trở lên, viết trong khoảng 20 phút.', 'Đa dạng cách diễn đạt xu hướng (rose, increased, climbed / a rise, an increase).', 'Đọc lại: chia động từ, số ít/số nhiều, mạo từ, giới từ (by, to, from…to).'],
  t2: ['Mở bài: diễn đạt lại đề + nêu rõ quan điểm/hướng trả lời (thesis).', 'Trả lời ĐỦ mọi phần của đề (cả hai quan điểm, cả hai câu hỏi…).', 'Mỗi đoạn thân bài có một ý chính, câu chủ đề rõ ràng, có giải thích và ví dụ.', 'Dùng từ nối hợp lý, không lạm dụng (Firstly… Moreover… However…).', 'Từ vựng đúng chủ đề, có collocation (play a vital role, have a negative impact on).', 'Có câu phức: mệnh đề quan hệ, câu điều kiện, bị động.', 'Kết bài nhắc lại quan điểm, không thêm ý mới.', 'Từ 250 từ trở lên, viết trong khoảng 40 phút.'],
  crit: [['Task Achievement / Response', 'Trả lời đúng và đủ yêu cầu đề, ý rõ ràng, có phát triển.'], ['Coherence & Cohesion', 'Bố cục rõ, chia đoạn hợp lý, liên kết mượt.'], ['Lexical Resource', 'Từ vựng đa dạng, chính xác, ít lỗi chính tả.'], ['Grammatical Range & Accuracy', 'Nhiều loại câu, ít lỗi ngữ pháp.']]
};
window.SKILLS = (window.SKILLS || []).concat([
{ id: 'w1-line', grp: 'Writing Task 1', n: 'Line graph', key: /Line graph/,
  lead: 'Biểu đồ đường thể hiện thay đổi qua thời gian. Trọng tâm: mô tả XU HƯỚNG (tăng, giảm, dao động, ổn định) và so sánh các đường.',
  steps: ['Câu 1: Paraphrase đề (The line graph illustrates/compares…).', 'Overview (2 câu): xu hướng chung của mỗi đường + đường nào cao nhất/thay đổi nhiều nhất.', 'Thân bài 1: nhóm các đường tăng hoặc mô tả giai đoạn đầu.', 'Thân bài 2: các đường còn lại hoặc giai đoạn sau, có điểm cao nhất/thấp nhất.'],
  phrases: ['Tăng: rose, increased, climbed, grew · a rise, an increase, a growth', 'Giảm: fell, dropped, declined, decreased · a fall, a drop, a decline', 'Mức độ: sharply, significantly, steadily, gradually, slightly', 'Ổn định: remained stable, levelled off, stayed at around', 'Đỉnh/đáy: peaked at, reached a high of, hit a low of', 'Dao động: fluctuated between … and …'],
  data: { title: 'Số người dùng các phương tiện đi làm ở một thành phố (nghìn người/ngày)', table: [['Năm', '2000', '2005', '2010', '2015', '2020'], ['Car', '120', '150', '170', '160', '140'], ['Bus', '90', '80', '70', '75', '85'], ['Bicycle', '30', '25', '30', '50', '80']] },
  model: { q: 'The graph shows the number of people using three types of transport to travel to work in a city between 2000 and 2020.', a: `The line graph compares how many commuters in a city travelled to work by car, bus and bicycle over a twenty-year period from 2000.

Overall, the car remained the most popular means of transport throughout the period, although its use declined after 2010. The most striking change was the dramatic rise in cycling, which almost tripled.

In 2000, around 120,000 people drove to work each day, and this figure rose steadily to a peak of 170,000 in 2010. It then fell back gradually to 140,000 by 2020. Bus use followed the opposite pattern, dropping from 90,000 to a low of 70,000 in 2010 before recovering to 85,000 at the end of the period.

Cycling was the least common option at the start, with only 30,000 users, and it changed little in the first decade. However, from 2010 the number of cyclists increased sharply, reaching 80,000 in 2020, which was close to the figure for buses. By the end of the period, the gap between the three means of transport was much smaller than it had been in 2000.`, note: 'Overview không có số. Mỗi đoạn thân bài nhóm dữ liệu có logic (xe hơi và xe buýt ngược chiều nhau; xe đạp riêng).' } },

{ id: 'w1-bar', grp: 'Writing Task 1', n: 'Bar chart', key: /Bar chart/,
  lead: 'Biểu đồ cột so sánh các nhóm (có thể theo thời gian hoặc không). Trọng tâm: SO SÁNH, xếp hạng cao – thấp.',
  steps: ['Paraphrase đề.', 'Overview: nhóm cao nhất/thấp nhất, điểm khác biệt nổi bật.', 'Thân bài: nhóm các cột theo đặc điểm chung (ví dụ: các nhóm tăng / các nhóm giảm, hoặc nam / nữ).', 'Luôn kèm số liệu và so sánh.'],
  phrases: ['the highest/lowest proportion of · twice as many … as · slightly more than · a similar figure', 'X accounted for 30% · X was followed by Y · compared with', 'whereas, while, by contrast, in comparison'],
  data: { title: 'Tỷ lệ người dân tập thể thao ít nhất một lần/tuần theo độ tuổi (%)', table: [['Độ tuổi', 'Nam', 'Nữ'], ['16–24', '70', '55'], ['25–44', '55', '48'], ['45–64', '40', '42'], ['65+', '25', '30']] },
  model: { q: 'The bar chart shows the percentage of men and women in one country who did sport at least once a week, by age group.', a: `The bar chart illustrates the proportion of males and females in four age groups who took part in sport at least once a week.

Overall, participation in sport fell steadily with age for both sexes. Young men were the most active group, while men over 65 were the least active, and women overtook men in the two older groups.

Among 16- to 24-year-olds, 70% of men did sport weekly, compared with 55% of women, the largest gender gap in the chart. The figures for the 25–44 age group were lower, at 55% for men and 48% for women.

In the 45–64 group, the pattern reversed slightly, with 42% of women exercising regularly against 40% of men. The lowest figures were for people aged 65 and over: only a quarter of men did sport each week, whereas the figure for women was slightly higher, at 30%. In other words, the difference between the youngest and oldest men was 45 percentage points, much larger than the 25-point gap for women.`, note: 'So sánh trong từng nhóm tuổi và giữa các nhóm; chỉ ra điểm đảo chiều (women overtook men).' } },

{ id: 'w1-pie', grp: 'Writing Task 1', n: 'Pie chart', key: /Pie chart/,
  lead: 'Biểu đồ tròn thể hiện TỶ LỆ của các phần trong một tổng. Thường có 2 biểu đồ để so sánh hai năm hoặc hai nơi.',
  steps: ['Paraphrase đề.', 'Overview: phần lớn nhất ở mỗi biểu đồ + thay đổi lớn nhất.', 'Thân bài 1: các phần tăng (hoặc biểu đồ 1).', 'Thân bài 2: các phần giảm (hoặc biểu đồ 2).'],
  phrases: ['made up / accounted for / constituted X%', 'the largest share · the smallest proportion · just over a quarter · nearly half', 'Phân số: 25% = a quarter · 33% = a third · 50% = half · 75% = three quarters'],
  data: { title: 'Chi tiêu của một gia đình trung bình (%)', table: [['Khoản', '1990', '2020'], ['Food', '40', '25'], ['Housing', '20', '32'], ['Transport', '15', '18'], ['Entertainment', '10', '15'], ['Other', '15', '10']] },
  model: { q: 'The pie charts show how an average family in one country spent its money in 1990 and 2020.', a: `The two pie charts compare the proportions of household spending on five categories in an average family in 1990 and 2020.

Overall, food was the largest expense in 1990, but it was replaced by housing in 2020. Spending on transport and entertainment also increased, while the shares for food and other items fell.

In 1990, food made up 40% of family spending, double the share of housing, at 20%. By 2020, however, the share spent on food had dropped to a quarter, while housing rose to nearly a third (32%) and became the biggest category.

The remaining categories were much smaller. Transport accounted for 15% of spending in 1990 and slightly more, 18%, in 2020. Entertainment grew from a tenth of the budget to 15%, whereas other items decreased from 15% to 10%. Taken together, housing, transport and entertainment made up almost two thirds of family spending in 2020, compared with less than half in 1990, which suggests that the cost of living changed considerably over the thirty years.`, note: 'Dùng phân số (a quarter, nearly a third) để đa dạng cách nói số liệu.' } },

{ id: 'w1-table', grp: 'Writing Task 1', n: 'Table', key: /Table:? học|dạng Table/,
  lead: 'Bảng số liệu có nhiều số. Điểm mấu chốt là CHỌN LỌC: không viết hết mọi con số, chỉ chọn số nổi bật và nhóm lại.',
  steps: ['Paraphrase đề.', 'Overview: hàng/cột cao nhất, xu hướng chung.', 'Thân bài: nhóm theo hàng hoặc theo cột, chọn số lớn nhất, nhỏ nhất, thay đổi đáng chú ý.', 'Không liệt kê máy móc từng ô.'],
  phrases: ['the figure for X · in terms of · respectively (A and B were 10 and 20 respectively)', 'the most/least … · ranked first · was the only country where…'],
  data: { title: 'Lượng khách du lịch quốc tế đến 4 nước (triệu lượt)', table: [['Nước', '2010', '2015', '2019'], ['Country A', '5.0', '7.9', '18.0'], ['Country B', '22.0', '29.9', '39.8'], ['Country C', '15.9', '26.0', '16.1'], ['Country D', '11.3', '14.4', '15.4']] },
  model: { q: 'The table shows the number of international tourists visiting four countries in 2010, 2015 and 2019.', a: `The table provides information about the number of foreign visitors to four countries in three different years between 2010 and 2019.

Overall, Country B received the most tourists in every year shown, and three of the four countries saw growth. The most dramatic increase was in Country A, while Country C was the only one where tourist numbers fell.

Country B attracted 22 million visitors in 2010, and this figure rose steadily to almost 40 million in 2019. Country A started from a much lower base of 5 million, but its tourist numbers more than tripled to 18 million by the end of the period, overtaking both C and D.

Country C saw a sharp rise from 15.9 million to 26 million between 2010 and 2015. However, its figure then dropped back to 16.1 million in 2019, almost the same as at the start. Country D grew only slightly, from 11.3 million to 15.4 million.`, note: 'Không viết hết 12 con số một cách máy móc; chọn số đầu/cuối và điểm bất thường (C tăng rồi giảm).' } },

{ id: 'w1-mixed', grp: 'Writing Task 1', n: 'Mixed charts', key: /Mixed charts/,
  lead: 'Hai loại biểu đồ khác nhau (ví dụ: biểu đồ cột + bảng). Cần mô tả cả hai và chỉ ra MỐI LIÊN HỆ nếu có.',
  steps: ['Paraphrase cả hai biểu đồ trong câu mở.', 'Overview: một ý chính cho mỗi biểu đồ.', 'Thân bài 1: biểu đồ thứ nhất. Thân bài 2: biểu đồ thứ hai.', 'Viết khoảng 170–190 từ, cân bằng hai phần.'],
  phrases: ['The first chart shows… while the second chart illustrates…', 'Turning to the table, … · As for the pie chart, …'],
  data: { title: 'Biểu đồ 1: Số sinh viên du học (nghìn) · Bảng 2: Lý do chọn du học năm 2020 (%)', table: [['Năm', '2000', '2010', '2020'], ['Sinh viên du học', '20', '45', '90'], ['—', '—', '—', '—'], ['Lý do 2020', 'Chất lượng', 'Việc làm', 'Trải nghiệm'], ['%', '45', '35', '20']] },
  model: { q: 'The chart shows the number of students from one country who studied abroad between 2000 and 2020, and the table shows their main reasons in 2020.', a: `The bar chart shows how many students from one country went abroad to study between 2000 and 2020, while the table gives the main reasons for studying overseas in 2020.

Overall, the number of students studying abroad rose dramatically over the period, and the quality of education was the most common reason for doing so.

In 2000, only 20,000 students from the country studied abroad. This figure more than doubled to 45,000 in 2010 and then doubled again, reaching 90,000 in 2020, which was four and a half times the original number.

Turning to the reasons, almost half of the students (45%) said that they chose to study overseas because of the higher quality of education. Better job opportunities were the second most important factor, mentioned by just over a third, while only one in five students said that their main aim was to gain new experiences. This suggests that practical goals, such as a better education and career, were far more important to students than personal experiences.`, note: 'Mỗi biểu đồ một đoạn, overview tóm tắt cả hai.' } },

{ id: 'w1-process', grp: 'Writing Task 1', n: 'Process', key: /Process/,
  lead: 'Sơ đồ quy trình (sản xuất hoặc tự nhiên). Không có số liệu: mô tả các BƯỚC theo thứ tự, dùng nhiều CÂU BỊ ĐỘNG.',
  steps: ['Paraphrase đề + đếm số bước.', 'Overview: quy trình có bao nhiêu bước, bắt đầu từ đâu, kết thúc ở đâu.', 'Thân bài 1: nửa đầu quy trình. Thân bài 2: nửa sau.', 'Dùng bị động và từ chỉ thứ tự.'],
  phrases: ['First, … · Next, … · After that, … · Once …, … · Following this, … · Finally, …', 'Bị động: are collected, is heated, are transported to', 'Mệnh đề which: …, which is then …'],
  data: { title: 'Quy trình tái chế chai nhựa', table: [['Bước', 'Mô tả'], ['1', 'Người dân bỏ chai vào thùng tái chế'], ['2', 'Xe thu gom chở đến nhà máy'], ['3', 'Phân loại theo màu'], ['4', 'Rửa sạch, nghiền thành mảnh nhỏ'], ['5', 'Nung chảy, tạo hạt nhựa'], ['6', 'Làm thành sản phẩm mới (quần áo, chai mới)']] },
  model: { q: 'The diagram shows how plastic bottles are recycled.', a: `The diagram illustrates the process by which used plastic bottles are recycled into new products.

Overall, there are six stages in the process, beginning with the collection of bottles from households and ending with the production of new items such as clothes and bottles.

First, people put their empty plastic bottles into recycling bins, from which they are collected by trucks and transported to a recycling plant. At the plant, the bottles are sorted according to their colour so that different types of plastic can be processed separately.

After that, the bottles are washed thoroughly and then crushed into small pieces. These pieces are melted at a high temperature and formed into small plastic pellets. Finally, the pellets are used to manufacture a range of new products, including clothing and new bottles, which can be recycled again in the future. In this way, the process turns waste into useful materials and reduces the amount of plastic that ends up in landfill.`, note: 'Gần như mọi động từ ở dạng bị động; overview nêu số bước, điểm đầu và điểm cuối.' } },

{ id: 'w1-map', grp: 'Writing Task 1', n: 'Map (bản đồ thay đổi)', key: /dạng Map|Maps?:/,
  lead: 'Hai bản đồ cùng một nơi ở hai thời điểm. Mô tả những gì đã thay đổi: xây mới, phá bỏ, chuyển đổi.',
  steps: ['Paraphrase đề.', 'Overview: thay đổi lớn nhất (ví dụ: khu vực trở nên đô thị hóa hơn, mất cây xanh).', 'Thân bài: chia theo vị trí (phía bắc/nam) hoặc theo loại thay đổi.', 'Dùng bị động và thì quá khứ / hiện tại hoàn thành.'],
  phrases: ['was built / was constructed / was demolished / was replaced by / was converted into / was extended', 'to the north of · in the south-east · next to · opposite'],
  data: { title: 'Một ngôi làng năm 2000 và 2020', table: [['Vị trí', '2000', '2020'], ['Phía bắc', 'Rừng', 'Khu nhà ở mới'], ['Trung tâm', 'Chợ nhỏ', 'Siêu thị'], ['Phía đông', 'Trang trại', 'Trang trại (thu nhỏ một nửa)'], ['Phía nam', 'Đường đất', 'Đường nhựa + bãi đỗ xe'], ['Phía tây', 'Trường học, sông', 'Trường học (mở rộng), sông'], ['Đường chính ra thị trấn', 'Có', 'Giữ nguyên']] },
  model: { q: 'The maps show a village in 2000 and 2020.', a: `The two maps illustrate the changes that took place in a village between 2000 and 2020.

Overall, the village became much more developed over the period, with new housing and better facilities, while some natural and farming areas were lost.

The most significant change happened in the north, where the forest was cut down and replaced by a new residential area. In the centre of the village, the small market was demolished to make way for a supermarket, and to the west, the school was extended.

In the east, the farm remained, but it was reduced to about half of its original size. Finally, the dirt road in the south was upgraded to a paved road, and a car park was built next to it, reflecting the increased use of cars in the village. However, some features did not change at all: the river running through the west of the village and the main road connecting it to the nearby town remained in the same positions.`, note: 'Thay đổi được nhóm theo vị trí, động từ bị động đa dạng (was replaced by, was demolished, was extended).' } },

{ id: 'w2-opinion', grp: 'Writing Task 2', n: 'Opinion (Agree or disagree)', key: /Opinion/,
  lead: 'Đề hỏi "To what extent do you agree or disagree?". Bạn phải nêu RÕ quan điểm ngay mở bài và giữ nhất quán đến cuối.',
  steps: ['Mở bài (2–3 câu): paraphrase đề + thesis rõ ràng (I completely agree / I partly agree because…).', 'Thân bài 1: lý do 1 + giải thích + ví dụ.', 'Thân bài 2: lý do 2 + giải thích + ví dụ (hoặc nhượng bộ rồi phản bác nếu "partly agree").', 'Kết bài: nhắc lại quan điểm bằng từ khác.'],
  phrases: ['I firmly believe that… · I partly agree with this view.', 'The main reason is that… · Another reason is…', 'For example, … · This is because… · As a result, …', 'Admittedly, … However, … · In conclusion, …'],
  model: { q: 'Some people think that children under 12 should not be allowed to have their own smartphones. To what extent do you agree or disagree?', a: `Smartphones have become part of everyday life, and many children now receive their first phone at a very young age. Some people argue that children under twelve should not own a smartphone. I largely agree with this view, although I accept that a basic phone can be useful for safety.

The main reason for my opinion is that smartphones can harm young children's development. Children who spend hours on social media or games often sleep less, exercise less and find it harder to concentrate at school. For example, many teachers report that pupils who use phones late at night are tired and distracted in class. At this age, children need time to play outside and build real friendships, and a smartphone can easily take this time away.

Another reason is that young children are not able to protect themselves online. They may share personal information, see violent or inappropriate content, or be contacted by strangers. Even with parental controls, it is difficult for parents to monitor everything a child does on a phone.

Admittedly, parents want to be able to contact their children, especially when they travel to school alone. However, this need can be met by a simple phone that only allows calls and text messages. Such a device keeps children safe without exposing them to the risks of the internet.

In conclusion, I believe that children under twelve should not have their own smartphones because of the negative effects on their health, concentration and online safety. A basic phone is a sensible alternative until they are mature enough to use the internet responsibly.`, note: 'Quan điểm rõ ngay mở bài, nhất quán; có đoạn nhượng bộ (Admittedly… However…) giúp lập luận chặt hơn.' } },

{ id: 'w2-disc', grp: 'Writing Task 2', n: 'Discussion (Discuss both views)', key: /Discussion/,
  lead: 'Đề: "Discuss both views and give your own opinion." Phải trình bày CẢ HAI quan điểm công bằng, rồi nêu ý kiến riêng.',
  steps: ['Mở bài: giới thiệu hai quan điểm + nói bạn đồng ý với bên nào.', 'Thân bài 1: quan điểm A và lý do của họ.', 'Thân bài 2: quan điểm B (thường là bên bạn đồng ý) và lý do.', 'Kết bài: tóm tắt hai bên và nhắc lại ý kiến.'],
  phrases: ['On the one hand, some people believe… · On the other hand, others argue…', 'Supporters of this view point out that… · Those who disagree claim…', 'Personally, I side with… · From my perspective, …'],
  model: { q: 'Some people believe that university education should be free for all students, while others think students should pay for their own studies. Discuss both views and give your own opinion.', a: `Whether university education should be paid for by the government or by students themselves is a widely debated issue. While there are good arguments on both sides, I believe that higher education should be free, or at least very cheap, for all students.

On the one hand, some people argue that students should pay their own fees. They point out that graduates usually earn higher salaries than other workers, so it is fair for them to cover the cost of the education that benefits them. In addition, free universities would be extremely expensive for governments, and this money could instead be spent on hospitals, schools or public transport, which benefit everyone.

On the other hand, supporters of free education believe that it gives everyone an equal chance. If students have to pay high fees, young people from poor families may decide not to study at all, even if they are talented. Moreover, society as a whole benefits from having more educated citizens. Doctors, engineers and teachers trained at university provide services that the whole country needs, and a better-educated workforce helps the economy to grow.

Personally, I agree with the second view. Although free education is costly, it is an investment rather than an expense, because graduates pay more tax over their working lives. Countries such as Germany and Finland offer free university education and still have strong economies.

In conclusion, although making students pay for university may seem fair, I believe that free higher education is better because it creates equal opportunities and benefits society in the long term.`, note: 'Mỗi quan điểm một đoạn riêng, công bằng; ý kiến cá nhân nêu ở mở bài và có đoạn riêng giải thích.' } },

{ id: 'w2-adv', grp: 'Writing Task 2', n: 'Advantages and disadvantages', key: /Advantages and disadvantages/,
  lead: 'Đề hỏi ưu và nhược điểm của một xu hướng. Có 2 dạng: chỉ liệt kê, hoặc hỏi "Do the advantages outweigh the disadvantages?" (phải nêu bên nào nhiều hơn).',
  steps: ['Mở bài: paraphrase + (nếu đề hỏi outweigh) nêu bên nào lớn hơn.', 'Thân bài 1: 2 ưu điểm, có giải thích + ví dụ.', 'Thân bài 2: 2 nhược điểm, có giải thích + ví dụ.', 'Kết bài: tóm tắt và khẳng định lại.'],
  phrases: ['One major advantage of… is that… · Another benefit is…', 'However, this trend also has some drawbacks. · The main disadvantage is…', 'In my view, the benefits outweigh the drawbacks because…'],
  model: { q: 'In many countries, more and more people are choosing to work from home. Do the advantages of this trend outweigh the disadvantages?', a: `Thanks to modern technology, working from home has become increasingly common in many countries. Although this trend has some drawbacks, I believe that its advantages are more significant.

One major advantage of working from home is that it saves time and money. Employees no longer need to spend hours travelling to the office every day, which reduces stress and gives them more time for their families and hobbies. In big cities such as Hanoi, where traffic jams are common, this benefit is especially important. Another advantage is flexibility. People who work from home can often organise their own schedules, so they can work when they are most productive.

However, this trend also has some disadvantages. The main problem is that remote workers may feel isolated, because they have fewer chances to talk to colleagues face to face. This can make teamwork more difficult and may harm their mental health. In addition, some people find it hard to separate work from home life, and they end up working longer hours than before.

In my view, these problems can be solved fairly easily. Companies can organise regular online meetings and occasional office days to help employees stay connected, and workers can set clear working hours. By contrast, the time and money saved by not commuting are benefits that cannot be achieved in any other way.

In conclusion, although working from home can lead to isolation and longer hours, I believe that the advantages, especially the time saved and greater flexibility, clearly outweigh the disadvantages.`, note: 'Đề có "outweigh" nên phải có đoạn giải thích VÌ SAO ưu điểm lớn hơn (đoạn 4).' } },

{ id: 'w2-prob', grp: 'Writing Task 2', n: 'Problem and solution', key: /Problem and solution/,
  lead: 'Đề hỏi nguyên nhân/vấn đề và giải pháp. Mỗi vấn đề nên có giải pháp tương ứng.',
  steps: ['Mở bài: paraphrase + giới thiệu sẽ bàn vấn đề và giải pháp.', 'Thân bài 1: 2 nguyên nhân/vấn đề, có giải thích.', 'Thân bài 2: 2 giải pháp tương ứng, có ví dụ cụ thể (ai làm, làm thế nào).', 'Kết bài: tóm tắt.'],
  phrases: ['One of the main causes of… is… · This problem is made worse by…', 'One effective solution would be to… · Governments should… · Individuals can also…', 'If…, … would… (câu điều kiện cho giải pháp)'],
  model: { q: 'Traffic congestion is a serious problem in many big cities. What are the causes of this problem, and what solutions can you suggest?', a: `Traffic congestion has become a daily problem in many large cities around the world, wasting time and polluting the air. This essay will examine the main causes of this issue and suggest some possible solutions.

The first cause of traffic jams is the rapid increase in the number of private vehicles. As incomes rise, more people can afford cars and motorbikes, but roads are not expanded at the same speed. Secondly, public transport in many cities is limited or unreliable. If buses are slow and crowded, people naturally prefer to use their own vehicles, which puts even more pressure on the roads.

There are several ways to tackle these problems. Firstly, governments should invest in fast and affordable public transport systems, such as metro lines and bus lanes. For example, cities like Singapore have reduced congestion by building an efficient metro network. Secondly, authorities could discourage the use of private cars in city centres by introducing congestion charges or raising parking fees. If driving became more expensive, many people would switch to buses or trains. Finally, companies could allow flexible working hours so that not everyone travels at the same time. This would spread traffic more evenly throughout the day and reduce the rush-hour peaks that cause the worst delays. Individuals can also play a part by sharing cars with colleagues or cycling for short journeys.

In conclusion, traffic congestion is mainly caused by the growing number of private vehicles and poor public transport. Improving public transport and limiting car use in city centres would be the most effective solutions.`, note: 'Mỗi giải pháp gắn với một nguyên nhân; có ví dụ thật (Singapore) và câu điều kiện.' } },

{ id: 'w2-two', grp: 'Writing Task 2', n: 'Two-part question', key: /Two-part question/,
  lead: 'Đề có hai câu hỏi riêng (ví dụ: "Why is this happening? Is it a positive or negative development?"). Phải trả lời CẢ HAI, mỗi câu một đoạn.',
  steps: ['Mở bài: paraphrase + trả lời ngắn cả hai câu hỏi.', 'Thân bài 1: trả lời câu hỏi 1.', 'Thân bài 2: trả lời câu hỏi 2.', 'Kết bài: tóm tắt cả hai câu trả lời.'],
  phrases: ['There are several reasons why… · This is largely due to…', 'In my opinion, this is a positive/negative development because…'],
  model: { q: 'Nowadays, many young people move from the countryside to big cities. Why is this happening? Is this a positive or negative development?', a: `In recent decades, a growing number of young people have left rural areas to live in large cities. This essay will explain the reasons for this trend and argue that, overall, it is a positive development, although it creates some problems.

There are two main reasons why young people move to cities. The first is employment. Most well-paid jobs, especially in industries such as technology, finance and services, are located in urban areas, while job opportunities in the countryside are often limited to farming. The second reason is education and lifestyle. Cities have more universities, training centres and entertainment facilities, which are attractive to young people who want to study and enjoy a modern way of life.

In my opinion, this trend is mostly positive. Young people who move to cities can earn higher incomes and often send money home to support their families, which helps rural areas too. They also gain skills and experience that benefit the national economy. However, the movement does have drawbacks: cities become overcrowded, housing becomes more expensive, and some villages are left with mainly elderly residents. These problems should be addressed by investing in rural infrastructure and creating jobs outside big cities. For example, if more factories and offices were built in smaller towns, young people would not need to travel so far to find good work, and rural communities would stay more balanced.

In conclusion, young people move to cities mainly for better jobs, education and lifestyles. Despite some negative effects, I believe this is a positive development because it improves their opportunities and supports economic growth.`, note: 'Hai câu hỏi – hai đoạn thân bài riêng; mở bài trả lời trước cả hai.' } },

{ id: 's-p1', grp: 'Speaking', n: 'Speaking Part 1', key: /SPEAKING Part 1/,
  lead: 'Giám khảo hỏi 3 chủ đề quen thuộc (quê, học/làm, sở thích…), khoảng 4–5 phút. Trả lời 2–3 câu mỗi câu hỏi: tự nhiên, không học thuộc.',
  steps: ['Trả lời thẳng câu hỏi (Yes/No/ý chính).', 'Thêm lý do (because…).', 'Thêm ví dụ hoặc chi tiết (For example… / Actually…).', 'Dừng lại, không nói quá dài (khoảng 15–25 giây).'],
  traps: ['Trả lời một từ ("Yes.") → điểm thấp.', 'Học thuộc câu trả lời dài → giám khảo nhận ra và chuyển chủ đề.', 'Dùng thành ngữ quá nhiều hoặc sai ngữ cảnh.'],
  phrases: ['Well, to be honest, … · Actually, … · I\'d say that… · It depends.', 'I used to…, but now I… (so sánh quá khứ – hiện tại)', 'I\'m really into… · I\'m not a big fan of…'],
  model: { q: 'Do you like reading?', a: `Yes, I do, although I don't read as much as I used to. When I was at school, I read a lot of novels, but these days I mostly read articles on my phone because I'm quite busy with work. I'd really like to get back into reading books, maybe in English, to improve my vocabulary.`, note: 'Trả lời → lý do → so sánh quá khứ/hiện tại (used to) → mong muốn (would like to). Khoảng 20 giây.' } },

{ id: 's-p2', grp: 'Speaking', n: 'Speaking Part 2 (cue card)', key: /SPEAKING Part 2/,
  lead: 'Nhận một thẻ chủ đề, có 1 phút chuẩn bị (được ghi chú), rồi nói 1–2 phút. Nên nói đủ 2 phút.',
  steps: ['1 phút chuẩn bị: ghi từ khóa cho mỗi gạch đầu dòng, KHÔNG viết câu.', 'Mở đầu: "I\'d like to talk about…".', 'Đi lần lượt các gạch đầu dòng, thêm chi tiết (khi nào, ở đâu, với ai, cảm xúc).', 'Dành nhiều thời gian nhất cho ý cuối "explain why…".', 'Kể chuyện quá khứ: dùng quá khứ đơn, quá khứ tiếp diễn, quá khứ hoàn thành.'],
  traps: ['Nói hết ý sau 1 phút → hãy thêm cảm xúc, so sánh, kết quả.', 'Dừng lâu để nghĩ từ → dùng cụm "Let me think…", "What I mean is…".'],
  phrases: ['I\'d like to talk about… · This happened about two years ago, when I…', 'What I remember most is… · The reason why… is that…', 'Looking back, I think… · It was one of the best experiences I\'ve ever had.'],
  model: { q: 'Describe a trip that you enjoyed. You should say: where you went, who you went with, what you did there, and explain why you enjoyed it.', a: `I'd like to talk about a trip to Da Lat that I took with three close friends from university about two years ago, just after we finished our final exams.

We had been planning the trip for months, so we were all really excited. We travelled there by overnight bus, which was quite tiring, but we arrived early in the morning when the city was still covered in mist, and it looked amazing.

We spent three days there. During the day, we rented motorbikes and rode around the hills, visited a few coffee farms and a waterfall. In the evenings, we went to the night market, where we tried grilled rice paper and hot soy milk, because it was really cold at night.

The reason why I enjoyed the trip so much was not only the beautiful scenery, but also the people I was with. We had been studying very hard for months, and this was the first time we could completely relax together. We talked and laughed a lot, and I felt that we became even closer as friends.

Looking back, I think it was one of the best trips I've ever had, and we're actually planning to go back next year.`, note: 'Khoảng 2 phút. Dùng quá khứ hoàn thành (had been planning), quá khứ tiếp diễn, mệnh đề quan hệ (where, which), kết bằng cảm nghĩ hiện tại.' } },

{ id: 's-p3', grp: 'Speaking', n: 'Speaking Part 3', key: /SPEAKING Part 3/,
  lead: 'Thảo luận các câu hỏi trừu tượng liên quan chủ đề Part 2 (xã hội, xu hướng, so sánh), 4–5 phút. Trả lời dài hơn Part 1 (30–45 giây), có lập luận.',
  steps: ['Nêu quan điểm.', 'Giải thích lý do (một đến hai ý).', 'Đưa ví dụ (từ Việt Nam hoặc thế giới).', 'Có thể nêu mặt còn lại hoặc dự đoán tương lai.'],
  traps: ['Chỉ nói về bản thân: Part 3 hỏi về xã hội, mọi người nói chung.', 'Im lặng khi không biết: hãy nói "That\'s an interesting question. I\'ve never really thought about it, but I suppose…".'],
  phrases: ['I think it depends on… · Generally speaking, … · There are a couple of reasons for this.', 'Compared to the past, … · In the future, I expect that…', 'On the other hand, … · That said, …'],
  model: { q: 'Why do many young people like to travel abroad?', a: `I think there are a couple of reasons. Firstly, travelling abroad is much easier and cheaper than it was in the past, thanks to budget airlines and online booking, so young people can afford it even with a modest income. Secondly, many young people want to experience different cultures and become more independent. For example, a lot of Vietnamese students go backpacking in Thailand or Malaysia after graduating, partly to have fun but also to challenge themselves. That said, not everyone can travel abroad, and I think domestic travel is still more common for most young people in my country.`, note: 'Quan điểm → 2 lý do (Firstly, Secondly) → ví dụ cụ thể → mặt còn lại (That said…). Khoảng 40 giây.' } }
]);
/* Bổ sung ngân hàng đề Speaking */
window.P2_MORE = [
['Describe a book you read recently.', ['what the book was', 'what it was about', 'why you read it', 'and explain whether you would recommend it']],
['Describe a piece of advice you received.', ['who gave you the advice', 'what the advice was', 'whether you followed it', 'and explain how it helped you']],
['Describe a time you learned something new.', ['what you learned', 'how you learned it', 'why you learned it', 'and explain how you felt about it']],
['Describe a place where you like to relax.', ['where it is', 'how often you go there', 'what you do there', 'and explain why it is relaxing']],
['Describe an important decision you made.', ['what the decision was', 'when you made it', 'how you made it', 'and explain why it was important']],
['Describe a person who helped you.', ['who the person is', 'how they helped you', 'why they helped you', 'and explain how you felt']],
['Describe a festival in your country.', ['what it is', 'when it takes place', 'what people do', 'and explain why it is important']],
['Describe a website or app you use often.', ['what it is', 'how you found it', 'what you use it for', 'and explain why it is useful']],
['Describe a time you were late.', ['when it happened', 'why you were late', 'what happened as a result', 'and explain how you felt']],
['Describe a skill you would like to learn.', ['what it is', 'why you want to learn it', 'how you would learn it', 'and explain how it would help you']],
['Describe a memorable meal.', ['where you had it', 'who you were with', 'what you ate', 'and explain why it was memorable']],
['Describe a time you helped someone.', ['who you helped', 'what the situation was', 'how you helped', 'and explain how you felt']],
['Describe your favourite season.', ['what season it is', 'what the weather is like', 'what you do then', 'and explain why you like it']],
['Describe a film that made you laugh.', ['what it was', 'when you watched it', 'what it was about', 'and explain why it was funny']],
['Describe a family member you are close to.', ['who this person is', 'what you do together', 'how often you see each other', 'and explain why you are close']],
['Describe a time you used a foreign language.', ['when and where it was', 'who you talked to', 'what you talked about', 'and explain how you felt']],
['Describe a goal you want to achieve.', ['what the goal is', 'why you want to achieve it', 'what you are doing to achieve it', 'and explain how you will feel when you achieve it']],
['Describe a busy day you had.', ['when it was', 'what you had to do', 'how you managed', 'and explain how you felt at the end of the day']]
];
