// 攻略的上層分類：一個 build 底下掛好幾個部位的製作攻略。
//
// 讀者需要知道自己在看的是「哪一套 build 底下的哪一個部位」，所以首頁的資料夾會依這裡的
// 分組顯示，標題列也會出現「耐力球疊加 › 完整武器製作」這樣的階層。
//
// poe 填 1 或 2，決定這個流派的資料夾放在首頁的哪一邊。
//
// video 是選填。build 這一層放 BD 介紹，攻略那一層放該部位的製作影片
// （攻略自己的影片寫在 guides/<id>.js 的 meta.video）。還沒錄的就先不要寫，
// 畫面上會顯示「準備中」，不會變成壞掉的連結。
//
// guides 陣列的順序就是選單裡的順序；寫在這裡但檔案不存在的 id 會被 tools/check.js 抓出來。

window.COLLECTIONS = window.COLLECTIONS || [];
window.COLLECTIONS.push({
  id: "zerobutton",
  title: { zh: "0 鍵獄火師", en: "0 Button Infernalist" },
  poe: 2,
  game: "POE 2 1.0",
  video: {
    url: "https://youtu.be/JQLhDvX3CC8",
    label: { zh: "BD 介紹", en: "Build overview" }
  },
  guides: ["wand", "boots", "ring"]
});
window.COLLECTIONS.push({
  id: "chargestack",
  title: { zh: "耐力球疊加", en: "Endurance Charge Stacker" },
  poe: 1,
  game: "POE 3.29",
  video: {
    url: "https://youtu.be/0NfqM1TY-Iw",
    label: { zh: "BD 介紹", en: "Build overview" }
  },
  guides: ["physweapon", "glove", "amulet"]
});
