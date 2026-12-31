# Craft Flow

POE 製作攻略的流程圖站。純前端、無 build step，直接丟 GitHub Pages。

```
index.html
collections.js      ← build 分類：哪些攻略屬於哪一套 build，以及 BD 影片
guides/
  wand.js           ← 0 鍵獄火師法杖（POE 2），新欄位的寫法看這份
  physweapon.js     ← 一份攻略一個檔
  glove.js
  _template.js
tools/
  check.js          ← 改完跑 node tools/check.js
assets/
  3.29-endurance charge stack/    ← 依版本＋build 分資料夾
    warstaff/                     ← physweapon 的範例截圖
    glove/screenshots/            ← glove 的範例截圖
```

資料夾名字有空白的話，`shots[].src` 要寫成 `%20`（例如
`assets/3.29-endurance%20charge%20stack/glove/screenshots/step1.png`）。

## 部署

repo → Settings → Pages → Source 選 `main`。網址 `https://<帳號>.github.io/<repo>/`。

## 新增一份攻略

1. `cp guides/_template.js guides/你的攻略.js`
2. 填內容（下面有 SOP）
3. `index.html` 底部加一行 `<script src="guides/你的攻略.js"></script>`

網址不帶 `#` 會先到首頁。帶 `#攻略id` 直接進那份攻略，帶 `#攻略id:節點id` 可以直接分享到某個節點，
帶 `?lang=en` 可以指定語言（不帶就沿用讀者上次選的，第一次進來看瀏覽器語言）。

## 雙語

每個字串欄位都可以寫成兩種形式：

```js
label: "兩種語言共用的字"
label: { zh: "中文", en: "English" }
```

只寫一邊也行，另一個語言會退回你寫的那一邊，不會變空白——所以可以先把中文寫完，
英文之後再補。介面本身（目標／預算／檢查點／圖例）的翻譯在 `index.html` 的 `UI` 物件裡。

`detail.mods` 的詞墜列會同時顯示兩種語言：主語言一行，另一個語言用小字墊在下面，
讀者換客戶端也對得上。兩邊字串一樣時就只顯示一行。

## 統計

GoatCounter（無 cookie，不需要同意橫幅），儀表板在 `rxmoon.goatcounter.com`。

`index.html` 底部的 `count.js` 會自動記一次首頁瀏覽。除此之外，點節點會手動送一筆
`攻略id/節點id`（例如 `physweapon/g1`），切語言會送一個 `lang-zh` / `lang-en` 事件——
所以 Pages 報表可以直接看出讀者卡在哪一步、英文版有沒有人看。

節點的標題固定送中文，不隨讀者語言變動，否則同一個路徑會在報表裡換名字。

**落地時自動選的那個節點不算一次節點瀏覽。** 一進站右欄就顯示 `done` 節點，如果那也記一筆，
每個訪客都會白送一筆「成品」，報表就看不出讀者實際卡在哪一步了。要讀者自己點才算。

`count.js` 預設不計 localhost，本機開發不會污染統計。要換成自己的帳號就改
`<script id="gc" data-goatcounter="...">` 那一行。

**數字會低估。** 廣告阻擋器普遍會擋 `gc.zgo.at`，GitHub Pages 沒有伺服器可以做同網域代理
繞過，所以真實流量一定比報表高，看趨勢就好，不要當絕對值。

## 寫攻略的 SOP

每份攻略就是一組節點。節點之間用 `next` 連起來，圖會自動排版，你不用管座標。

畫面是一張可以拖曳、縮放的心智圖，每一步一列，由左到右是：
步驟卡 → 做完裝備長怎樣（`item`，沒填就用範例圖）→ 可能的結果。
`good` / `warn` / `bad` 狀態節點不會自己佔一列，會畫成前一步右邊的結果卡，
卡上的「接著 X →」就是它的 `next`，點了會跳過去。
滑鼠滾輪上下捲、拖曳移動、Ctrl＋滾輪縮放。「跟著做」一次只亮一步，方向鍵可以換步驟。

### 一、先把主線列出來

從頭到尾的操作步驟，全部 `type: "step"`，每個 `next` 指向下一個。這時候圖是一條直線。

### 二、標出賭點

哪一步的結果是隨機的、而且會影響後面的做法？那一步改成 `type: "gamble"`，圖上會變成紫色。

**一份攻略的賭點越少越好。** 如果你發現主線上有五個賭點，通常代表流程該拆成幾份獨立的攻略。

### 三、賭點後面接「狀態」，不要接分支

這是整套 SOP 最重要的一條。

賭點的 `next` 不要直接指向後續操作，而要指向具名的狀態節點：

```js
next: [
  { to: "sA", label: "鎖到前綴" },
  { to: "sB", label: "鎖到後綴" }
]
```

狀態節點用 `good` / `warn` / `bad` 表示難受程度，`detail.check` 裡列出這個狀態下的各種結果怎麼處理。

**為什麼不直接展開分支？** 因為分支會繼續生分支。原始的心智圖版本就是這樣長到第 8 層縮排的，讀者滑到一半就不知道自己在哪。收斂成三五個具名狀態之後，讀者只要認一次「我是 B」，後面全部查表。

### 四、狀態再匯流回主線

所有狀態的 `next` 都指回同一個收尾節點。圖上會看到分岔又合起來，這就是「一目了然」的來源——讀者一眼看到流程總共只有三種走法。

### 五、最後一個節點用 `done`，不填 `next`

### 六、詞墜寫全，範例圖掛上去

`detail.mods` 是給讀者「照著唸、照著比對」用的，所以要寫遊戲裡的完整字串，不要寫簡稱。
還沒對過 POEDB 的就標 `tbc: true`，畫面上會出現橘色 TBC 標記，之後好回頭補。

`shots` 掛在節點上（不是 `detail` 裡），點到那個節點時右欄會出現範例圖，點圖可以放大看
tooltip 小字。圖放 `assets/<攻略id>/`，路徑從 repo 根目錄寫起。

**範例圖排在文字前面**，而且讀者一進站看到的就是 `done` 節點的內容——所以成品圖一定要掛在
`done` 節點上，那是整份攻略的封面。沒有 `done` 節點的話會退而選第一個有 `shots` 的節點。

## 分類與影片

一套 build 底下會有好幾個部位的製作攻略。`collections.js` 就是這層關係：

```js
window.COLLECTIONS.push({
  id: "chargestack",
  poe: 1,                             // 1 或 2，決定資料夾放在首頁哪一邊
  game: "POE 3.29",
  title: { zh: "耐力球疊加", en: "Endurance Charge Stacker" },
  video: { url: "https://youtu.be/...", label: { zh: "BD 介紹", en: "Build overview" } },
  guides: ["physweapon", "glove"]     // 順序就是選單順序
});
```

首頁左邊是 POE 1、右邊是 POE 2，每套 build 是一個資料夾，點開才列出各部位的攻略。
進到攻略後，標題列會顯示「POE 1　耐力球疊加 › 完整武器製作」，旁邊的選單只列同一套 build 的其他部位。

每份攻略自己的製作影片寫在 `guides/<id>.js` 的 `meta.video`，格式跟上面的 `video` 一樣。
**還沒錄的就把 `url` 留空字串**，畫面會顯示灰色的「準備中」，不會變成點了會壞的連結：

```js
meta: {
  video: { url: "", label: { zh: "製作影片", en: "Craft video" } },
  ...
}
```

**影片錄好了但還沒公開**，就把網址填進去、加一行 `pending: true`。網址先存著不會弄丟，
畫面維持「準備中」——影片還沒公開時掛連結，讀者點進去看到的是「無法播放」，
那比沒有連結更糟。公開之後把 `pending` 那一行刪掉就上線：

```js
video: { url: "https://youtu.be/...", label: {...}, pending: true }
```

影片一律開新分頁，點擊會送一筆 `video-guide-<id>` 或 `video-col-<id>` 事件到 GoatCounter，
可以看出到底有沒有人從攻略點去看影片。

沒被任何分類收錄的攻略會直接列在首頁（依 `meta.game` 判斷哪一代），只是沒有資料夾和 BD 影片。

## 改完先檢查

```
node tools/check.js
```

手改 `.js` 最容易踩到引號和逗號，改壞了瀏覽器只會給你白畫面，不會告訴你哪一行。
這支會先把檔案讀進來（語法錯誤直接指到行號），再檢查幾件用眼睛看不出來的事：
節點的 `next` 有沒有指到不存在的 id、範例圖路徑存不存在（含空白要寫 `%20`）、
結尾是不是唯一且為 `done`、有沒有孤島節點、詞墜的中英文會不會變成重複兩行。

## 節點欄位

| 欄位 | 必填 | 說明 |
|---|---|---|
| `id` | ✓ | 英數，不要有連字號 |
| `type` | ✓ | `step` 操作／`gamble` 賭點／`good` `warn` `bad` 狀態／`done` 完成 |
| `label` | ✓ | 圖上的主字，越短越好 |
| `sub` | | 圖上的小字 |
| `next` | | 字串陣列，或 `{to, label, type}` 陣列。`type` 選填，指定結果卡的顏色 |
| `shots` | | `{src, caption}` 陣列，`src` 中英文圖不同時寫成 `{zh, en}`。範例截圖，顯示在細節區右邊 |
| `icon` | | 步驟卡上的大圖示路徑，通常只有底材和成品用 |
| `use` | | `{icon, name, n}` 陣列，`icon` 可省略。這一步用掉的通貨，會畫在步驟卡和細節欄 |
| `item` | | `{rarity, pre, suf}`。做完這步的裝備。`rarity` 是 `normal`／`magic`／`rare`，`pre`、`suf` 最多各三條 `{t, s}`，`s` 可填 `new` 新增、`lock` 破裂、`out` 被拆掉 |
| `review` | | 給作者看的待確認事項，畫面上會有橘色標記。確認後刪掉整行 |
| `detail.do` | | 做什麼 |
| `detail.why` | | 為什麼。**這欄不要省**，它是 guide 跟流水帳的差別 |
| `detail.mods` | | `{text, note, tbc}` 陣列。詞墜的完整字串 |
| `detail.cost` | | 成本 |
| `detail.check` | | 檢查點陣列。狀態節點用這欄列各種結果的處理 |
| `detail.links` | | `{label, url}` 陣列，通常放 trade 搜尋或詞綴表 |

`meta.materials` 跟 `use` 格式一樣，會列在最左邊的總覽卡。

除了 `id`、`type`、圖片路徑、`links[].url` 之外，其他欄位都吃 `{ zh, en }`。

## 常見問題

**圖太寬跑版**：`label` 縮短，細節搬進 `detail`。圖上的字是索引，不是內容。

**節點超過 20 個**：拆成兩份攻略，或把連續的無分支步驟合併成一個節點。

**只寫了中文**：英文欄位留空就好，讀者切到 EN 會看到中文，不會看到空白。

**範例圖太大**：截圖直接丟就好，寬度會自動縮到欄寬；點開才是原尺寸。
