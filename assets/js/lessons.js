/* Lesson content. Edit lessons here without touching lessons-app.js.

   Every Chinese item has:
     zh     traditional characters
     py     Hanyu Pinyin
     zy     zhuyin (bopomofo)
     en     English
     audio  optional path to a recording, e.g. "assets/audio/l1/nihao.mp3".
            If it is missing, or the file fails to load, the browser's own
            Mandarin voice reads the characters instead.

   Pronunciation follows Taiwan standard usage (for example 認識 rènshì,
   亞 yǎ). Have a native speaker review new lessons before publishing. */

/* Traditional → simplified, for the switch in the Lessons toolbar.
   Lessons are written in traditional characters, which Taiwan uses.
   Only characters whose simplified form differs need an entry. When a new
   lesson uses a character that differs, add the pair here, or it will show
   in its traditional form in simplified mode. */
window.SITE_SIMPLIFIED = {
  "亞":"亚", "來":"来", "個":"个", "內":"内", "兩":"两", "員":"员", "問":"问", "嗎":"吗", "嚨":"咙", "國":"国",
  "塊":"块", "學":"学", "對":"对", "師":"师", "帶":"带", "廁":"厕", "後":"后", "掛":"挂", "換":"换", "時":"时",
  "條":"条", "樣":"样", "檯":"台", "櫃":"柜", "歡":"欢", "氣":"气", "沒":"没", "漢":"汉", "漿":"浆", "灣":"湾",
  "無":"无", "煩":"烦", "熱":"热", "燈":"灯", "燒":"烧", "當":"当", "發":"发", "糰":"团", "紅":"红", "紹":"绍",
  "綠":"绿", "線":"线", "臨":"临", "臺":"台", "興":"兴", "蔔":"卜", "藍":"蓝", "藥":"药", "蘿":"萝", "號":"号",
  "裡":"里", "計":"计", "診":"诊", "認":"认", "請":"请", "謝":"谢", "識":"识", "護":"护", "貴":"贵", "賓":"宾",
  "車":"车", "載":"载", "轉":"转", "這":"这", "遊":"游", "運":"运", "過":"过", "遠":"远", "還":"还", "邊":"边",
  "醫":"医", "錢":"钱", "鐘":"钟", "鐵":"铁", "門":"门", "開":"开", "間":"间", "闆":"板", "韓":"韩", "頭":"头",
  "飯":"饭", "飲":"饮", "餅":"饼", "馬":"马", "麵":"面", "麼":"么", "點":"点", "齒":"齿"
};

window.SITE_LESSONS = [
  {
    id: "intro",
    n: 1,
    title: "Introducing yourself",
    zhTitle: "自我介紹",
    minutes: 10,
    ready: true,
    scene: "First week, international student orientation. A Taiwanese student sits down next to you.",
    cando: [
      "Greet someone and give my name",
      "Ask someone their name",
      "Say where I am from, and ask where someone else is from",
      "Ask a yes-or-no question with 嗎",
      "Turn a question back with 你呢？"
    ],
    speakers: { A: "Jiahui (林佳慧)", B: "You (Anna)" },
    dialogue: [
      { who: "A", zh: "你好！我叫林佳慧。你叫什麼名字？", py: "Nǐ hǎo! Wǒ jiào Lín Jiāhuì. Nǐ jiào shénme míngzi?", zy: "ㄋㄧˇ ㄏㄠˇ！ㄨㄛˇ ㄐㄧㄠˋ ㄌㄧㄣˊ ㄐㄧㄚ ㄏㄨㄟˋ。ㄋㄧˇ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？", en: "Hi! I'm Lin Jiahui. What's your name?" },
      { who: "B", zh: "你好，我叫安娜。", py: "Nǐ hǎo, wǒ jiào Ānnà.", zy: "ㄋㄧˇ ㄏㄠˇ，ㄨㄛˇ ㄐㄧㄠˋ ㄢ ㄋㄚˋ。", en: "Hi, I'm Anna." },
      { who: "A", zh: "你是哪國人？", py: "Nǐ shì nǎ guó rén?", zy: "ㄋㄧˇ ㄕˋ ㄋㄚˇ ㄍㄨㄛˊ ㄖㄣˊ？", en: "Where are you from?" },
      { who: "B", zh: "我是印尼人。你呢？", py: "Wǒ shì Yìnní rén. Nǐ ne?", zy: "ㄨㄛˇ ㄕˋ ㄧㄣˋ ㄋㄧˊ ㄖㄣˊ。ㄋㄧˇ ˙ㄋㄜ？", en: "I'm Indonesian. And you?" },
      { who: "A", zh: "我是臺灣人。你是學生嗎？", py: "Wǒ shì Táiwān rén. Nǐ shì xuéshēng ma?", zy: "ㄨㄛˇ ㄕˋ ㄊㄞˊ ㄨㄢ ㄖㄣˊ。ㄋㄧˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ ˙ㄇㄚ？", en: "I'm Taiwanese. Are you a student?" },
      { who: "B", zh: "對，我是臺科大的學生。", py: "Duì, wǒ shì Táikēdà de xuéshēng.", zy: "ㄉㄨㄟˋ，ㄨㄛˇ ㄕˋ ㄊㄞˊ ㄎㄜ ㄉㄚˋ ˙ㄉㄜ ㄒㄩㄝˊ ㄕㄥ。", en: "Yes, I'm a student at NTUST." },
      { who: "A", zh: "我也是！很高興認識你。", py: "Wǒ yě shì! Hěn gāoxìng rènshì nǐ.", zy: "ㄨㄛˇ ㄧㄝˇ ㄕˋ！ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ。", en: "Me too! Nice to meet you." },
      { who: "B", zh: "我也很高興認識你。", py: "Wǒ yě hěn gāoxìng rènshì nǐ.", zy: "ㄨㄛˇ ㄧㄝˇ ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ。", en: "Nice to meet you too." }
    ],
    words: [
      { zh: "你好", py: "nǐ hǎo", zy: "ㄋㄧˇ ㄏㄠˇ", en: "hello" },
      { zh: "叫", py: "jiào", zy: "ㄐㄧㄠˋ", en: "to be called" },
      { zh: "什麼", py: "shénme", zy: "ㄕㄣˊ ˙ㄇㄜ", en: "what" },
      { zh: "名字", py: "míngzi", zy: "ㄇㄧㄥˊ ˙ㄗ", en: "name" },
      { zh: "是", py: "shì", zy: "ㄕˋ", en: "to be (am, is, are)" },
      { zh: "哪國人", py: "nǎ guó rén", zy: "ㄋㄚˇ ㄍㄨㄛˊ ㄖㄣˊ", en: "from which country" },
      { zh: "學生", py: "xuéshēng", zy: "ㄒㄩㄝˊ ㄕㄥ", en: "student" },
      { zh: "對", py: "duì", zy: "ㄉㄨㄟˋ", en: "yes, right" },
      { zh: "也", py: "yě", zy: "ㄧㄝˇ", en: "also, too" },
      { zh: "很高興認識你", py: "hěn gāoxìng rènshì nǐ", zy: "ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ", en: "nice to meet you" }
    ],
    grammar: [
      {
        title: "Giving and asking a name: 叫",
        use: "Say 我叫 and your name. To ask, put 什麼名字 where the answer would go. The word order does not change for a question.",
        examples: [
          { zh: "我叫安娜。", py: "Wǒ jiào Ānnà.", zy: "ㄨㄛˇ ㄐㄧㄠˋ ㄢ ㄋㄚˋ。", en: "My name is Anna." },
          { zh: "你叫什麼名字？", py: "Nǐ jiào shénme míngzi?", zy: "ㄋㄧˇ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？", en: "What's your name?" }
        ]
      },
      {
        title: "Yes-or-no questions: add 嗎",
        use: "Take any statement and put 嗎 at the end. Answer yes with 對 or 是, no with 不是. 不 is said bú before a fourth tone.",
        examples: [
          { zh: "你是學生嗎？", py: "Nǐ shì xuéshēng ma?", zy: "ㄋㄧˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ ˙ㄇㄚ？", en: "Are you a student?" },
          { zh: "不是，我是老師。", py: "Bú shì, wǒ shì lǎoshī.", zy: "ㄅㄨˊ ㄕˋ，ㄨㄛˇ ㄕˋ ㄌㄠˇ ㄕ。", en: "No, I'm a teacher." }
        ]
      },
      {
        title: "Turning a question back: 你呢？",
        use: "After you answer, add 你呢？ to ask the same thing back. It saves repeating the whole question.",
        examples: [
          { zh: "我是印尼人。你呢？", py: "Wǒ shì Yìnní rén. Nǐ ne?", zy: "ㄨㄛˇ ㄕˋ ㄧㄣˋ ㄋㄧˊ ㄖㄣˊ。ㄋㄧˇ ˙ㄋㄜ？", en: "I'm Indonesian. And you?" }
        ]
      },
      {
        title: "Me too: 也 goes before the verb",
        use: "也 always sits right before the verb, never at the start of the sentence. Say 我也是, not 也我是.",
        examples: [
          { zh: "我也是學生。", py: "Wǒ yě shì xuéshēng.", zy: "ㄨㄛˇ ㄧㄝˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ。", en: "I'm a student too." }
        ]
      }
    ],
    extra: {
      title: "Say where you are from",
      use: "Country + 人 gives the nationality: 日本 Japan, 日本人 Japanese person. Find yours, then say 我是…人. Note that Taiwan reads 亞 as yǎ.",
      items: [
        { zh: "美國", py: "Měiguó", zy: "ㄇㄟˇ ㄍㄨㄛˊ", en: "USA" },
        { zh: "加拿大", py: "Jiānádà", zy: "ㄐㄧㄚ ㄋㄚˊ ㄉㄚˋ", en: "Canada" },
        { zh: "英國", py: "Yīngguó", zy: "ㄧㄥ ㄍㄨㄛˊ", en: "UK" },
        { zh: "法國", py: "Fǎguó", zy: "ㄈㄚˇ ㄍㄨㄛˊ", en: "France" },
        { zh: "德國", py: "Déguó", zy: "ㄉㄜˊ ㄍㄨㄛˊ", en: "Germany" },
        { zh: "日本", py: "Rìběn", zy: "ㄖˋ ㄅㄣˇ", en: "Japan" },
        { zh: "韓國", py: "Hánguó", zy: "ㄏㄢˊ ㄍㄨㄛˊ", en: "South Korea" },
        { zh: "越南", py: "Yuènán", zy: "ㄩㄝˋ ㄋㄢˊ", en: "Vietnam" },
        { zh: "泰國", py: "Tàiguó", zy: "ㄊㄞˋ ㄍㄨㄛˊ", en: "Thailand" },
        { zh: "印尼", py: "Yìnní", zy: "ㄧㄣˋ ㄋㄧˊ", en: "Indonesia" },
        { zh: "馬來西亞", py: "Mǎláixīyǎ", zy: "ㄇㄚˇ ㄌㄞˊ ㄒㄧ ㄧㄚˇ", en: "Malaysia" },
        { zh: "菲律賓", py: "Fēilǜbīn", zy: "ㄈㄟ ㄌㄩˋ ㄅㄧㄣ", en: "Philippines" },
        { zh: "印度", py: "Yìndù", zy: "ㄧㄣˋ ㄉㄨˋ", en: "India" },
        { zh: "肯亞", py: "Kěnyǎ", zy: "ㄎㄣˇ ㄧㄚˇ", en: "Kenya" },
        { zh: "奈及利亞", py: "Nàijílìyǎ", zy: "ㄋㄞˋ ㄐㄧˊ ㄌㄧˋ ㄧㄚˇ", en: "Nigeria" }
      ]
    },
    task: "This week, introduce yourself to three people: a classmate, someone at your dorm or the international office, and a shop owner you visit often. Say 你好, 我叫…, 我是…人. When they tell you their name, answer 很高興認識你. If someone is busy, 不好意思 gets you out of it gracefully."
  },
  {
    id: "store",
    n: 2,
    title: "Paying at the convenience store",
    zhTitle: "在超商",
    minutes: 10,
    ready: true,
    scene: "A convenience store near your dorm, picking up lunch between classes.",
    cando: [
      "Ask for what I want with 我要",
      "Count with the right measure word: 一瓶水, 兩個便當",
      "Understand a price, and say one",
      "Answer 要加熱嗎 and 要袋子嗎",
      "Say no politely with 不用，謝謝"
    ],
    speakers: { A: "Clerk (店員)", B: "You" },
    dialogue: [
      { who: "A", zh: "歡迎光臨！", py: "Huānyíng guānglín!", zy: "ㄏㄨㄢ ㄧㄥˊ ㄍㄨㄤ ㄌㄧㄣˊ！", en: "Welcome! (You hear this every time the door opens.)" },
      { who: "B", zh: "你好，我要這個便當，還有一瓶水。", py: "Nǐ hǎo, wǒ yào zhège biàndāng, háiyǒu yì píng shuǐ.", zy: "ㄋㄧˇ ㄏㄠˇ，ㄨㄛˇ ㄧㄠˋ ㄓㄜˋ ˙ㄍㄜ ㄅㄧㄢˋ ㄉㄤ，ㄏㄞˊ ㄧㄡˇ ㄧˋ ㄆㄧㄥˊ ㄕㄨㄟˇ。", en: "Hi, I'd like this lunch box, and a bottle of water." },
      { who: "A", zh: "便當要加熱嗎？", py: "Biàndāng yào jiārè ma?", zy: "ㄅㄧㄢˋ ㄉㄤ ㄧㄠˋ ㄐㄧㄚ ㄖㄜˋ ˙ㄇㄚ？", en: "Shall I heat up the lunch box?" },
      { who: "B", zh: "好，麻煩你。", py: "Hǎo, máfan nǐ.", zy: "ㄏㄠˇ，ㄇㄚˊ ˙ㄈㄢ ㄋㄧˇ。", en: "Yes, please." },
      { who: "A", zh: "要袋子嗎？", py: "Yào dàizi ma?", zy: "ㄧㄠˋ ㄉㄞˋ ˙ㄗ ˙ㄇㄚ？", en: "Do you need a bag?" },
      { who: "B", zh: "不用，謝謝。", py: "Búyòng, xièxie.", zy: "ㄅㄨˊ ㄩㄥˋ，ㄒㄧㄝˋ ˙ㄒㄧㄝ。", en: "No, thanks." },
      { who: "A", zh: "一共一百零五塊。有載具嗎？", py: "Yígòng yìbǎi líng wǔ kuài. Yǒu zàijù ma?", zy: "ㄧˊ ㄍㄨㄥˋ ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄨˇ ㄎㄨㄞˋ。ㄧㄡˇ ㄗㄞˋ ㄐㄩˋ ˙ㄇㄚ？", en: "That's 105 dollars altogether. Do you have a receipt carrier?" },
      { who: "B", zh: "沒有。我用悠遊卡。", py: "Méiyǒu. Wǒ yòng Yōuyóukǎ.", zy: "ㄇㄟˊ ㄧㄡˇ。ㄨㄛˇ ㄩㄥˋ ㄧㄡ ㄧㄡˊ ㄎㄚˇ。", en: "No. I'll pay with my EasyCard." }
    ],
    tip: "載具 is a barcode on your phone that stores your receipts (發票) electronically. Until you set one up, 沒有 is the right answer. Every Taiwanese receipt is also a lottery ticket, drawn every two months, so keep paper ones.",
    words: [
      { zh: "要", py: "yào", zy: "ㄧㄠˋ", en: "to want" },
      { zh: "這個", py: "zhège", zy: "ㄓㄜˋ ˙ㄍㄜ", en: "this one" },
      { zh: "便當", py: "biàndāng", zy: "ㄅㄧㄢˋ ㄉㄤ", en: "lunch box" },
      { zh: "瓶", py: "píng", zy: "ㄆㄧㄥˊ", en: "bottle (measure word)" },
      { zh: "加熱", py: "jiārè", zy: "ㄐㄧㄚ ㄖㄜˋ", en: "to heat up" },
      { zh: "袋子", py: "dàizi", zy: "ㄉㄞˋ ˙ㄗ", en: "bag" },
      { zh: "不用", py: "búyòng", zy: "ㄅㄨˊ ㄩㄥˋ", en: "no need" },
      { zh: "一共", py: "yígòng", zy: "ㄧˊ ㄍㄨㄥˋ", en: "altogether" },
      { zh: "塊", py: "kuài", zy: "ㄎㄨㄞˋ", en: "dollar (NT$, spoken)" },
      { zh: "多少錢", py: "duōshǎo qián", zy: "ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ", en: "how much (money)" }
    ],
    grammar: [
      {
        title: "Asking for something: 我要",
        use: "要 means want. 我要 plus the thing is the plainest way to ask for anything in a shop, and 我要這個 with a pointed finger works everywhere.",
        examples: [
          { zh: "我要這個。", py: "Wǒ yào zhège.", zy: "ㄨㄛˇ ㄧㄠˋ ㄓㄜˋ ˙ㄍㄜ。", en: "I'd like this one." },
          { zh: "我要一瓶水。", py: "Wǒ yào yì píng shuǐ.", zy: "ㄨㄛˇ ㄧㄠˋ ㄧˋ ㄆㄧㄥˊ ㄕㄨㄟˇ。", en: "I'd like a bottle of water." }
        ]
      },
      {
        title: "Number + measure word + thing",
        use: "Chinese puts a measure word between a number and a noun, like 'a bottle of' in English but for everything. 個 is the general one and is never wrong enough to block you. For two, say 兩, not 二.",
        examples: [
          { zh: "兩個便當", py: "liǎng ge biàndāng", zy: "ㄌㄧㄤˇ ˙ㄍㄜ ㄅㄧㄢˋ ㄉㄤ", en: "two lunch boxes" },
          { zh: "三瓶水", py: "sān píng shuǐ", zy: "ㄙㄢ ㄆㄧㄥˊ ㄕㄨㄟˇ", en: "three bottles of water" }
        ]
      },
      {
        title: "Saying no politely: 不用",
        use: "不用 means no need, and with 謝謝 it is the polite way to turn down an offer. 不要 means don't want, and sounds blunt when someone is offering you something.",
        examples: [
          { zh: "不用，謝謝。", py: "Búyòng, xièxie.", zy: "ㄅㄨˊ ㄩㄥˋ，ㄒㄧㄝˋ ˙ㄒㄧㄝ。", en: "No need, thanks." }
        ]
      },
      {
        title: "Prices: number + 塊",
        use: "Say the number, then 塊. Written prices use 元, but people say 塊. When a zero sits inside a number, say 零.",
        examples: [
          { zh: "三十五塊", py: "sānshíwǔ kuài", zy: "ㄙㄢ ㄕˊ ㄨˇ ㄎㄨㄞˋ", en: "35 dollars" },
          { zh: "一百零五塊", py: "yìbǎi líng wǔ kuài", zy: "ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄨˇ ㄎㄨㄞˋ", en: "105 dollars" }
        ]
      }
    ],
    extra: {
      title: "Numbers you will hear at the till",
      use: "Learn one to ten, then build: 十一 is ten and one, 二十 is two tens, 三十五 is three tens and five. 百 is hundred and 千 is thousand. Before 百 and 千, Taiwan usually says 兩 for two.",
      items: [
        { zh: "一", py: "yī", zy: "ㄧ", en: "1" },
        { zh: "二", py: "èr", zy: "ㄦˋ", en: "2" },
        { zh: "三", py: "sān", zy: "ㄙㄢ", en: "3" },
        { zh: "四", py: "sì", zy: "ㄙˋ", en: "4" },
        { zh: "五", py: "wǔ", zy: "ㄨˇ", en: "5" },
        { zh: "六", py: "liù", zy: "ㄌㄧㄡˋ", en: "6" },
        { zh: "七", py: "qī", zy: "ㄑㄧ", en: "7" },
        { zh: "八", py: "bā", zy: "ㄅㄚ", en: "8" },
        { zh: "九", py: "jiǔ", zy: "ㄐㄧㄡˇ", en: "9" },
        { zh: "十", py: "shí", zy: "ㄕˊ", en: "10" },
        { zh: "二十", py: "èrshí", zy: "ㄦˋ ㄕˊ", en: "20" },
        { zh: "一百", py: "yìbǎi", zy: "ㄧˋ ㄅㄞˇ", en: "100" },
        { zh: "兩百", py: "liǎngbǎi", zy: "ㄌㄧㄤˇ ㄅㄞˇ", en: "200" },
        { zh: "一千", py: "yìqiān", zy: "ㄧˋ ㄑㄧㄢ", en: "1,000" },
        { zh: "兩", py: "liǎng", zy: "ㄌㄧㄤˇ", en: "two (before a measure word)" }
      ]
    },
    task: "Buy your lunch at a convenience store using only Mandarin. Say 我要這個, answer the heating and bag questions, and catch the total before you look at the screen. Say it back to yourself afterwards."
  },
  {
    id: "food",
    n: 3,
    title: "Ordering breakfast",
    zhTitle: "點餐",
    minutes: 10,
    ready: true,
    scene: "A breakfast shop (早餐店) near campus, 8 a.m., a queue behind you.",
    cando: [
      "Order a food and a drink with a measure word",
      "Choose when asked A 還是 B",
      "Say the size, temperature and sweetness I want",
      "Say whether I am eating in or taking away",
      "Finish my order with 這樣就好"
    ],
    speakers: { A: "Shop owner (老闆娘)", B: "You" },
    dialogue: [
      { who: "A", zh: "早安！要吃什麼？", py: "Zǎo'ān! Yào chī shénme?", zy: "ㄗㄠˇ ㄢ！ㄧㄠˋ ㄔ ㄕㄣˊ ˙ㄇㄜ？", en: "Morning! What would you like?" },
      { who: "B", zh: "我要一個火腿蛋餅。", py: "Wǒ yào yí ge huǒtuǐ dànbǐng.", zy: "ㄨㄛˇ ㄧㄠˋ ㄧˊ ˙ㄍㄜ ㄏㄨㄛˇ ㄊㄨㄟˇ ㄉㄢˋ ㄅㄧㄥˇ。", en: "I'd like a ham egg crepe." },
      { who: "A", zh: "飲料呢？", py: "Yǐnliào ne?", zy: "ㄧㄣˇ ㄌㄧㄠˋ ˙ㄋㄜ？", en: "And to drink?" },
      { who: "B", zh: "一杯奶茶，大杯的。", py: "Yì bēi nǎichá, dà bēi de.", zy: "ㄧˋ ㄅㄟ ㄋㄞˇ ㄔㄚˊ，ㄉㄚˋ ㄅㄟ ˙ㄉㄜ。", en: "A milk tea, a large one." },
      { who: "A", zh: "冰的還是熱的？", py: "Bīng de háishì rè de?", zy: "ㄅㄧㄥ ˙ㄉㄜ ㄏㄞˊ ㄕˋ ㄖㄜˋ ˙ㄉㄜ？", en: "Iced or hot?" },
      { who: "B", zh: "冰的，少糖。", py: "Bīng de, shǎo táng.", zy: "ㄅㄧㄥ ˙ㄉㄜ，ㄕㄠˇ ㄊㄤˊ。", en: "Iced, less sugar." },
      { who: "A", zh: "內用還是外帶？", py: "Nèiyòng háishì wàidài?", zy: "ㄋㄟˋ ㄩㄥˋ ㄏㄞˊ ㄕˋ ㄨㄞˋ ㄉㄞˋ？", en: "For here or to go?" },
      { who: "B", zh: "外帶。這樣就好，謝謝。", py: "Wàidài. Zhèyàng jiù hǎo, xièxie.", zy: "ㄨㄞˋ ㄉㄞˋ。ㄓㄜˋ ㄧㄤˋ ㄐㄧㄡˋ ㄏㄠˇ，ㄒㄧㄝˋ ˙ㄒㄧㄝ。", en: "To go. That's all, thanks." }
    ],
    tip: "The people running small shops are 老闆 (boss) and 老闆娘 (the boss's wife, or a woman who runs the shop). Calling them that is normal and friendly. Many breakfast shops give you a number and call it when your food is ready, so listen for it.",
    words: [
      { zh: "吃", py: "chī", zy: "ㄔ", en: "to eat" },
      { zh: "飲料", py: "yǐnliào", zy: "ㄧㄣˇ ㄌㄧㄠˋ", en: "a drink" },
      { zh: "杯", py: "bēi", zy: "ㄅㄟ", en: "cup (measure word)" },
      { zh: "大杯", py: "dà bēi", zy: "ㄉㄚˋ ㄅㄟ", en: "large (drink)" },
      { zh: "冰的", py: "bīng de", zy: "ㄅㄧㄥ ˙ㄉㄜ", en: "iced" },
      { zh: "少糖", py: "shǎo táng", zy: "ㄕㄠˇ ㄊㄤˊ", en: "less sugar" },
      { zh: "還是", py: "háishì", zy: "ㄏㄞˊ ㄕˋ", en: "or (in a question)" },
      { zh: "內用", py: "nèiyòng", zy: "ㄋㄟˋ ㄩㄥˋ", en: "eat in" },
      { zh: "外帶", py: "wàidài", zy: "ㄨㄞˋ ㄉㄞˋ", en: "take away" },
      { zh: "這樣就好", py: "zhèyàng jiù hǎo", zy: "ㄓㄜˋ ㄧㄤˋ ㄐㄧㄡˋ ㄏㄠˇ", en: "that's all" }
    ],
    grammar: [
      {
        title: "A or B? with 還是",
        use: "還是 joins two choices in a question. Answer by just saying the one you want.",
        examples: [
          { zh: "內用還是外帶？", py: "Nèiyòng háishì wàidài?", zy: "ㄋㄟˋ ㄩㄥˋ ㄏㄞˊ ㄕˋ ㄨㄞˋ ㄉㄞˋ？", en: "For here or to go?" },
          { zh: "外帶。", py: "Wàidài.", zy: "ㄨㄞˋ ㄉㄞˋ。", en: "To go." }
        ]
      },
      {
        title: "The … one: adding 的",
        use: "Put 的 after a describing word and it becomes 'the … one'. You can drop the drink itself once it is clear what you mean.",
        examples: [
          { zh: "我要冰的。", py: "Wǒ yào bīng de.", zy: "ㄨㄛˇ ㄧㄠˋ ㄅㄧㄥ ˙ㄉㄜ。", en: "I'd like the iced one." },
          { zh: "大杯的", py: "dà bēi de", zy: "ㄉㄚˋ ㄅㄟ ˙ㄉㄜ", en: "a large one" }
        ]
      },
      {
        title: "What about …? with 呢",
        use: "Lesson 1 used 你呢. The same 呢 after any noun asks 'and what about …?'. You will hear it from the person taking your order.",
        examples: [
          { zh: "飲料呢？", py: "Yǐnliào ne?", zy: "ㄧㄣˇ ㄌㄧㄠˋ ˙ㄋㄜ？", en: "And to drink?" }
        ]
      },
      {
        title: "That's enough: 就好",
        use: "就好 after something means 'just that is fine'. 這樣就好 closes an order, and works for refusing extras too.",
        examples: [
          { zh: "這樣就好。", py: "Zhèyàng jiù hǎo.", zy: "ㄓㄜˋ ㄧㄤˋ ㄐㄧㄡˋ ㄏㄠˇ。", en: "That's all." },
          { zh: "一個就好。", py: "Yí ge jiù hǎo.", zy: "ㄧˊ ˙ㄍㄜ ㄐㄧㄡˋ ㄏㄠˇ。", en: "Just one is fine." }
        ]
      }
    ],
    extra: {
      title: "Breakfast menu and drink options",
      use: "Point at the menu and say 我要 with any of these. Drink shops all over Taipei also ask about sugar and ice, and the last five answer them.",
      items: [
        { zh: "蛋餅", py: "dànbǐng", zy: "ㄉㄢˋ ㄅㄧㄥˇ", en: "egg crepe" },
        { zh: "飯糰", py: "fàntuán", zy: "ㄈㄢˋ ㄊㄨㄢˊ", en: "rice roll" },
        { zh: "蘿蔔糕", py: "luóbo gāo", zy: "ㄌㄨㄛˊ ˙ㄅㄛ ㄍㄠ", en: "turnip cake" },
        { zh: "三明治", py: "sānmíngzhì", zy: "ㄙㄢ ㄇㄧㄥˊ ㄓˋ", en: "sandwich" },
        { zh: "漢堡", py: "hànbǎo", zy: "ㄏㄢˋ ㄅㄠˇ", en: "burger" },
        { zh: "鐵板麵", py: "tiěbǎn miàn", zy: "ㄊㄧㄝˇ ㄅㄢˇ ㄇㄧㄢˋ", en: "griddle noodles" },
        { zh: "豆漿", py: "dòujiāng", zy: "ㄉㄡˋ ㄐㄧㄤ", en: "soy milk" },
        { zh: "奶茶", py: "nǎichá", zy: "ㄋㄞˇ ㄔㄚˊ", en: "milk tea" },
        { zh: "紅茶", py: "hóngchá", zy: "ㄏㄨㄥˊ ㄔㄚˊ", en: "black tea" },
        { zh: "咖啡", py: "kāfēi", zy: "ㄎㄚ ㄈㄟ", en: "coffee" },
        { zh: "無糖", py: "wú táng", zy: "ㄨˊ ㄊㄤˊ", en: "no sugar" },
        { zh: "半糖", py: "bàn táng", zy: "ㄅㄢˋ ㄊㄤˊ", en: "half sugar" },
        { zh: "少冰", py: "shǎo bīng", zy: "ㄕㄠˇ ㄅㄧㄥ", en: "less ice" },
        { zh: "去冰", py: "qù bīng", zy: "ㄑㄩˋ ㄅㄧㄥ", en: "no ice" },
        { zh: "不要辣", py: "búyào là", zy: "ㄅㄨˊ ㄧㄠˋ ㄌㄚˋ", en: "not spicy" }
      ]
    },
    task: "Order breakfast at a 早餐店 near you using only Mandarin: one food, one drink, eat in or take away, and finish with 這樣就好. Next time, change the sugar or ice on your drink."
  },
  {
    id: "directions",
    n: 4,
    title: "Finding your way",
    zhTitle: "問路",
    minutes: 10,
    ready: true,
    scene: "Your first trip off campus. You are near Gongguan, heading for Taipei Main Station, and not sure which way the MRT is.",
    cando: [
      "Ask where a place is with 在哪裡",
      "Understand go straight, turn left and turn right",
      "Ask whether somewhere is far",
      "Ask which MRT line to take, and follow 先…然後… directions",
      "Thank someone, and answer 不客氣"
    ],
    speakers: { A: "Passer-by (路人)", B: "You" },
    dialogue: [
      { who: "B", zh: "不好意思，請問，捷運站在哪裡？", py: "Bù hǎoyìsi, qǐngwèn, jiéyùn zhàn zài nǎlǐ?", zy: "ㄅㄨˋ ㄏㄠˇ ㄧˋ ˙ㄙ，ㄑㄧㄥˇ ㄨㄣˋ，ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ？", en: "Excuse me, where is the MRT station?" },
      { who: "A", zh: "捷運站？往前走，到紅綠燈左轉。", py: "Jiéyùn zhàn? Wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn.", zy: "ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ？ㄨㄤˇ ㄑㄧㄢˊ ㄗㄡˇ，ㄉㄠˋ ㄏㄨㄥˊ ㄌㄩˋ ㄉㄥ ㄗㄨㄛˇ ㄓㄨㄢˇ。", en: "The MRT station? Go straight, and turn left at the traffic lights." },
      { who: "B", zh: "遠不遠？", py: "Yuǎn bu yuǎn?", zy: "ㄩㄢˇ ˙ㄅㄨ ㄩㄢˇ？", en: "Is it far?" },
      { who: "A", zh: "不遠，走路五分鐘。", py: "Bù yuǎn, zǒulù wǔ fēnzhōng.", zy: "ㄅㄨˋ ㄩㄢˇ，ㄗㄡˇ ㄌㄨˋ ㄨˇ ㄈㄣ ㄓㄨㄥ。", en: "Not far, a five-minute walk." },
      { who: "B", zh: "我要去臺北車站，要搭哪條線？", py: "Wǒ yào qù Táiběi Chēzhàn, yào dā nǎ tiáo xiàn?", zy: "ㄨㄛˇ ㄧㄠˋ ㄑㄩˋ ㄊㄞˊ ㄅㄟˇ ㄔㄜ ㄓㄢˋ，ㄧㄠˋ ㄉㄚ ㄋㄚˇ ㄊㄧㄠˊ ㄒㄧㄢˋ？", en: "I'm going to Taipei Main Station. Which line do I take?" },
      { who: "A", zh: "先搭綠線，然後在西門換藍線。", py: "Xiān dā lǜ xiàn, ránhòu zài Xīmén huàn lán xiàn.", zy: "ㄒㄧㄢ ㄉㄚ ㄌㄩˋ ㄒㄧㄢˋ，ㄖㄢˊ ㄏㄡˋ ㄗㄞˋ ㄒㄧ ㄇㄣˊ ㄏㄨㄢˋ ㄌㄢˊ ㄒㄧㄢˋ。", en: "Take the green line first, then change to the blue line at Ximen." },
      { who: "B", zh: "好，謝謝你！", py: "Hǎo, xièxie nǐ!", zy: "ㄏㄠˇ，ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄋㄧˇ！", en: "OK, thank you!" },
      { who: "A", zh: "不客氣。", py: "Bú kèqì.", zy: "ㄅㄨˊ ㄎㄜˋ ㄑㄧˋ。", en: "You're welcome." }
    ],
    tip: "People in Taipei name MRT lines by colour as often as by name: 紅線 red, 藍線 blue, 綠線 green, 橘線 orange, 棕線 brown. Station exits are numbered, so when you arrange to meet someone, agree on the exit number too.",
    words: [
      { zh: "請問", py: "qǐngwèn", zy: "ㄑㄧㄥˇ ㄨㄣˋ", en: "excuse me, may I ask" },
      { zh: "在哪裡", py: "zài nǎlǐ", zy: "ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ", en: "where is" },
      { zh: "捷運站", py: "jiéyùn zhàn", zy: "ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ", en: "MRT station" },
      { zh: "往前走", py: "wǎng qián zǒu", zy: "ㄨㄤˇ ㄑㄧㄢˊ ㄗㄡˇ", en: "go straight ahead" },
      { zh: "左轉", py: "zuǒ zhuǎn", zy: "ㄗㄨㄛˇ ㄓㄨㄢˇ", en: "turn left" },
      { zh: "右轉", py: "yòu zhuǎn", zy: "ㄧㄡˋ ㄓㄨㄢˇ", en: "turn right" },
      { zh: "遠", py: "yuǎn", zy: "ㄩㄢˇ", en: "far" },
      { zh: "走路", py: "zǒulù", zy: "ㄗㄡˇ ㄌㄨˋ", en: "to walk, on foot" },
      { zh: "搭", py: "dā", zy: "ㄉㄚ", en: "to take (transport)" },
      { zh: "換", py: "huàn", zy: "ㄏㄨㄢˋ", en: "to change (lines)" }
    ],
    grammar: [
      {
        title: "Where is …? Place + 在哪裡",
        use: "Name the place, then 在哪裡. Start with 請問 to a stranger, or 不好意思，請問 to stop someone walking past.",
        examples: [
          { zh: "請問，廁所在哪裡？", py: "Qǐngwèn, cèsuǒ zài nǎlǐ?", zy: "ㄑㄧㄥˇ ㄨㄣˋ，ㄘㄜˋ ㄙㄨㄛˇ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ？", en: "Excuse me, where's the toilet?" }
        ]
      },
      {
        title: "Yes-or-no without 嗎: 遠不遠",
        use: "Say a word, then 不 and the same word again. It asks the same thing as 嗎 and sounds a little more natural in speech. Answer with the word, or with 不 and the word.",
        examples: [
          { zh: "遠不遠？", py: "Yuǎn bu yuǎn?", zy: "ㄩㄢˇ ˙ㄅㄨ ㄩㄢˇ？", en: "Is it far?" },
          { zh: "貴不貴？", py: "Guì bu guì?", zy: "ㄍㄨㄟˋ ˙ㄅㄨ ㄍㄨㄟˋ？", en: "Is it expensive?" }
        ]
      },
      {
        title: "First …, then …: 先…然後…",
        use: "Directions and instructions come in this order. Listen for 先 and 然後 and you know how many steps there are.",
        examples: [
          { zh: "先搭綠線，然後換藍線。", py: "Xiān dā lǜ xiàn, ránhòu huàn lán xiàn.", zy: "ㄒㄧㄢ ㄉㄚ ㄌㄩˋ ㄒㄧㄢˋ，ㄖㄢˊ ㄏㄡˋ ㄏㄨㄢˋ ㄌㄢˊ ㄒㄧㄢˋ。", en: "First take the green line, then change to the blue line." }
        ]
      },
      {
        title: "Giving directions: 往 and 到",
        use: "往 means towards: 往前走 is go forward. 到 plus a place means 'when you get to': 到紅綠燈右轉 is turn right at the lights.",
        examples: [
          { zh: "到路口右轉。", py: "Dào lùkǒu yòu zhuǎn.", zy: "ㄉㄠˋ ㄌㄨˋ ㄎㄡˇ ㄧㄡˋ ㄓㄨㄢˇ。", en: "Turn right at the intersection." }
        ]
      }
    ],
    extra: {
      title: "Around the city",
      use: "Places and transport you will ask about in your first weeks. Put any place in front of 在哪裡.",
      items: [
        { zh: "捷運", py: "jiéyùn", zy: "ㄐㄧㄝˊ ㄩㄣˋ", en: "MRT" },
        { zh: "公車", py: "gōngchē", zy: "ㄍㄨㄥ ㄔㄜ", en: "bus" },
        { zh: "計程車", py: "jìchéngchē", zy: "ㄐㄧˋ ㄔㄥˊ ㄔㄜ", en: "taxi" },
        { zh: "悠遊卡", py: "Yōuyóukǎ", zy: "ㄧㄡ ㄧㄡˊ ㄎㄚˇ", en: "EasyCard" },
        { zh: "出口", py: "chūkǒu", zy: "ㄔㄨ ㄎㄡˇ", en: "exit" },
        { zh: "廁所", py: "cèsuǒ", zy: "ㄘㄜˋ ㄙㄨㄛˇ", en: "toilet" },
        { zh: "便利商店", py: "biànlì shāngdiàn", zy: "ㄅㄧㄢˋ ㄌㄧˋ ㄕㄤ ㄉㄧㄢˋ", en: "convenience store" },
        { zh: "紅綠燈", py: "hónglǜdēng", zy: "ㄏㄨㄥˊ ㄌㄩˋ ㄉㄥ", en: "traffic lights" },
        { zh: "路口", py: "lùkǒu", zy: "ㄌㄨˋ ㄎㄡˇ", en: "intersection" },
        { zh: "對面", py: "duìmiàn", zy: "ㄉㄨㄟˋ ㄇㄧㄢˋ", en: "opposite" },
        { zh: "旁邊", py: "pángbiān", zy: "ㄆㄤˊ ㄅㄧㄢ", en: "next to" },
        { zh: "上車", py: "shàngchē", zy: "ㄕㄤˋ ㄔㄜ", en: "get on" },
        { zh: "下車", py: "xiàchē", zy: "ㄒㄧㄚˋ ㄔㄜ", en: "get off" }
      ]
    },
    task: "Ask a stranger for directions once this week, even to somewhere you already know the way to. Open with 不好意思，請問, use 在哪裡, and follow what they say. Then take the MRT somewhere new and read the line colours and exit numbers in Chinese."
  },
  {
    id: "clinic",
    n: 5,
    title: "Seeing a doctor",
    zhTitle: "看醫生",
    minutes: 12,
    ready: true,
    scene: "You woke up with a fever. You walk into a neighbourhood clinic (診所) with your health insurance card.",
    cando: [
      "Say I want to see a doctor, and hand over my NHI card",
      "Say what hurts with …痛",
      "Answer 有沒有 questions about my symptoms",
      "Understand how often and when to take medicine",
      "Name the places to go, from a clinic to the emergency room"
    ],
    speakers: { A: "Front desk (櫃檯)", C: "Doctor (醫生)", B: "You" },
    dialogue: [
      { who: "A", zh: "你好，第一次來嗎？", py: "Nǐ hǎo, dì yī cì lái ma?", zy: "ㄋㄧˇ ㄏㄠˇ，ㄉㄧˋ ㄧ ㄘˋ ㄌㄞˊ ˙ㄇㄚ？", en: "Hello, is this your first visit?" },
      { who: "B", zh: "對。我要看醫生，這是我的健保卡。", py: "Duì. Wǒ yào kàn yīshēng, zhè shì wǒ de jiànbǎokǎ.", zy: "ㄉㄨㄟˋ。ㄨㄛˇ ㄧㄠˋ ㄎㄢˋ ㄧ ㄕㄥ，ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄐㄧㄢˋ ㄅㄠˇ ㄎㄚˇ。", en: "Yes. I'd like to see a doctor. Here's my health insurance card." },
      { who: "A", zh: "好，請坐一下。", py: "Hǎo, qǐng zuò yíxià.", zy: "ㄏㄠˇ，ㄑㄧㄥˇ ㄗㄨㄛˋ ㄧˊ ㄒㄧㄚˋ。", en: "OK, please take a seat." },
      { who: "C", zh: "你哪裡不舒服？", py: "Nǐ nǎlǐ bù shūfu?", zy: "ㄋㄧˇ ㄋㄚˇ ㄌㄧˇ ㄅㄨˋ ㄕㄨ ˙ㄈㄨ？", en: "What's the problem? (literally: where do you feel unwell?)" },
      { who: "B", zh: "我頭痛，喉嚨也很痛。", py: "Wǒ tóu tòng, hóulóng yě hěn tòng.", zy: "ㄨㄛˇ ㄊㄡˊ ㄊㄨㄥˋ，ㄏㄡˊ ㄌㄨㄥˊ ㄧㄝˇ ㄏㄣˇ ㄊㄨㄥˋ。", en: "I have a headache, and my throat hurts too." },
      { who: "C", zh: "有沒有發燒？", py: "Yǒu méiyǒu fāshāo?", zy: "ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄈㄚ ㄕㄠ？", en: "Do you have a fever?" },
      { who: "B", zh: "有，昨天開始的。", py: "Yǒu, zuótiān kāishǐ de.", zy: "ㄧㄡˇ，ㄗㄨㄛˊ ㄊㄧㄢ ㄎㄞ ㄕˇ ˙ㄉㄜ。", en: "Yes, since yesterday." },
      { who: "C", zh: "是感冒。這個藥一天吃三次，飯後吃。", py: "Shì gǎnmào. Zhège yào yì tiān chī sān cì, fàn hòu chī.", zy: "ㄕˋ ㄍㄢˇ ㄇㄠˋ。ㄓㄜˋ ˙ㄍㄜ ㄧㄠˋ ㄧˋ ㄊㄧㄢ ㄔ ㄙㄢ ㄘˋ，ㄈㄢˋ ㄏㄡˋ ㄔ。", en: "It's a cold. Take this medicine three times a day, after meals." },
      { who: "B", zh: "好，謝謝醫生。", py: "Hǎo, xièxie yīshēng.", zy: "ㄏㄠˇ，ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄧ ㄕㄥ。", en: "OK, thank you, doctor." }
    ],
    tip: "Neighbourhood clinics (診所) handle most everyday illness, and you rarely need an appointment. Handing your 健保卡 to the front desk registers you (掛號). The clinic usually gives you the medicine on the spot, with the dose printed on the bag. In an emergency, dial 119 for an ambulance.",
    words: [
      { zh: "看醫生", py: "kàn yīshēng", zy: "ㄎㄢˋ ㄧ ㄕㄥ", en: "to see a doctor" },
      { zh: "健保卡", py: "jiànbǎokǎ", zy: "ㄐㄧㄢˋ ㄅㄠˇ ㄎㄚˇ", en: "health insurance (NHI) card" },
      { zh: "不舒服", py: "bù shūfu", zy: "ㄅㄨˋ ㄕㄨ ˙ㄈㄨ", en: "unwell" },
      { zh: "頭痛", py: "tóu tòng", zy: "ㄊㄡˊ ㄊㄨㄥˋ", en: "headache" },
      { zh: "喉嚨", py: "hóulóng", zy: "ㄏㄡˊ ㄌㄨㄥˊ", en: "throat" },
      { zh: "痛", py: "tòng", zy: "ㄊㄨㄥˋ", en: "to hurt, painful" },
      { zh: "發燒", py: "fāshāo", zy: "ㄈㄚ ㄕㄠ", en: "to have a fever" },
      { zh: "感冒", py: "gǎnmào", zy: "ㄍㄢˇ ㄇㄠˋ", en: "a cold" },
      { zh: "藥", py: "yào", zy: "ㄧㄠˋ", en: "medicine" },
      { zh: "飯後", py: "fàn hòu", zy: "ㄈㄢˋ ㄏㄡˋ", en: "after meals" }
    ],
    grammar: [
      {
        title: "What hurts: body part + 痛",
        use: "Name the body part, then 痛. Add 很 to stress it, and 也 if something else hurts too.",
        examples: [
          { zh: "我肚子痛。", py: "Wǒ dùzi tòng.", zy: "ㄨㄛˇ ㄉㄨˋ ˙ㄗ ㄊㄨㄥˋ。", en: "I have a stomach ache." },
          { zh: "喉嚨也很痛。", py: "Hóulóng yě hěn tòng.", zy: "ㄏㄡˊ ㄌㄨㄥˊ ㄧㄝˇ ㄏㄣˇ ㄊㄨㄥˋ。", en: "My throat hurts a lot too." }
        ]
      },
      {
        title: "Do you have …? 有沒有",
        use: "有沒有 asks whether something is there or happening. Answer 有 for yes and 沒有 for no.",
        examples: [
          { zh: "有沒有發燒？", py: "Yǒu méiyǒu fāshāo?", zy: "ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄈㄚ ㄕㄠ？", en: "Do you have a fever?" },
          { zh: "沒有。", py: "Méiyǒu.", zy: "ㄇㄟˊ ㄧㄡˇ。", en: "No." }
        ]
      },
      {
        title: "How often: 一天 + number + 次",
        use: "一天 is one day, 次 counts times. The same pattern works for a week, 一個星期.",
        examples: [
          { zh: "一天吃兩次。", py: "Yì tiān chī liǎng cì.", zy: "ㄧˋ ㄊㄧㄢ ㄔ ㄌㄧㄤˇ ㄘˋ。", en: "Take it twice a day." }
        ]
      },
      {
        title: "Before or after: 飯前, 飯後, 睡前",
        use: "Medicine bags in Taiwan say when to take each dose. 飯 is a meal, 前 is before, 後 is after, 睡 is sleep.",
        examples: [
          { zh: "飯前吃。", py: "Fàn qián chī.", zy: "ㄈㄢˋ ㄑㄧㄢˊ ㄔ。", en: "Take before meals." },
          { zh: "睡前吃。", py: "Shuì qián chī.", zy: "ㄕㄨㄟˋ ㄑㄧㄢˊ ㄔ。", en: "Take before bed." }
        ]
      }
    ],
    extra: {
      title: "Symptoms and where to go",
      use: "Symptoms to put after 我, and the places you might need. A 藥局 sells everyday medicine without a prescription.",
      items: [
        { zh: "肚子痛", py: "dùzi tòng", zy: "ㄉㄨˋ ˙ㄗ ㄊㄨㄥˋ", en: "stomach ache" },
        { zh: "牙齒痛", py: "yáchǐ tòng", zy: "ㄧㄚˊ ㄔˇ ㄊㄨㄥˋ", en: "toothache" },
        { zh: "咳嗽", py: "késou", zy: "ㄎㄜˊ ˙ㄙㄡ", en: "cough" },
        { zh: "流鼻水", py: "liú bíshuǐ", zy: "ㄌㄧㄡˊ ㄅㄧˊ ㄕㄨㄟˇ", en: "runny nose" },
        { zh: "拉肚子", py: "lā dùzi", zy: "ㄌㄚ ㄉㄨˋ ˙ㄗ", en: "diarrhoea" },
        { zh: "過敏", py: "guòmǐn", zy: "ㄍㄨㄛˋ ㄇㄧㄣˇ", en: "allergy, allergic" },
        { zh: "診所", py: "zhěnsuǒ", zy: "ㄓㄣˇ ㄙㄨㄛˇ", en: "clinic" },
        { zh: "藥局", py: "yàojú", zy: "ㄧㄠˋ ㄐㄩˊ", en: "pharmacy" },
        { zh: "醫院", py: "yīyuàn", zy: "ㄧ ㄩㄢˋ", en: "hospital" },
        { zh: "掛號", py: "guàhào", zy: "ㄍㄨㄚˋ ㄏㄠˋ", en: "to register (at a clinic)" },
        { zh: "急診", py: "jízhěn", zy: "ㄐㄧˊ ㄓㄣˇ", en: "emergency room" },
        { zh: "救護車", py: "jiùhùchē", zy: "ㄐㄧㄡˋ ㄏㄨˋ ㄔㄜ", en: "ambulance" }
      ]
    },
    task: "Before you need them, find the 診所 and 藥局 nearest to where you live. Read the opening-hours board outside the clinic (門診時間). Then say the dialogue out loud with your own symptoms swapped in, and save 119 in your phone."
  }
];
