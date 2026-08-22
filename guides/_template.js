// 複製這個檔案改名，再到 index.html 底部加一行 <script src="guides/你的檔名.js"></script>
//
// 每個字串欄位都可以寫成 "文字"（兩種語言共用）或 { zh: "...", en: "..." }。
// 只寫一邊也行，另一個語言會退回你寫的那一邊，不會變空白。
window.GUIDES = window.GUIDES || [];
window.GUIDES.push({
  id: "unique-id",
  title: { zh: "攻略名稱", en: "Guide title" },
  meta: {
    game: "POE 3.29",
    target: { zh: "成品長什麼樣", en: "What the finished item looks like" },
    budget: "—",
    stopLoss: { zh: "什麼時候該放棄改買成品", en: "When to give up and just buy it" },
    source: { label: { zh: "出處", en: "Source" }, url: "" }
  },
  nodes: [
    {
      id: "n1",
      type: "step",                                    // step | gamble | good | warn | bad | done
      label: { zh: "節點名稱", en: "Node name" },
      sub: { zh: "圖上的小字，可省略", en: "Small caption, optional" },
      next: ["n2"],                                    // 或 [{ to:"n2", label:{zh:"分支條件",en:"branch"} }, ...]
      shots: [                                         // 範例截圖，顯示在細節區右邊，可省略
        {
          src: "assets/unique-id/step1.png",           // 路徑從 repo 根目錄寫起
          caption: { zh: "圖說", en: "Caption" }
        }
      ],
      detail: {
        do: { zh: "做什麼", en: "What to do" },
        why: { zh: "為什麼要這樣做", en: "Why it is done this way" },
        mods: [                                        // 詞墜清單，可省略
          {
            text: { zh: "詞墜的正式中文字串", en: "Exact in-game mod text" },
            note: { zh: "補充說明，可省略", en: "Optional note" },
            tbc: true                                  // 還沒對過 POEDB 就標 true，畫面上會出現 TBC
          }
        ],
        cost: "—",
        check: [
          { zh: "檢查點一", en: "Checklist item 1" },
          { zh: "檢查點二", en: "Checklist item 2" }
        ],
        links: [{ label: { zh: "trade 搜尋", en: "trade search" }, url: "https://..." }]
      }
    }
  ]
});
