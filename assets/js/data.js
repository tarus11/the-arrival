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
   Each entry is [character, meaning, bopomofo]. They appear in the character
   index as "Core", alongside every word from the lessons. 們 and 麼 are given
   the neutral tone they carry in 我們 and 什麼. */
window.SITE_CHARACTERS = [
  ["我","I, me","ㄨㄛˇ"],        ["你","you","ㄋㄧˇ"],           ["他","he, him","ㄊㄚ"],       ["們","plural marker","˙ㄇㄣ"],
  ["好","good","ㄏㄠˇ"],         ["是","to be","ㄕˋ"],           ["不","not","ㄅㄨˋ"],          ["有","to have","ㄧㄡˇ"],
  ["人","person","ㄖㄣˊ"],       ["這","this","ㄓㄜˋ"],          ["那","that","ㄋㄚˋ"],         ["個","measure word","ㄍㄜˋ"],
  ["什","what (什麼)","ㄕㄣˊ"],   ["麼","what (什麼)","˙ㄇㄜ"],   ["請","please","ㄑㄧㄥˇ"],     ["問","to ask","ㄨㄣˋ"],
  ["謝","to thank","ㄒㄧㄝˋ"],   ["對","correct","ㄉㄨㄟˋ"],     ["可","can, may","ㄎㄜˇ"],     ["以","with, by","ㄧˇ"],
  ["要","to want","ㄧㄠˋ"],      ["吃","to eat","ㄔ"],           ["喝","to drink","ㄏㄜ"],      ["去","to go","ㄑㄩˋ"],
  ["來","to come","ㄌㄞˊ"],      ["看","to look","ㄎㄢˋ"],       ["買","to buy","ㄇㄞˇ"],       ["多","many, much","ㄉㄨㄛ"],
  ["少","few, little","ㄕㄠˇ"],  ["錢","money","ㄑㄧㄢˊ"],       ["水","water","ㄕㄨㄟˇ"],      ["飯","rice, a meal","ㄈㄢˋ"],
  ["車","vehicle","ㄔㄜ"],       ["站","station","ㄓㄢˋ"],       ["大","big","ㄉㄚˋ"],          ["小","small","ㄒㄧㄠˇ"],
  ["學","to study","ㄒㄩㄝˊ"],   ["家","home, family","ㄐㄧㄚ"], ["天","day, sky","ㄊㄧㄢ"],   ["時","time","ㄕˊ"]
];
