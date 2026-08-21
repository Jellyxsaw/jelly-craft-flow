// 複製這個檔案改名，再到 index.html 底部加一行 <script src="guides/你的檔名.js"></script>
window.GUIDES = window.GUIDES || [];
window.GUIDES.push({
  id: "unique-id",
  title: "攻略名稱",
  meta: {
    game: "POE2 0.5",
    target: "成品長什麼樣",
    budget: "—",
    stopLoss: "什麼時候該放棄改買成品",
    source: { label: "出處", url: "" }
  },
  nodes: [
    {
      id: "n1",
      type: "step",              // step | gamble | good | warn | bad | done
      label: "節點名稱",
      sub: "圖上的小字，可省略",
      next: ["n2"],              // 或 [{ to:"n2", label:"分支條件" }, ...]
      detail: {
        do: "做什麼",
        why: "為什麼要這樣做",
        cost: "—",
        check: ["檢查點一", "檢查點二"],
        links: [{ label: "trade 搜尋", url: "https://..." }]
      }
    }
  ]
});
