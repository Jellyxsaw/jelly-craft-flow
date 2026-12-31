// 改完攻略跑這個：node tools/check.js
//
// 手改 .js 最容易踩的是引號和逗號，改壞了瀏覽器只會白畫面，看不出哪一行。
// 這支會先幫你把檔案讀進來（語法錯誤會直接指到行號），再檢查幾件用眼睛看不出來的事：
// 節點連線有沒有斷掉、範例圖路徑存不存在、詞墜的中英文會不會變成重複兩行。

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const files = fs.readdirSync(path.join(root, "guides"))
  .filter(f => f.endsWith(".js") && !f.startsWith("_"));

global.window = {};
process.chdir(root);

require(path.join(root, "collections.js"));

let errors = 0, warnings = 0;
const err = m => { console.log("  ✗ " + m); errors++; };
const warn = m => { console.log("  ! " + m); warnings++; };

for (const f of files) {
  try {
    require(path.join(root, "guides", f));
  } catch (e) {
    console.log("\n" + f);
    err("讀不進來（語法錯誤）：" + e.message);
    console.log("    最常見的原因：字串裡有沒跳脫的雙引號，要寫成 \\\" ；或是少了逗號。");
    process.exit(1);
  }
}

// 詞墜列的規則：zh 和 en 一模一樣時只顯示一行，只要差一個字元就會上下顯示兩行。
// 遊戲詞墜通常兩邊都是同一串英文，所以「差一點點」幾乎都是改錯，不是故意的。
const squash = s => s.replace(/[（）]/g, m => (m === "（" ? "(" : ")"))
                     .replace(/／/g, "/").replace(/\s+/g, "");

for (const g of window.GUIDES || []) {
  console.log("\n" + g.id + "（" + (g.title.zh || g.title) + "）");

  const ids = g.nodes.map(n => n.id);
  const idSet = new Set(ids);
  if (idSet.size !== ids.length) err("有重複的節點 id");

  for (const n of g.nodes) {
    const at = g.id + ":" + n.id;
    if (!/^[A-Za-z0-9]+$/.test(n.id)) err(at + " 的 id 只能用英數字，不要有連字號");

    for (const e of n.next || []) {
      const to = typeof e === "string" ? e : e.to;
      if (!idSet.has(to)) err(at + " 的 next 指向不存在的節點「" + to + "」");
    }

    for (const src of (n.shots || []).flatMap(s => typeof s.src === "string" ? [s.src] : Object.values(s.src))) {
      if (!fs.existsSync(decodeURIComponent(src))) {
        err(at + " 的範例圖找不到：" + src);
        if (/ /.test(decodeURIComponent(src))) {
          console.log("    路徑有空白，要寫成 %20");
        }
      }
    }

    for (const u of [n.icon && { icon: n.icon }, ...(n.use || [])].filter(Boolean)) {
      if (u.icon && !fs.existsSync(decodeURIComponent(u.icon))) err(at + " 的圖示找不到：" + u.icon);
    }
    for (const k of ["pre", "suf"]) {
      if (n.item && (n.item[k] || []).length > 3) err(at + " 的 item." + k + " 超過三條，裝備放不下");
    }
    if (n.review) warn(at + " 待作者確認：" + (n.review.zh || n.review));

    for (const m of (n.detail && n.detail.mods) || []) {
      const t = m.text;
      if (t && typeof t === "object" && t.zh !== t.en && squash(t.zh) === squash(t.en)) {
        warn(at + " 的詞墜中英文只差標點，畫面上會重複顯示兩行：\n      " + t.zh);
      }
      if (m.tbc) warn(at + " 還有 TBC 沒對過：" + (t.zh || t));
    }
  }

  for (const u of (g.meta && g.meta.materials) || []) {
    if (!fs.existsSync(decodeURIComponent(u.icon))) err(g.id + " 的材料圖示找不到：" + u.icon);
  }

  // 圖要收得起來：只能有一個結尾，而且必須是 done（一進站右欄顯示的就是它）
  const terminal = g.nodes.filter(n => !n.next);
  if (terminal.length !== 1) {
    err("結尾節點有 " + terminal.length + " 個，應該只有一個：" + terminal.map(n => n.id).join("、"));
  } else if (terminal[0].type !== "done") {
    err("結尾節點「" + terminal[0].id + "」的 type 是 " + terminal[0].type + "，應該是 done");
  } else if (!(terminal[0].shots || []).length) {
    warn("結尾節點沒有掛成品圖，讀者一進站右欄會是空的");
  }

  const reached = new Set([g.nodes[0].id]);
  for (const n of g.nodes) for (const e of n.next || []) {
    reached.add(typeof e === "string" ? e : e.to);
  }
  for (const id of ids) if (!reached.has(id)) err("節點「" + id + "」沒有任何箭頭指到它，圖上會變孤島");

  console.log("  節點 " + g.nodes.length + " 個，範例圖 " +
    g.nodes.reduce((a, n) => a + (n.shots || []).length, 0) + " 張");
}

// 分類：首頁資料夾和麵包屑都靠這個，寫錯了不會報錯，只會安靜地少一塊
console.log("\n分類（collections.js）");
const inCollection = new Set();
for (const c of window.COLLECTIONS || []) {
  for (const id of c.guides || []) {
    if (!(window.GUIDES || []).some(g => g.id === id)) {
      err("分類「" + c.id + "」列了不存在的攻略「" + id + "」");
    }
    if (inCollection.has(id)) err("攻略「" + id + "」被兩個分類收錄");
    inCollection.add(id);
  }
  if (c.poe !== 1 && c.poe !== 2) err("分類「" + c.id + "」要填 poe: 1 或 2，不然首頁不知道放哪一邊");
  if (c.video && c.video.url && !/^https?:\/\//.test(c.video.url)) {
    err("分類「" + c.id + "」的影片網址不像網址：" + c.video.url);
  }
  console.log("  " + c.id + "：" + (c.guides || []).join("、") +
    (c.video && c.video.url ? "（有 BD 影片）" : ""));
}
for (const g of window.GUIDES || []) {
  if (!inCollection.has(g.id)) warn("攻略「" + g.id + "」沒有被任何分類收錄，首頁上會單獨列出來");
  const v = g.meta && g.meta.video;
  if (v && v.url && !/^https?:\/\//.test(v.url)) err(g.id + " 的影片網址不像網址：" + v.url);
  if (v && !v.url) warn(g.id + " 的製作影片還沒填，畫面上顯示「準備中」");
  else if (v && v.pending) warn(g.id + " 的製作影片已填但標了 pending，畫面上還是「準備中」" +
    "——影片公開後把 pending 那一行刪掉就上線：" + v.url);
}

console.log("");
if (errors) {
  console.log(errors + " 個錯誤" + (warnings ? "、" + warnings + " 個提醒" : "") + " —— 修好再開網頁，不然會白畫面");
  process.exit(1);
}
console.log(warnings ? "沒有錯誤，" + warnings + " 個提醒（不影響顯示）" : "都沒問題");
