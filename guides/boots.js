// 0 鍵獄火師冷卻鞋（平民版） / 0 Button Infernalist Cooldown Boots, budget version
//
// 做法：作者口述（2026-12-29）。底材挑一洞、三前綴，血瓶＋無救皮革鎖兩條後綴，
// 最後一條用右旋死靈術之兆＋肋骨褻瀆，沒中用只上後綴的合金或精髓頂掉再來。
// 詞墜的中英文字串、階級、物品等級：poe2db 的 Boots (int) 詞綴表。
// 「有破裂不能再點標記」「一件只能一個鮮血標記」：poe2db 的 Forgemarks。
// 「有褻瀆詞不能再褻瀆」：poe2db 的 Desecrated Modifiers。「只能一條工藝詞」：Crafted Modifiers。
// 單價：poe.ninja，2026-12-29。底材和成品掛價：國際服交易站，同一天實際搜尋。

window.GUIDES = window.GUIDES || [];
(() => {
const ic = n => "assets/poe2-1.0-0button/boots/icons/" + n + ".png";
const shot = (n, zh, en) => ({ src: "assets/poe2-1.0-0button/boots/" + n + ".png", caption: { zh, en } });
const M = {
  ms:   { zh: "增加 35% 移動速度", en: "35% increased Movement Speed" },
  mana: { zh: "+90 以上最大魔力", en: "+90 or more to maximum Mana" },
  es:   { zh: "增加 68% 以上能量護盾", en: "68% or more increased Energy Shield" },
  junk: { zh: "隨便一條後綴", en: "Any suffix" },
  bm:   { zh: "鮮血標記", en: "Bloodmark" },
  fm:   { zh: "高階熔爐標記", en: "Greater Forgemark" },
  bf:   { zh: "血瓶的詞，例如無法被冰凍", en: "Bloodvial mod, like Cannot be Frozen" },
  rnd:  { zh: "皮革出的隨機後綴", en: "Random suffix from the hide" },
  cdr:  { zh: "增加 24–30% 冷卻時間恢復率", en: "24–30% increased Cooldown Recovery Rate" }
};
const L = t => ({ t, s: "lock" }), N = t => ({ t, s: "new" }), O = t => ({ t }), X = t => ({ t, s: "out" });
const PRE = [O(M.ms), O(M.mana), O(M.es)];
const U = {
  exalt: { icon: ic("exalt"),      name: { zh: "崇高石", en: "Exalted Orb" } },
  side:  { icon: ic("sidereus"),   name: { zh: "烏特雷的星空", en: "Uhtred's Sidereus" } },
  vial:  { icon: ic("bloodvial"),  name: { zh: "艾爾德拉的血瓶", en: "Bloodvial of Eldra" } },
  hide:  { icon: ic("hide"),       name: { zh: "無救皮革", en: "Incurable Hide" } },
  necro: { icon: ic("necromancy"), name: { zh: "右旋死靈術之兆", en: "Omen of Dextral Necromancy" } },
  rib:   { icon: ic("rib"),        name: { zh: "保存良好的肋骨", en: "Preserved Rib" } },
  scrap: { icon: ic("scrap"),      name: { zh: "護甲片", en: "Armourer's Scrap" } },
  vaal:  { icon: ic("vaal"),       name: { zh: "瓦爾寶珠", en: "Vaal Orb" } },
  alloy: { icon: ic("cyclonic"),   name: { zh: "氣旋合金", en: "Cyclonic Alloy" } }
};
const use = (k, n) => n ? { ...U[k], n } : U[k];

window.GUIDES.push({
  id: "boots",
  title: { zh: "0 鍵獄火師冷卻鞋（平民版）", en: "0 Button Infernalist Cooldown Boots (Budget)" },
  meta: {
    game: "POE 2 1.0",
    target: {
      zh: "35% 跑速 · 魔力 · 能量護盾 · 冷卻恢復",
      en: "35% movement speed · mana · energy shield · cooldown recovery"
    },
    budget: {
      zh: "起步約 2.7 div，之後每洗一次約 6c",
      en: "About 2.7 div to start, then about 6c per try"
    },
    video: { url: "https://youtu.be/gXnbxQjXuBk", label: { zh: "製作影片", en: "Craft video" } },
    materials: [
      { icon: ic("boots"), name: { zh: "35% 跑速能量護盾鞋，三條前綴都好", en: "35% speed energy shield boots, all 3 prefixes done" }, n: 1 },
      use("exalt", "0–2"), use("side", 1), use("vial", 1), use("hide", 1), use("necro", "?"), use("rib", "?"), use("alloy", "?"), use("scrap", "?"), use("vaal", "0–1")
    ]
  },

  nodes: [
    {
      id: "base", type: "step", icon: ic("boots"),
      label: { zh: "買底材", en: "Buy the base" },
      sub: { zh: "三條前綴都要好 · 35% 跑速 · 一洞", en: "All 3 prefixes done · 35% speed · 1 socket" },
      next: ["rune"],
      item: { rarity: "rare", pre: [N(M.ms), N(M.mana), N(M.es)], suf: [O(M.junk)] },
      shots: [shot("base", "這雙 1 崇高", "This pair was 1 Exalted")],
      detail: {
        do: { zh: "買一雙黃裝，前綴已經有 35 跑速、魔力、護盾。後綴是什麼、有幾條都可以。", en: "Buy a rare pair that already has 35 movement speed, mana and energy shield as prefixes. The suffixes can be anything, and it doesn't matter how many there are." },
        why: { zh: "後面只動後綴，前綴買到什麼就是什麼。", en: "We only touch the suffixes, so the prefixes you buy are the ones you keep." },
        mods: [
          { text: { zh: "增加35%移動速度", en: "35% increased Movement Speed" }, note: { zh: "前綴 T1，物品等級要 82 以上", en: "Prefix, T1, needs item level 82" } },
          { text: { zh: "+(90—124)最大魔力", en: "+(90—124) to maximum Mana" }, note: { zh: "前綴 T2 到 T1", en: "Prefix, T2 to T1" } },
          { text: { zh: "增加(68—100)%能量護盾", en: "(68—100)% increased Energy Shield" }, note: { zh: "前綴 T3 到 T1", en: "Prefix, T3 to T1" } }
        ],
        cost: { zh: "大多 10c 左右，這次買了 8 雙（2026-12-29）", en: "Most were about 10c. I bought 8 pairs (29 Dec 2026)" },
        check: [
          { zh: "最高階的冷卻要物品等級 78，35% 跑速的底一定夠", en: "The top cooldown tier needs item level 78. A 35% speed base always has it" },
          { zh: "不能有破裂，不然血瓶和皮革點不上去", en: "Nothing fractured, or the vial and hide won't go on" },
          { zh: "不能有褻瀆詞，不然肋骨點不上去", en: "No desecrated mod, or the rib won't go on" },
          { zh: "不能有工藝詞，不然合金點不上去", en: "No crafted mod, or the alloy won't go on" }
        ],
        links: [{ label: { zh: "國際服搜尋：上面的條件都篩好了", en: "Trade search with all of this set up" }, url: "https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAC_3VR7YrDIBB8F3-HYr6au77KUYJNNmU5P9J1LVeC734mhdLQRBB0Z2d2HCfhWXHw4jQJNzI6K07CQxdIXTSImC14gn8mwY8REqpsLzIxoGagJ4B9KsPfqLFDPsyEtihqWZdlUzep9650gHmCwSRf1jFmm6Rc1jLtqqw-SN9yj1TJvD4WuayKD9LxK8ZzPL-ZfT6ifbu_HTvFcHX0WGWhyLhAh4tzKYUUBylCXrdYZ4PFW1jiQn3XLwNNMpBqcAs4GrC8M5gdK92qcF16vOt-gf1LJF80DPpuz7cjCiNDv3I1KO0XRwOpjgNB3yKD2e7pIf05qV2NhA27oEEiR9vovP4BEx_ggWQCAAA" }]
      }
    },
    {
      id: "rune", type: "step",
      label: { zh: "插烏特雷的星空", en: "Socket Uhtred's Sidereus" },
      sub: { zh: "這樣才骰得到冷卻", en: "Now cooldown can roll" },
      next: ["mark"], use: [use("side")],
      item: { rarity: "rare", pre: PRE, suf: [O(M.junk), O(M.junk)] },
      detail: {
        do: { zh: "把符文插進鞋子的洞。", en: "Put the rune in the boots." },
        why: { zh: "冷卻是時空術師詞綴，一般的鞋子骰不到。重鑄前先插，皮革那條就有機會直接出冷卻。", en: "Cooldown is a Chronomancy mod. Normal boots can't roll it. Socket it before the reforge, so the hide has a chance to hit cooldown too." },
        mods: [{ text: { zh: "可以骰出時空術師詞綴", en: "Can roll Chronomancy modifiers" }, note: { zh: "符文效果", en: "Rune effect" } }],
        cost: { zh: "13c（2026-12-29 通貨交易所）", en: "13c (Currency Exchange, 29 Dec 2026)" },
        check: [
          { zh: "一定要在重鑄前插", en: "Do this before the reforge" },
          { zh: "插了就拿不下來，也不能換", en: "You can't take it out or replace it" }
        ]
      }
    },
    {
      id: "mark", type: "step",
      label: { zh: "點兩條後綴", en: "Mark two suffixes" },
      sub: { zh: "血瓶一條，無救皮革一條", en: "Bloodvial on one, Incurable Hide on the other" },
      next: ["reforge"], use: [use("exalt", "0–2"), use("vial"), use("hide")],
      item: { rarity: "rare", pre: PRE, suf: [N(M.bm), N(M.fm)] },
      shots: [shot("mark", "選一條後綴換掉", "Pick a suffix to replace")],
      detail: {
        do: { zh: "後綴不夠兩條就先點崇高石補。血瓶點一條後綴，無救皮革點另一條後綴。先不要重鑄。", en: "If you have fewer than two suffixes, add them with Exalted Orbs first. Use the Bloodvial on one suffix and the Incurable Hide on another. Don't reforge yet." },
        why: { zh: "重鑄之後就有破裂詞，不能再點了，所以兩條要一次點好。", en: "After the reforge the boots have fractured mods and can't be marked again, so do both now." },
        cost: { zh: "血瓶約 17c，無救皮革 7c（2026-12-29 通貨交易所）", en: "Bloodvial about 17c, Incurable Hide 7c (Currency Exchange, 29 Dec 2026)" },
        check: [
          { zh: "前綴是滿的，崇高石只會補到後綴", en: "The prefixes are full, so an Exalted Orb can only add a suffix" },
          { zh: "皮革可以選任何一條，不要點到前綴", en: "The hide works on any mod, so don't click a prefix" },
          { zh: "一件裝備只能有一個鮮血標記", en: "Only one Bloodmark per item" }
        ]
      }
    },
    {
      id: "reforge", type: "gamble",
      label: { zh: "重鑄，鎖住兩條", en: "Reforge to lock both" },
      sub: { zh: "出什麼都能繼續做", en: "Any result works" },
      next: [
        { to: "jackpot" },
        { to: "roll", type: "good", label: { zh: "血瓶出無法被冰凍，最好", en: "Bloodvial: Cannot be Frozen, the best one" } },
        { to: "roll", type: "good", label: { zh: "血瓶出免疫冰緩", en: "Bloodvial: Immune to Chill" } },
        { to: "roll", type: "warn", label: { zh: "血瓶出分解，沒用但不影響", en: "Bloodvial: Decompose, useless but harmless" } }
      ],
      item: { rarity: "rare", pre: PRE, suf: [L(M.bf), L(M.rnd)] },
      shots: [shot("reforge", "這雙皮革直接出 28% 冷卻", "The hide hit 28% cooldown on this pair")],
      detail: {
        do: { zh: "拿去重鑄台重鑄，兩個標記會變成兩條破裂詞。", en: "Take it to the Reforging Bench. Both marks turn into fractured mods." },
        why: { zh: "破裂的詞動不了，之後就只剩一條後綴會變。", en: "Fractured mods can't change, so only one suffix is left to roll." },
        mods: [
          { text: { zh: "無法被冰凍", en: "Cannot be Frozen" }, note: { zh: "血瓶", en: "Bloodvial" } },
          { text: { zh: "免疫冰緩", en: "Immune to Chill" }, note: { zh: "血瓶", en: "Bloodvial" } },
          { text: { zh: "賦予技能：分解", en: "Grants Skill: Decompose" }, note: { zh: "血瓶", en: "Bloodvial" } }
        ],
        check: [{ zh: "皮革那條有機會直接出冷卻，等於中大獎。這次 8 雙中了 1 雙，28%", en: "The hide can hit cooldown right here, and that's the jackpot. 1 of my 8 pairs did, with 28%" }]
      }
    },
    {
      id: "jackpot", type: "good",
      label: { zh: "皮革直接出冷卻，中大獎", en: "The hide hits cooldown, jackpot" },
      sub: { zh: "最後一條拿來找你缺的", en: "Use the last suffix for what you need" },
      next: ["vaal"],
      item: { rarity: "rare", pre: PRE, suf: [L(M.bf), L(M.cdr), N({ zh: "抗性、稀有度、緩速或持續時間", en: "Resistance, rarity, slow or duration" })] },
      detail: {
        do: { zh: "冷卻已經鎖住了。最後一條用一樣的方法洗，死靈術之兆加肋骨，找你缺的那條。", en: "Cooldown is locked in. Roll the last suffix the same way, Necromancy omen and a rib, and take whatever you need." },
        why: { zh: "缺抗性就找抗性，缺稀有度就找稀有度。都不缺的話，緩速程度和持續時間都很好用。", en: "Short on resistance or rarity? Look for that. If not, slow potency and duration are both great." },
        mods: [
          { text: { zh: "減少(20—12)%你身上的減益效果緩速程度", en: "(20—12)% reduced Slowing Potency of Debuffs on You" }, note: { zh: "後綴，阿姆納姆，時空鎖鏈這類減速影響比較小", en: "Suffix, Amanamu. Slows like Temporal Chains hurt less" } },
          { text: { zh: "增加(30—40)%技能效果持續時間", en: "(30—40)% increased Skill Effect Duration" }, note: { zh: "後綴 T1，風留得更久", en: "Suffix, T1. Your storms last longer" } },
          { text: { zh: "增加(15—18)%找到的物品稀有度", en: "(15—18)% increased Rarity of Items found" }, note: { zh: "後綴 T1", en: "Suffix, T1" } }
        ],
        check: [{ zh: "只要持續時間的話，直接點氣旋合金就有 15–19%", en: "If you just want duration, a Cyclonic Alloy always gives 15–19%" }]
      }
    },
    {
      id: "roll", type: "gamble",
      label: { zh: "褻瀆，找冷卻", en: "Desecrate for cooldown" },
      sub: { zh: "死靈術之兆＋肋骨，三選一", en: "Necromancy omen + rib, pick 1 of 3" },
      next: [
        { to: "vaal", type: "good", label: { zh: "冷卻 24–30%", en: "24–30% cooldown" } },
        { to: "vaal", type: "warn", label: { zh: "冷卻 12–23%，可以先用", en: "12–23% cooldown, fine for now" } },
        { to: "miss", label: { zh: "沒有冷卻", en: "No cooldown" } }
      ],
      use: [use("necro"), use("rib")],
      item: { rarity: "rare", pre: PRE, suf: [L(M.bf), L(M.rnd), N(M.cdr)] },
      shots: [shot("roll", "第三條就是冷卻", "Cooldown is the third option")],
      detail: {
        do: { zh: "開右旋死靈術之兆，點保存良好的肋骨，去靈魂之井選。有冷卻就拿。", en: "Turn on Dextral Necromancy, use a Preserved Rib, then pick at the Well of Souls. Take cooldown if it's there." },
        why: { zh: "開了預兆只會上後綴，前綴不會被換掉。", en: "With the omen on it only adds a suffix, so your prefixes stay." },
        mods: [
          { text: { zh: "增加(24—30)%冷卻時間恢復率", en: "(24—30)% increased Cooldown Recovery Rate" }, note: { zh: "後綴 T1，物品等級要 78 以上", en: "Suffix, T1, needs item level 78" } },
          { text: { zh: "增加(18—23)%冷卻時間恢復率", en: "(18—23)% increased Cooldown Recovery Rate" }, note: { zh: "後綴 T2", en: "Suffix, T2" } },
          { text: { zh: "增加(12—17)%冷卻時間恢復率", en: "(12—17)% increased Cooldown Recovery Rate" }, note: { zh: "後綴 T3", en: "Suffix, T3" } },
          { text: { zh: "技能有(11—15)%的機率不會移除能量球，但依然會視為將其消耗", en: "Skills have (11—15)% chance to not remove Charges but still count as consuming them" }, note: { zh: "後綴 T1，這套用不到，可以賣", en: "Suffix, T1. Useless here, but you can sell it" } }
        ],
        cost: { zh: "一次約 6c：預兆約 5c、肋骨 0.4c、合金 1c（2026-12-29 通貨交易所）", en: "About 6c per try: omen about 5c, rib 0.4c, alloy 1c (Currency Exchange, 29 Dec 2026)" },
        check: [
          { zh: "這次 8 雙一共揭露 108 次，冷卻出現 7 次，大約 15 次出 1 次。24% 以上只有 1 次", en: "Across 8 pairs I revealed 108 times and saw cooldown 7 times, about 1 in 15. Only one of those was 24% or higher" },
          { zh: "點之前看一下預兆有沒有亮", en: "Check that the omen is lit before you click" },
          { zh: "出 11–15% 不移除能量球先別頂掉，這條很難出，可以拿去賣給玩能量球的人", en: "If you see 11–15% chance to not remove Charges, don't cover it. It's rare, and charge builds can use it" }
        ]
      }
    },
    {
      id: "miss", type: "warn",
      label: { zh: "用合金頂掉", en: "Cover it with an alloy" },
      sub: { zh: "選一條不是持續時間的，再點氣旋合金", en: "Pick anything but duration, then a Cyclonic Alloy" },
      next: ["roll"], use: [use("alloy")],
      item: { rarity: "rare", pre: PRE, suf: [L(M.bf), L(M.rnd), N({ zh: "合金的詞：技能效果持續時間", en: "Alloy mod: Skill Effect Duration" })] },
      detail: {
        do: { zh: "三個選項選一個，不要選技能效果持續時間。再點氣旋合金把它頂掉，然後回去點肋骨。", en: "Pick one of the three, but not Skill Effect Duration. Cover it with a Cyclonic Alloy, then go back to the rib." },
        why: { zh: "身上有褻瀆詞就不能再褻瀆，所以要先頂掉。這顆合金在鞋子上只會是後綴，前綴又是滿的，所以一定是頂掉剛剛那條，不用開右旋結晶之兆。", en: "You can't desecrate again while the boots have a desecrated mod, so it has to go first. On boots this alloy is always a suffix, and your prefixes are full, so it always removes the one you just picked. No Dextral Crystallisation needed." },
        mods: [{ text: { zh: "增加(15—19)%技能效果持續時間", en: "(15—19)% increased Skill Effect Duration" }, note: { zh: "後綴，工藝詞綴", en: "Suffix, crafted modifier" } }],
        cost: { zh: "1c（2026-12-29 通貨交易所）", en: "1c (Currency Exchange, 29 Dec 2026)" },
        check: [
          { zh: "不小心選到持續時間，氣旋合金會點不上去，因為是同一種詞。改用延展合金或秘能合金頂", en: "If you picked duration by mistake, the Cyclonic Alloy won't go on because it's the same kind of mod. Use an Expansive or Mystic Alloy instead" },
          { zh: "重鑄時皮革鎖到持續時間的話，也一樣改用這兩種", en: "Same thing if the hide locked duration in the reforge" },
          { zh: "延展合金、秘能合金也可以，在鞋子上都只上後綴，價格差不多", en: "Expansive Alloy and Mystic Alloy work too. On boots both only add a suffix, and they cost about the same" },
          { zh: "不要用君主合金，它在鞋子上是前綴", en: "Don't use a Sovereign Alloy. On boots it adds a prefix" }
        ]
      }
    },
    {
      id: "vaal", type: "gamble",
      label: { zh: "瓦多一洞，可以不做", en: "Vaal for a socket, optional" },
      sub: { zh: "先上滿品質，再點瓦爾寶珠", en: "Max the quality first, then a Vaal Orb" },
      next: [
        { to: "finish", type: "good", label: { zh: "多一洞，半畢業", en: "Extra socket, almost endgame" } },
        { to: "finish", type: "warn", label: { zh: "沒變，或多一條附魔", en: "Nothing, or an extra enchant" } },
        { to: "finish", type: "bad", label: { zh: "詞被洗掉，鞋子報銷", en: "Mods get rerolled, boots ruined" } }
      ],
      use: [use("scrap", "?"), use("vaal")],
      item: { rarity: "rare", pre: PRE, suf: [L(M.bf), L(M.rnd), O(M.cdr)] },
      shots: [shot("vaal-bad", "這雙本來有 35% 跑速和 23% 冷卻，一起沒了", "This pair had 35% speed and 23% cooldown. Both gone"), shot("vaal-good", "這雙多了閃電抗性", "This pair got lightning resistance")],
      detail: {
        do: { zh: "護甲片點到 20% 品質，再點一顆瓦爾寶珠。", en: "Use Armourer's Scraps up to 20% quality, then one Vaal Orb." },
        why: { zh: "瓦出第二洞就能放特克羅德的邪眼，低血時加跑速。", en: "A second socket fits Tecrod's Gaze, for movement speed on low life." },
        check: [
          { zh: "瓦完就汙染了，之後什麼都不能改，前面要先弄完", en: "It gets corrupted, so finish everything else first" },
          { zh: "破裂的兩條不會被洗掉，跑速和最後一條會", en: "The two fractured mods are safe. Your speed and the last suffix are not" },
          { zh: "我瓦了兩雙，一雙多了閃電抗性，一雙報銷，都沒有多洞。只有一雙好的就不要瓦", en: "I did two pairs. One got lightning resistance, one got ruined, and neither got a socket. If you only have one good pair, don't" }
        ]
      }
    },
    {
      id: "finish", type: "done", icon: ic("boots"),
      label: { zh: "成品", en: "Finished boots" },
      item: { rarity: "rare", pre: PRE, suf: [L(M.bf), L(M.rnd), O(M.cdr)] },
      shots: [shot("final", "這雙重鑄完就做好了", "This pair was done right after the reforge")],
      detail: {
        mods: [
          { text: { zh: "增加35%移動速度", en: "35% increased Movement Speed" } },
          { text: { zh: "增加(24—30)%冷卻時間恢復率", en: "(24—30)% increased Cooldown Recovery Rate" } }
        ],
        cost: { zh: "這雙約 2.7 div。其他雙連洗的次數一起算，大多 2.5 到 7 div，最倒楣的那雙洗了 62 次都沒出", en: "About 2.7 div for this pair. Most of the others cost 2.5 to 7 div with the rolling. The unluckiest pair took 62 tries and still had no cooldown" },
        check: [
          { zh: "只有一洞的話，放不下特克羅德的邪眼。瓦出第二洞就算半畢業", en: "With one socket, Tecrod's Gaze doesn't fit. With a second one from the Vaal, this is almost endgame" },
          { zh: "真正的畢業鞋還要有增加 60% 鑲嵌物品效果，這個做法後綴滿了放不下", en: "Real endgame boots also have 60% increased effect of Socketed Augment Items. There's no suffix left for it here" }
        ],
        links: [{ label: { zh: "國際服搜尋：直接買成品，冷卻 24% 以上", en: "Trade search: buy a finished pair, 24%+ cooldown" }, url: "https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAC_5WR3WrDMAyF38XXIThJQ2lfpYSg2u4wOFaqyGMl-N2nLIWl5KKbb_xz9ElH1qwmBk6TOs8KR_YY1VlNziSCa3AqFz-6yJdZ8WN0okK0qlA3H9jRKngrz-5rDN54Lhegr-tWt01zbI8S-wkhuaXC4CV90-ZcPKFxcsliuW49I0PoB4iwg046527BniYMpsi7qCq_NVZpfdBV1eh6R9eHX2M3AsOJnP0XZZ18HQH_Eetyt_G79tZv7pujkaQfSI-XOQENmKi8IsqEpHUC8vwaEjGm6O9SOC_rG4zxC8vvAQAA" }]
      }
    }
  ]
});
})();
