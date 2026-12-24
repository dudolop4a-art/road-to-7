/* Ngân hàng đề Writing và câu hỏi Speaking bổ sung (đề do app soạn theo các chủ đề hay gặp trong IELTS). */
(function () {
  const T2 = {
    Opinion: [
      'Some people believe that children should start school at the age of four, while others think they should start at seven. To what extent do you agree that an early start is better?',
      'Governments should spend more money on public libraries than on sports facilities. To what extent do you agree or disagree?',
      'Unpaid community service should be a compulsory part of high school programmes. To what extent do you agree or disagree?',
      'Advertising aimed at children should be banned. To what extent do you agree or disagree?',
      'It is better for people to work for one company for their whole career than to change jobs often. To what extent do you agree or disagree?',
      'Online learning will one day completely replace traditional classrooms. To what extent do you agree or disagree?',
      'Countries should limit the number of tourists who visit famous places each year. To what extent do you agree or disagree?',
      'The best way to reduce traffic in cities is to make public transport free. To what extent do you agree or disagree?',
      'Every student should learn a foreign language at school. To what extent do you agree or disagree?',
      'Famous people should not be allowed to keep their private lives private. To what extent do you agree or disagree?',
      'Technology has made people less sociable. To what extent do you agree or disagree?',
      'Older people should be encouraged to keep working after the usual age of retirement. To what extent do you agree or disagree?'
    ],
    Discussion: [
      'Some people think that the main purpose of schools is to prepare students for work. Others believe schools should help children become good citizens. Discuss both views and give your own opinion.',
      'Some people prefer to live in a big city, while others prefer the countryside. Discuss both views and give your own opinion.',
      'Some believe that zoos are cruel and should be closed. Others think zoos are important for protecting animals. Discuss both views and give your own opinion.',
      'Some people think that parents should teach children how to manage money. Others believe this is the job of schools. Discuss both views and give your own opinion.',
      'Some people believe that space exploration is a waste of money. Others think it brings important benefits. Discuss both views and give your own opinion.',
      'Some say that people should buy goods made in their own country. Others think it is better to buy cheaper imported products. Discuss both views and give your own opinion.',
      'Some people think that the best way to stay healthy is through diet. Others say exercise is more important. Discuss both views and give your own opinion.',
      'Some argue that art and music are as important as science in school. Others believe science should be the priority. Discuss both views and give your own opinion.',
      'Some people prefer to work from home, while others prefer to work in an office. Discuss both views and give your own opinion.',
      'Some believe that criminals should receive long prison sentences. Others think education and job training are better ways to reduce crime. Discuss both views and give your own opinion.'
    ],
    'Advantages / disadvantages': [
      'More and more people are choosing to live alone. What are the advantages and disadvantages of this trend?',
      'Many young people now take a gap year between school and university. Do the advantages of this outweigh the disadvantages?',
      'Some companies allow employees to work four days a week. What are the advantages and disadvantages of this?',
      'Many students now study abroad. Do the advantages of studying in another country outweigh the disadvantages?',
      'Self-driving cars may soon be common on our roads. Do the advantages outweigh the disadvantages?',
      'In many countries, people are shopping online rather than in shops. What are the advantages and disadvantages of this development?',
      'Some cities have built very tall buildings. Do the advantages of this outweigh the disadvantages?',
      'More people are using social media to get their news. Is this a positive or negative development?'
    ],
    'Problem / solution': [
      'In many cities, the cost of housing is rising rapidly. What problems does this cause, and what can be done to solve them?',
      'Many young people today do not get enough physical exercise. Why is this, and what can be done about it?',
      'Food waste is a growing problem in many countries. What are the causes, and what solutions can you suggest?',
      'Many students feel very stressed before exams. What are the causes of this, and how can the problem be reduced?',
      'Traditional crafts and skills are disappearing in many places. Why is this happening, and what can be done to protect them?',
      'Fewer people are reading books than in the past. Why is this, and what can be done to encourage reading?',
      'In some countries, many young people are unemployed. What are the causes, and what measures can be taken?',
      'Plastic pollution is damaging the environment. What are the main causes, and what can individuals and governments do?',
      'Many people find it difficult to balance work and family life. Why is this, and what can be done?',
      'Rural areas in many countries are losing their population as young people move to cities. What problems does this cause, and how can they be solved?'
    ],
    'Two-part question': [
      'Many people today change careers several times in their lives. Why is this happening? Is it a positive or negative development?',
      'Nowadays, many people choose to have pets instead of children. Why do they make this choice? Is this a positive or negative trend?',
      'Some people spend a lot of money on weddings and celebrations. Why do they do this? Do you think it is a good idea?',
      'In many countries, people are getting married later than before. What are the reasons? Is this a positive or negative development?',
      'More and more people are using artificial intelligence tools in their work. What are the reasons for this? What problems might it cause?',
      'Many people today prefer to watch films at home rather than in the cinema. Why is this? Will cinemas disappear in the future?',
      'Children today often have busy schedules full of extra classes. Why do parents do this? Is it good for children?',
      'Many famous athletes earn very high salaries. Why is this? Do you think it is fair?'
    ]
  };
  const W = [];
  Object.entries(T2).forEach(([type, list]) => list.forEach((p, i) => W.push({ id: 'b2-' + type.slice(0, 3).toLowerCase() + (i + 1), task: 2, type, min: 40, words: 250, p })));
  const T1 = [
    ['Table', 'The table shows the percentage of households with internet access in four countries in 2005, 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Country', '2005', '2015', '2025'], ['Vietnam', '8%', '45%', '82%'], ['Japan', '57%', '87%', '95%'], ['Brazil', '13%', '51%', '84%'], ['Germany', '62%', '90%', '96%']]],
    ['Table', 'The table shows how many hours per week people of different ages spent on four leisure activities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Activity', '16–24', '25–44', '45–64', '65+'], ['Watching TV', '8', '12', '16', '24'], ['Social media', '21', '14', '7', '2'], ['Sport', '6', '4', '3', '2'], ['Reading', '2', '3', '5', '8']]],
    ['Line graph', 'The graph below shows the number of international students (in thousands) at universities in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Year', 'UK', 'Australia', 'Canada'], ['2000', '220', '105', '40'], ['2005', '320', '165', '65'], ['2010', '405', '270', '95'], ['2015', '430', '270', '170'], ['2020', '550', '420', '260']]],
    ['Line graph', 'The graphs below show average monthly rainfall (mm) and temperature (°C) in Hanoi. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Month', 'Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'], ['Rainfall (mm)', '19', '44', '188', '323', '254', '47'], ['Temperature (°C)', '17', '20', '28', '29', '28', '22']]],
    ['Bar chart', 'The bar chart below shows the percentage of men and women who did regular exercise in one country, by age group. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Age', '18–29', '30–44', '45–59', '60+'], ['Men', '58%', '46%', '39%', '31%'], ['Women', '44%', '41%', '40%', '35%']]],
    ['Bar chart', 'The bar chart below shows how students at one university travelled to campus in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Method', '2015', '2025'], ['Car', '35%', '18%'], ['Bus', '30%', '27%'], ['Bicycle', '12%', '25%'], ['Walking', '20%', '22%'], ['Electric scooter', '3%', '8%']]],
    ['Pie chart', 'The pie charts below show how an average household in one city spent its income in 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Category', '2000', '2020'], ['Housing', '25%', '35%'], ['Food', '30%', '20%'], ['Transport', '15%', '15%'], ['Entertainment', '10%', '12%'], ['Other', '20%', '18%']]],
    ['Pie chart', 'The pie charts below show the sources of electricity in one country in 2010 and 2030 (projected). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Source', '2010', '2030'], ['Coal', '48%', '20%'], ['Gas', '22%', '25%'], ['Hydro', '18%', '15%'], ['Solar', '2%', '22%'], ['Wind', '3%', '15%'], ['Other', '7%', '3%']]],
    ['Table', 'The table below shows the number of visitors (millions) to three museums and the average ticket price ($) in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Museum', 'Visitors 2015', 'Visitors 2025', 'Price 2015', 'Price 2025'], ['History Museum', '2.1', '1.8', '10', '14'], ['Science Centre', '1.4', '2.6', '12', '12'], ['Art Gallery', '0.9', '1.1', '0', '0']]],
    ['Process', 'The diagram below shows how paper is recycled. Summarise the information by selecting and reporting the main features.', [['Step', 'Stage'], ['1', 'Used paper is collected'], ['2', 'Paper is sorted by type'], ['3', 'Mixed with water to make pulp'], ['4', 'Ink and dirt are removed'], ['5', 'Pulp is pressed into sheets'], ['6', 'Sheets are dried and rolled']]],
    ['Process', 'The diagram below shows how coffee is produced. Summarise the information by selecting and reporting the main features.', [['Step', 'Stage'], ['1', 'Coffee cherries are picked'], ['2', 'Seeds removed and dried in the sun'], ['3', 'Beans are roasted'], ['4', 'Beans are cooled'], ['5', 'Beans are ground'], ['6', 'Coffee is packed and sent to shops']]],
    ['Map', 'The maps below show a village in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', [['Area', '2005', '2025'], ['North', 'Farm', 'New houses'], ['Centre', 'Small school', 'Larger school'], ['East', 'Forest', 'Half forest, half park'], ['South', 'Empty land', 'Supermarket'], ['West', 'Road to town', 'Road to town'], ['Roads', 'One road west–east', 'New road north–south added']]]
  ];
  T1.forEach((x, i) => W.push({ id: 'b1-' + (i + 1), task: 1, type: x[0], min: 20, words: 150, p: x[1], table: x[2] || undefined }));
  window.W_MORE = W;

  window.P1_MORE = [
    ['Weather', ['What is the weather like where you live?', 'What kind of weather do you like most?', 'Does the weather affect your mood?', 'Do you check the weather forecast every day?']],
    ['Shopping', ['Do you like shopping?', 'Do you prefer shopping online or in shops?', 'What was the last thing you bought?', 'Do you usually shop alone or with others?']],
    ['Cooking', ['Can you cook?', 'Who usually cooks in your family?', 'What is a dish you would like to learn to cook?', 'Do you think children should learn to cook?']],
    ['Sleep', ['How many hours do you usually sleep?', 'Do you ever take naps during the day?', 'What do you do if you can’t sleep?', 'Do you think people sleep less now than in the past?']],
    ['Mobile phones', ['How often do you use your phone?', 'What do you mainly use it for?', 'Could you live without your phone for a week?', 'Do you think children should have phones?']],
    ['Friends', ['How often do you meet your friends?', 'What do you usually do together?', 'Do you prefer having a few close friends or many friends?', 'Have you kept in touch with your school friends?']],
    ['Music', ['What kind of music do you like?', 'When do you usually listen to music?', 'Have you ever been to a concert?', 'Would you like to learn a musical instrument?']],
    ['Sport', ['Do you play any sports?', 'What sport is popular in your country?', 'Did you do sport at school?', 'Do you prefer watching or playing sport?']],
    ['Transport', ['How do you usually get to work or school?', 'Is public transport good where you live?', 'Do you like travelling by motorbike?', 'How could transport in your city be improved?']],
    ['Reading', ['Do you like reading?', 'What kind of books do you enjoy?', 'Do you prefer paper books or e-books?', 'Did you read a lot as a child?']],
    ['Films', ['How often do you watch films?', 'Do you prefer watching films at home or at the cinema?', 'What kind of films do you like?', 'Is there a film you have watched many times?']],
    ['Birthdays', ['How do you usually celebrate your birthday?', 'Do you think birthdays are important?', 'What was your best birthday?', 'Do people in your country give gifts on birthdays?']],
    ['Neighbours', ['Do you know your neighbours well?', 'How often do you talk to them?', 'Have your neighbours ever helped you?', 'What makes a good neighbour?']],
    ['Daily routine', ['What does a typical day look like for you?', 'Are you a morning person?', 'Is your routine different at the weekend?', 'Would you like to change anything in your routine?']],
    ['Clothes', ['What kind of clothes do you usually wear?', 'Do you wear different clothes at work or school?', 'Do you care about fashion?', 'Where do you usually buy clothes?']],
    ['Parks', ['Is there a park near your home?', 'How often do you go to parks?', 'What do people do in parks in your city?', 'Should cities have more parks?']],
    ['Photography', ['Do you like taking photos?', 'What do you usually take photos of?', 'Do you prefer taking photos with a phone or a camera?', 'Do you print your photos?']],
    ['Holidays', ['What do you usually do on holiday?', 'Do you prefer holidays in the mountains or at the beach?', 'Where did you go on your last holiday?', 'Do you like planning holidays?']],
    ['Food', ['What is your favourite food?', 'Do you prefer eating at home or in restaurants?', 'Is there any food you didn’t like as a child but like now?', 'What food is your hometown famous for?']],
    ['Internet', ['How much time do you spend online every day?', 'What websites do you visit most?', 'Do you think the internet is good for learning?', 'Could you live without the internet?']],
    ['Teachers', ['Do you remember your first teacher?', 'What makes a good teacher?', 'Would you like to be a teacher?', 'Did you have a favourite teacher at school?']],
    ['Colours', ['What is your favourite colour?', 'Are there colours you don’t like?', 'Do colours affect your mood?', 'What colours are popular in your country?']],
    ['Rain', ['Does it rain a lot where you live?', 'Do you like rainy days?', 'What do you do when it rains?', 'Has rain ever changed your plans?']],
    ['Languages', ['What languages can you speak?', 'Why are you learning English?', 'What is the most difficult part of learning English for you?', 'Would you like to learn another language?']],
    ['Plans for the future', ['What are you planning to do next year?', 'Do you usually make plans or decide at the last minute?', 'Where would you like to live in the future?', 'What job would you like to have in ten years?']]
  ];
  window.P2_MORE2 = [
    ['Describe a book you enjoyed reading.', ['what the book is', 'when you read it', 'what it is about', 'and explain why you enjoyed it']],
    ['Describe a time you were very busy.', ['when it was', 'what you had to do', 'how you managed', 'and explain how you felt']],
    ['Describe a gift you gave to someone.', ['what the gift was', 'who you gave it to', 'why you chose it', 'and explain how the person reacted']],
    ['Describe a teacher who influenced you.', ['who the teacher was', 'what subject he or she taught', 'what he or she was like', 'and explain how this teacher influenced you']],
    ['Describe a website or app you use often.', ['what it is', 'how you found it', 'what you use it for', 'and explain why you like it']],
    ['Describe a festival that is important in your country.', ['what the festival is', 'when it happens', 'what people do', 'and explain why it is important']],
    ['Describe a time you made a mistake.', ['what the mistake was', 'when it happened', 'what you did to fix it', 'and explain what you learned']],
    ['Describe a goal you want to achieve.', ['what the goal is', 'why you want to achieve it', 'what you are doing to reach it', 'and explain how you will feel when you achieve it']],
    ['Describe a place in your city where people relax.', ['where it is', 'what it looks like', 'what people do there', 'and explain why it is a good place to relax']],
    ['Describe a meal you remember well.', ['what you ate', 'where and when you had it', 'who you were with', 'and explain why you remember it']],
    ['Describe a journey you would like to take.', ['where you would go', 'how you would travel', 'who you would go with', 'and explain why you want to take this journey']],
    ['Describe a piece of advice you received.', ['who gave you the advice', 'what the advice was', 'whether you followed it', 'and explain how it helped you']],
    ['Describe a time you learned something new from the internet.', ['what you learned', 'when you learned it', 'how you found it', 'and explain why it was useful']],
    ['Describe a family member you spend a lot of time with.', ['who this person is', 'what you do together', 'how often you see each other', 'and explain why you enjoy spending time with them']],
    ['Describe an old building you have visited.', ['where it is', 'what it looks like', 'what it is used for now', 'and explain what you thought of it']],
    ['Describe a time you waited for something.', ['what you were waiting for', 'how long you waited', 'what you did while waiting', 'and explain how you felt']],
    ['Describe a sport you would like to try.', ['what the sport is', 'where you could do it', 'what you would need', 'and explain why you want to try it']],
    ['Describe a time you helped a stranger.', ['who the person was', 'what the problem was', 'how you helped', 'and explain how you felt afterwards']],
    ['Describe a TV programme you like.', ['what it is', 'what it is about', 'when you watch it', 'and explain why you like it']],
    ['Describe a time you had to make a difficult choice.', ['what the choice was', 'what the options were', 'what you decided', 'and explain why it was difficult']],
    ['Describe a successful person you know.', ['who the person is', 'what he or she does', 'how he or she became successful', 'and explain what you think of this person']],
    ['Describe a time you were late.', ['when it happened', 'why you were late', 'what happened as a result', 'and explain how you felt']],
    ['Describe a skill you would like to learn.', ['what the skill is', 'how you would learn it', 'how long it might take', 'and explain why you want to learn it']],
    ['Describe a crowded place you have been to.', ['where it was', 'when you went there', 'why it was crowded', 'and explain how you felt there']]
  ];
  window.P3_MORE = [
    ['Technology', ['How has technology changed the way people communicate?', 'Are there any disadvantages of relying on technology?', 'Should children learn to code at school?', 'Will people still need to learn foreign languages in the future?']],
    ['Environment', ['What can individuals do to protect the environment?', 'Should governments make recycling compulsory?', 'Why do some people not care about environmental problems?', 'Is climate change mainly the responsibility of rich countries?']],
    ['Health', ['Why do some people find it hard to live a healthy lifestyle?', 'Should junk food be taxed?', 'Is mental health as important as physical health?', 'How can workplaces help employees stay healthy?']],
    ['Cities', ['What are the biggest problems in big cities today?', 'Why do young people move to cities?', 'How can cities become more pleasant to live in?', 'Will people live in smaller towns in the future?']],
    ['Media', ['Do people trust news less than in the past?', 'Should social media companies be responsible for fake news?', 'How do advertisements influence young people?', 'Is it important to read news every day?']],
    ['Family', ['How have families changed in your country?', 'Should grandparents help to raise children?', 'Is it better to have a big or small family?', 'What can parents learn from their children?']],
    ['Travel', ['Why do people like to travel abroad?', 'What are the negative effects of tourism?', 'Is it better to travel alone or in a group?', 'How will travel change in the future?']],
    ['Success', ['What does success mean to most people?', 'Is money the best measure of success?', 'Are successful people always happy?', 'Should schools teach children how to deal with failure?']],
    ['Culture', ['Why is it important to keep traditional culture?', 'How does globalisation affect local culture?', 'Should the government fund arts and museums?', 'Do young people still care about traditions?']],
    ['Shopping', ['Why do people buy things they do not need?', 'How has online shopping changed cities?', 'Is it better to buy cheap or expensive products?', 'Should children receive pocket money?']]
  ];
})();
