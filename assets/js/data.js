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
