const UNITS2 = [
{
  id:"u4", icon:"🏘️", title:"Unit 4 – My Community",
  ar:"الوحدة الرابعة: مجتمعي",
  blurb:"Neighbours, places and prepositions of time",
  vocab:[
    {w:"community", m:"the people who live in the same area"},
    {w:"neighbours", m:"the people who live near you"},
    {w:"volunteer", m:"someone who helps for free"},
    {w:"library", m:"a place full of books to read"},
    {w:"market", m:"a place where people buy and sell"},
    {w:"respect", m:"to be polite and kind to others"},
    {w:"safe", m:"protected from danger"},
    {w:"clean", m:"not dirty"},
    {w:"road", m:"the way cars travel on"},
    {w:"helpful", m:"happy to help other people"},
    {w:"together", m:"with each other"},
    {w:"care", m:"to look after someone or something"}
  ],
  rules:[
    {t:"in", b:"Use <b>in</b> with seasons, months, years and parts of the day.", eg:"<em>in</em> summer, <em>in</em> March, <em>in</em> 2019, <em>in</em> the morning."},
    {t:"on", b:"Use <b>on</b> with days and dates.", eg:"<em>on</em> Friday, <em>on</em> 3rd May, <em>on</em> my birthday."},
    {t:"at", b:"Use <b>at</b> with clock times, night and noon.", eg:"<em>at</em> 7 o'clock, <em>at</em> night, <em>at</em> noon."},
    {t:"Remember", b:"We say <b>in the morning</b> but <b>at night</b>.", eg:"I read <em>in the evening</em>. I sleep <em>at night</em>."}
  ],
  quiz:[
    {type:"mcq", q:"I go to school ______ 7 o'clock.", opts:["in","on","at","for"], a:2, why:"Clock times take at."},
    {type:"mcq", q:"My birthday is ______ March.", opts:["in","on","at","by"], a:0, why:"Months take in."},
    {type:"mcq", q:"We play football ______ Friday.", opts:["in","on","at","to"], a:1, why:"Days take on."},
    {type:"mcq", q:"People who live near you are your ______.", opts:["neighbours","patients","ingredients","heroes"], a:0, why:"Neighbours live near your home."},
    {type:"type", q:"The class starts ______ the morning. (in / on / at)", a:["in"], why:"Parts of the day take in."},
    {type:"type", q:"We have a test ______ 3rd May. (in / on / at)", a:["on"], why:"Dates take on."},
    {type:"type", q:"I sleep ______ night. (in / on / at)", a:["at"], why:"At night is the fixed expression."},
    {type:"order", q:"Put the words in the correct order.", words:["We","should","keep","our","community","clean","and","safe"], a:"We should keep our community clean and safe", why:"should + base verb."}
  ]
},
{
  id:"u5", icon:"🌍", title:"Unit 5 – Our World, Our Resources",
  ar:"الوحدة الخامسة: عالمنا ومواردنا",
  blurb:"Treasures of Egypt and comparatives",
  vocab:[
    {w:"natural resources", m:"things we get from nature and use"},
    {w:"minerals", m:"natural substances found in the earth"},
    {w:"fuel", m:"something we burn to make energy"},
    {w:"electricity", m:"power that lights our homes"},
    {w:"provide", m:"to give what is needed"},
    {w:"contain", m:"to have something inside"},
    {w:"waste", m:"to use something badly"},
    {w:"wisely", m:"in a clever, careful way"},
    {w:"fertile", m:"good land for growing plants"},
    {w:"underground", m:"under the ground"},
    {w:"iron", m:"a strong metal used for cars and ships"},
    {w:"oil", m:"a natural resource used to make fuel"}
  ],
  rules:[
    {t:"Comparatives – short adjectives", b:"Add <b>-er</b> + <b>than</b>.", eg:"The lion is <em>stronger than</em> the fox. Gold is <em>cheaper than</em> diamond."},
    {t:"Comparatives – long adjectives", b:"Use <b>more</b> + adjective + <b>than</b>.", eg:"The movie was <em>more exciting than</em> I expected."},
    {t:"Irregular", b:"good → better, bad → worse, far → farther.", eg:"Exercising is <em>better than</em> watching TV."},
    {t:"Superlatives", b:"the + <b>-est</b> or <b>the most</b>.", eg:"The Nile is <em>the longest</em> river in Egypt."}
  ],
  quiz:[
    {type:"mcq", q:"The lion is ______ than the fox.", opts:["the strongest","strongest","strong","stronger"], a:3, why:"Comparative of strong = stronger + than."},
    {type:"mcq", q:"The movie was ______ than I expected.", opts:["more exciting","most exciting","exciting","excited"], a:0, why:"Long adjective: more exciting than."},
    {type:"mcq", q:"The sun provides ______ which is essential for plants.", opts:["gold","sunlight","water","soil"], a:1, why:"Plants need sunlight to grow."},
    {type:"mcq", q:"______ are natural substances found in the earth.", opts:["Winds","Minerals","Sunlight","Waves"], a:1, why:"Minerals come from the earth."},
    {type:"type", q:"Gold is ______ than diamond. (cheap)", a:["cheaper"], why:"Short adjective: cheap + er."},
    {type:"type", q:"Exercising is ______ than watching TV. (good)", a:["better"], why:"Good is irregular: better."},
    {type:"type", q:"We must use natural resources ______. (wise – adverb)", a:["wisely"], why:"Adverb of wise is wisely."},
    {type:"order", q:"Put the words in the correct order.", words:["The","Nile","is","the","most","important","water","resource","in","Egypt"], a:"The Nile is the most important water resource in Egypt", why:"the most + long adjective."}
  ]
},
{
  id:"u6", icon:"📖", title:"Unit 6 – The Story",
  ar:"الوحدة السادسة: القصة",
  blurb:"Story parts, past tense and describing people",
  vocab:[
    {w:"character", m:"the person in a story"},
    {w:"setting", m:"where and when a story happens"},
    {w:"problem", m:"the trouble in the story"},
    {w:"solution", m:"how the problem is fixed"},
    {w:"brave", m:"not afraid of danger"},
    {w:"clever", m:"quick at learning and thinking"},
    {w:"finally", m:"at the end"},
    {w:"suddenly", m:"quickly and without warning"},
    {w:"adventure", m:"an exciting journey"},
    {w:"moral", m:"the lesson a story teaches"},
    {w:"kind", m:"good and caring to others"},
    {w:"lazy", m:"not wanting to work"}
  ],
  rules:[
    {t:"Parts of a story", b:"Characters, setting, problem, events, solution, and the moral.", eg:"<em>Setting</em>: a small village near the Nile."},
    {t:"Telling a story", b:"Use the past simple and linking words.", eg:"<em>First</em> he walked to the river. <em>Then</em> he saw a boat. <em>Finally</em> he came home."},
    {t:"Describing people", b:"Use adjectives: brave, clever, kind, lazy, funny.", eg:"The giant was very <em>kind</em>."},
    {t:"Comparatives in stories", b:"Compare characters with -er / more ... than.", eg:"The young boy was <em>braver than</em> the giant."}
  ],
  quiz:[
    {type:"mcq", q:"The person in a story is called the ______.", opts:["setting","character","problem","moral"], a:1, why:"The character is the person in the story."},
    {type:"mcq", q:"Where and when a story happens is the ______.", opts:["solution","setting","moral","adventure"], a:1, why:"Setting = place and time."},
    {type:"mcq", q:"The lesson a story teaches is the ______.", opts:["moral","problem","character","ending"], a:0, why:"The moral is the lesson."},
    {type:"type", q:"This is the ______ story I have ever read. (good – superlative)", a:["best"], why:"Good → better → the best."},
    {type:"type", q:"She is the ______ girl in the class. (clever)", a:["cleverest","most clever"], why:"Short adjective: the cleverest."},
    {type:"type", q:"He ______ (walk) to the river and looked for a boat. (past)", a:["walked"], why:"Regular past: walk + ed."},
    {type:"order", q:"Put the words in the correct order.", words:["Finally",",","the","brave","boy","saved","the","village"], a:"Finally, the brave boy saved the village", why:"Finally + comma + the rest."}
  ]
}
];

const LISTENING = [
{
  id:"l1", icon:"🎧", title:"Listening 1 – Koshari Day",
  intro:"Listen, then choose True or False.",
  script:"Koshari is a very popular Egyptian meal. It is made of rice, pasta and lentils, and it has tomato sauce on top. On Friday, my family makes a big pot of koshari and my grandmother brings fresh bread. We eat together in the garden and my little sister always asks for more. I think koshari is the most delicious food in the world.",
  items:[
    {q:"Koshari is made of rice, pasta and lentils.", a:true},
    {q:"The family eats koshari in the kitchen.", a:false, why:"They eat together in the garden."},
    {q:"Grandmother brings fresh bread.", a:true},
    {q:"The speaker's sister does not like koshari.", a:false, why:"She always asks for more."}
  ]
},
{
  id:"l2", icon:"🎧", title:"Listening 2 – A Stormy Night",
  intro:"Listen, then choose True or False.",
  script:"Last winter, there was a big storm in our town. The wind was very strong and the rain was heavy. Our street flooded, so we could not go out. My father lit a candle and my mother made hot tea. In the morning, the water went away and our neighbours helped us clean the street. Everyone worked together and it was safe again.",
  items:[
    {q:"The storm happened last winter.", a:true},
    {q:"The street was dry all night.", a:false, why:"The street flooded."},
    {q:"The family had tea at night.", a:true},
    {q:"The neighbours helped clean the street.", a:true}
  ]
},
{
  id:"l3", icon:"🎧", title:"Listening 3 – Healthcare Heroes",
  intro:"Listen, then choose True or False.",
  script:"Doctors and nurses work very hard in our hospital. Doctors use their knowledge to check patients, and nurses give them care and support all day and all night. Paramedics arrive quickly in emergencies and take people safely to hospital. Pharmacists give us the medicine we need. These people are real heroes in our community, and we must thank them.",
  items:[
    {q:"Nurses give patients care and support.", a:true},
    {q:"Paramedics arrive slowly in emergencies.", a:false, why:"They respond quickly."},
    {q:"Pharmacists give us medicine.", a:true},
    {q:"The speaker says we must thank these people.", a:true}
  ]
}
];

const WRITING = [
{
  id:"w1", icon:"✍️", title:"My favourite food",
  task:"Write a paragraph of 40 words about your favourite food. What is it? What is in it? When do you eat it? Why do you like it?",
  hints:["favourite food","ingredients","when","why I like it"],
  model:"My favourite food is koshari. It is made of rice, pasta and lentils with hot tomato sauce. My mother cooks it every Friday and the whole family eats together. It is delicious and it is not expensive. I love koshari because it is the taste of home."
},
{
  id:"w2", icon:"✍️", title:"A healthy day",
  task:"Write a paragraph of 40 words about a healthy day. What do you eat? What do you do? How do you feel?",
  hints:["breakfast","fruit and vegetables","exercise","feel"],
  model:"Every day I try to live in a healthy way. For breakfast I eat an egg and some fruit, and I drink a glass of milk. I play football with my friends in the afternoon. I never eat too many sweets. I feel strong and happy when I am healthy."
},
{
  id:"w3", icon:"✍️", title:"A stormy day",
  task:"Write a paragraph of 40 words about a stormy day. Where were you? What happened? What did you do?",
  hints:["last winter","strong wind","stayed at home","after the storm"],
  model:"Last winter there was a terrible storm in my town. The wind was very strong and the rain was heavy. The street flooded, so we stayed at home and drank hot tea. In the morning the water went away and everyone helped to clean the street."
},
{
  id:"w4", icon:"✍️", title:"My community",
  task:"Write a paragraph of 40 words about your community. Where do you live? Who are your neighbours? How can you help?",
  hints:["where I live","neighbours","places","how we help"],
  model:"I live in a busy street in Cairo. My neighbours are friendly and we always help each other. There is a market, a library and a small hospital near my home. We keep our street clean and we are polite to everyone. I love my community."
},
{
  id:"w5", icon:"✍️", title:"Treasures of Egypt",
  task:"Write a paragraph of 40 words about the treasures of Egypt. What are they? Why are they important? How can we keep them safe?",
  hints:["the Nile","minerals and gold","important for Egypt","keep them safe"],
  model:"Egypt has wonderful treasures. The Nile gives us water and fertile land, and the desert has gold, iron and other minerals. These natural resources are important for our country. We must use them wisely and never waste them, so they stay for the future."
}
];

const REVIEW = [
  {type:"mcq", q:"He ______ reads a book before bed. He loves stories.", opts:["never","always","don't","not"], a:1, why:"He loves stories, so he always reads."},
  {type:"mcq", q:"There isn't ______ milk in the fridge.", opts:["some","any","a","many"], a:1, why:"Negative sentence: any."},
  {type:"mcq", q:"We visited my uncle ______ 2019.", opts:["on","at","in","to"], a:2, why:"Years take in."},
  {type:"mcq", q:"A ______ is a long time with no rain.", opts:["flood","drought","pond","wave"], a:1, why:"Drought means no rain for a long time."},
  {type:"mcq", q:"This book is ______ than that one.", opts:["interesting","more interesting","most interesting","the interesting"], a:1, why:"Long adjective: more interesting than."},
  {type:"type", q:"She ______ (not / like) fish. (past simple)", a:["didn't like","did not like","didnt like"], why:"didn't + base verb."},
  {type:"type", q:"My father ______ (build) a small boat last year.", a:["built"], why:"Build is irregular: built."},
  {type:"type", q:"There ______ some apples on the table. (is / are)", a:["are"], why:"Apples is plural: there are."},
  {type:"type", q:"The Nile is the ______ river in Egypt. (long)", a:["longest"], why:"Superlative of long: the longest."},
  {type:"type", q:"He ______ (study) English every evening. (present simple)", a:["studies"], why:"Study → studies with he."}
];
