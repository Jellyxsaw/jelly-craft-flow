// 0 鍵獄火師法杖製作 / 0 Button Infernalist Wand
//
// 事實來源：2026-12-24 23:27 的實拍錄影（成品 Corpse Call，Frigid Wand，ilvl 80）。
// 步驟順序、詞墜數值、通貨價格都是從錄影逐格讀的。詞墜的中英文字串對過 poe2db 的 Wands 詞綴表。
// 「一件裝備只能有一條工藝詞綴」「鮮血標記重鑄後變破裂詞綴」出自 poe2db 的 Crafted Modifiers、Bloodmarks、Forgemarks。
//
// 底材做法、8 出 1、底材 10 div、總計 50 div、+4 冰冷優先於 +3 全法：作者口述（2026-12-25）。
// 聖化每條詞綴各乘 78% 到 122%：poe2db 的 Sanctified Items。

window.GUIDES = window.GUIDES || [];
(() => {
const A = "assets/poe2-1.0-0button/wand/";
const ic = n => A + "icons/" + n + ".png";
const shot = (n, zh, en) => ({ src: A + n + ".png", caption: { zh, en } });
const M = {
  trig:  { zh: "消耗點燃時，觸發元素解放", en: "Trigger Elemental Discharge when you Consume Ignite" },
  cold:  { zh: "+4 全部冰冷法術技能等級", en: "+4 to Level of all Cold Spell Skills" },
  more:  { zh: "42% 更多法術傷害", en: "42% more Spell Damage" },
  mana:  { zh: "+154 最大魔力，+1 全部法術技能等級", en: "+154 to maximum Mana, +1 to Level of all Spell Skills" },
  mana2: { zh: "+186 最大魔力，+1 全部法術技能等級", en: "+186 to maximum Mana, +1 to Level of all Spell Skills" },
  regen: { zh: "增加 52% 魔力回復率", en: "52% increased Mana Regeneration Rate" },
  int:   { zh: "+32 點智慧", en: "+32 to Intelligence" },
  int2:  { zh: "+31 點智慧", en: "+31 to Intelligence" },
  aoe:   { zh: "法術技能增加 14% 範圍效果", en: "Spell Skills have 14% increased Area of Effect" },
  aoe2:  { zh: "法術技能增加 15% 範圍效果", en: "Spell Skills have 15% increased Area of Effect" }
};
const L = t => ({ t, s: "lock" }), N = t => ({ t, s: "new" }), O = t => ({ t });
const U = {
  essence:  { icon: ic("essence"),      name: { zh: "高階巫術精髓", en: "Greater Essence of Sorcery" } },
  dexEx:    { icon: ic("dextralexalt"), name: { zh: "右旋提升之兆", en: "Omen of Dextral Exaltation" } },
  gEx:      { icon: ic("greaterexalt"), name: { zh: "高階崇高石", en: "Greater Exalted Orb" } },
  pEx:      { icon: ic("perfectexalt"), name: { zh: "完美崇高石", en: "Perfect Exalted Orb" } },
  astrid:   { icon: ic("astrid"),       name: { zh: "阿斯垂德的創造", en: "Astrid's Creativity" } },
  dexCry:   { icon: ic("dextralcryst"), name: { zh: "右旋結晶之兆", en: "Omen of Dextral Crystallisation" } },
  alloy:    { icon: ic("alloy"),        name: { zh: "星界合金", en: "Celestial Alloy" } },
  liege:    { icon: ic("liege"),        name: { zh: "諸侯之兆", en: "Omen of the Liege" } },
  jaw:      { icon: ic("jawbone"),      name: { zh: "保存良好的顎骨", en: "Preserved Jawbone" } },
  hedge:    { icon: ic("hedgewitch"),   name: { zh: "流浪女巫艾珊德菈的智慧符文", en: "Hedgewitch Assandra's Rune of Wisdom" } },
  trans:    { icon: ic("perfecttrans"), name: { zh: "完美蛻變石", en: "Perfect Orb of Transmutation" } },
  aug:      { icon: ic("perfectaug"),   name: { zh: "完美增幅石", en: "Perfect Orb of Augmentation" } },
  vial:     { icon: ic("bloodvial"),    name: { zh: "科馬凱的血瓶", en: "Bloodvial of Komaki" } },
  annul:    { icon: ic("annul"),        name: { zh: "無效石", en: "Orb of Annulment" } },
  sanct:    { name: { zh: "聖化之兆", en: "Omen of Sanctification" } },
  divine:   { icon: ic("divine"),       name: { zh: "神聖石", en: "Divine Orb" } },
  flux:     { icon: ic("flux"),         name: { zh: "完美熔劑", en: "Perfect Flux" } }
};
const use = (k, n) => n ? { ...U[k], n } : U[k];

window.GUIDES.push({
  id: "wand",
  title: { zh: "0 鍵獄火師法杖", en: "0 Button Infernalist Wand" },
  meta: {
    game: "POE 2 1.0",
    target: {
      zh: "冰冷法杖 · 破裂的元素解放觸發 · +4 冰冷法術等級 · 更多法術傷害 · 魔力",
      en: "Frigid Wand · fractured Elemental Discharge trigger · +4 cold spell levels · more spell damage · mana"
    },
    budget: {
      zh: "50 div：底材 10 ＋ 完美熔劑 26 ＋ 其他消耗約 14",
      en: "50 div: base 10 + Perfect Flux 26 + everything else about 14"
    },
    video: { url: "https://youtu.be/qfDjUg7ufMM", label: { zh: "製作影片", en: "Craft video" } },
    materials: [
      { icon: ic("wand"), name: { zh: "冰冷法杖，ilvl 80 以上（平均）", en: "Frigid Wand, ilvl 80+ (average)" }, n: 8 },
      use("trans", 8), use("aug", "8+"), use("vial", 8), use("annul", "?"),
      use("essence", 1), use("dexEx", 2), use("gEx", 1), use("astrid", 1), use("dexCry", 1), use("alloy", 1),
      use("pEx", 1), use("liege", 1), use("jaw", 1), use("hedge", 1), use("divine", 4), use("flux", 1)
    ]
  },

  nodes: [
    {
      id: "base", type: "step", icon: ic("wand"),
      label: { zh: "買底材", en: "Buy bases" },
      sub: { zh: "冰冷法杖 · ilvl 80 以上 · 兩洞", en: "Frigid Wand · ilvl 80+ · 2 sockets" },
      next: ["roll"],
      item: { rarity: "normal", pre: [], suf: [] },
      detail: {
        do: { zh: "買 80 以上的冰冷法杖，白的藍的都可以，不能有破裂。大概要 8 把，一次多買幾把。", en: "Buy Frigid Wands, item level 80 or higher, normal or magic, not fractured. You need about 8, so grab a few." },
        why: { zh: "有破裂的不能點血瓶。兩洞是要鑲後面的兩顆符文。", en: "A fractured wand can't take the Bloodvial. The two sockets are for the runes later." },
        cost: { zh: "做出一把可用的底材約 10 div", en: "About 10 div to end up with one usable base" },
        links: [{ label: { zh: "國際服搜尋：白底、80 以上、兩洞、沒破裂", en: "Trade search: normal, ilvl 80+, 2 sockets, not fractured" }, url: "https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACnWOTQrCQAyFryJZFxFXMgfwCi5ESpymJTg_NZNRpMzdZRSlXTSrJO_le5kgKWpOYCaIo3IMYCCRzYJXR1Aa0NdIYOAoPHC3OWHooPkcJTDn6Sd_1z07JanCpVxm49fWzuZZa1FpiPJavPAkHGPYPiu3NCAorEtHiOLRVZHdw1XJcwBz2JVSGvCc7EpeL2g1C3UtK_kFs0eXCD4AumcePQVdoUgO1KZob6TpH74vtd40j3RjVAEAAA" }]
      }
    },
    {
      id: "roll", type: "step",
      label: { zh: "蛻變＋增幅", en: "Transmute and augment" },
      sub: { zh: "出什麼都可以", en: "Anything works" },
      next: ["mark"], use: [use("trans"), use("aug")],
      item: { rarity: "magic", pre: [N({ zh: "隨機前綴", en: "Random prefix" })], suf: [N({ zh: "隨機後綴", en: "Random suffix" })] },
      detail: {
        do: { zh: "白底點完美蛻變石，再點完美增幅石，出什麼都不用管。", en: "Perfect Transmutation, then Perfect Augmentation. Ignore what you get." },
        why: { zh: "要有後綴，血瓶才點得上去。", en: "The Bloodvial needs a suffix to go on." },
      }
    },
    {
      id: "mark", type: "gamble",
      label: { zh: "血瓶點後綴，重鑄", en: "Bloodvial and reforge" },
      sub: { zh: "經驗上約 8 把出 1 把", en: "About 1 in 8 from experience" },
      next: [
        { to: "prefix", label: { zh: "破裂出元素解放", en: "Fractured Elemental Discharge" } },
        { to: "sWrong", label: { zh: "出別的", en: "Anything else" } }
      ],
      use: [use("vial")],
      item: { rarity: "magic", pre: [O({ zh: "隨機前綴", en: "Random prefix" })], suf: [N({ zh: "鮮血標記", en: "Bloodmark" })] },
      detail: {
        do: { zh: "血瓶點在後綴上，再拿去重鑄。", en: "Use the Bloodvial on the suffix, then reforge." },
        why: { zh: "血瓶是唯一法杖元素解放的來源。", en: "The Bloodvial is the only way to get Elemental Discharge on a wand." },
        mods: [{ text: { zh: "消耗點燃時，觸發元素解放", en: "Trigger Elemental Discharge when you Consume Ignite" }, note: { zh: "後綴，破裂", en: "Suffix, fractured" } }],
        cost: { zh: "已算在底材 10 div 裡", en: "Included in the 10 div for the base" },
        check: [{ zh: "8 出 1 是我自己的經驗", en: "1 in 8 is just my experience" }]
      }
    },
    {
      id: "sWrong", type: "warn",
      label: { zh: "換一把底材", en: "Take another base" },
      sub: { zh: "這把已經破裂，不能再點血瓶", en: "This one is fractured and cannot be marked again" },
      next: ["roll"],
      detail: {
        do: { zh: "換下一把，從蛻變開始。", en: "Take the next wand and start from the transmute." },
        why: { zh: "重鑄過就不能再點血瓶了。", en: "You can't use the Bloodvial again after reforging." },
      }
    },
    {
      id: "prefix", type: "gamble",
      label: { zh: "洗前綴", en: "Roll the prefix" },
      sub: { zh: "無效＋完美增幅，直到出", en: "Annul and augment until it hits" },
      next: [
        { to: "essence", type: "good", label: { zh: "+4 冰冷法術，最好", en: "+4 cold spells, the best one" } },
        { to: "essence", type: "warn", label: { zh: "+3 全法術，可以接受", en: "+3 all spells, acceptable" } },
        { to: "prefix", label: { zh: "其他前綴", en: "Any other prefix" } }
      ],
      use: [use("annul"), use("aug")],
      item: { rarity: "magic", pre: [N(M.cold)], suf: [L(M.trig)] },
      shots: [shot("base", "洗好的樣子", "What you want before moving on")],
      detail: {
        do: { zh: "無效石＋完美增幅石，點到 +4 冰冷為止。", en: "Annul and Perfect Augmentation until you hit +4 cold." },
        why: { zh: "主要傷害在手套的元素解放，那邊吃冰冷等級。", en: "Most of the damage is the Elemental Discharge on the gloves, and that one uses cold levels." },
        mods: [
          { text: { zh: "+4全部冰冷法術技能等級", en: "+4 to Level of all Cold Spell Skills" }, note: { zh: "前綴 T1，物品等級要 75 以上", en: "Prefix, T1, needs item level 75" } },
          { text: { zh: "+3全部法術技能等級", en: "+3 to Level of all Spell Skills" }, note: { zh: "前綴 T1，次選", en: "Prefix, T1, second choice" } }
        ],
        cost: { zh: "已算在底材 10 div 裡", en: "Included in the 10 div for the base" }
      }
    },
    {
      id: "essence", type: "step",
      label: { zh: "點精髓變黃裝", en: "Essence to rare" },
      sub: { zh: "42% 更多法術傷害", en: "42% more Spell Damage" },
      next: ["bait"], use: [use("essence")],
      item: { rarity: "rare", pre: [O(M.cold), N(M.more)], suf: [L(M.trig)] },
      shots: [shot("essence", "高階巫術精髓", "Greater Essence of Sorcery"), shot("essenceafter", "點完的樣子", "After the essence")],
      detail: {
        do: { zh: "藍裝點高階巫術精髓，變黃裝。", en: "Use a Greater Essence of Sorcery. It turns rare." },
        why: { zh: "一定會出更多法術傷害，不用賭。", en: "Always gives more spell damage, no gamble." },
        mods: [{ text: { zh: "(42—46)%更多法術傷害", en: "(42—46)% more Spell Damage" }, note: { zh: "前綴，工藝詞綴", en: "Prefix, crafted modifier" } }],
        cost: { zh: "算在其他消耗裡", en: "Part of the other costs" }
      }
    },
    {
      id: "bait", type: "step",
      label: { zh: "補一條誘餌後綴", en: "Add a bait suffix" },
      sub: { zh: "出什麼都可以", en: "Anything works" },
      next: ["astrid"], use: [use("dexEx"), use("gEx")],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more)], suf: [L(M.trig), N(M.regen)] },
      shots: [shot("bait", "右旋提升之兆", "Omen of Dextral Exaltation"), shot("baitafter", "這次出了魔力回復率", "This time it was mana regeneration")],
      detail: {
        do: { zh: "開右旋提升之兆，點高階崇高石，補一條後綴。", en: "Turn on Dextral Exaltation and use a Greater Exalted Orb to add a suffix." },
        why: { zh: "等一下合金會拆掉一條詞，先放一條沒用的給它拆。", en: "The alloy removes a mod later. This gives it a useless one to remove." },
        check: [
          { zh: "記得開預兆，不然可能出前綴", en: "Turn the omen on, or you may get a prefix" },
          { zh: "點完是兩前兩後", en: "You should end up with two prefixes and two suffixes" }
        ]
      }
    },
    {
      id: "astrid", type: "step",
      label: { zh: "放第一顆符文", en: "Socket the first rune" },
      sub: { zh: "多一條工藝詞綴的名額", en: "One more crafted modifier" },
      next: ["alloy"], use: [use("astrid")],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more)], suf: [L(M.trig), O(M.regen)] },
      shots: [shot("astrid", "放進去就拿不出來，也不能換", "Once socketed it cannot be removed or replaced")],
      detail: {
        do: { zh: "把阿斯垂德的創造鑲上去。", en: "Socket Astrid's Creativity." },
        why: { zh: "工藝詞原本只能有一條，鑲了可以有兩條，合金才點得上去。", en: "You normally get one crafted mod. This lets you have two, so the alloy fits." },
        cost: { zh: "35.5C 一顆（2026-12-24 通貨交易所）", en: "35.5C each (Currency Exchange, 24 Dec 2026)" },
        check: [{ zh: "鑲了就拿不下來", en: "You can't take it out" }]
      }
    },
    {
      id: "alloy", type: "step",
      label: { zh: "合金換掉誘餌", en: "Swap the bait" },
      sub: { zh: "魔力，全法術 +1", en: "Mana and +1 spell levels" },
      next: ["slam"], use: [use("dexCry"), use("alloy")],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more), N(M.mana)], suf: [L(M.trig), { t: M.regen, s: "out" }] },
      shots: [shot("cryst", "右旋結晶之兆", "Omen of Dextral Crystallisation"), shot("alloyafter", "點完三前滿了", "All three prefixes filled")],
      detail: {
        do: { zh: "開右旋結晶之兆，點星界合金。", en: "Turn on Dextral Crystallisation and use a Celestial Alloy." },
        why: { zh: "開了預兆只會拆後綴，拆到的一定是剛剛那條沒用的。", en: "With the omen on it only removes a suffix, so it takes the bait." },
        mods: [
          { text: { zh: "+(142—188)最大魔力", en: "+(142—188) to maximum Mana" }, note: { zh: "前綴，工藝詞綴，跟下面那行是同一條", en: "Prefix, crafted modifier, same mod as the line below" } },
          { text: { zh: "+1全部法術技能等級", en: "+1 to Level of all Spell Skills" } }
        ],
        cost: { zh: "星界合金 15C（2026-12-24 通貨交易所）", en: "Celestial Alloy 15C (Currency Exchange, 24 Dec 2026)" }
      }
    },
    {
      id: "slam", type: "gamble",
      label: { zh: "點崇高補後綴", en: "Exalt a suffix" },
      sub: { zh: "三前已滿，只會出後綴", en: "Prefixes are full, so it is a suffix" },
      next: [{ to: "sGood", label: { zh: "出想要的後綴", en: "Useful suffix" } }, { to: "sJunk", label: { zh: "出沒用的後綴", en: "Useless suffix" } }],
      use: [use("dexEx"), use("pEx")],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more), O(M.mana)], suf: [L(M.trig), N({ zh: "隨機後綴", en: "Random suffix" })] },
      detail: {
        do: { zh: "開右旋提升之兆，點完美崇高石，補第二條後綴。", en: "Turn on Dextral Exaltation and use a Perfect Exalted Orb for the second suffix." },
        why: { zh: "完美崇高石不會出太低階的。", en: "Perfect Exalted Orbs skip the low tiers." },
        cost: { zh: "算在其他消耗裡", en: "Part of the other costs" }
      }
    },
    {
      id: "sGood", type: "good",
      label: { zh: "留下", en: "Keep it" },
      sub: { zh: "這次是 T1 智慧 +32", en: "This run: T1 Intelligence, +32" },
      next: ["desecrate"],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more), O(M.mana)], suf: [L(M.trig), N(M.int)] },
      shots: [shot("slam", "一發中 T1 智慧", "T1 Intelligence on the first try")],
      detail: {
        do: { zh: "有用就留著。", en: "If it's useful, keep it." },
        mods: [{ text: { zh: "+(31—33)點智慧", en: "+(31—33) to Intelligence" }, note: { zh: "後綴 T1", en: "Suffix, T1" } }]
      }
    },
    {
      id: "sJunk", type: "warn",
      label: { zh: "洗掉重來", en: "Reroll it" },
      sub: { zh: "右旋抹除之兆＋混沌石", en: "Dextral Erasure + Chaos Orb" },
      next: ["slam"],
      detail: {
        do: { zh: "開右旋抹除之兆，點混沌石重洗。", en: "Turn on Dextral Erasure and use a Chaos Orb." },
        why: { zh: "觸發那條是破裂的，不會被拆，只會洗到沒用的那條。", en: "The trigger is fractured, so only the useless one gets rerolled." },
        check: [{ zh: "要在褻瀆之前洗", en: "Do it before you desecrate" }]
      }
    },
    {
      id: "desecrate", type: "step",
      label: { zh: "褻瀆最後一條", en: "Desecrate the last suffix" },
      sub: { zh: "開諸侯之兆，必出，二選一", en: "Omen of the Liege on, guaranteed, pick one" },
      next: [
        { to: "rune", type: "good", label: { zh: "缺傷害：阻礙增傷", en: "Need damage: hindered enemies take more" } },
        { to: "rune", type: "good", label: { zh: "喜歡看大龍捲風：法術範圍", en: "Want bigger tornadoes: spell area" } }
      ], use: [use("liege"), use("jaw")],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more), O(M.mana)], suf: [L(M.trig), O(M.int), N(M.aoe)] },
      shots: [shot("liege", "諸侯之兆", "Omen of the Liege"), shot("jawbone", "點完顎骨，要去靈魂之井揭露", "After the jawbone, reveal it at the Well of Souls"), shot("well", "三條阿姆納姆後綴都在，這把選了法術範圍", "All three Amanamu suffixes show up. I took spell area here")],
      detail: {
        do: { zh: "先開諸侯之兆，再點保存良好的顎骨，然後去靈魂之井選。缺傷害選阻礙那條，喜歡看大龍捲風的再選法術範圍。", en: "Turn on the Omen of the Liege first, then use a Preserved Jawbone. Then pick at the Well of Souls. Take the hinder one if you need damage, or spell area if you like big tornadoes." },
        why: { zh: "阿姆納姆只有三條後綴，揭露又是三選一，所以三條一定都會出現。", en: "Amanamu only has three suffixes and you get three options, so all three always show up." },
        mods: [
          { text: { zh: "增加(4—7)%你施加阻礙的敵人承受的元素傷害", en: "Enemies Hindered by you take (4—7)% increased Elemental Damage" }, note: { zh: "後綴，阿姆納姆，缺傷害選這條", en: "Suffix, Amanamu, for damage" } },
          { text: { zh: "法術技能增加(8—16)%範圍效果", en: "Spell Skills have (8—16)% increased Area of Effect" }, note: { zh: "後綴，阿姆納姆，龍捲風比較大", en: "Suffix, Amanamu, bigger tornadoes" } }
        ],
        check: [{ zh: "點之前看一下諸侯之兆有沒有亮", en: "Check that the Omen of the Liege is lit before you click" }],
        links: [{ label: { zh: "poe2db 查法杖詞墜", en: "Wand mods on poe2db" }, url: "https://poe2db.tw/tw/Wands#ModifiersCalc" }],
        cost: { zh: "算在其他消耗裡", en: "Part of the other costs" }
      }
    },
    {
      id: "rune", type: "step",
      label: { zh: "放第二顆符文", en: "Socket the second rune" },
      sub: { zh: "全法術再 +1", en: "Another +1 spell level" },
      next: ["divine"], use: [use("hedge")],
      shots: [shot("rune", "流浪女巫艾珊德菈的智慧符文", "Hedgewitch Assandra's Rune of Wisdom")],
      detail: {
        do: { zh: "另一個洞鑲艾珊德菈的符文。", en: "Put Hedgewitch Assandra's Rune in the other socket." },
        why: { zh: "全法術再 +1。", en: "Another +1 to all spells." },
        cost: { zh: "算在其他消耗裡", en: "Part of the other costs" },
        check: [{ zh: "限裝一顆，全身只能有一顆", en: "Limited to 1" }]
      }
    },
    {
      id: "divine", type: "step",
      label: { zh: "神聖石洗數值", en: "Divine the rolls" },
      sub: { zh: "4 顆，魔力骰到 186", en: "4 orbs, stopped at 186 mana" },
      next: ["flux"], use: [use("divine", 4)],
      item: { rarity: "rare", pre: [O(M.cold), O(M.more), N(M.mana2)], suf: [L(M.trig), N(M.int2), N(M.aoe2)] },
      shots: [shot("divine", "第四顆停手", "Stopped on the fourth")],
      detail: {
        do: { zh: "點神聖石，主要看魔力。", en: "Use Divine Orbs and watch the mana roll." },
        why: { zh: "魔力越高傷害越高。", en: "More mana, more damage." },
        check: [
          { zh: "開始：魔力 154、傷害 42%、智慧 32、範圍 14%", en: "Start: 154 mana, 42% damage, 32 Int, 14% area" },
          { zh: "第 1 顆：158、42%、31、13%", en: "Orb 1: 158, 42%, 31, 13%" },
          { zh: "第 2 顆：160、46%、31、8%", en: "Orb 2: 160, 46%, 31, 8%" },
          { zh: "第 3 顆：151、43%、33、10%", en: "Orb 3: 151, 43%, 33, 10%" },
          { zh: "第 4 顆：186、42%、31、15%，停手", en: "Orb 4: 186, 42%, 31, 15%. Stopped here" }
        ],
        cost: { zh: "4 顆神聖石", en: "4 Divine Orbs" }
      }
    },
    {
      id: "flux", type: "step",
      label: { zh: "完美熔劑", en: "Perfect Flux" },
      sub: { zh: "技能 18 → 20 級", en: "Skills 18 → 20" },
      next: ["sanct"], use: [use("flux")],
      shots: [shot("fluxitem", "完美熔劑", "Perfect Flux")],
      detail: {
        do: { zh: "點完美熔劑，兩個技能都變 20 級。", en: "Use a Perfect Flux. Both skills go to level 20." },
        why: { zh: "最貴的一步，所以放最後。要聖化的話先點這個。", en: "The most expensive step, so it goes last. Do it before you sanctify." },
        cost: { zh: "26 div（2026-12-24 通貨交易所）", en: "26 div (Currency Exchange, 24 Dec 2026)" }
      }
    },
    {
      id: "sanct", type: "gamble",
      label: { zh: "聖化，可以不做", en: "Sanctify, optional" },
      sub: { zh: "+4 冰冷有機會變 +5", en: "+4 cold can become +5" },
      next: ["finish"],
      use: [use("sanct"), use("divine")],
      item: { rarity: "rare", pre: [N({ zh: "+4 冰冷，有機會變 +5", en: "+4 cold, can become +5" }), O(M.more), O(M.mana2)], suf: [L(M.trig), O(M.int2), O(M.aoe2)] },
      detail: {
        do: { zh: "開聖化之兆，點神聖石。每條詞的數值會隨機變成原本的 78% 到 122%。", en: "Turn on the Omen of Sanctification and use a Divine Orb. Every value becomes 78% to 122% of what it was." },
        why: { zh: "運氣好 +4 會變 +5，但是其他數值也可能掉。", en: "With luck the +4 becomes +5, but the other values can drop." },
        cost: { zh: "沒有算在 50 div 裡", en: "Not included in the 50 div" },
        check: [
          { zh: "聖化之後就不能再做了，前面要先弄完", en: "You can't craft it after this, so finish everything else first" },
          { zh: "+4 變 +5 大概 2 成，掉到 +3 也大概 2 成（自己算的，不是官方機率）", en: "About 20% for +5 and about 20% for +3 (my own maths, not an official rate)" }
        ]
      }
    },
    {
      id: "finish", type: "done", icon: ic("wand"),
      label: { zh: "成品", en: "Finished wand" },
      item: { rarity: "rare", pre: [O(M.cold), O(M.more), O(M.mana2)], suf: [L(M.trig), O(M.int2), O(M.aoe2)] },
      shots: [shot("final", "Corpse Call，冰冷法杖", "Corpse Call, Frigid Wand")],
      detail: {
        mods: [
          { text: { zh: "消耗點燃時，觸發元素解放", en: "Trigger Elemental Discharge when you Consume Ignite" } },
          { text: { zh: "+4全部冰冷法術技能等級", en: "+4 to Level of all Cold Spell Skills" } },
          { text: { zh: "42%更多法術傷害", en: "42% more Spell Damage" } },
          { text: { zh: "+186最大魔力", en: "+186 to maximum Mana" } },
          { text: { zh: "+1全部法術技能等級", en: "+1 to Level of all Spell Skills" }, note: { zh: "合金一條，符文一條，共 +2", en: "One from the alloy, one from the rune, +2 in total" } },
          { text: { zh: "+31點智慧", en: "+31 to Intelligence" } },
          { text: { zh: "法術技能增加15%範圍效果", en: "Spell Skills have 15% increased Area of Effect" } }
        ]
      }
    }
  ]
});
})();
