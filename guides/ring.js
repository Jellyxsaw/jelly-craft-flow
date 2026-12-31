// 0 鍵獄火師戒指 / 0 Button Infernalist Ring
//
// 做法：作者口述（2026-12-31，含「二代沒有重鑄石，要無效到剩一條」），成品是作者自己的戒指（物品說明貼上的原文）。
// 詞墜的中英文字串、階級、物品等級：poe2db 的 Rings 詞綴表。
// 預兆、精髓、鎖骨、催化劑、灌注器的效果：poe2db 各自的物品頁。
// 「有破裂不能再點標記」：poe2db 的 Forgemarks。「有褻瀆詞不能再褻瀆」：Desecrated Modifiers。「只能一條工藝詞」：Crafted Modifiers。
// 單價：poe.ninja 通貨交易所，2026-12-31。沒有實記帳的總花費，所以不寫總計。

window.GUIDES = window.GUIDES || [];
(() => {
const ic = n => "assets/poe2-1.0-0button/ring/icons/" + n + ".png";
const M = {
  storm: { zh: "位於你風暴中的敵人會 -25% 全元素抗性", en: "Enemies in your Storms have -25% to all Elemental Resistances" },
  rarP:  { zh: "增加 19% 找到的物品稀有度", en: "19% increased Rarity of Items found" },
  mana:  { zh: "+179 最大魔力", en: "+179 to maximum Mana" },
  manaP: { zh: "增加 6% 最大魔力", en: "6% increased maximum Mana" },
  junkP: { zh: "隨便一條前綴", en: "Any prefix" },
  junkS: { zh: "隨便一條後綴", en: "Any suffix" },
  free:  { zh: "你要的後綴，例如 18% 稀有度", en: "The suffix you want, like 18% rarity" },
  mark:  { zh: "鮮血標記", en: "Bloodmark" },
  cdr:   { zh: "增加 12% 冷卻時間恢復率", en: "12% increased Cooldown Recovery Rate" }
};
const L = t => ({ t, s: "lock" }), N = t => ({ t, s: "new" }), O = t => ({ t }), X = t => ({ t, s: "out" });
const U = {
  vial:    { icon: ic("vial"),         name: { zh: "瑞瑟瓦的血瓶", en: "Bloodvial of Rithva" } },
  chaos:   { icon: ic("chaos"),        name: { zh: "混沌石", en: "Chaos Orb" } },
  gchaos:  { icon: ic("chaos"),        name: { zh: "高階或完美混沌石（抹除用）", en: "Greater or Perfect Chaos Orb (for Erasure)" } },
  neural:  { icon: ic("neural"),       name: { zh: "神經催化劑", en: "Neural Catalyst" } },
  cat:     { icon: ic("catalysing"),   name: { zh: "催化喜悅之兆", en: "Omen of Catalysing Exaltation" } },
  sin:     { icon: ic("sinexalt"),     name: { zh: "左旋提升之兆", en: "Omen of Sinistral Exaltation" } },
  pex:     { icon: ic("perfexalt"),    name: { zh: "完美崇高石", en: "Perfect Exalted Orb" } },
  great:   { icon: ic("greaterexalt"), name: { zh: "大幅提升之兆", en: "Omen of Greater Exaltation" } },
  dex:     { icon: ic("dexexalt"),     name: { zh: "右旋提升之兆", en: "Omen of Dextral Exaltation" } },
  ex:      { icon: ic("perfexalt"),    name: { zh: "崇高石", en: "Exalted Orb" } },
  cryst:   { icon: ic("dexcryst"),     name: { zh: "右旋結晶之兆", en: "Omen of Dextral Crystallisation" } },
  ess:     { icon: ic("essence"),      name: { zh: "完美心智精髓", en: "Perfect Essence of the Mind" } },
  whit:    { icon: ic("whittling"),    name: { zh: "削切之兆", en: "Omen of Whittling" } },
  erase:   { icon: ic("erasure"),      name: { zh: "右旋抹除之兆", en: "Omen of Dextral Erasure" } },
  black:   { icon: ic("blackblooded"), name: { zh: "黑血者之兆", en: "Omen of the Blackblooded" } },
  echo:    { icon: ic("echoes"),       name: { zh: "深淵迴響之兆", en: "Omen of Abyssal Echoes" } },
  bone:    { icon: ic("collarbone"),   name: { zh: "保存良好的鎖骨", en: "Preserved Collarbone" } },
  light:   { icon: ic("light"),        name: { zh: "光明之兆", en: "Omen of Light" } },
  annul:   { icon: ic("annul"),        name: { zh: "無效石", en: "Orb of Annulment" } },
  infuser: { icon: ic("infuser"),      name: { zh: "瓦爾催化灌注器", en: "Vaal Catalysing Infuser" } }
};
const use = (k, n) => n ? { ...U[k], n } : U[k];

window.GUIDES.push({
  id: "ring",
  title: { zh: "0 鍵獄火師戒指", en: "0 Button Infernalist Ring" },
  meta: {
    game: "POE 2 1.0",
    target: {
      zh: "風暴降抗 -25% · 魔力 · 魔力% · 雙稀有度 · 冷卻恢復",
      en: "-25% resistance in your storms · mana · % mana · double rarity · cooldown recovery"
    },
    budget: {
      zh: "看運氣，貴在削切（6.9 div）、抹除（8.1 div）和光明之兆（23.5 div）",
      en: "Depends on luck. The expensive parts are Whittling (6.9 div), Dextral Erasure (8.1 div) and Omen of Light (23.5 div)"
    },
    video: { url: "https://youtu.be/8GjNAabIoVU", label: { zh: "製作影片", en: "Craft video" } },
    materials: [
      { icon: ic("ring"), name: { zh: "憶念之戒，物品等級 75 以上", en: "Mnemonic Ring, item level 75+" }, n: "?" },
      use("vial", "?"), use("annul", "?"), use("chaos", "?"), use("neural", "?"), use("cat", "?"), use("sin", "?"), use("pex", "?"), use("great", "0–?"), use("dex", "?"), use("ex", "?"), use("cryst", 1), use("ess", 1),
      use("whit", "?"), use("erase", "?"), use("gchaos", "?"), use("black", "?"), use("bone", "?"), use("echo", "?"), use("light", "?"), use("infuser", "0–?")
    ]
  },

  nodes: [
    {
      id: "base", type: "step", icon: ic("ring"),
      label: { zh: "買一堆底材", en: "Buy a lot of bases" },
      sub: { zh: "憶念之戒 · 等級 75+ · 有後綴就好", en: "Mnemonic Ring · ilvl 75+ · any suffix" },
      next: ["vial"],
      item: { rarity: "rare", pre: [O(M.junkP), O(M.junkP)], suf: [O(M.junkS), O(M.junkS)] },
      detail: {
        do: { zh: "買便宜的黃色憶念之戒，多買幾顆。詞綴是什麼都可以，有一條後綴就好。", en: "Buy cheap rare Mnemonic Rings, and buy a lot of them. The mods don't matter. You just need one suffix." },
        why: { zh: "下一步是直接賭，沒中就換下一顆。", en: "The next step is a straight gamble. If a ring misses, you move on to the next one." },
        mods: [{ text: { zh: "增加(4—6)%最大魔力", en: "(4—6)% increased maximum Mana" }, note: { zh: "憶念之戒的固定詞綴", en: "Mnemonic Ring implicit" } }],
        check: [
          { zh: "物品等級 75 以上才有 T1 魔力。後綴想要 T1 單抗的話要 82 以上", en: "T1 mana needs item level 75. If you want a T1 single resistance on the suffix, get 82" },
          { zh: "不能有破裂、汙染、聖化", en: "Nothing fractured, corrupted or sanctified" },
          { zh: "也不要有褻瀆詞和工藝詞，一件只能有一條，後面會用到", en: "Skip desecrated and crafted mods too. You only get one of each, and you need both later" }
        ],
        links: [{ label: { zh: "國際服搜尋：上面的條件都篩好了", en: "Trade search with all of this set up" }, url: "https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAC_3WQwQrDIAyGX2V43nUM-g677DpKcRpHQGMX46AU3322Y9BCzSn5vz-_wVkl0ZKT6mYVR8FIqlMJTGb99KDKWck0QtVuBCESmtMd6aXO61rdesx_gyZbZYdegBfQl34z_mzDZt60rBll2p1AkTLhO68noP_4hQas6HoppWoBk2nEmcicRwG7S3TapzXNsTaSGeyAAuHYkzQZQYetDAv1j1g336jMNWFA5sjHdKkvTWJQHZQBAAA" }]
      }
    },
    {
      id: "vial", type: "gamble",
      label: { zh: "血瓶賭 -25% 降抗", en: "Bloodvial for -25% resistance" },
      sub: { zh: "血瓶點後綴，再重鑄", en: "Bloodvial on a suffix, then reforge" },
      next: [
        { to: "clean", type: "good", label: { zh: "風暴降抗 -25%", en: "-25% resistance in your storms" } }
      ],
      use: [use("vial")],
      item: { rarity: "rare", pre: [O(M.junkP), O(M.junkP)], suf: [L(M.storm), O(M.junkS)] },
      detail: {
        do: { zh: "瑞瑟瓦的血瓶點在後綴上，再拿去重鑄台重鑄。出 -25% 就留下來。", en: "Use a Bloodvial of Rithva on a suffix, then reforge it at the Reforging Bench. Keep the ring if it hits -25%." },
        why: { zh: "重鑄後這條會變成破裂詞，後面怎麼點都不會掉。", en: "After the reforge this mod is fractured, so nothing you do later can remove it." },
        mods: [
          { text: { zh: "位於你風暴中的敵人會(-25—-15)%全元素抗性", en: "Enemies in your Storms have (-25—-15)% to all Elemental Resistances" }, note: { zh: "要這條", en: "This one" } },
          { text: { zh: "+1全部疾風技能寶石等級", en: "+1 to Level of all Wind Skill Gems" } },
          { text: { zh: "當你處於由你親自使用的風暴技能中時，增加(10—12)%技能速度", en: "(10—12)% increased Skill Speed while in Storm Skills you use yourself" } },
          { text: { zh: "增加(5—10)%技能的保留效用", en: "(5—10)% increased Reservation Efficiency of Skills" } },
          { text: { zh: "對一個敵人造成沉重暈眩時，破壞其(10—25)%護甲值", en: "Break (10—25)% of Armour on Heavy Stunning an Enemy" } }
        ],
        cost: { zh: "血瓶 0.8c 一個（2026-12-31 通貨交易所）", en: "0.8c per bloodvial (Currency Exchange, 31 Dec 2026)" },
        check: [{ zh: "一顆戒指只能賭一次，重鑄後有破裂詞就不能再點標記", en: "One try per ring. Once it has a fractured mod you can't mark it again" }]
      }
    },
    {
      id: "clean", type: "step",
      label: { zh: "無效石點到剩一條", en: "Annul down to one mod" },
      sub: { zh: "-25% 那條不算，另外留一條", en: "One mod besides the -25%" },
      next: ["chaos"], use: [use("annul", "?")],
      item: { rarity: "rare", pre: [X(M.junkP), X(M.junkP)], suf: [L(M.storm), O(M.junkS)] },
      detail: {
        do: { zh: "一直點無效石，點到除了 -25% 以外只剩一條。剩哪一條都可以。", en: "Use Orbs of Annulment until there's only one mod left besides the -25%. It doesn't matter which one." },
        why: { zh: "二代沒有重鑄石，只能一條一條拿掉。剩一條的話，下一步混沌石每次都是換那一條。", en: "PoE 2 has no Orb of Scouring, so you have to remove mods one by one. With one left, every Chaos Orb in the next step rerolls that one." },
        cost: { zh: "無效石 0.45 div 一顆（2026-12-31 通貨交易所）", en: "0.45 div per Orb of Annulment (Currency Exchange, 31 Dec 2026)" },
        check: [
          { zh: "-25% 是破裂的，無效石拿不掉", en: "The -25% is fractured, so an Annulment can't remove it" },
          { zh: "底材的詞綴越少，要點的無效石越少", en: "The fewer mods on the base, the fewer Annulments you need" }
        ]
      }
    },
    {
      id: "chaos", type: "gamble",
      label: { zh: "混沌石點出前綴 T1 稀有度", en: "Chaos for T1 prefix rarity" },
      sub: { zh: "點到有為止", en: "Until you hit it" },
      next: [
        { to: "mana", type: "good", label: { zh: "前綴 T1 稀有度，最建議", en: "T1 prefix rarity, the best way" } },
        { to: "manafirst", label: { zh: "先洗到 T1 魔力", en: "T1 mana came first" } },
        { to: "sufrar", label: { zh: "洗到後綴稀有度", en: "Rarity came as a suffix" } }
      ],
      use: [use("chaos", "?")],
      item: { rarity: "rare", pre: [N(M.rarP)], suf: [L(M.storm)] },
      detail: {
        do: { zh: "一直點混沌石，點到剩的那條變成前綴 T1 稀有度。", en: "Keep using Chaos Orbs until that one mod turns into T1 prefix rarity." },
        why: { zh: "稀有度前綴和後綴各有一條，兩條可以一起有。這一步要的是前綴那條。", en: "Rarity exists as a prefix and as a suffix, and a ring can have both. Here you want the prefix one." },
        mods: [
          { text: { zh: "增加(16—19)%找到的物品稀有度", en: "(16—19)% increased Rarity of Items found" }, note: { zh: "前綴 T1，囤積者的", en: "Prefix, T1" } },
          { text: { zh: "增加(15—18)%找到的物品稀有度", en: "(15—18)% increased Rarity of Items found" }, note: { zh: "這是後綴，考古之", en: "This one is the suffix" } }
        ],
        cost: { zh: "1c 一顆", en: "1c each" },
        check: [
          { zh: "按住 Alt 看是前綴還是後綴，不要看到稀有度就停", en: "Hold Alt and check that it's the prefix, not the suffix" },
          { zh: "另外兩格前綴是空的，一格給魔力，一格給精髓", en: "The other two prefixes are open, one for mana and one for the essence" }
        ]
      }
    },
    {
      id: "mana", type: "gamble",
      label: { zh: "催化喜悅上 T1 魔力", en: "Catalysing Exaltation for T1 mana" },
      sub: { zh: "神經催化劑＋兩個預兆＋完美崇高石", en: "Neural Catalysts + 2 omens + Perfect Exalted" },
      next: [
        { to: "addsuf", type: "good", label: { zh: "T1 魔力 165–179，畢業", en: "T1 mana 165–179, endgame" } },
        { to: "addsuf", type: "warn", label: { zh: "低一點的魔力，過渡可以先用", en: "Lower mana, fine for now" } },
        { to: "retry", label: { zh: "不滿意", en: "Not good enough" } }
      ],
      use: [use("neural", "?"), use("cat"), use("sin"), use("pex")],
      item: { rarity: "rare", pre: [O(M.rarP), N(M.mana)], suf: [L(M.storm)] },
      detail: {
        do: { zh: "神經催化劑點到 20% 品質，催化喜悅之兆和左旋提升之兆都打開，再點完美崇高石。", en: "Get 20% quality with Neural Catalysts, turn on Catalysing Exaltation and Sinistral Exaltation, then use a Perfect Exalted Orb." },
        why: { zh: "催化喜悅會吃掉品質，讓魔力詞更容易出。左旋提升讓它只上前綴，這樣魔力詞就只剩最大魔力。用完美崇高石的話，出魔力至少有 90。", en: "Catalysing Exaltation eats the quality to make mana mods more likely. Sinistral makes it a prefix, and the only mana prefix is maximum mana. With a Perfect Exalted Orb, mana is always 90 or more." },
        mods: [
          { text: { zh: "+(165—179)最大魔力", en: "+(165—179) to maximum Mana" }, note: { zh: "前綴 T1，物品等級要 75 以上", en: "Prefix, T1, needs item level 75" } },
          { text: { zh: "+(150—164)最大魔力", en: "+(150—164) to maximum Mana" }, note: { zh: "前綴 T2", en: "Prefix, T2" } },
          { text: { zh: "+(125—149)最大魔力", en: "+(125—149) to maximum Mana" }, note: { zh: "前綴 T3", en: "Prefix, T3" } }
        ],
        cost: { zh: "完美崇高石 2.8 div、催化喜悅 0.16 div、左旋提升 0.07 div、神經催化劑一顆 0.5c", en: "Perfect Exalted 2.8 div, Catalysing Exaltation 0.16 div, Sinistral Exaltation 0.07 div, Neural Catalyst 0.5c each" },
        check: [
          { zh: "要做畢業的就拚 T1。做過渡的自己決定多少可以接受", en: "Going for endgame? Then go for T1. For a starter ring, decide what's good enough for you" },
          { zh: "品質會被吃光，要重來就要重新點催化劑", en: "The quality is used up, so a retry needs new catalysts" }
        ]
      }
    },
    {
      id: "manafirst", type: "good",
      label: { zh: "用左旋提升拼稀有度", en: "Use Sinistral Exaltation for rarity" },
      sub: { zh: "加完美崇高石", en: "With a Perfect Exalted Orb" },
      next: ["addsuf"], use: [use("sin"), use("pex")],
      item: { rarity: "rare", pre: [O(M.mana), N(M.rarP)], suf: [L(M.storm)] },
      detail: {
        do: { zh: "混沌石先洗到 T1 魔力的話就留著。開左旋提升之兆，點完美崇高石，拼前綴稀有度。", en: "If the Chaos Orb gives you T1 mana first, keep it. Turn on Sinistral Exaltation, use a Perfect Exalted Orb, and try for prefix rarity." },
        why: { zh: "完美崇高石出的前綴稀有度一定是 T1。稀有度沒有催化劑可以幫，所以還是先洗到稀有度比較建議。", en: "Prefix rarity from a Perfect Exalted Orb is always T1. But no catalyst helps with rarity, so getting the rarity first is still the better way." },
        cost: { zh: "完美崇高石 2.8 div、左旋提升 0.07 div（2026-12-31 通貨交易所）", en: "Perfect Exalted 2.8 div, Sinistral Exaltation 0.07 div (Currency Exchange, 31 Dec 2026)" }
      }
    },
    {
      id: "sufrar", type: "warn",
      label: { zh: "用大幅提升一次拼兩條", en: "Try for both with Greater Exaltation" },
      sub: { zh: "有機會魔力＋稀有度一起出", en: "Can hit mana and rarity together" },
      next: ["addsuf"], use: [use("neural", "?"), use("cat"), use("great"), use("sin"), use("pex")],
      item: { rarity: "rare", pre: [N(M.rarP), N(M.mana)], suf: [L(M.storm), O({ zh: "增加 18% 找到的物品稀有度", en: "18% increased Rarity of Items found" })] },
      detail: {
        do: { zh: "神經催化劑點滿 20%，催化喜悅、大幅提升、左旋提升三個預兆都打開，再點完美崇高石。", en: "Get 20% quality with Neural Catalysts, turn on Catalysing, Greater and Sinistral Exaltation, then use a Perfect Exalted Orb." },
        why: { zh: "大幅提升會一次上兩條，左旋讓兩條都是前綴，有機會魔力和稀有度一起出。", en: "Greater Exaltation adds two mods and Sinistral makes both of them prefixes, so you can hit mana and rarity at once." },
        cost: { zh: "完美崇高石 2.8 div、催化喜悅 0.16 div、左旋提升 0.07 div、大幅提升 0.01 div（2026-12-31 通貨交易所）", en: "Perfect Exalted 2.8 div, Catalysing 0.16 div, Sinistral 0.07 div, Greater 0.01 div (Currency Exchange, 31 Dec 2026)" },
        check: [{ zh: "後面的精髓會吃掉一條後綴，補一條之後是二選一，後綴稀有度有一半機會被吃掉", en: "The essence later eats one suffix. After you add another one it's a 50/50, so you may lose the suffix rarity" }]
      }
    },
    {
      id: "retry", type: "warn",
      label: { zh: "直接點無效石", en: "Use an Orb of Annulment" },
      sub: { zh: "拿掉爛詞就再催化一次，拿掉稀有度就回去點混沌石", en: "Bad mod gone: catalysts again. Rarity gone: back to Chaos" },
      next: [{ to: "mana", label: { zh: "拿掉爛詞", en: "Bad mod gone" } }, { to: "chaos", label: { zh: "拿掉稀有度", en: "Rarity gone" } }],
      use: [use("annul")],
      item: { rarity: "rare", pre: [O(M.rarP), X(M.junkP)], suf: [L(M.storm)] },
      detail: {
        do: { zh: "出的不是你要的就直接點無效石。拿掉的是爛詞，就再點催化劑和催化喜悅。拿掉的是稀有度，就回去點混沌石。", en: "If it's not what you want, use an Orb of Annulment. If the bad mod goes, do the catalysts and the omens again. If the rarity goes, go back to Chaos Orbs." },
        why: { zh: "降抗是破裂的拿不掉，所以就是稀有度和爛詞二選一。", en: "The resistance mod is fractured, so it's a 50/50 between the rarity and the bad mod." },
        cost: { zh: "無效石 0.45 div 一顆（2026-12-31 通貨交易所）", en: "0.45 div per Orb of Annulment (Currency Exchange, 31 Dec 2026)" }
      }
    },
    {
      id: "addsuf", type: "step",
      label: { zh: "先上一條後綴", en: "Add a suffix" },
      sub: { zh: "拿來給精髓吃的，什麼都可以", en: "Food for the essence, anything works" },
      next: ["essence"], use: [use("dex"), use("ex")],
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana)], suf: [L(M.storm), N(M.junkS)] },
      detail: {
        do: { zh: "開右旋提升之兆，點崇高石，上一條後綴。", en: "Turn on Dextral Exaltation and use an Exalted Orb to add a suffix." },
        why: { zh: "下一步的精髓要吃掉一條詞。沒有多的後綴給它吃就點不上去。", en: "The essence in the next step has to remove a mod. Without a spare suffix it can't be used." },
        cost: { zh: "右旋提升 0.04 div（2026-12-31 通貨交易所）", en: "Dextral Exaltation 0.04 div (Currency Exchange, 31 Dec 2026)" },
        check: [{ zh: "第三格前綴要空著，所以一定要開右旋提升", en: "The third prefix has to stay open, so don't forget the omen" }]
      }
    },
    {
      id: "essence", type: "step",
      label: { zh: "右旋結晶吃掉，換魔力%", en: "Eat it for % mana" },
      sub: { zh: "右旋結晶之兆＋完美心智精髓", en: "Dextral Crystallisation + Perfect Essence of the Mind" },
      next: ["suffix"], use: [use("cryst"), use("ess")],
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana), N(M.manaP)], suf: [L(M.storm), X(M.junkS)] },
      detail: {
        do: { zh: "開右旋結晶之兆，點完美心智精髓。", en: "Turn on Dextral Crystallisation and use a Perfect Essence of the Mind." },
        why: { zh: "開了右旋結晶只會吃後綴，降抗是破裂的吃不掉，所以吃的是剛上的那條，前綴都安全。", en: "With Dextral Crystallisation it can only eat a suffix, and the resistance mod is fractured. So it eats the one you just added, and your prefixes are safe." },
        mods: [{ text: { zh: "增加(4—6)%最大魔力", en: "(4—6)% increased maximum Mana" }, note: { zh: "前綴，工藝詞綴", en: "Prefix, crafted modifier" } }],
        cost: { zh: "右旋結晶 0.35 div、精髓 0.2c（2026-12-31 通貨交易所）", en: "Dextral Crystallisation 0.35 div, the essence 0.2c (Currency Exchange, 31 Dec 2026)" },
        check: [{ zh: "點之前看一下預兆有沒有亮，沒開會隨機吃一條", en: "Check that the omen is lit. Without it, it eats a random mod" }]
      }
    },
    {
      id: "suffix", type: "gamble",
      label: { zh: "慢慢削切一條後綴", en: "Whittle the free suffix" },
      sub: { zh: "削到你喜歡的為止", en: "Until you like it" },
      next: [
        { to: "cdr", type: "good", label: { zh: "你要的後綴", en: "A suffix you like" } },
        { to: "suffix", type: "warn", label: { zh: "低於 47 等：用削切", en: "Below level 47: Whittling" } },
        { to: "suffix", type: "warn", label: { zh: "47 等以上：右旋抹除＋高階或完美混沌石", en: "Level 47 or higher: Dextral Erasure + Greater or Perfect Chaos" } }
      ],
      use: [use("whit", "?"), use("chaos", "?"), use("erase", "?"), use("gchaos", "?")],
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana), O(M.manaP)], suf: [L(M.storm), N(M.free)] },
      detail: {
        do: { zh: "先點崇高石補一條後綴。不喜歡就開削切之兆點混沌石，換一條。削不掉的改用右旋抹除之兆，這時候用高階或完美混沌石。", en: "Add a suffix with an Exalted Orb. Don't like it? Turn on Omen of Whittling and use a Chaos Orb. When Whittling can't reach it, use Dextral Erasure with a Greater or Perfect Chaos Orb." },
        why: { zh: "削切會拿掉等級最低的詞，比抹除便宜。但是 T1 稀有度前綴只有 47 等，後綴比它高的話，被削掉的會是稀有度。", en: "Whittling removes the lowest level mod, and it's cheaper than Erasure. But the T1 rarity prefix is only level 47. If your suffix is higher than that, you lose the rarity instead." },
        mods: [
          { text: { zh: "增加(15—18)%找到的物品稀有度", en: "(15—18)% increased Rarity of Items found" }, note: { zh: "後綴 T1，我選這條", en: "Suffix, T1. I picked this one" } },
          { text: { zh: "+(41—45)%火焰抗性", en: "+(41—45)% to Fire Resistance" }, note: { zh: "後綴 T1，物品等級要 82。冰冷、閃電一樣", en: "Suffix, T1, needs item level 82. Same for cold and lightning" } },
          { text: { zh: "+(24—27)%混沌抗性", en: "+(24—27)% to Chaos Resistance" }, note: { zh: "後綴 T1，物品等級要 81", en: "Suffix, T1, needs item level 81" } }
        ],
        cost: { zh: "削切 6.9 div、右旋抹除 8.1 div、高階混沌石 0.19 div、完美混沌石 3.4 div（2026-12-31 通貨交易所）", en: "Whittling 6.9 div, Dextral Erasure 8.1 div, Greater Chaos 0.19 div, Perfect Chaos 3.4 div (Currency Exchange, 31 Dec 2026)" },
        check: [
          { zh: "要用抹除的：單抗 26% 以上、混沌抗 16% 以上、全抗 12% 以上、單屬性 25 以上", en: "Use Erasure on these: 26%+ single resistance, 16%+ chaos resistance, 12%+ all resistances, 25+ to one attribute" },
          { zh: "可以用削切的：單抗 25% 以下、混沌抗 15% 以下、單屬性 24 以下", en: "Whittling works on these: single resistance up to 25%, chaos resistance up to 15%, one attribute up to 24" },
          { zh: "後綴要留一格給冷卻，不要點滿", en: "Leave one suffix open for cooldown" }
        ]
      }
    },
    {
      id: "cdr", type: "gamble",
      label: { zh: "褻瀆，找柯戈的冷卻", en: "Desecrate for Kurgal's cooldown" },
      sub: { zh: "黑血者＋深淵迴響＋鎖骨", en: "Blackblooded + Abyssal Echoes + Collarbone" },
      next: [
        { to: "quality", type: "good", label: { zh: "冷卻 8–12%", en: "8–12% cooldown" } },
        { to: "strip", label: { zh: "重骰後還是沒有", en: "Still nothing after the reroll" } }
      ],
      use: [use("black"), use("echo"), use("bone")],
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana), O(M.manaP)], suf: [L(M.storm), O(M.free), N(M.cdr)] },
      detail: {
        do: { zh: "黑血者之兆和深淵迴響之兆都打開，點保存良好的鎖骨，再去靈魂之井選。沒有冷卻就重骰一次。", en: "Turn on Omen of the Blackblooded and Omen of Abyssal Echoes, use a Preserved Collarbone, then pick at the Well of Souls. No cooldown? Reroll once." },
        why: { zh: "冷卻是柯戈的詞，黑血者之兆保證會有柯戈的詞。深淵迴響讓你多看一次。", en: "Cooldown is a Kurgal mod, and the Blackblooded omen guarantees a Kurgal mod. Abyssal Echoes gives you a second look." },
        mods: [
          { text: { zh: "增加(8—12)%冷卻時間恢復率", en: "(8—12)% increased Cooldown Recovery Rate" }, note: { zh: "要這條", en: "This one" } },
          { text: { zh: "+(13—17)%冰冷和混沌抗性", en: "+(13—17)% to Cold and Chaos Resistances" } },
          { text: { zh: "增加(10—15)%曝曬效果", en: "(10—15)% increased Exposure Effect" } },
          { text: { zh: "擊殺時恢復(2—3)%魔力", en: "Recover (2—3)% of maximum Mana on Kill" } },
          { text: { zh: "+(9—15)點敏捷與智慧", en: "+(9—15) to Dexterity and Intelligence" } },
          { text: { zh: "增加(12—20)%魔力偷取量", en: "(12—20)% increased amount of Mana Leeched" } }
        ],
        cost: { zh: "深淵迴響 2.9 div、黑血者 0.04 div、鎖骨 1.5c（2026-12-31 通貨交易所）", en: "Abyssal Echoes 2.9 div, Blackblooded 0.04 div, Collarbone 1.5c (Currency Exchange, 31 Dec 2026)" },
        check: [
          { zh: "前綴是滿的，所以一定上在後綴，不用開右旋死靈術", en: "Your prefixes are full, so it has to be a suffix. No Dextral Necromancy needed" },
          { zh: "上面 6 條就是柯戈的戒指後綴，出哪條看運氣", en: "Those 6 are all of Kurgal's ring suffixes. Which one you get is luck" }
        ]
      }
    },
    {
      id: "strip", type: "warn",
      label: { zh: "光明之兆剝掉", en: "Strip it with Omen of Light" },
      sub: { zh: "加無效石，再回去褻瀆", en: "Plus an Annulment, then desecrate again" },
      next: ["cdr"], use: [use("light"), use("annul")],
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana), O(M.manaP)], suf: [L(M.storm), O(M.free)] },
      detail: {
        do: { zh: "三個選項隨便選一條，開光明之兆，點無效石，再回去褻瀆一次。", en: "Pick any of the three, turn on Omen of Light, use an Orb of Annulment, then desecrate again." },
        why: { zh: "光明之兆只會拿掉褻瀆的詞，其他五條都安全。", en: "Omen of Light only removes the desecrated mod. The other five are safe." },
        cost: { zh: "光明之兆 23.5 div、無效石 0.45 div（2026-12-31 通貨交易所）", en: "Omen of Light 23.5 div, Orb of Annulment 0.45 div (Currency Exchange, 31 Dec 2026)" }
      }
    },
    {
      id: "quality", type: "gamble",
      label: { zh: "賭品質 30%，可以不做", en: "Gamble for 30% quality, optional" },
      sub: { zh: "神經催化劑，再點瓦爾催化灌注器", en: "Neural Catalysts, then Vaal Catalysing Infusers" },
      next: [
        { to: "finish", type: "good", label: { zh: "品質 21–30%", en: "21–30% quality" } },
        { to: "finish", type: "warn", label: { zh: "汙染，停在當下的品質", en: "Corrupted, stuck at that quality" } }
      ], use: [use("neural", "?"), use("infuser", "?")],
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana), O(M.manaP)], suf: [L(M.storm), O(M.free), O(M.cdr)] },
      detail: {
        do: { zh: "神經催化劑點回 20% 就可以用了。想賭再點瓦爾催化灌注器，最高到 30%。", en: "Get back to 20% with Neural Catalysts, and the ring is ready to use. If you want to gamble, use Vaal Catalysing Infusers, up to 30%." },
        why: { zh: "品質會放大魔力的詞，兩條魔力前綴和固定詞綴都有吃到。", en: "The quality boosts mana mods, so both mana prefixes and the implicit get bigger." },
        cost: { zh: "灌注器 2.3 div 一個（2026-12-31 通貨交易所）", en: "2.3 div per infuser (Currency Exchange, 31 Dec 2026)" },
        check: [
          { zh: "灌注器有機率汙染，汙染後就不能再改，要放最後", en: "An infuser can corrupt the ring, and then you can't change it anymore. Do this last" },
          { zh: "品質要先滿 20% 才能點灌注器", en: "Infusers only work once the ring is at maximum quality" }
        ]
      }
    },
    {
      id: "finish", type: "done", icon: ic("ring"),
      label: { zh: "成品", en: "Finished ring" },
      item: { rarity: "rare", pre: [O(M.rarP), O(M.mana), O(M.manaP)], suf: [L(M.storm), O({ zh: "增加 18% 找到的物品稀有度", en: "18% increased Rarity of Items found" }), O(M.cdr)] },
      shots: [{ src: { zh: "assets/poe2-1.0-0button/ring/final.png", en: "assets/poe2-1.0-0button/ring/final-en.png" }, caption: { zh: "我的成品", en: "My finished ring" } }],
      detail: {
        mods: [
          { text: { zh: "+179(165-179)最大魔力", en: "+179(165-179) to maximum Mana" }, note: { zh: "前綴 T1", en: "Prefix, T1" } },
          { text: { zh: "增加19(16-19)%找到的物品稀有度", en: "19(16-19)% increased Rarity of Items found" }, note: { zh: "前綴 T1", en: "Prefix, T1" } },
          { text: { zh: "增加6(4-6)%最大魔力", en: "6(4-6)% increased maximum Mana" }, note: { zh: "前綴，精髓", en: "Prefix, essence" } },
          { text: { zh: "位於你風暴中的敵人會-25(-25--15)%全元素抗性", en: "Enemies in your Storms have -25(-25--15)% to all Elemental Resistances" }, note: { zh: "後綴，破裂", en: "Suffix, fractured" } },
          { text: { zh: "增加18(15-18)%找到的物品稀有度", en: "18(15-18)% increased Rarity of Items found" }, note: { zh: "後綴 T1", en: "Suffix, T1" } },
          { text: { zh: "增加12(8-12)%冷卻時間恢復率", en: "12(8-12)% increased Cooldown Recovery Rate" }, note: { zh: "後綴，褻瀆", en: "Suffix, desecrated" } }
        ]
      }
    }
  ]
});
})();
