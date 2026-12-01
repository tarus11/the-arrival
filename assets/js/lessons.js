/* Lesson content. Edit lessons here without touching lessons-app.js.

   The structure follows the approach of A Course in Contemporary Chinese
   (NTNU Mandarin Training Center): learning objectives; two parts per lesson,
   each with a dialogue (對話) and its own vocabulary list (生詞); names
   listed separately; grammar presented as function, structures and usage;
   tasks; a culture note; and a self-check. Only the approach is borrowed.
   Every dialogue, word list and explanation here is original.

   Every Chinese item has:
     zh     traditional characters
     zy     bopomofo (zhuyin)
     py     Hanyu Pinyin
     en     English
     pos    part of speech (vocabulary only), see SITE_POS below
     audio  optional path to a recording; the browser voice reads it otherwise

   Readings follow Taiwan standard usage, and mark the tone changes of 一 and
   不 (一共 yígòng, 不用 búyòng). Have a native speaker review new lessons. */

window.SITE_POS = {
  N: "noun", Pron: "pronoun", V: "verb", Vs: "state verb (describes a quality, like an adjective)",
  Adv: "adverb", M: "measure word", Ptc: "particle", Prep: "preposition", Conj: "conjunction",
  Det: "determiner", Num: "number", QW: "question word", Phr: "phrase"
};

window.SITE_LESSONS = [
  /* ================= LESSON 1 ================= */
  {
    id: "intro", n: 1, title: "Introducing yourself", zhTitle: "自我介紹", minutes: 20, ready: true,
    cando: [
      "Greet someone, give my name and ask theirs",
      "Say where I am from, and ask where someone else is from",
      "Ask yes-or-no questions with 嗎, and turn a question back with 你呢",
      "Introduce a friend with 這是…",
      "Say what I study, and say whether it is hard or interesting"
    ],
    parts: [
      {
        title: "Meeting a classmate", zhTitle: "認識新同學",
        scene: "First week, international student orientation. A Taiwanese student sits down next to you.",
        speakers: { A: "Jiahui (林佳慧)", B: "You (Anna)" },
        dialogue: [
          { who: "A", zh: "你好！我叫林佳慧。你叫什麼名字？", zy: "ㄋㄧˇ ㄏㄠˇ！ㄨㄛˇ ㄐㄧㄠˋ ㄌㄧㄣˊ ㄐㄧㄚ ㄏㄨㄟˋ。ㄋㄧˇ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？", py: "Nǐ hǎo! Wǒ jiào Lín Jiāhuì. Nǐ jiào shénme míngzi?", en: "Hi! I'm Lin Jiahui. What's your name?" },
          { who: "B", zh: "你好，我叫安娜。", zy: "ㄋㄧˇ ㄏㄠˇ，ㄨㄛˇ ㄐㄧㄠˋ ㄢ ㄋㄚˋ。", py: "Nǐ hǎo, wǒ jiào Ānnà.", en: "Hi, I'm Anna." },
          { who: "A", zh: "你是哪國人？", zy: "ㄋㄧˇ ㄕˋ ㄋㄚˇ ㄍㄨㄛˊ ㄖㄣˊ？", py: "Nǐ shì nǎ guó rén?", en: "Where are you from?" },
          { who: "B", zh: "我是印尼人。你呢？", zy: "ㄨㄛˇ ㄕˋ ㄧㄣˋ ㄋㄧˊ ㄖㄣˊ。ㄋㄧˇ ˙ㄋㄜ？", py: "Wǒ shì Yìnní rén. Nǐ ne?", en: "I'm Indonesian. And you?" },
          { who: "A", zh: "我是臺灣人。你是學生嗎？", zy: "ㄨㄛˇ ㄕˋ ㄊㄞˊ ㄨㄢ ㄖㄣˊ。ㄋㄧˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ ˙ㄇㄚ？", py: "Wǒ shì Táiwān rén. Nǐ shì xuéshēng ma?", en: "I'm Taiwanese. Are you a student?" },
          { who: "B", zh: "對，我是臺科大的學生。", zy: "ㄉㄨㄟˋ，ㄨㄛˇ ㄕˋ ㄊㄞˊ ㄎㄜ ㄉㄚˋ ˙ㄉㄜ ㄒㄩㄝˊ ㄕㄥ。", py: "Duì, wǒ shì Táikēdà de xuéshēng.", en: "Yes, I'm a student at NTUST." },
          { who: "A", zh: "我也是！很高興認識你。", zy: "ㄨㄛˇ ㄧㄝˇ ㄕˋ！ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ。", py: "Wǒ yě shì! Hěn gāoxìng rènshì nǐ.", en: "Me too! Nice to meet you." },
          { who: "B", zh: "我也很高興認識你。", zy: "ㄨㄛˇ ㄧㄝˇ ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ。", py: "Wǒ yě hěn gāoxìng rènshì nǐ.", en: "Nice to meet you too." }
        ],
        vocab: [
          { zh: "你", zy: "ㄋㄧˇ", py: "nǐ", pos: "Pron", en: "you" },
          { zh: "我", zy: "ㄨㄛˇ", py: "wǒ", pos: "Pron", en: "I, me" },
          { zh: "你好", zy: "ㄋㄧˇ ㄏㄠˇ", py: "nǐ hǎo", pos: "Phr", en: "hello" },
          { zh: "叫", zy: "ㄐㄧㄠˋ", py: "jiào", pos: "V", en: "to be called" },
          { zh: "什麼", zy: "ㄕㄣˊ ˙ㄇㄜ", py: "shénme", pos: "QW", en: "what" },
          { zh: "名字", zy: "ㄇㄧㄥˊ ˙ㄗ", py: "míngzi", pos: "N", en: "name" },
          { zh: "是", zy: "ㄕˋ", py: "shì", pos: "V", en: "to be (am, is, are)" },
          { zh: "哪", zy: "ㄋㄚˇ", py: "nǎ", pos: "QW", en: "which" },
          { zh: "國", zy: "ㄍㄨㄛˊ", py: "guó", pos: "N", en: "country" },
          { zh: "人", zy: "ㄖㄣˊ", py: "rén", pos: "N", en: "person" },
          { zh: "呢", zy: "˙ㄋㄜ", py: "ne", pos: "Ptc", en: "and you? (turns a question back)" },
          { zh: "學生", zy: "ㄒㄩㄝˊ ㄕㄥ", py: "xuéshēng", pos: "N", en: "student" },
          { zh: "嗎", zy: "˙ㄇㄚ", py: "ma", pos: "Ptc", en: "question particle (yes or no)" },
          { zh: "對", zy: "ㄉㄨㄟˋ", py: "duì", pos: "Vs", en: "yes, right" },
          { zh: "的", zy: "˙ㄉㄜ", py: "de", pos: "Ptc", en: "of, 's (links words)" },
          { zh: "也", zy: "ㄧㄝˇ", py: "yě", pos: "Adv", en: "also, too" },
          { zh: "很", zy: "ㄏㄣˇ", py: "hěn", pos: "Adv", en: "very" },
          { zh: "高興", zy: "ㄍㄠ ㄒㄧㄥˋ", py: "gāoxìng", pos: "Vs", en: "glad, happy" },
          { zh: "認識", zy: "ㄖㄣˋ ㄕˋ", py: "rènshì", pos: "V", en: "to get to know, to meet" },
          { zh: "很高興認識你", zy: "ㄏㄣˇ ㄍㄠ ㄒㄧㄥˋ ㄖㄣˋ ㄕˋ ㄋㄧˇ", py: "hěn gāoxìng rènshì nǐ", pos: "Phr", en: "nice to meet you" }
        ],
        names: [
          { zh: "林佳慧", zy: "ㄌㄧㄣˊ ㄐㄧㄚ ㄏㄨㄟˋ", py: "Lín Jiāhuì", en: "Lin Jiahui, a Taiwanese student" },
          { zh: "安娜", zy: "ㄢ ㄋㄚˋ", py: "Ānnà", en: "Anna" },
          { zh: "印尼", zy: "ㄧㄣˋ ㄋㄧˊ", py: "Yìnní", en: "Indonesia" },
          { zh: "臺灣", zy: "ㄊㄞˊ ㄨㄢ", py: "Táiwān", en: "Taiwan" },
          { zh: "臺科大", zy: "ㄊㄞˊ ㄎㄜ ㄉㄚˋ", py: "Táikēdà", en: "NTUST (National Taiwan University of Science and Technology)" }
        ]
      },
      {
        title: "What do you study?", zhTitle: "你學什麼？",
        scene: "Lunch after orientation. Jiahui introduces you to her friend from Japan.",
        speakers: { A: "Jiahui (林佳慧)", C: "Yamada (山田)", B: "You (Anna)" },
        dialogue: [
          { who: "A", zh: "安娜，這是我的朋友，山田。", zy: "ㄢ ㄋㄚˋ，ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄆㄥˊ ˙ㄧㄡ，ㄕㄢ ㄊㄧㄢˊ。", py: "Ānnà, zhè shì wǒ de péngyou, Shāntián.", en: "Anna, this is my friend, Yamada." },
          { who: "C", zh: "你好！我是日本人。你是哪國人？", zy: "ㄋㄧˇ ㄏㄠˇ！ㄨㄛˇ ㄕˋ ㄖˋ ㄅㄣˇ ㄖㄣˊ。ㄋㄧˇ ㄕˋ ㄋㄚˇ ㄍㄨㄛˊ ㄖㄣˊ？", py: "Nǐ hǎo! Wǒ shì Rìběn rén. Nǐ shì nǎ guó rén?", en: "Hi! I'm Japanese. Where are you from?" },
          { who: "B", zh: "我是印尼人。你學什麼？", zy: "ㄨㄛˇ ㄕˋ ㄧㄣˋ ㄋㄧˊ ㄖㄣˊ。ㄋㄧˇ ㄒㄩㄝˊ ㄕㄣˊ ˙ㄇㄜ？", py: "Wǒ shì Yìnní rén. Nǐ xué shénme?", en: "I'm Indonesian. What do you study?" },
          { who: "C", zh: "我學電機。你呢？", zy: "ㄨㄛˇ ㄒㄩㄝˊ ㄉㄧㄢˋ ㄐㄧ。ㄋㄧˇ ˙ㄋㄜ？", py: "Wǒ xué diànjī. Nǐ ne?", en: "I study electrical engineering. And you?" },
          { who: "B", zh: "我學設計，也學中文。", zy: "ㄨㄛˇ ㄒㄩㄝˊ ㄕㄜˋ ㄐㄧˋ，ㄧㄝˇ ㄒㄩㄝˊ ㄓㄨㄥ ㄨㄣˊ。", py: "Wǒ xué shèjì, yě xué Zhōngwén.", en: "I study design, and Chinese too." },
          { who: "A", zh: "中文難嗎？", zy: "ㄓㄨㄥ ㄨㄣˊ ㄋㄢˊ ˙ㄇㄚ？", py: "Zhōngwén nán ma?", en: "Is Chinese hard?" },
          { who: "B", zh: "很難，可是很有意思！", zy: "ㄏㄣˇ ㄋㄢˊ，ㄎㄜˇ ㄕˋ ㄏㄣˇ ㄧㄡˇ ㄧˋ ˙ㄙ！", py: "Hěn nán, kěshì hěn yǒu yìsi!", en: "Very hard, but really interesting!" },
          { who: "C", zh: "我們一起加油！", zy: "ㄨㄛˇ ˙ㄇㄣ ㄧˋ ㄑㄧˇ ㄐㄧㄚ ㄧㄡˊ！", py: "Wǒmen yìqǐ jiāyóu!", en: "Let's keep at it together!" }
        ],
        vocab: [
          { zh: "這", zy: "ㄓㄜˋ", py: "zhè", pos: "Det", en: "this" },
          { zh: "朋友", zy: "ㄆㄥˊ ˙ㄧㄡ", py: "péngyou", pos: "N", en: "friend" },
          { zh: "學", zy: "ㄒㄩㄝˊ", py: "xué", pos: "V", en: "to study, to learn" },
          { zh: "電機", zy: "ㄉㄧㄢˋ ㄐㄧ", py: "diànjī", pos: "N", en: "electrical engineering" },
          { zh: "設計", zy: "ㄕㄜˋ ㄐㄧˋ", py: "shèjì", pos: "N", en: "design" },
          { zh: "中文", zy: "ㄓㄨㄥ ㄨㄣˊ", py: "Zhōngwén", pos: "N", en: "Chinese (language)" },
          { zh: "難", zy: "ㄋㄢˊ", py: "nán", pos: "Vs", en: "difficult, hard" },
          { zh: "可是", zy: "ㄎㄜˇ ㄕˋ", py: "kěshì", pos: "Conj", en: "but" },
          { zh: "有意思", zy: "ㄧㄡˇ ㄧˋ ˙ㄙ", py: "yǒu yìsi", pos: "Vs", en: "interesting" },
          { zh: "我們", zy: "ㄨㄛˇ ˙ㄇㄣ", py: "wǒmen", pos: "Pron", en: "we, us" },
          { zh: "一起", zy: "ㄧˋ ㄑㄧˇ", py: "yìqǐ", pos: "Adv", en: "together" },
          { zh: "加油", zy: "ㄐㄧㄚ ㄧㄡˊ", py: "jiāyóu", pos: "Phr", en: "keep going!, you can do it!" }
        ],
        names: [
          { zh: "山田", zy: "ㄕㄢ ㄊㄧㄢˊ", py: "Shāntián", en: "Yamada, a Japanese family name" },
          { zh: "日本", zy: "ㄖˋ ㄅㄣˇ", py: "Rìběn", en: "Japan" }
        ],
        more: {
          title: "Countries: say where you are from",
          use: "Country + 人 gives the nationality: 日本 Japan, 日本人 Japanese person. Find yours, then say 我是…人. Taiwan reads 亞 as ㄧㄚˇ (yǎ).",
          items: [
            { zh: "美國", zy: "ㄇㄟˇ ㄍㄨㄛˊ", py: "Měiguó", en: "USA" },
            { zh: "加拿大", zy: "ㄐㄧㄚ ㄋㄚˊ ㄉㄚˋ", py: "Jiānádà", en: "Canada" },
            { zh: "英國", zy: "ㄧㄥ ㄍㄨㄛˊ", py: "Yīngguó", en: "UK" },
            { zh: "法國", zy: "ㄈㄚˇ ㄍㄨㄛˊ", py: "Fǎguó", en: "France" },
            { zh: "德國", zy: "ㄉㄜˊ ㄍㄨㄛˊ", py: "Déguó", en: "Germany" },
            { zh: "韓國", zy: "ㄏㄢˊ ㄍㄨㄛˊ", py: "Hánguó", en: "South Korea" },
            { zh: "越南", zy: "ㄩㄝˋ ㄋㄢˊ", py: "Yuènán", en: "Vietnam" },
            { zh: "泰國", zy: "ㄊㄞˋ ㄍㄨㄛˊ", py: "Tàiguó", en: "Thailand" },
            { zh: "馬來西亞", zy: "ㄇㄚˇ ㄌㄞˊ ㄒㄧ ㄧㄚˇ", py: "Mǎláixīyǎ", en: "Malaysia" },
            { zh: "菲律賓", zy: "ㄈㄟ ㄌㄩˋ ㄅㄧㄣ", py: "Fēilǜbīn", en: "Philippines" },
            { zh: "印度", zy: "ㄧㄣˋ ㄉㄨˋ", py: "Yìndù", en: "India" },
            { zh: "肯亞", zy: "ㄎㄣˇ ㄧㄚˇ", py: "Kěnyǎ", en: "Kenya" },
            { zh: "奈及利亞", zy: "ㄋㄞˋ ㄐㄧˊ ㄌㄧˋ ㄧㄚˇ", py: "Nàijílìyǎ", en: "Nigeria" }
          ]
        }
      }
    ],
    grammar: [
      {
        title: "Names with 叫",
        fn: "Gives your name, or asks for someone else's.",
        structures: [
          { label: "Statement", zh: "我叫安娜。", zy: "ㄨㄛˇ ㄐㄧㄠˋ ㄢ ㄋㄚˋ。", py: "Wǒ jiào Ānnà.", en: "My name is Anna." },
          { label: "Question", zh: "你叫什麼名字？", zy: "ㄋㄧˇ ㄐㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ ㄇㄧㄥˊ ˙ㄗ？", py: "Nǐ jiào shénme míngzi?", en: "What's your name?" }
        ],
        usage: "A question word such as 什麼 sits exactly where the answer goes, so the word order never changes for a question. To ask an older person's family name politely, say 請問您貴姓？ (Qǐngwèn nín guìxìng?)."
      },
      {
        title: "Yes-or-no questions with 嗎",
        fn: "Turns any statement into a yes-or-no question.",
        structures: [
          { label: "Statement", zh: "你是學生。", zy: "ㄋㄧˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ。", py: "Nǐ shì xuéshēng.", en: "You are a student." },
          { label: "Negative", zh: "我不是學生。", zy: "ㄨㄛˇ ㄅㄨˊ ㄕˋ ㄒㄩㄝˊ ㄕㄥ。", py: "Wǒ bú shì xuéshēng.", en: "I am not a student." },
          { label: "Question", zh: "你是學生嗎？", zy: "ㄋㄧˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ ˙ㄇㄚ？", py: "Nǐ shì xuéshēng ma?", en: "Are you a student?" }
        ],
        usage: "Answer yes with 對 or 是, and no with 不是. 不 changes to a rising tone, ㄅㄨˊ (bú), before a fourth tone."
      },
      {
        title: "Turning a question back with 呢",
        fn: "Asks the same question back without repeating it.",
        structures: [
          { label: "Statement + question", zh: "我是印尼人。你呢？", zy: "ㄨㄛˇ ㄕˋ ㄧㄣˋ ㄋㄧˊ ㄖㄣˊ。ㄋㄧˇ ˙ㄋㄜ？", py: "Wǒ shì Yìnní rén. Nǐ ne?", en: "I'm Indonesian. And you?" }
        ],
        usage: "呢 goes after the person or thing you are asking about. You will meet it again in Lesson 3: 飲料呢？ (And to drink?)."
      },
      {
        title: "也 (also) and 很 (very)",
        fn: "也 adds 'too'. 很 links a person or thing to a state verb such as 難 or 高興.",
        structures: [
          { label: "Statement", zh: "我也是學生。", zy: "ㄨㄛˇ ㄧㄝˇ ㄕˋ ㄒㄩㄝˊ ㄕㄥ。", py: "Wǒ yě shì xuéshēng.", en: "I'm a student too." },
          { label: "Negative", zh: "中文不難。", zy: "ㄓㄨㄥ ㄨㄣˊ ㄅㄨˋ ㄋㄢˊ。", py: "Zhōngwén bù nán.", en: "Chinese isn't hard." },
          { label: "Question", zh: "中文難嗎？", zy: "ㄓㄨㄥ ㄨㄣˊ ㄋㄢˊ ˙ㄇㄚ？", py: "Zhōngwén nán ma?", en: "Is Chinese hard?" }
        ],
        usage: "也 always sits right before the verb: 我也是, never 也我是. With a state verb, Chinese uses 很 instead of 是: 中文很難, not 中文是難. Here 很 is often light, closer to 'quite' than 'very'."
      }
    ],
    culture: {
      title: "Names and first questions",
      body: "Chinese names put the family name first, so 林 is Jiahui's family name. Many Taiwanese students also use an English name with foreign classmates. Being asked 你是哪國人？ within the first minute is normal friendly curiosity, not rudeness, and it is a good chance to practise."
    },
    tasks: [
      { kind: "Pair work", text: "In pairs, introduce yourselves: name, country and what you study. Then join another pair and introduce your partner with 這是我的朋友，…" },
      { kind: "Out in Taipei", text: "This week, introduce yourself to three people: a classmate, someone at your dorm or the international office, and a shop owner you visit often. When they tell you their name, answer 很高興認識你." }
    ]
  },

  /* ================= LESSON 2 ================= */
  {
    id: "store", n: 2, title: "Paying at the convenience store", zhTitle: "在超商", minutes: 20, ready: true,
    cando: [
      "Ask for what I want with 我要",
      "Count with the right measure word: 一瓶水, 兩個便當",
      "Ask how much something costs, and understand the answer",
      "Answer 要加熱嗎 and 要袋子嗎, and say no politely with 不用",
      "Pay and understand the change I get back"
    ],
    parts: [
      {
        title: "Buying lunch", zhTitle: "買午餐",
        scene: "A convenience store near your dorm, picking up lunch between classes.",
        speakers: { A: "Clerk (店員)", B: "You" },
        dialogue: [
          { who: "A", zh: "歡迎光臨！", zy: "ㄏㄨㄢ ㄧㄥˊ ㄍㄨㄤ ㄌㄧㄣˊ！", py: "Huānyíng guānglín!", en: "Welcome! (You hear this every time the door opens.)" },
          { who: "B", zh: "你好，我要這個便當，還有一瓶水。", zy: "ㄋㄧˇ ㄏㄠˇ，ㄨㄛˇ ㄧㄠˋ ㄓㄜˋ ˙ㄍㄜ ㄅㄧㄢˋ ㄉㄤ，ㄏㄞˊ ㄧㄡˇ ㄧˋ ㄆㄧㄥˊ ㄕㄨㄟˇ。", py: "Nǐ hǎo, wǒ yào zhège biàndāng, háiyǒu yì píng shuǐ.", en: "Hi, I'd like this lunch box, and a bottle of water." },
          { who: "A", zh: "便當要加熱嗎？", zy: "ㄅㄧㄢˋ ㄉㄤ ㄧㄠˋ ㄐㄧㄚ ㄖㄜˋ ˙ㄇㄚ？", py: "Biàndāng yào jiārè ma?", en: "Shall I heat up the lunch box?" },
          { who: "B", zh: "好，麻煩你。", zy: "ㄏㄠˇ，ㄇㄚˊ ˙ㄈㄢ ㄋㄧˇ。", py: "Hǎo, máfan nǐ.", en: "Yes, please." },
          { who: "A", zh: "要袋子嗎？", zy: "ㄧㄠˋ ㄉㄞˋ ˙ㄗ ˙ㄇㄚ？", py: "Yào dàizi ma?", en: "Do you need a bag?" },
          { who: "B", zh: "不用，謝謝。", zy: "ㄅㄨˊ ㄩㄥˋ，ㄒㄧㄝˋ ˙ㄒㄧㄝ。", py: "Búyòng, xièxie.", en: "No, thanks." },
          { who: "A", zh: "一共一百零五塊。有載具嗎？", zy: "ㄧˊ ㄍㄨㄥˋ ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄨˇ ㄎㄨㄞˋ。ㄧㄡˇ ㄗㄞˋ ㄐㄩˋ ˙ㄇㄚ？", py: "Yígòng yìbǎi líng wǔ kuài. Yǒu zàijù ma?", en: "That's 105 dollars altogether. Do you have a receipt carrier?" },
          { who: "B", zh: "沒有。我用悠遊卡。", zy: "ㄇㄟˊ ㄧㄡˇ。ㄨㄛˇ ㄩㄥˋ ㄧㄡ ㄧㄡˊ ㄎㄚˇ。", py: "Méiyǒu. Wǒ yòng Yōuyóukǎ.", en: "No. I'll pay with my EasyCard." }
        ],
        vocab: [
          { zh: "歡迎光臨", zy: "ㄏㄨㄢ ㄧㄥˊ ㄍㄨㄤ ㄌㄧㄣˊ", py: "huānyíng guānglín", pos: "Phr", en: "welcome (said by shops)" },
          { zh: "要", zy: "ㄧㄠˋ", py: "yào", pos: "V", en: "to want" },
          { zh: "這個", zy: "ㄓㄜˋ ˙ㄍㄜ", py: "zhège", pos: "Det", en: "this one" },
          { zh: "便當", zy: "ㄅㄧㄢˋ ㄉㄤ", py: "biàndāng", pos: "N", en: "lunch box" },
          { zh: "還有", zy: "ㄏㄞˊ ㄧㄡˇ", py: "háiyǒu", pos: "Conj", en: "and also" },
          { zh: "瓶", zy: "ㄆㄧㄥˊ", py: "píng", pos: "M", en: "bottle (measure word)" },
          { zh: "水", zy: "ㄕㄨㄟˇ", py: "shuǐ", pos: "N", en: "water" },
          { zh: "加熱", zy: "ㄐㄧㄚ ㄖㄜˋ", py: "jiārè", pos: "V", en: "to heat up" },
          { zh: "麻煩你", zy: "ㄇㄚˊ ˙ㄈㄢ ㄋㄧˇ", py: "máfan nǐ", pos: "Phr", en: "yes please, sorry for the trouble" },
          { zh: "袋子", zy: "ㄉㄞˋ ˙ㄗ", py: "dàizi", pos: "N", en: "bag" },
          { zh: "不用", zy: "ㄅㄨˊ ㄩㄥˋ", py: "búyòng", pos: "Adv", en: "no need" },
          { zh: "謝謝", zy: "ㄒㄧㄝˋ ˙ㄒㄧㄝ", py: "xièxie", pos: "V", en: "thank you" },
          { zh: "一共", zy: "ㄧˊ ㄍㄨㄥˋ", py: "yígòng", pos: "Adv", en: "altogether" },
          { zh: "塊", zy: "ㄎㄨㄞˋ", py: "kuài", pos: "M", en: "dollar (NT$, spoken)" },
          { zh: "載具", zy: "ㄗㄞˋ ㄐㄩˋ", py: "zàijù", pos: "N", en: "e-receipt carrier (phone barcode)" },
          { zh: "沒有", zy: "ㄇㄟˊ ㄧㄡˇ", py: "méiyǒu", pos: "V", en: "to not have, no" },
          { zh: "用", zy: "ㄩㄥˋ", py: "yòng", pos: "V", en: "to use" }
        ],
        names: [
          { zh: "悠遊卡", zy: "ㄧㄡ ㄧㄡˊ ㄎㄚˇ", py: "Yōuyóukǎ", en: "EasyCard, Taipei's transport and payment card" }
        ]
      },
      {
        title: "How much is it?", zhTitle: "多少錢？",
        scene: "Back at the store later in the week, buying snacks for a group study session.",
        speakers: { A: "Clerk (店員)", B: "You" },
        dialogue: [
          { who: "B", zh: "請問，這個多少錢？", zy: "ㄑㄧㄥˇ ㄨㄣˋ，ㄓㄜˋ ˙ㄍㄜ ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ？", py: "Qǐngwèn, zhège duōshǎo qián?", en: "Excuse me, how much is this?" },
          { who: "A", zh: "這個三十五塊。", zy: "ㄓㄜˋ ˙ㄍㄜ ㄙㄢ ㄕˊ ㄨˇ ㄎㄨㄞˋ。", py: "Zhège sānshíwǔ kuài.", en: "This one is 35 dollars." },
          { who: "B", zh: "那個呢？", zy: "ㄋㄚˋ ˙ㄍㄜ ˙ㄋㄜ？", py: "Nàge ne?", en: "And that one?" },
          { who: "A", zh: "那個比較貴，六十塊。", zy: "ㄋㄚˋ ˙ㄍㄜ ㄅㄧˇ ㄐㄧㄠˋ ㄍㄨㄟˋ，ㄌㄧㄡˋ ㄕˊ ㄎㄨㄞˋ。", py: "Nàge bǐjiào guì, liùshí kuài.", en: "That one is more expensive, 60 dollars." },
          { who: "B", zh: "我要兩個這個。", zy: "ㄨㄛˇ ㄧㄠˋ ㄌㄧㄤˇ ˙ㄍㄜ ㄓㄜˋ ˙ㄍㄜ。", py: "Wǒ yào liǎng ge zhège.", en: "I'll take two of these." },
          { who: "A", zh: "好，一共七十塊。", zy: "ㄏㄠˇ，ㄧˊ ㄍㄨㄥˋ ㄑㄧ ㄕˊ ㄎㄨㄞˋ。", py: "Hǎo, yígòng qīshí kuài.", en: "OK, that's 70 dollars altogether." },
          { who: "B", zh: "我給你一百。", zy: "ㄨㄛˇ ㄍㄟˇ ㄋㄧˇ ㄧˋ ㄅㄞˇ。", py: "Wǒ gěi nǐ yìbǎi.", en: "Here's a hundred." },
          { who: "A", zh: "找你三十塊。謝謝！", zy: "ㄓㄠˇ ㄋㄧˇ ㄙㄢ ㄕˊ ㄎㄨㄞˋ。ㄒㄧㄝˋ ˙ㄒㄧㄝ！", py: "Zhǎo nǐ sānshí kuài. Xièxie!", en: "Here's 30 dollars change. Thank you!" }
        ],
        vocab: [
          { zh: "請問", zy: "ㄑㄧㄥˇ ㄨㄣˋ", py: "qǐngwèn", pos: "Phr", en: "excuse me, may I ask" },
          { zh: "多少", zy: "ㄉㄨㄛ ㄕㄠˇ", py: "duōshǎo", pos: "QW", en: "how much, how many" },
          { zh: "錢", zy: "ㄑㄧㄢˊ", py: "qián", pos: "N", en: "money" },
          { zh: "多少錢", zy: "ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ", py: "duōshǎo qián", pos: "Phr", en: "how much (does it cost)?" },
          { zh: "那個", zy: "ㄋㄚˋ ˙ㄍㄜ", py: "nàge", pos: "Det", en: "that one" },
          { zh: "比較", zy: "ㄅㄧˇ ㄐㄧㄠˋ", py: "bǐjiào", pos: "Adv", en: "comparatively, more" },
          { zh: "貴", zy: "ㄍㄨㄟˋ", py: "guì", pos: "Vs", en: "expensive" },
          { zh: "兩", zy: "ㄌㄧㄤˇ", py: "liǎng", pos: "Num", en: "two (before a measure word)" },
          { zh: "個", zy: "˙ㄍㄜ", py: "ge", pos: "M", en: "general measure word" },
          { zh: "給", zy: "ㄍㄟˇ", py: "gěi", pos: "V", en: "to give" },
          { zh: "找", zy: "ㄓㄠˇ", py: "zhǎo", pos: "V", en: "to give change" }
        ],
        more: {
          title: "Numbers you will hear at the till",
          use: "Learn one to ten, then build: 十一 is ten and one, 二十 is two tens, 三十五 is three tens and five. 百 is hundred and 千 is thousand. Before 百 and 千, Taiwan usually says 兩 for two.",
          items: [
            { zh: "一", zy: "ㄧ", py: "yī", en: "1" },
            { zh: "二", zy: "ㄦˋ", py: "èr", en: "2" },
            { zh: "三", zy: "ㄙㄢ", py: "sān", en: "3" },
            { zh: "四", zy: "ㄙˋ", py: "sì", en: "4" },
            { zh: "五", zy: "ㄨˇ", py: "wǔ", en: "5" },
            { zh: "六", zy: "ㄌㄧㄡˋ", py: "liù", en: "6" },
            { zh: "七", zy: "ㄑㄧ", py: "qī", en: "7" },
            { zh: "八", zy: "ㄅㄚ", py: "bā", en: "8" },
            { zh: "九", zy: "ㄐㄧㄡˇ", py: "jiǔ", en: "9" },
            { zh: "十", zy: "ㄕˊ", py: "shí", en: "10" },
            { zh: "二十", zy: "ㄦˋ ㄕˊ", py: "èrshí", en: "20" },
            { zh: "一百", zy: "ㄧˋ ㄅㄞˇ", py: "yìbǎi", en: "100" },
            { zh: "兩百", zy: "ㄌㄧㄤˇ ㄅㄞˇ", py: "liǎngbǎi", en: "200" },
            { zh: "一千", zy: "ㄧˋ ㄑㄧㄢ", py: "yìqiān", en: "1,000" }
          ]
        }
      }
    ],
    grammar: [
      {
        title: "Asking for things with 要",
        fn: "Says what you want, which is all you need in most shops.",
        structures: [
          { label: "Statement", zh: "我要這個。", zy: "ㄨㄛˇ ㄧㄠˋ ㄓㄜˋ ˙ㄍㄜ。", py: "Wǒ yào zhège.", en: "I'd like this one." },
          { label: "Negative", zh: "我不要這個。", zy: "ㄨㄛˇ ㄅㄨˊ ㄧㄠˋ ㄓㄜˋ ˙ㄍㄜ。", py: "Wǒ búyào zhège.", en: "I don't want this one." },
          { label: "Question", zh: "你要袋子嗎？", zy: "ㄋㄧˇ ㄧㄠˋ ㄉㄞˋ ˙ㄗ ˙ㄇㄚ？", py: "Nǐ yào dàizi ma?", en: "Do you want a bag?" }
        ],
        usage: "不要 (don't want) sounds blunt when someone is offering you something. To turn down an offer politely, say 不用，謝謝 (no need, thanks)."
      },
      {
        title: "Number + measure word + thing",
        fn: "Counts things. Chinese puts a measure word between a number and a noun, like 'a bottle of' in English, but for everything.",
        structures: [
          { label: "Statement", zh: "一瓶水", zy: "ㄧˋ ㄆㄧㄥˊ ㄕㄨㄟˇ", py: "yì píng shuǐ", en: "a bottle of water" },
          { label: "Statement", zh: "兩個便當", zy: "ㄌㄧㄤˇ ˙ㄍㄜ ㄅㄧㄢˋ ㄉㄤ", py: "liǎng ge biàndāng", en: "two lunch boxes" },
          { label: "Question", zh: "你要幾個？", zy: "ㄋㄧˇ ㄧㄠˋ ㄐㄧˇ ˙ㄍㄜ？", py: "Nǐ yào jǐ ge?", en: "How many do you want?" }
        ],
        usage: "個 is the general measure word and is never wrong enough to block you. For two, say 兩, not 二, before a measure word. 幾 asks 'how many' when the answer is small."
      },
      {
        title: "Prices with 多少錢 and 塊",
        fn: "Asks and gives prices.",
        structures: [
          { label: "Question", zh: "這個多少錢？", zy: "ㄓㄜˋ ˙ㄍㄜ ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ？", py: "Zhège duōshǎo qián?", en: "How much is this?" },
          { label: "Answer", zh: "三十五塊。", zy: "ㄙㄢ ㄕˊ ㄨˇ ㄎㄨㄞˋ。", py: "Sānshíwǔ kuài.", en: "35 dollars." },
          { label: "Answer", zh: "一百零五塊。", zy: "ㄧˋ ㄅㄞˇ ㄌㄧㄥˊ ㄨˇ ㄎㄨㄞˋ。", py: "Yìbǎi líng wǔ kuài.", en: "105 dollars." }
        ],
        usage: "Prices are written with 元 but spoken with 塊. When a zero sits inside a number, say 零."
      },
      {
        title: "Comparing with 比較",
        fn: "Says that one thing is more so than another.",
        structures: [
          { label: "Statement", zh: "那個比較貴。", zy: "ㄋㄚˋ ˙ㄍㄜ ㄅㄧˇ ㄐㄧㄠˋ ㄍㄨㄟˋ。", py: "Nàge bǐjiào guì.", en: "That one is more expensive." },
          { label: "Negative", zh: "這個不貴。", zy: "ㄓㄜˋ ˙ㄍㄜ ㄅㄨˊ ㄍㄨㄟˋ。", py: "Zhège bú guì.", en: "This one isn't expensive." },
          { label: "Question", zh: "哪個比較便宜？", zy: "ㄋㄚˇ ˙ㄍㄜ ㄅㄧˇ ㄐㄧㄠˋ ㄆㄧㄢˊ ㄧˊ？", py: "Nǎge bǐjiào piányí?", en: "Which one is cheaper?" }
        ],
        usage: "比較 replaces 很: say 那個比較貴, not 那個很比較貴. People in Taiwan use 比較 a lot, often just to soften what they say."
      }
    ],
    culture: {
      title: "Receipts are lottery tickets",
      body: "載具 is a barcode on your phone that stores your receipts (發票) electronically. Until you set one up, 沒有 is the right answer. Every Taiwanese receipt is also a lottery ticket, drawn every two months, so keep paper ones. Convenience stores also take bill payments, print documents and sell transport tickets, so you will be in one most days."
    },
    tasks: [
      { kind: "Pair work", text: "One of you runs a shop with five items and prices written on paper; the other buys two things using 我要, 多少錢 and a measure word. The shopkeeper asks 要袋子嗎？ and gives change. Then swap." },
      { kind: "Out in Taipei", text: "Buy your lunch at a convenience store using only Mandarin. Say 我要這個, answer the heating and bag questions, and catch the total before you look at the screen." }
    ]
  },

  /* ================= LESSON 3 ================= */
  {
    id: "food", n: 3, title: "Ordering breakfast and drinks", zhTitle: "點餐", minutes: 20, ready: true,
    cando: [
      "Order food and a drink with a measure word",
      "Choose when asked A 還是 B",
      "Say the size, temperature, sweetness and ice I want",
      "Say whether I am eating in or taking away",
      "Finish my order with 這樣就好"
    ],
    parts: [
      {
        title: "At the breakfast shop", zhTitle: "在早餐店",
        scene: "A breakfast shop (早餐店) near campus, 8 a.m., a queue behind you.",
        speakers: { A: "Shop owner (老闆娘)", B: "You" },
        dialogue: [
          { who: "A", zh: "早安！要吃什麼？", zy: "ㄗㄠˇ ㄢ！ㄧㄠˋ ㄔ ㄕㄣˊ ˙ㄇㄜ？", py: "Zǎo'ān! Yào chī shénme?", en: "Morning! What would you like?" },
          { who: "B", zh: "我要一個火腿蛋餅。", zy: "ㄨㄛˇ ㄧㄠˋ ㄧˊ ˙ㄍㄜ ㄏㄨㄛˇ ㄊㄨㄟˇ ㄉㄢˋ ㄅㄧㄥˇ。", py: "Wǒ yào yí ge huǒtuǐ dànbǐng.", en: "I'd like a ham egg crepe." },
          { who: "A", zh: "飲料呢？", zy: "ㄧㄣˇ ㄌㄧㄠˋ ˙ㄋㄜ？", py: "Yǐnliào ne?", en: "And to drink?" },
          { who: "B", zh: "一杯奶茶，大杯的。", zy: "ㄧˋ ㄅㄟ ㄋㄞˇ ㄔㄚˊ，ㄉㄚˋ ㄅㄟ ˙ㄉㄜ。", py: "Yì bēi nǎichá, dà bēi de.", en: "A milk tea, a large one." },
          { who: "A", zh: "冰的還是熱的？", zy: "ㄅㄧㄥ ˙ㄉㄜ ㄏㄞˊ ㄕˋ ㄖㄜˋ ˙ㄉㄜ？", py: "Bīng de háishì rè de?", en: "Iced or hot?" },
          { who: "B", zh: "冰的，少糖。", zy: "ㄅㄧㄥ ˙ㄉㄜ，ㄕㄠˇ ㄊㄤˊ。", py: "Bīng de, shǎo táng.", en: "Iced, less sugar." },
          { who: "A", zh: "內用還是外帶？", zy: "ㄋㄟˋ ㄩㄥˋ ㄏㄞˊ ㄕˋ ㄨㄞˋ ㄉㄞˋ？", py: "Nèiyòng háishì wàidài?", en: "For here or to go?" },
          { who: "B", zh: "外帶。這樣就好，謝謝。", zy: "ㄨㄞˋ ㄉㄞˋ。ㄓㄜˋ ㄧㄤˋ ㄐㄧㄡˋ ㄏㄠˇ，ㄒㄧㄝˋ ˙ㄒㄧㄝ。", py: "Wàidài. Zhèyàng jiù hǎo, xièxie.", en: "To go. That's all, thanks." }
        ],
        vocab: [
          { zh: "早餐店", zy: "ㄗㄠˇ ㄘㄢ ㄉㄧㄢˋ", py: "zǎocān diàn", pos: "N", en: "breakfast shop" },
          { zh: "早安", zy: "ㄗㄠˇ ㄢ", py: "zǎo'ān", pos: "Phr", en: "good morning" },
          { zh: "吃", zy: "ㄔ", py: "chī", pos: "V", en: "to eat" },
          { zh: "火腿", zy: "ㄏㄨㄛˇ ㄊㄨㄟˇ", py: "huǒtuǐ", pos: "N", en: "ham" },
          { zh: "蛋餅", zy: "ㄉㄢˋ ㄅㄧㄥˇ", py: "dànbǐng", pos: "N", en: "egg crepe" },
          { zh: "飲料", zy: "ㄧㄣˇ ㄌㄧㄠˋ", py: "yǐnliào", pos: "N", en: "a drink" },
          { zh: "杯", zy: "ㄅㄟ", py: "bēi", pos: "M", en: "cup (measure word)" },
          { zh: "奶茶", zy: "ㄋㄞˇ ㄔㄚˊ", py: "nǎichá", pos: "N", en: "milk tea" },
          { zh: "大杯", zy: "ㄉㄚˋ ㄅㄟ", py: "dà bēi", pos: "Phr", en: "large (drink)" },
          { zh: "冰", zy: "ㄅㄧㄥ", py: "bīng", pos: "Vs", en: "iced, cold" },
          { zh: "還是", zy: "ㄏㄞˊ ㄕˋ", py: "háishì", pos: "Conj", en: "or (in a question)" },
          { zh: "熱", zy: "ㄖㄜˋ", py: "rè", pos: "Vs", en: "hot" },
          { zh: "少糖", zy: "ㄕㄠˇ ㄊㄤˊ", py: "shǎo táng", pos: "Phr", en: "less sugar" },
          { zh: "內用", zy: "ㄋㄟˋ ㄩㄥˋ", py: "nèiyòng", pos: "V", en: "to eat in" },
          { zh: "外帶", zy: "ㄨㄞˋ ㄉㄞˋ", py: "wàidài", pos: "V", en: "to take away" },
          { zh: "這樣就好", zy: "ㄓㄜˋ ㄧㄤˋ ㄐㄧㄡˋ ㄏㄠˇ", py: "zhèyàng jiù hǎo", pos: "Phr", en: "that's all" }
        ]
      },
      {
        title: "At the drink shop", zhTitle: "在飲料店",
        scene: "Afternoon. You queue at a tea shop on the way back to campus.",
        speakers: { A: "Staff (店員)", B: "You" },
        dialogue: [
          { who: "A", zh: "你好，要喝什麼？", zy: "ㄋㄧˇ ㄏㄠˇ，ㄧㄠˋ ㄏㄜ ㄕㄣˊ ˙ㄇㄜ？", py: "Nǐ hǎo, yào hē shénme?", en: "Hi, what would you like to drink?" },
          { who: "B", zh: "我要一杯珍珠奶茶。", zy: "ㄨㄛˇ ㄧㄠˋ ㄧˋ ㄅㄟ ㄓㄣ ㄓㄨ ㄋㄞˇ ㄔㄚˊ。", py: "Wǒ yào yì bēi zhēnzhū nǎichá.", en: "I'd like a bubble milk tea." },
          { who: "A", zh: "中杯還是大杯？", zy: "ㄓㄨㄥ ㄅㄟ ㄏㄞˊ ㄕˋ ㄉㄚˋ ㄅㄟ？", py: "Zhōng bēi háishì dà bēi?", en: "Medium or large?" },
          { who: "B", zh: "中杯。", zy: "ㄓㄨㄥ ㄅㄟ。", py: "Zhōng bēi.", en: "Medium." },
          { who: "A", zh: "甜度冰塊呢？", zy: "ㄊㄧㄢˊ ㄉㄨˋ ㄅㄧㄥ ㄎㄨㄞˋ ˙ㄋㄜ？", py: "Tiándù bīngkuài ne?", en: "And sugar and ice?" },
          { who: "B", zh: "半糖少冰。", zy: "ㄅㄢˋ ㄊㄤˊ ㄕㄠˇ ㄅㄧㄥ。", py: "Bàn táng shǎo bīng.", en: "Half sugar, less ice." },
          { who: "A", zh: "好，五十五塊。要袋子嗎？", zy: "ㄏㄠˇ，ㄨˇ ㄕˊ ㄨˇ ㄎㄨㄞˋ。ㄧㄠˋ ㄉㄞˋ ˙ㄗ ˙ㄇㄚ？", py: "Hǎo, wǔshíwǔ kuài. Yào dàizi ma?", en: "OK, 55 dollars. Do you need a bag?" },
          { who: "B", zh: "不用，我直接拿。", zy: "ㄅㄨˊ ㄩㄥˋ，ㄨㄛˇ ㄓˊ ㄐㄧㄝ ㄋㄚˊ。", py: "Búyòng, wǒ zhíjiē ná.", en: "No need, I'll just carry it." }
        ],
        vocab: [
          { zh: "喝", zy: "ㄏㄜ", py: "hē", pos: "V", en: "to drink" },
          { zh: "珍珠奶茶", zy: "ㄓㄣ ㄓㄨ ㄋㄞˇ ㄔㄚˊ", py: "zhēnzhū nǎichá", pos: "N", en: "bubble milk tea" },
          { zh: "中杯", zy: "ㄓㄨㄥ ㄅㄟ", py: "zhōng bēi", pos: "Phr", en: "medium (drink)" },
          { zh: "甜度", zy: "ㄊㄧㄢˊ ㄉㄨˋ", py: "tiándù", pos: "N", en: "sweetness level" },
          { zh: "冰塊", zy: "ㄅㄧㄥ ㄎㄨㄞˋ", py: "bīngkuài", pos: "N", en: "ice (cubes)" },
          { zh: "半糖", zy: "ㄅㄢˋ ㄊㄤˊ", py: "bàn táng", pos: "Phr", en: "half sugar" },
          { zh: "少冰", zy: "ㄕㄠˇ ㄅㄧㄥ", py: "shǎo bīng", pos: "Phr", en: "less ice" },
          { zh: "直接", zy: "ㄓˊ ㄐㄧㄝ", py: "zhíjiē", pos: "Adv", en: "directly, just" },
          { zh: "拿", zy: "ㄋㄚˊ", py: "ná", pos: "V", en: "to carry, to take" }
        ],
        more: {
          title: "Breakfast menu and drink options",
          use: "Point at the menu and say 我要 with any of these. Drink shops all over Taipei also ask about sugar and ice.",
          items: [
            { zh: "飯糰", zy: "ㄈㄢˋ ㄊㄨㄢˊ", py: "fàntuán", en: "rice roll" },
            { zh: "蘿蔔糕", zy: "ㄌㄨㄛˊ ˙ㄅㄛ ㄍㄠ", py: "luóbo gāo", en: "turnip cake" },
            { zh: "三明治", zy: "ㄙㄢ ㄇㄧㄥˊ ㄓˋ", py: "sānmíngzhì", en: "sandwich" },
            { zh: "漢堡", zy: "ㄏㄢˋ ㄅㄠˇ", py: "hànbǎo", en: "burger" },
            { zh: "鐵板麵", zy: "ㄊㄧㄝˇ ㄅㄢˇ ㄇㄧㄢˋ", py: "tiěbǎn miàn", en: "griddle noodles" },
            { zh: "豆漿", zy: "ㄉㄡˋ ㄐㄧㄤ", py: "dòujiāng", en: "soy milk" },
            { zh: "紅茶", zy: "ㄏㄨㄥˊ ㄔㄚˊ", py: "hóngchá", en: "black tea" },
            { zh: "咖啡", zy: "ㄎㄚ ㄈㄟ", py: "kāfēi", en: "coffee" },
            { zh: "無糖", zy: "ㄨˊ ㄊㄤˊ", py: "wú táng", en: "no sugar" },
            { zh: "微糖", zy: "ㄨㄟ ㄊㄤˊ", py: "wēi táng", en: "a little sugar" },
            { zh: "去冰", zy: "ㄑㄩˋ ㄅㄧㄥ", py: "qù bīng", en: "no ice" },
            { zh: "不要辣", zy: "ㄅㄨˊ ㄧㄠˋ ㄌㄚˋ", py: "búyào là", en: "not spicy" }
          ]
        }
      }
    ],
    grammar: [
      {
        title: "Choices with 還是",
        fn: "Offers a choice in a question: A or B?",
        structures: [
          { label: "Question", zh: "冰的還是熱的？", zy: "ㄅㄧㄥ ˙ㄉㄜ ㄏㄞˊ ㄕˋ ㄖㄜˋ ˙ㄉㄜ？", py: "Bīng de háishì rè de?", en: "Iced or hot?" },
          { label: "Answer", zh: "冰的。", zy: "ㄅㄧㄥ ˙ㄉㄜ。", py: "Bīng de.", en: "Iced." }
        ],
        usage: "Answer by simply naming the one you want. 還是 means 'or' only in questions; in a statement, 'or' is 或是 (huòshì)."
      },
      {
        title: "'The … one' with 的",
        fn: "Turns a describing word into 'the … one', so you can drop the noun once it is clear.",
        structures: [
          { label: "Statement", zh: "我要冰的。", zy: "ㄨㄛˇ ㄧㄠˋ ㄅㄧㄥ ˙ㄉㄜ。", py: "Wǒ yào bīng de.", en: "I'd like the iced one." },
          { label: "Negative", zh: "我不要大杯的。", zy: "ㄨㄛˇ ㄅㄨˊ ㄧㄠˋ ㄉㄚˋ ㄅㄟ ˙ㄉㄜ。", py: "Wǒ búyào dà bēi de.", en: "I don't want the large one." },
          { label: "Question", zh: "你要熱的嗎？", zy: "ㄋㄧˇ ㄧㄠˋ ㄖㄜˋ ˙ㄉㄜ ˙ㄇㄚ？", py: "Nǐ yào rè de ma?", en: "Do you want a hot one?" }
        ],
        usage: "This is the same 的 as in 臺科大的學生 (Lesson 1). Here nothing follows it, so it means 'one'."
      },
      {
        title: "'What about …?' with 呢",
        fn: "Asks about the next thing without a full question.",
        structures: [
          { label: "Question", zh: "飲料呢？", zy: "ㄧㄣˇ ㄌㄧㄠˋ ˙ㄋㄜ？", py: "Yǐnliào ne?", en: "And to drink?" },
          { label: "Question", zh: "甜度冰塊呢？", zy: "ㄊㄧㄢˊ ㄉㄨˋ ㄅㄧㄥ ㄎㄨㄞˋ ˙ㄋㄜ？", py: "Tiándù bīngkuài ne?", en: "And sugar and ice?" }
        ],
        usage: "Lesson 1 used 你呢 for 'and you?'. Any noun works in front of 呢. You will hear it from the person taking your order more than you say it."
      },
      {
        title: "'That's enough' with 就好",
        fn: "Says that something is enough, to close an order or turn down extras.",
        structures: [
          { label: "Statement", zh: "這樣就好。", zy: "ㄓㄜˋ ㄧㄤˋ ㄐㄧㄡˋ ㄏㄠˇ。", py: "Zhèyàng jiù hǎo.", en: "That's all." },
          { label: "Statement", zh: "一個就好。", zy: "ㄧˊ ˙ㄍㄜ ㄐㄧㄡˋ ㄏㄠˇ。", py: "Yí ge jiù hǎo.", en: "Just one is fine." }
        ],
        usage: "Put the amount or thing first, then 就好."
      }
    ],
    culture: {
      title: "Breakfast shops and drink shops",
      body: "Breakfast shops open early and close around noon, and most are run by a family. The people behind the counter are 老闆 (boss) and 老闆娘 (the boss's wife, or a woman who runs the shop), and calling them that is normal and friendly. Drink shops make every drink to order: 全糖 (full sugar) is very sweet, so many locals order 半糖 or 微糖."
    },
    tasks: [
      { kind: "Pair work", text: "Make a breakfast menu with prices from the word list. One of you takes orders and asks 冰的還是熱的？, 內用還是外帶？ and 甜度冰塊呢？; the other orders a food and a drink and finishes with 這樣就好." },
      { kind: "Out in Taipei", text: "Order breakfast at a 早餐店 using only Mandarin, then order a drink at a tea shop and set the sugar and ice yourself." }
    ]
  },

  /* ================= LESSON 4 ================= */
  {
    id: "directions", n: 4, title: "Finding your way", zhTitle: "問路", minutes: 20, ready: true,
    cando: [
      "Ask where a place is with 在哪裡",
      "Understand go straight, turn left and turn right",
      "Ask which MRT line to take, and follow 先…然後… directions",
      "Ask whether a bus goes somewhere, and how long it takes",
      "Thank someone, and answer 不客氣"
    ],
    parts: [
      {
        title: "Where is the MRT?", zhTitle: "捷運站在哪裡？",
        scene: "Your first trip off campus. You are near Gongguan, heading for Taipei Main Station, and not sure which way the MRT is.",
        speakers: { A: "Passer-by (路人)", B: "You" },
        dialogue: [
          { who: "B", zh: "不好意思，請問，捷運站在哪裡？", zy: "ㄅㄨˋ ㄏㄠˇ ㄧˋ ˙ㄙ，ㄑㄧㄥˇ ㄨㄣˋ，ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ？", py: "Bù hǎoyìsi, qǐngwèn, jiéyùn zhàn zài nǎlǐ?", en: "Excuse me, where is the MRT station?" },
          { who: "A", zh: "捷運站？往前走，到紅綠燈左轉。", zy: "ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ？ㄨㄤˇ ㄑㄧㄢˊ ㄗㄡˇ，ㄉㄠˋ ㄏㄨㄥˊ ㄌㄩˋ ㄉㄥ ㄗㄨㄛˇ ㄓㄨㄢˇ。", py: "Jiéyùn zhàn? Wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn.", en: "The MRT station? Go straight, and turn left at the traffic lights." },
          { who: "B", zh: "遠不遠？", zy: "ㄩㄢˇ ˙ㄅㄨ ㄩㄢˇ？", py: "Yuǎn bu yuǎn?", en: "Is it far?" },
          { who: "A", zh: "不遠，走路五分鐘。", zy: "ㄅㄨˋ ㄩㄢˇ，ㄗㄡˇ ㄌㄨˋ ㄨˇ ㄈㄣ ㄓㄨㄥ。", py: "Bù yuǎn, zǒulù wǔ fēnzhōng.", en: "Not far, a five-minute walk." },
          { who: "B", zh: "我要去臺北車站，要搭哪條線？", zy: "ㄨㄛˇ ㄧㄠˋ ㄑㄩˋ ㄊㄞˊ ㄅㄟˇ ㄔㄜ ㄓㄢˋ，ㄧㄠˋ ㄉㄚ ㄋㄚˇ ㄊㄧㄠˊ ㄒㄧㄢˋ？", py: "Wǒ yào qù Táiběi Chēzhàn, yào dā nǎ tiáo xiàn?", en: "I'm going to Taipei Main Station. Which line do I take?" },
          { who: "A", zh: "先搭綠線，然後在西門換藍線。", zy: "ㄒㄧㄢ ㄉㄚ ㄌㄩˋ ㄒㄧㄢˋ，ㄖㄢˊ ㄏㄡˋ ㄗㄞˋ ㄒㄧ ㄇㄣˊ ㄏㄨㄢˋ ㄌㄢˊ ㄒㄧㄢˋ。", py: "Xiān dā lǜ xiàn, ránhòu zài Xīmén huàn lán xiàn.", en: "Take the green line first, then change to the blue line at Ximen." },
          { who: "B", zh: "好，謝謝你！", zy: "ㄏㄠˇ，ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄋㄧˇ！", py: "Hǎo, xièxie nǐ!", en: "OK, thank you!" },
          { who: "A", zh: "不客氣。", zy: "ㄅㄨˊ ㄎㄜˋ ㄑㄧˋ。", py: "Bú kèqì.", en: "You're welcome." }
        ],
        vocab: [
          { zh: "不好意思", zy: "ㄅㄨˋ ㄏㄠˇ ㄧˋ ˙ㄙ", py: "bù hǎoyìsi", pos: "Phr", en: "excuse me, sorry" },
          { zh: "捷運站", zy: "ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ", py: "jiéyùn zhàn", pos: "N", en: "MRT station" },
          { zh: "在", zy: "ㄗㄞˋ", py: "zài", pos: "V", en: "to be at, to be in" },
          { zh: "哪裡", zy: "ㄋㄚˇ ㄌㄧˇ", py: "nǎlǐ", pos: "QW", en: "where" },
          { zh: "往前走", zy: "ㄨㄤˇ ㄑㄧㄢˊ ㄗㄡˇ", py: "wǎng qián zǒu", pos: "Phr", en: "go straight ahead" },
          { zh: "到", zy: "ㄉㄠˋ", py: "dào", pos: "Prep", en: "to, on reaching" },
          { zh: "紅綠燈", zy: "ㄏㄨㄥˊ ㄌㄩˋ ㄉㄥ", py: "hónglǜdēng", pos: "N", en: "traffic lights" },
          { zh: "左轉", zy: "ㄗㄨㄛˇ ㄓㄨㄢˇ", py: "zuǒ zhuǎn", pos: "V", en: "to turn left" },
          { zh: "右轉", zy: "ㄧㄡˋ ㄓㄨㄢˇ", py: "yòu zhuǎn", pos: "V", en: "to turn right" },
          { zh: "遠", zy: "ㄩㄢˇ", py: "yuǎn", pos: "Vs", en: "far" },
          { zh: "走路", zy: "ㄗㄡˇ ㄌㄨˋ", py: "zǒulù", pos: "V", en: "to walk, on foot" },
          { zh: "分鐘", zy: "ㄈㄣ ㄓㄨㄥ", py: "fēnzhōng", pos: "N", en: "minute" },
          { zh: "去", zy: "ㄑㄩˋ", py: "qù", pos: "V", en: "to go" },
          { zh: "搭", zy: "ㄉㄚ", py: "dā", pos: "V", en: "to take (transport)" },
          { zh: "條", zy: "ㄊㄧㄠˊ", py: "tiáo", pos: "M", en: "measure word for lines and roads" },
          { zh: "線", zy: "ㄒㄧㄢˋ", py: "xiàn", pos: "N", en: "(MRT) line" },
          { zh: "先", zy: "ㄒㄧㄢ", py: "xiān", pos: "Adv", en: "first" },
          { zh: "然後", zy: "ㄖㄢˊ ㄏㄡˋ", py: "ránhòu", pos: "Conj", en: "then, after that" },
          { zh: "換", zy: "ㄏㄨㄢˋ", py: "huàn", pos: "V", en: "to change (lines)" },
          { zh: "不客氣", zy: "ㄅㄨˊ ㄎㄜˋ ㄑㄧˋ", py: "bú kèqì", pos: "Phr", en: "you're welcome" }
        ],
        names: [
          { zh: "公館", zy: "ㄍㄨㄥ ㄍㄨㄢˇ", py: "Gōngguǎn", en: "Gongguan, the area by NTUST and NTU" },
          { zh: "臺北車站", zy: "ㄊㄞˊ ㄅㄟˇ ㄔㄜ ㄓㄢˋ", py: "Táiběi Chēzhàn", en: "Taipei Main Station" },
          { zh: "西門", zy: "ㄒㄧ ㄇㄣˊ", py: "Xīmén", en: "Ximen, an MRT station and shopping area" }
        ]
      },
      {
        title: "Taking the bus", zhTitle: "搭公車",
        scene: "Evening. You want to go to a night market by bus and check with the driver as you get on.",
        speakers: { A: "Bus driver (司機)", B: "You" },
        dialogue: [
          { who: "B", zh: "請問，這班公車有到夜市嗎？", zy: "ㄑㄧㄥˇ ㄨㄣˋ，ㄓㄜˋ ㄅㄢ ㄍㄨㄥ ㄔㄜ ㄧㄡˇ ㄉㄠˋ ㄧㄝˋ ㄕˋ ˙ㄇㄚ？", py: "Qǐngwèn, zhè bān gōngchē yǒu dào yèshì ma?", en: "Excuse me, does this bus go to the night market?" },
          { who: "A", zh: "有。上車刷卡。", zy: "ㄧㄡˇ。ㄕㄤˋ ㄔㄜ ㄕㄨㄚ ㄎㄚˇ。", py: "Yǒu. Shàngchē shuākǎ.", en: "Yes. Tap your card as you get on." },
          { who: "B", zh: "到夜市要多久？", zy: "ㄉㄠˋ ㄧㄝˋ ㄕˋ ㄧㄠˋ ㄉㄨㄛ ㄐㄧㄡˇ？", py: "Dào yèshì yào duōjiǔ?", en: "How long does it take to the night market?" },
          { who: "A", zh: "大概二十分鐘。", zy: "ㄉㄚˋ ㄍㄞˋ ㄦˋ ㄕˊ ㄈㄣ ㄓㄨㄥ。", py: "Dàgài èrshí fēnzhōng.", en: "About twenty minutes." },
          { who: "B", zh: "到了可以告訴我嗎？", zy: "ㄉㄠˋ ˙ㄌㄜ ㄎㄜˇ ㄧˇ ㄍㄠˋ ㄙㄨˋ ㄨㄛˇ ˙ㄇㄚ？", py: "Dào le kěyǐ gàosù wǒ ma?", en: "Could you tell me when we get there?" },
          { who: "A", zh: "好，沒問題。", zy: "ㄏㄠˇ，ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ。", py: "Hǎo, méi wèntí.", en: "Sure, no problem." },
          { who: "A", zh: "夜市到了！", zy: "ㄧㄝˋ ㄕˋ ㄉㄠˋ ˙ㄌㄜ！", py: "Yèshì dào le!", en: "Here's the night market!" },
          { who: "B", zh: "謝謝！我要下車。", zy: "ㄒㄧㄝˋ ˙ㄒㄧㄝ！ㄨㄛˇ ㄧㄠˋ ㄒㄧㄚˋ ㄔㄜ。", py: "Xièxie! Wǒ yào xiàchē.", en: "Thanks! I'm getting off." }
        ],
        vocab: [
          { zh: "班", zy: "ㄅㄢ", py: "bān", pos: "M", en: "measure word for scheduled buses and trains" },
          { zh: "公車", zy: "ㄍㄨㄥ ㄔㄜ", py: "gōngchē", pos: "N", en: "bus" },
          { zh: "有到", zy: "ㄧㄡˇ ㄉㄠˋ", py: "yǒu dào", pos: "Phr", en: "to go to, to stop at (Taiwan usage)" },
          { zh: "夜市", zy: "ㄧㄝˋ ㄕˋ", py: "yèshì", pos: "N", en: "night market" },
          { zh: "上車", zy: "ㄕㄤˋ ㄔㄜ", py: "shàngchē", pos: "V", en: "to get on" },
          { zh: "刷卡", zy: "ㄕㄨㄚ ㄎㄚˇ", py: "shuākǎ", pos: "V", en: "to tap or swipe a card" },
          { zh: "多久", zy: "ㄉㄨㄛ ㄐㄧㄡˇ", py: "duōjiǔ", pos: "QW", en: "how long" },
          { zh: "大概", zy: "ㄉㄚˋ ㄍㄞˋ", py: "dàgài", pos: "Adv", en: "about, probably" },
          { zh: "了", zy: "˙ㄌㄜ", py: "le", pos: "Ptc", en: "marks a change (now…)" },
          { zh: "可以", zy: "ㄎㄜˇ ㄧˇ", py: "kěyǐ", pos: "V", en: "can, may" },
          { zh: "告訴", zy: "ㄍㄠˋ ㄙㄨˋ", py: "gàosù", pos: "V", en: "to tell" },
          { zh: "沒問題", zy: "ㄇㄟˊ ㄨㄣˋ ㄊㄧˊ", py: "méi wèntí", pos: "Phr", en: "no problem" },
          { zh: "下車", zy: "ㄒㄧㄚˋ ㄔㄜ", py: "xiàchē", pos: "V", en: "to get off" }
        ],
        more: {
          title: "Around the city",
          use: "Places and transport you will ask about in your first weeks. Put any place in front of 在哪裡.",
          items: [
            { zh: "捷運", zy: "ㄐㄧㄝˊ ㄩㄣˋ", py: "jiéyùn", en: "MRT" },
            { zh: "計程車", zy: "ㄐㄧˋ ㄔㄥˊ ㄔㄜ", py: "jìchéngchē", en: "taxi" },
            { zh: "出口", zy: "ㄔㄨ ㄎㄡˇ", py: "chūkǒu", en: "exit" },
            { zh: "廁所", zy: "ㄘㄜˋ ㄙㄨㄛˇ", py: "cèsuǒ", en: "toilet" },
            { zh: "便利商店", zy: "ㄅㄧㄢˋ ㄌㄧˋ ㄕㄤ ㄉㄧㄢˋ", py: "biànlì shāngdiàn", en: "convenience store" },
            { zh: "路口", zy: "ㄌㄨˋ ㄎㄡˇ", py: "lùkǒu", en: "intersection" },
            { zh: "對面", zy: "ㄉㄨㄟˋ ㄇㄧㄢˋ", py: "duìmiàn", en: "opposite" },
            { zh: "旁邊", zy: "ㄆㄤˊ ㄅㄧㄢ", py: "pángbiān", en: "next to" }
          ]
        }
      }
    ],
    grammar: [
      {
        title: "Where is …? with 在哪裡",
        fn: "Asks where a place or thing is, and says where it is.",
        structures: [
          { label: "Question", zh: "捷運站在哪裡？", zy: "ㄐㄧㄝˊ ㄩㄣˋ ㄓㄢˋ ㄗㄞˋ ㄋㄚˇ ㄌㄧˇ？", py: "Jiéyùn zhàn zài nǎlǐ?", en: "Where is the MRT station?" },
          { label: "Statement", zh: "廁所在對面。", zy: "ㄘㄜˋ ㄙㄨㄛˇ ㄗㄞˋ ㄉㄨㄟˋ ㄇㄧㄢˋ。", py: "Cèsuǒ zài duìmiàn.", en: "The toilet is opposite." },
          { label: "Negative", zh: "廁所不在這裡。", zy: "ㄘㄜˋ ㄙㄨㄛˇ ㄅㄨˊ ㄗㄞˋ ㄓㄜˋ ㄌㄧˇ。", py: "Cèsuǒ bú zài zhèlǐ.", en: "The toilet isn't here." }
        ],
        usage: "Start with 請問 when you ask a stranger, or 不好意思，請問 to stop someone who is walking past."
      },
      {
        title: "Yes-or-no without 嗎: 遠不遠",
        fn: "Asks a yes-or-no question by saying a word, then 不 and the same word again.",
        structures: [
          { label: "Question", zh: "遠不遠？", zy: "ㄩㄢˇ ˙ㄅㄨ ㄩㄢˇ？", py: "Yuǎn bu yuǎn?", en: "Is it far?" },
          { label: "Answer", zh: "不遠。", zy: "ㄅㄨˋ ㄩㄢˇ。", py: "Bù yuǎn.", en: "Not far." },
          { label: "Question", zh: "貴不貴？", zy: "ㄍㄨㄟˋ ˙ㄅㄨ ㄍㄨㄟˋ？", py: "Guì bu guì?", en: "Is it expensive?" }
        ],
        usage: "It asks the same thing as 嗎 and is very common in speech. Never use both together: say 遠不遠？ or 遠嗎？, not 遠不遠嗎？."
      },
      {
        title: "First …, then … with 先…然後…",
        fn: "Puts steps in order. Listen for 先 and 然後 to know how many steps there are.",
        structures: [
          { label: "Statement", zh: "先搭綠線，然後換藍線。", zy: "ㄒㄧㄢ ㄉㄚ ㄌㄩˋ ㄒㄧㄢˋ，ㄖㄢˊ ㄏㄡˋ ㄏㄨㄢˋ ㄌㄢˊ ㄒㄧㄢˋ。", py: "Xiān dā lǜ xiàn, ránhòu huàn lán xiàn.", en: "First take the green line, then change to the blue line." }
        ],
        usage: "先 goes before the first verb. 然後 starts the next step."
      },
      {
        title: "Directions with 往 and 到",
        fn: "往 means 'towards'. 到 plus a place means 'when you get to'.",
        structures: [
          { label: "Statement", zh: "往前走。", zy: "ㄨㄤˇ ㄑㄧㄢˊ ㄗㄡˇ。", py: "Wǎng qián zǒu.", en: "Go straight ahead." },
          { label: "Statement", zh: "到路口右轉。", zy: "ㄉㄠˋ ㄌㄨˋ ㄎㄡˇ ㄧㄡˋ ㄓㄨㄢˇ。", py: "Dào lùkǒu yòu zhuǎn.", en: "Turn right at the intersection." }
        ],
        usage: "The place always comes before the action: 到紅綠燈左轉 is 'at the lights, turn left'."
      }
    ],
    culture: {
      title: "Getting around Taipei",
      body: "People name MRT lines by colour as often as by name: 紅線 red, 藍線 blue, 綠線 green, 橘線 orange, 棕線 brown. Exits are numbered, so agree on one when you meet someone. Eating and drinking are not allowed past the MRT ticket gates. Buses only stop if you wave at them, and some routes ask you to tap your card when you get on, when you get off, or both: the sign by the door says which."
    },
    tasks: [
      { kind: "Pair work", text: "Draw a simple map of the streets near your campus. One of you asks 請問，…在哪裡？; the other gives directions with 往前走, 左轉, 右轉 and 先…然後…. Then swap." },
      { kind: "Out in Taipei", text: "Ask a stranger for directions once this week, even to somewhere you know. Then take a bus somewhere new and ask the driver 這班公車有到…嗎？." }
    ]
  },

  /* ================= LESSON 5 ================= */
  {
    id: "clinic", n: 5, title: "Seeing a doctor", zhTitle: "看醫生", minutes: 20, ready: true,
    cando: [
      "Say I want to see a doctor, and hand over my NHI card",
      "Say what hurts with …痛, and describe common symptoms",
      "Answer 有沒有 questions about my symptoms and allergies",
      "Understand how often and when to take medicine",
      "Buy everyday medicine at a pharmacy"
    ],
    parts: [
      {
        title: "At the clinic", zhTitle: "在診所",
        scene: "You woke up with a fever. You walk into a neighbourhood clinic (診所) with your health insurance card.",
        speakers: { A: "Front desk (櫃檯)", C: "Doctor (醫生)", B: "You" },
        dialogue: [
          { who: "A", zh: "你好，第一次來嗎？", zy: "ㄋㄧˇ ㄏㄠˇ，ㄉㄧˋ ㄧ ㄘˋ ㄌㄞˊ ˙ㄇㄚ？", py: "Nǐ hǎo, dì yī cì lái ma?", en: "Hello, is this your first visit?" },
          { who: "B", zh: "對。我要看醫生，這是我的健保卡。", zy: "ㄉㄨㄟˋ。ㄨㄛˇ ㄧㄠˋ ㄎㄢˋ ㄧ ㄕㄥ，ㄓㄜˋ ㄕˋ ㄨㄛˇ ˙ㄉㄜ ㄐㄧㄢˋ ㄅㄠˇ ㄎㄚˇ。", py: "Duì. Wǒ yào kàn yīshēng, zhè shì wǒ de jiànbǎokǎ.", en: "Yes. I'd like to see a doctor. Here's my health insurance card." },
          { who: "A", zh: "好，請坐一下。", zy: "ㄏㄠˇ，ㄑㄧㄥˇ ㄗㄨㄛˋ ㄧˊ ㄒㄧㄚˋ。", py: "Hǎo, qǐng zuò yíxià.", en: "OK, please take a seat." },
          { who: "C", zh: "你哪裡不舒服？", zy: "ㄋㄧˇ ㄋㄚˇ ㄌㄧˇ ㄅㄨˋ ㄕㄨ ˙ㄈㄨ？", py: "Nǐ nǎlǐ bù shūfu?", en: "What's the problem? (literally: where do you feel unwell?)" },
          { who: "B", zh: "我頭痛，喉嚨也很痛。", zy: "ㄨㄛˇ ㄊㄡˊ ㄊㄨㄥˋ，ㄏㄡˊ ㄌㄨㄥˊ ㄧㄝˇ ㄏㄣˇ ㄊㄨㄥˋ。", py: "Wǒ tóu tòng, hóulóng yě hěn tòng.", en: "I have a headache, and my throat hurts too." },
          { who: "C", zh: "有沒有發燒？", zy: "ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄈㄚ ㄕㄠ？", py: "Yǒu méiyǒu fāshāo?", en: "Do you have a fever?" },
          { who: "B", zh: "有，昨天開始的。", zy: "ㄧㄡˇ，ㄗㄨㄛˊ ㄊㄧㄢ ㄎㄞ ㄕˇ ˙ㄉㄜ。", py: "Yǒu, zuótiān kāishǐ de.", en: "Yes, since yesterday." },
          { who: "C", zh: "是感冒。這個藥一天吃三次，飯後吃。", zy: "ㄕˋ ㄍㄢˇ ㄇㄠˋ。ㄓㄜˋ ˙ㄍㄜ ㄧㄠˋ ㄧˋ ㄊㄧㄢ ㄔ ㄙㄢ ㄘˋ，ㄈㄢˋ ㄏㄡˋ ㄔ。", py: "Shì gǎnmào. Zhège yào yì tiān chī sān cì, fàn hòu chī.", en: "It's a cold. Take this medicine three times a day, after meals." },
          { who: "B", zh: "好，謝謝醫生。", zy: "ㄏㄠˇ，ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄧ ㄕㄥ。", py: "Hǎo, xièxie yīshēng.", en: "OK, thank you, doctor." }
        ],
        vocab: [
          { zh: "診所", zy: "ㄓㄣˇ ㄙㄨㄛˇ", py: "zhěnsuǒ", pos: "N", en: "clinic" },
          { zh: "第一次", zy: "ㄉㄧˋ ㄧ ㄘˋ", py: "dì yī cì", pos: "Phr", en: "the first time" },
          { zh: "來", zy: "ㄌㄞˊ", py: "lái", pos: "V", en: "to come" },
          { zh: "看醫生", zy: "ㄎㄢˋ ㄧ ㄕㄥ", py: "kàn yīshēng", pos: "V", en: "to see a doctor" },
          { zh: "醫生", zy: "ㄧ ㄕㄥ", py: "yīshēng", pos: "N", en: "doctor" },
          { zh: "健保卡", zy: "ㄐㄧㄢˋ ㄅㄠˇ ㄎㄚˇ", py: "jiànbǎokǎ", pos: "N", en: "health insurance (NHI) card" },
          { zh: "請坐", zy: "ㄑㄧㄥˇ ㄗㄨㄛˋ", py: "qǐng zuò", pos: "Phr", en: "please sit down" },
          { zh: "一下", zy: "ㄧˊ ㄒㄧㄚˋ", py: "yíxià", pos: "Adv", en: "for a moment (softens a request)" },
          { zh: "不舒服", zy: "ㄅㄨˋ ㄕㄨ ˙ㄈㄨ", py: "bù shūfu", pos: "Vs", en: "unwell" },
          { zh: "頭", zy: "ㄊㄡˊ", py: "tóu", pos: "N", en: "head" },
          { zh: "痛", zy: "ㄊㄨㄥˋ", py: "tòng", pos: "Vs", en: "painful, to hurt" },
          { zh: "喉嚨", zy: "ㄏㄡˊ ㄌㄨㄥˊ", py: "hóulóng", pos: "N", en: "throat" },
          { zh: "發燒", zy: "ㄈㄚ ㄕㄠ", py: "fāshāo", pos: "V", en: "to have a fever" },
          { zh: "昨天", zy: "ㄗㄨㄛˊ ㄊㄧㄢ", py: "zuótiān", pos: "N", en: "yesterday" },
          { zh: "開始", zy: "ㄎㄞ ㄕˇ", py: "kāishǐ", pos: "V", en: "to start" },
          { zh: "感冒", zy: "ㄍㄢˇ ㄇㄠˋ", py: "gǎnmào", pos: "N", en: "a cold" },
          { zh: "藥", zy: "ㄧㄠˋ", py: "yào", pos: "N", en: "medicine" },
          { zh: "天", zy: "ㄊㄧㄢ", py: "tiān", pos: "N", en: "day" },
          { zh: "次", zy: "ㄘˋ", py: "cì", pos: "M", en: "time(s)" },
          { zh: "飯後", zy: "ㄈㄢˋ ㄏㄡˋ", py: "fàn hòu", pos: "Phr", en: "after meals" }
        ]
      },
      {
        title: "At the pharmacy", zhTitle: "在藥局",
        scene: "A week later you have a cough, and stop at a pharmacy (藥局) near the MRT.",
        speakers: { A: "Pharmacist (藥師)", B: "You" },
        dialogue: [
          { who: "A", zh: "你好，需要什麼？", zy: "ㄋㄧˇ ㄏㄠˇ，ㄒㄩ ㄧㄠˋ ㄕㄣˊ ˙ㄇㄜ？", py: "Nǐ hǎo, xūyào shénme?", en: "Hello, what do you need?" },
          { who: "B", zh: "我咳嗽，也流鼻水。有沒有感冒藥？", zy: "ㄨㄛˇ ㄎㄜˊ ˙ㄙㄡ，ㄧㄝˇ ㄌㄧㄡˊ ㄅㄧˊ ㄕㄨㄟˇ。ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄍㄢˇ ㄇㄠˋ ㄧㄠˋ？", py: "Wǒ késou, yě liú bíshuǐ. Yǒu méiyǒu gǎnmào yào?", en: "I have a cough and a runny nose. Do you have cold medicine?" },
          { who: "A", zh: "有。你有沒有藥物過敏？", zy: "ㄧㄡˇ。ㄋㄧˇ ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄧㄠˋ ㄨˋ ㄍㄨㄛˋ ㄇㄧㄣˇ？", py: "Yǒu. Nǐ yǒu méiyǒu yàowù guòmǐn?", en: "Yes. Are you allergic to any medicines?" },
          { who: "B", zh: "沒有。", zy: "ㄇㄟˊ ㄧㄡˇ。", py: "Méiyǒu.", en: "No." },
          { who: "A", zh: "這個一天吃三次，一次一包。多喝水，多休息。", zy: "ㄓㄜˋ ˙ㄍㄜ ㄧˋ ㄊㄧㄢ ㄔ ㄙㄢ ㄘˋ，ㄧˊ ㄘˋ ㄧˋ ㄅㄠ。ㄉㄨㄛ ㄏㄜ ㄕㄨㄟˇ，ㄉㄨㄛ ㄒㄧㄡ ㄒㄧˊ。", py: "Zhège yì tiān chī sān cì, yí cì yì bāo. Duō hē shuǐ, duō xiūxí.", en: "Take this three times a day, one packet each time. Drink lots of water and get plenty of rest." },
          { who: "B", zh: "好。多少錢？", zy: "ㄏㄠˇ。ㄉㄨㄛ ㄕㄠˇ ㄑㄧㄢˊ？", py: "Hǎo. Duōshǎo qián?", en: "OK. How much is it?" },
          { who: "A", zh: "一百五十塊。早日康復！", zy: "ㄧˋ ㄅㄞˇ ㄨˇ ㄕˊ ㄎㄨㄞˋ。ㄗㄠˇ ㄖˋ ㄎㄤ ㄈㄨˋ！", py: "Yìbǎi wǔshí kuài. Zǎorì kāngfù!", en: "150 dollars. Get well soon!" }
        ],
        vocab: [
          { zh: "藥局", zy: "ㄧㄠˋ ㄐㄩˊ", py: "yàojú", pos: "N", en: "pharmacy" },
          { zh: "需要", zy: "ㄒㄩ ㄧㄠˋ", py: "xūyào", pos: "V", en: "to need" },
          { zh: "咳嗽", zy: "ㄎㄜˊ ˙ㄙㄡ", py: "késou", pos: "V", en: "to cough" },
          { zh: "流鼻水", zy: "ㄌㄧㄡˊ ㄅㄧˊ ㄕㄨㄟˇ", py: "liú bíshuǐ", pos: "V", en: "to have a runny nose" },
          { zh: "感冒藥", zy: "ㄍㄢˇ ㄇㄠˋ ㄧㄠˋ", py: "gǎnmào yào", pos: "N", en: "cold medicine" },
          { zh: "藥物", zy: "ㄧㄠˋ ㄨˋ", py: "yàowù", pos: "N", en: "medication" },
          { zh: "過敏", zy: "ㄍㄨㄛˋ ㄇㄧㄣˇ", py: "guòmǐn", pos: "Vs", en: "allergic" },
          { zh: "包", zy: "ㄅㄠ", py: "bāo", pos: "M", en: "packet (measure word)" },
          { zh: "多", zy: "ㄉㄨㄛ", py: "duō", pos: "Adv", en: "more, a lot" },
          { zh: "休息", zy: "ㄒㄧㄡ ㄒㄧˊ", py: "xiūxí", pos: "V", en: "to rest" },
          { zh: "早日康復", zy: "ㄗㄠˇ ㄖˋ ㄎㄤ ㄈㄨˋ", py: "zǎorì kāngfù", pos: "Phr", en: "get well soon" }
        ],
        more: {
          title: "Symptoms and where to go",
          use: "Symptoms to put after 我, and the places you might need. In an emergency, dial 119 for an ambulance.",
          items: [
            { zh: "肚子痛", zy: "ㄉㄨˋ ˙ㄗ ㄊㄨㄥˋ", py: "dùzi tòng", en: "stomach ache" },
            { zh: "牙齒痛", zy: "ㄧㄚˊ ㄔˇ ㄊㄨㄥˋ", py: "yáchǐ tòng", en: "toothache" },
            { zh: "拉肚子", zy: "ㄌㄚ ㄉㄨˋ ˙ㄗ", py: "lā dùzi", en: "diarrhoea" },
            { zh: "醫院", zy: "ㄧ ㄩㄢˋ", py: "yīyuàn", en: "hospital" },
            { zh: "掛號", zy: "ㄍㄨㄚˋ ㄏㄠˋ", py: "guàhào", en: "to register (at a clinic)" },
            { zh: "急診", zy: "ㄐㄧˊ ㄓㄣˇ", py: "jízhěn", en: "emergency room" },
            { zh: "救護車", zy: "ㄐㄧㄡˋ ㄏㄨˋ ㄔㄜ", py: "jiùhùchē", en: "ambulance" }
          ]
        }
      }
    ],
    grammar: [
      {
        title: "What hurts: body part + 痛",
        fn: "Says where it hurts.",
        structures: [
          { label: "Statement", zh: "我頭痛。", zy: "ㄨㄛˇ ㄊㄡˊ ㄊㄨㄥˋ。", py: "Wǒ tóu tòng.", en: "I have a headache." },
          { label: "Negative", zh: "我喉嚨不痛。", zy: "ㄨㄛˇ ㄏㄡˊ ㄌㄨㄥˊ ㄅㄨˊ ㄊㄨㄥˋ。", py: "Wǒ hóulóng bú tòng.", en: "My throat doesn't hurt." },
          { label: "Question", zh: "哪裡痛？", zy: "ㄋㄚˇ ㄌㄧˇ ㄊㄨㄥˋ？", py: "Nǎlǐ tòng?", en: "Where does it hurt?" }
        ],
        usage: "Add 很 to stress it, and 也 if something else hurts too: 喉嚨也很痛."
      },
      {
        title: "Do you have …? with 有沒有",
        fn: "Asks whether something is there or happening.",
        structures: [
          { label: "Question", zh: "有沒有發燒？", zy: "ㄧㄡˇ ㄇㄟˊ ㄧㄡˇ ㄈㄚ ㄕㄠ？", py: "Yǒu méiyǒu fāshāo?", en: "Do you have a fever?" },
          { label: "Answer", zh: "有。", zy: "ㄧㄡˇ。", py: "Yǒu.", en: "Yes." },
          { label: "Negative", zh: "沒有。", zy: "ㄇㄟˊ ㄧㄡˇ。", py: "Méiyǒu.", en: "No." }
        ],
        usage: "The negative of 有 is always 沒有, never 不有."
      },
      {
        title: "How often: 一天 + number + 次",
        fn: "Says how many times something happens in a period.",
        structures: [
          { label: "Statement", zh: "一天吃兩次。", zy: "ㄧˋ ㄊㄧㄢ ㄔ ㄌㄧㄤˇ ㄘˋ。", py: "Yì tiān chī liǎng cì.", en: "Take it twice a day." },
          { label: "Statement", zh: "一次一包。", zy: "ㄧˊ ㄘˋ ㄧˋ ㄅㄠ。", py: "Yí cì yì bāo.", en: "One packet each time." },
          { label: "Question", zh: "一天吃幾次？", zy: "ㄧˋ ㄊㄧㄢ ㄔ ㄐㄧˇ ㄘˋ？", py: "Yì tiān chī jǐ cì?", en: "How many times a day?" }
        ],
        usage: "The same pattern works for a week: 一個星期兩次 (twice a week)."
      },
      {
        title: "Before or after: 飯前, 飯後, 睡前",
        fn: "Says when to take each dose. Medicine bags in Taiwan print one of these.",
        structures: [
          { label: "Statement", zh: "飯前吃。", zy: "ㄈㄢˋ ㄑㄧㄢˊ ㄔ。", py: "Fàn qián chī.", en: "Take before meals." },
          { label: "Statement", zh: "睡前吃。", zy: "ㄕㄨㄟˋ ㄑㄧㄢˊ ㄔ。", py: "Shuì qián chī.", en: "Take before bed." }
        ],
        usage: "飯 is a meal, 睡 is sleep, 前 is before and 後 is after."
      }
    ],
    culture: {
      title: "Clinics, pharmacies and the NHI card",
      body: "Neighbourhood clinics (診所) handle most everyday illness, and you rarely need an appointment. Handing your 健保卡 to the front desk registers you (掛號), and the clinic usually gives you the medicine on the spot, with the dose printed on the bag. Pharmacies sell everyday medicine without a prescription. In an emergency, dial 119 for an ambulance."
    },
    tasks: [
      { kind: "Pair work", text: "One of you is the doctor, the other the patient. The patient chooses two symptoms; the doctor asks 哪裡不舒服？ and 有沒有…？ and explains how to take the medicine. Then swap." },
      { kind: "Out in Taipei", text: "Before you need them, find the 診所 and 藥局 nearest to where you live, and read the clinic's opening-hours board (門診時間). Save 119 in your phone." }
    ]
  }
];
