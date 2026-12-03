/* Content data for the site navigation and the character index.
   Kept separate from app.js so content can be edited without touching behaviour. */

window.SITE_SECTIONS = [
  ["start","Start"],
  ["arrival","Arrival"],
  ["lessons","Lessons"],
  ["characters","Characters"],
  ["phrases","Phrases"],
  ["culture","Culture"],
  ["resources","Resources"],
  ["credits","Credits"],
  ["blog","Blog"]
];

/* Forty high-frequency characters, drawn from the beginner end of the
   Ministry of Education's TBCL Level 1 grading. Traditional forms.
   Each entry is [character, meaning, bopomofo, pinyin]. They appear in the character
   index as "Core", alongside every word from the lessons. 們 and 麼 are given
   the neutral tone they carry in 我們 and 什麼. */
window.SITE_CHARACTERS = [
  ["我","I, me","ㄨㄛˇ","wǒ"],        ["你","you","ㄋㄧˇ","nǐ"],           ["他","he, him","ㄊㄚ","tā"],       ["們","plural marker","˙ㄇㄣ","men"],
  ["好","good","ㄏㄠˇ","hǎo"],         ["是","to be","ㄕˋ","shì"],           ["不","not","ㄅㄨˋ","bù"],          ["有","to have","ㄧㄡˇ","yǒu"],
  ["人","person","ㄖㄣˊ","rén"],       ["這","this","ㄓㄜˋ","zhè"],          ["那","that","ㄋㄚˋ","nà"],         ["個","measure word","ㄍㄜˋ","gè"],
  ["什","what (什麼)","ㄕㄣˊ","shén"],   ["麼","what (什麼)","˙ㄇㄜ","me"],   ["請","please","ㄑㄧㄥˇ","qǐng"],     ["問","to ask","ㄨㄣˋ","wèn"],
  ["謝","to thank","ㄒㄧㄝˋ","xiè"],   ["對","correct","ㄉㄨㄟˋ","duì"],     ["可","can, may","ㄎㄜˇ","kě"],     ["以","with, by","ㄧˇ","yǐ"],
  ["要","to want","ㄧㄠˋ","yào"],      ["吃","to eat","ㄔ","chī"],           ["喝","to drink","ㄏㄜ","hē"],      ["去","to go","ㄑㄩˋ","qù"],
  ["來","to come","ㄌㄞˊ","lái"],      ["看","to look","ㄎㄢˋ","kàn"],       ["買","to buy","ㄇㄞˇ","mǎi"],       ["多","many, much","ㄉㄨㄛ","duō"],
  ["少","few, little","ㄕㄠˇ","shǎo"],  ["錢","money","ㄑㄧㄢˊ","qián"],       ["水","water","ㄕㄨㄟˇ","shuǐ"],      ["飯","rice, a meal","ㄈㄢˋ","fàn"],
  ["車","vehicle","ㄔㄜ","chē"],       ["站","station","ㄓㄢˋ","zhàn"],       ["大","big","ㄉㄚˋ","dà"],          ["小","small","ㄒㄧㄠˇ","xiǎo"],
  ["學","to study","ㄒㄩㄝˊ","xué"],   ["家","home, family","ㄐㄧㄚ","jiā"], ["天","day, sky","ㄊㄧㄢ","tiān"],   ["時","time","ㄕˊ","shí"]
];

/* Culture → Unspoken rules. The rules and their titles are the author's
   (from "Taiwan Unspoken Rules — Icon Set"). One card per rule, each built
   around one word with zh, zy, py and en; the words also appear in the
   character index under "Culture".
   Images: assets/images/rules/<slug>.jpg (or .webp, .png, .svg). Photos
   fill the top of the card; `pos` sets which part stays in view when it is
   cropped (CSS object-position). Without a file the card shows the word.
   PLACEHOLDERS: the five current photos (mrt-no-eating, priority-seats,
   stand-right, chopsticks, trash) are stand-ins until the author's own
   photos replace them; replace the file, keep the name. */
window.SITE_RULES = [
  { slug: "shoes-off", title: "Shoes Off at the Door",
    zh: "拖鞋", zy: "ㄊㄨㄛ ㄒㄧㄝˊ", py: "tuōxié", en: "slippers",
    body: "Take your shoes off before you step into a home, and in some dorms and clinics too. A row of shoes by the door is your cue. You'll usually be given slippers, with a separate pair for the bathroom that stays in the bathroom." },
  { slug: "mrt-no-eating", pos: "50% 0%", title: "Nothing in Your Mouth on the MRT",
    zh: "禁止飲食", zy: "ㄐㄧㄣˋ ㄓˇ ㄧㄣˇ ㄕˊ", py: "jìnzhǐ yǐnshí", en: "no eating or drinking",
    body: "Once you pass the ticket gates, no food, no drinks, not even water or chewing gum. The yellow line on the station floor marks where the rule starts. It's enforced, and the fine is NT$1,500 to NT$7,500." },
  { slug: "priority-seats", title: "Don't Sit in the Dark Blue Seats",
    zh: "博愛座", zy: "ㄅㄛˊ ㄞˋ ㄗㄨㄛˋ", py: "bó'ài zuò", en: "priority seat",
    body: "The dark-blue seats on the MRT and buses are for older people, pregnant passengers, people with disabilities and parents with small children. Many people leave them empty even in a packed carriage. A young, healthy person sitting in one draws looks." },
  { slug: "stand-right", pos: "100% 50%", title: "Stand Right, Walk Left",
    zh: "手扶梯", zy: "ㄕㄡˇ ㄈㄨˊ ㄊㄧ", py: "shǒufútī", en: "escalator",
    body: "In Taipei, people stand on the right of the escalator and leave the left clear for anyone in a hurry. Stopping on the left at rush hour is noticed. Taipei Metro officially asks everyone to stand still and hold the handrail, but the habit holds." },
  { slug: "no-tipping", title: "No Tipping",
    zh: "服務費", zy: "ㄈㄨˊ ㄨˋ ㄈㄟˋ", py: "fúwùfèi", en: "service charge",
    body: "Tips aren't expected in restaurants, taxis or salons, and leaving one can confuse people. Sit-down restaurants often add a 10% service charge to the bill instead. Pay the amount shown and say thank you." },
  { slug: "chopsticks", title: "Chopsticks Never Stand Upright",
    zh: "筷子", zy: "ㄎㄨㄞˋ ˙ㄗ", py: "kuàizi", en: "chopsticks",
    body: "Chopsticks stuck upright in a bowl of rice look like the incense offered to the dead. Lay them across the bowl or on a rest. Don't point them at people, tap the bowl with them, or pass food from your chopsticks to someone else's." },
  { slug: "right-of-way", title: "Nobody Has Right of Way",
    zh: "機車", zy: "ㄐㄧ ㄔㄜ", py: "jīchē", en: "scooter",
    body: "A green light doesn't mean the road is clear. Scooters and cars turn into crossings while people are walking, and scooters ride on pavements and come out of alleys without warning. Look both ways at every crossing, every time." },
  { slug: "trash", title: "Trash Is Your Problem",
    zh: "垃圾車", zy: "ㄌㄜˋ ㄙㄜˋ ㄔㄜ", py: "lèsè chē", en: "garbage truck",
    body: "There are very few public bins, so carry your rubbish home. Household rubbish goes straight into the garbage truck, which comes at set times playing music. Separate your recycling and food waste before it arrives. Find your street's times in your first week." },
  { slug: "criticize-in-private", title: "Criticize in Private",
    zh: "面子", zy: "ㄇㄧㄢˋ ˙ㄗ", py: "miànzi", en: "face, standing",
    body: "Correcting or contradicting someone in front of others makes them lose face, and you lose some too. Raise a problem one-to-one and let people back out of a mistake quietly. Praise people in public; keep criticism private." },
  { slug: "age-first", title: "Age Goes First",
    zh: "長輩", zy: "ㄓㄤˇ ㄅㄟˋ", py: "zhǎngbèi", en: "elders",
    body: "Older people are greeted first, served first and start eating first. Offer them your seat, let them through doors before you, and toast them before anyone else. Seniority counts among students too: your 學長 and 學姊 (older students) expect a little deference." },
  { slug: "no-outright", title: "“No” Is Rarely Said Outright",
    zh: "不方便", zy: "ㄅㄨˋ ㄈㄤ ㄅㄧㄢˋ", py: "bù fāngbiàn", en: "inconvenient",
    body: "“That's a bit inconvenient”, “let me think about it” or a pause that trails off usually means no. Take the hint and don't ask why. When you need to say no, soften it the same way instead of a flat 不要." }
];
