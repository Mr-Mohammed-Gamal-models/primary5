/* English Revision – 5th Primary – First Term | Mr. Mohammed Gamal */
const UNITS = [
{
  id:"u1", icon:"🍛", title:"Unit 1 – Food, Nature and Culture",
  ar:"الوحدة الأولى: الطعام والطبيعة والثقافة",
  blurb:"Koshari, animals and the present simple",
  vocab:[
    {w:"koshari", m:"a famous Egyptian dish of rice, pasta and lentils"},
    {w:"lentils", m:"small round seeds we cook and eat"},
    {w:"ingredients", m:"the things we use to cook a dish"},
    {w:"popular", m:"liked by many people"},
    {w:"delicious", m:"very tasty"},
    {w:"selfish", m:"thinks only about himself"},
    {w:"kind", m:"nice and caring to other people"},
    {w:"helpful", m:"happy to help others"},
    {w:"hunt", m:"to look for and catch animals"},
    {w:"survive", m:"to stay alive"},
    {w:"protect", m:"to keep someone or something safe"},
    {w:"creature", m:"a living animal"}
  ],
  rules:[
    {t:"Present simple", b:"Add <b>-s</b> with he, she and it.", eg:"He <em>plays</em> football. She <em>eats</em> koshari."},
    {t:"Negatives", b:"Use <b>don't / doesn't</b> + the base verb.", eg:"He <em>doesn't play</em> video games."},
    {t:"Questions", b:"Use <b>Do / Does</b> before the subject.", eg:"<em>Does</em> she like koshari?"},
    {t:"Adverbs of frequency", b:"always, usually, often, sometimes, never. They come <b>before</b> the main verb.", eg:"He <em>always</em> reads books. He is <em>never</em> late."}
  ],
  quiz:[
    {type:"mcq", q:"He ______ plays video games. He prefers reading books.", opts:["always","never","often","usually"], a:1, why:"\"Never\" means not at all, and he prefers books."},
    {type:"mcq", q:"It's important to ______ for your pets every day.", opts:["ignore","care","wait","play"], a:1, why:"We care for pets: we feed them and keep them safe."},
    {type:"mcq", q:"A ______ person only thinks about himself.", opts:["kind","selfish","helpful","friendly"], a:1, why:"Selfish means thinking only about yourself."},
    {type:"type", q:"Rice, pasta and ______ are mixed to make Koshari.", a:["lentils"], why:"Lentils is the missing ingredient."},
    {type:"type", q:"My brother ______ (like) koshari very much.", a:["likes"], why:"He / she / it takes -s: likes."},
    {type:"type", q:"She ______ (not / eat) fish. She doesn't like it.", a:["doesn't eat","does not eat","doesnt eat"], why:"Negative with she: doesn't + eat."},
    {type:"order", q:"Put the words in the correct order.", words:["We","must","protect","the","Nile","and","its","creatures"], a:"We must protect the Nile and its creatures", why:"We + must + verb + object."}
  ]
},
{
  id:"u2", icon:"💪", title:"Unit 2 – My Healthy Body",
  ar:"الوحدة الثانية: جسمي الصحي",
  blurb:"Healthcare heroes, a / an, some / any",
  vocab:[
    {w:"healthcare", m:"looking after people's health"},
    {w:"heroes", m:"people we admire for their brave or great work"},
    {w:"patients", m:"people who are ill and get medical help"},
    {w:"nurses", m:"they care for patients in hospital"},
    {w:"paramedics", m:"they help people in emergencies"},
    {w:"pharmacists", m:"they give us medicine"},
    {w:"emergencies", m:"sudden dangerous situations"},
    {w:"respond", m:"to act quickly when something happens"},
    {w:"support", m:"to help and encourage someone"},
    {w:"knowledge", m:"the things a person knows"},
    {w:"medicine", m:"something you take when you are ill"},
    {w:"healthy", m:"strong and well"}
  ],
  rules:[
    {t:"a / an", b:"Use <b>a</b> before a consonant sound and <b>an</b> before a vowel sound.", eg:"<em>a</em> banana, <em>an</em> egg, <em>an</em> apple."},
    {t:"some / any", b:"Use <b>some</b> in positive sentences and <b>any</b> in negatives and questions.", eg:"I have <em>some</em> water. Are there <em>any</em> sweets?"},
    {t:"Countable / uncountable", b:"Countable: one apple, two apples. Uncountable: water, milk, sugar (no plural).", eg:"There are <em>some apples</em>. There is <em>some water</em>."},
    {t:"How much / How many", b:"<b>How many</b> + countable. <b>How much</b> + uncountable.", eg:"<em>How many</em> apples? <em>How much</em> sugar?"}
  ],
  quiz:[
    {type:"mcq", q:"She eats ______ egg in the morning.", opts:["a","an","some","any"], a:1, why:"Egg starts with a vowel sound, so we use an."},
    {type:"mcq", q:"I eat ______ banana every day.", opts:["a","an","any","much"], a:0, why:"Banana starts with a consonant sound: a banana."},
    {type:"mcq", q:"Are there ______ sweets in the store?", opts:["some","any","much","a"], a:1, why:"In questions we use any."},
    {type:"mcq", q:"Doctors use their ______ to check patients.", opts:["knowledge","heroes","emergencies","support"], a:0, why:"Knowledge is what doctors know."},
    {type:"type", q:"There is ______ water in the bottle. (some / any)", a:["some"], why:"Positive sentence, uncountable noun: some water."},
    {type:"type", q:"______ apples do you need? (How much / How many)", a:["how many"], why:"Apples are countable, so how many."},
    {type:"type", q:"Paramedics respond quickly in ______. (emergency – plural)", a:["emergencies"], why:"Plural of emergency is emergencies."},
    {type:"order", q:"Put the words in the correct order.", words:["Nurses","work","around","the","clock","to","help","patients"], a:"Nurses work around the clock to help patients", why:"Around the clock means all day and all night."}
  ]
},
{
  id:"u3", icon:"🌪️", title:"Unit 3 – When Nature Changes",
  ar:"الوحدة الثالثة: عندما تتغير الطبيعة",
  blurb:"Storms, floods and the past simple",
  vocab:[
    {w:"sandstorm", m:"a strong wind that carries sand and dust"},
    {w:"flood", m:"water covering dry land"},
    {w:"drought", m:"a long time with no rain"},
    {w:"heat wave", m:"very hot weather for many days"},
    {w:"pond", m:"an area of water, smaller than a lake"},
    {w:"well", m:"a deep hole dug to find water"},
    {w:"flies", m:"small insects with two thin wings"},
    {w:"leap", m:"to jump high and far in one movement"},
    {w:"safely", m:"protected from danger"},
    {w:"prevent", m:"to stop something before it happens"},
    {w:"survive", m:"to stay alive in a hard situation"},
    {w:"splash", m:"to make water fly about"}
  ],
  rules:[
    {t:"Past simple – regular", b:"Add <b>-ed</b>: play → played, splash → splashed, prevent → prevented.", eg:"The children <em>played</em> outside yesterday."},
    {t:"Past simple – irregular", b:"Some verbs change: hear → heard, catch → caught, build → built, dig → dug, leap → leapt, shine → shone.", eg:"He <em>caught</em> a fish."},
    {t:"was / were", b:"Use <b>was</b> with I, he, she, it and <b>were</b> with we, you, they.", eg:"There <em>was</em> a heavy storm last night."},
    {t:"Questions and negatives", b:"Use <b>Did</b> / <b>didn't</b> + base verb.", eg:"<em>Did</em> they win the game? She <em>didn't go</em> to school."},
    {t:"Time phrases", b:"yesterday, last week, two hours ago, in 2019.", eg:"We visited Aswan <em>last year</em>."}
  ],
  quiz:[
    {type:"mcq", q:"My sister didn't ______ to the bakery shop yesterday.", opts:["went","go","goes","going"], a:1, why:"After didn't we use the base verb: didn't go."},
    {type:"mcq", q:"______ they win the game last week?", opts:["Do","Did","Was","Were"], a:1, why:"Past simple question with a main verb: Did they win?"},
    {type:"mcq", q:"A ______ is a severe wind that carries sand and dust through the air.", opts:["sandstorm","pond","well","flood"], a:0, why:"Sand + storm = sandstorm."},
    {type:"mcq", q:"A ______ is an area of water, usually smaller than a lake.", opts:["well","pond","drought","wave"], a:1, why:"A pond is smaller than a lake."},
    {type:"type", q:"There ______ a heavy storm last night. (was / were)", a:["was"], why:"A storm is singular: there was."},
    {type:"type", q:"He ______ (catch) a big fish yesterday.", a:["caught"], why:"Catch is irregular: catch → caught."},
    {type:"type", q:"The children ______ (play) outside two hours ago.", a:["played"], why:"Regular verb: play + ed."},
    {type:"order", q:"Put the words in the correct order.", words:["A","wildfire","burns","through","forests","and","homes"], a:"A wildfire burns through forests and homes", why:"Subject + verb + the rest."}
  ]
}
];
