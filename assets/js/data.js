/* Content data for the character lab and site navigation.
   Kept separate from app.js so content can be edited without touching behaviour. */

window.SITE_SECTIONS = [
  ["start","Start"],
  ["arrival","Arrival"],
  ["pathway","Pathway"],
  ["lessons","Lessons"],
  ["characters","Characters"],
  ["phrases","Phrases"],
  ["culture","Culture"],
  ["resources","Resources"],
  ["credits","Credits"]
];

/* Forty high-frequency characters, drawn from the beginner end of the
   Ministry of Education's TBCL Level 1 grading. Traditional forms. */
window.SITE_CHARACTERS = [
  ["我","I, me"],       ["你","you"],         ["他","he, him"],    ["們","plural marker"],
  ["好","good"],        ["是","to be"],       ["不","not"],        ["有","to have"],
  ["人","person"],      ["這","this"],        ["那","that"],       ["個","measure word"],
  ["什","what (什麼)"],  ["麼","what (什麼)"], ["請","please"],     ["問","to ask"],
  ["謝","to thank"],    ["對","correct"],     ["可","can, may"],   ["以","with, by"],
  ["要","to want"],     ["吃","to eat"],      ["喝","to drink"],   ["去","to go"],
  ["來","to come"],     ["看","to look"],     ["買","to buy"],     ["多","many, much"],
  ["少","few, little"], ["錢","money"],       ["水","water"],      ["飯","rice, a meal"],
  ["車","vehicle"],     ["站","station"],     ["大","big"],        ["小","small"],
  ["學","to study"],    ["家","home, family"],["天","day, sky"],   ["時","time"]
];

/* Traditional → simplified, for the site-wide character switch.
   Content is written in traditional characters, which Taiwan uses. Only
   characters whose simplified form differs need an entry. It covers every
   such character in the lessons, the character list and the Phrases
   section. When new content adds one, add its pair here, or it will stay
   traditional in simplified mode. Generated with OpenCC (t2s). */
window.SITE_SIMPLIFIED = {
  "亞":"亚", "來":"来", "個":"个", "們":"们", "內":"内", "兩":"两", "員":"员", "問":"问", "嗎":"吗", "嚨":"咙",
  "國":"国", "塊":"块", "學":"学", "對":"对", "師":"师", "帶":"带", "廁":"厕", "後":"后", "掛":"挂", "換":"换",
  "時":"时", "條":"条", "樣":"样", "檯":"台", "櫃":"柜", "歡":"欢", "氣":"气", "沒":"没", "漢":"汉", "漿":"浆",
  "灣":"湾", "無":"无", "煩":"烦", "熱":"热", "燈":"灯", "燒":"烧", "當":"当", "發":"发", "糰":"团", "紅":"红",
  "紹":"绍", "綠":"绿", "線":"线", "聽":"听", "臨":"临", "臺":"台", "興":"兴", "蔔":"卜", "藍":"蓝", "藥":"药",
  "蘿":"萝", "號":"号", "裡":"里", "計":"计", "診":"诊", "認":"认", "說":"说", "請":"请", "謝":"谢", "識":"识",
  "護":"护", "貴":"贵", "買":"买", "賓":"宾", "車":"车", "載":"载", "轉":"转", "這":"这", "遊":"游", "運":"运",
  "過":"过", "遠":"远", "還":"还", "邊":"边", "醫":"医", "錢":"钱", "鐘":"钟", "鐵":"铁", "門":"门", "開":"开",
  "間":"间", "闆":"板", "韓":"韩", "頭":"头", "飯":"饭", "飲":"饮", "餅":"饼", "馬":"马", "麵":"面", "麼":"么",
  "點":"点", "齒":"齿"
};
