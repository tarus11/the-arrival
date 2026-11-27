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
    id: "food",
    n: 2,
    title: "Ordering food",
    zhTitle: "點餐",
    minutes: 10,
    ready: false,
    scene: "A breakfast shop near campus, 8 a.m., a queue behind you."
  },
  {
    id: "directions",
    n: 3,
    title: "Asking for directions",
    zhTitle: "問路",
    minutes: 10,
    ready: false,
    scene: "You came out of the wrong MRT exit and need to find your building."
  }
];
