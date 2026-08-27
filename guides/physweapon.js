// 完整武器製作 / Charge Stacker Endgame Warstaff
//
// 事實來源：auto-videos/poe/charge stacker endgame warstaff craft guide/
//   CRAFT-FLOW.md（數字的 source of truth）＋ SCRIPT-v0.1.md（旁白與停損點）
// 詞墜字串與數值來自該資料夾的實拍 tooltip（assets/3.29-endurance%20charge%20stack/warstaff/*.png）。
//
// 匯率 1 div = 200C。普通 EX 2C／無效石 9C／工藝 1 div／Shaper Ex 100C。
//
// 雙語：任何字串欄位都可以寫成 "文字" 或 { zh: "...", en: "..." }。
// detail.mods 標 tbc:true = 還沒確認的字串，畫面上會出現 TBC 標記。目前沒有未決項。
// 眾神祝福 = Aspect 後墜（任一個皆可，範例是 of Arakaali）。
// boat = The Sovereign；船上的 Allflame 工藝吃 Dead Man's Sulphur，全程平均 10 萬以內 ≈ 5 div。

window.GUIDES = window.GUIDES || [];
window.GUIDES.push({
  id: "physweapon",
  title: { zh: "完整武器製作", en: "Charge Stacker Warstaff Craft" },
  meta: {
    game: "POE 3.29",
    target: {
      zh: "Eventuality Rod · 三條 T1 物理前墜 · of the Order · +1 耐力球",
      en: "Eventuality Rod · three T1 physical prefixes · of the Order · +1 max Endurance Charge"
    },
    budget: {
      zh: "備料 ≈ 16 div（可回收）· Sulphur ≈ 5 div · 迴圈 ≈ 77 div · 本次總計 ≈ 98 div",
      en: "Stock ≈ 16 div (resellable) · sulphur ≈ 5 div · loop ≈ 77 div · this run ≈ 98 div"
    },
    stopLoss: {
      zh: "真正的停損在最後那個迴圈：一輪 1.1 div、沒有保底。拿不出 70 div 就停在三前墜武器，它已經比你買得到的都好",
      en: "The real bail-out is the final loop: 1.1 div per cycle, no pity timer. If 70 div is not money you can lose, stop at the three-prefix weapon. It already beats anything you can buy."
    },
    video: {
      url: "https://youtu.be/a8tj6rFKbaw",
      label: { zh: "製作影片", en: "Craft video" }
    },
    source: { label: "—", url: "" }
  },

  nodes: [
    {
      id: "base", type: "step",
      label: { zh: "選底子", en: "Pick the base" },
      sub: { zh: "Eventuality Rod · implicit 自帶", en: "Eventuality Rod · implicit built in" },
      next: ["prep"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/target.png", caption: { zh: "成品長這樣，先看清楚再開始", en: "This is the finished item. Know the target before you start" } }],
      detail: {
        do: {
          zh: "買一支 Eventuality Rod（Warstaff），確認 implicit 那行寫著「+1 to Maximum Power Charges and Maximum Endurance Charges」。這行是底子自帶的，不需要腐化去賭。ilvl 83 就夠，不用去追 86 或 90。",
          en: "Buy an Eventuality Rod (warstaff) and confirm the implicit line reads \"+1 to Maximum Power Charges and Maximum Endurance Charges\". That line comes with the base; you never corrupt for it. Item level 83 is enough; do not pay up for 86 or 90."
        },
        why: {
          zh: "買錯底子，後面九十幾 div 全部白做。implicit 之後補不回來，charge stacker 的收益全掛在這一行上。先確認再花錢。",
          en: "Buy the wrong base and the ninety-odd divines behind it are wasted. The implicit cannot be added later, and a charge stacker's whole payoff hangs off that line. Confirm it before you spend a single orb."
        },
        mods: [
          { text: { zh: "+1 to Maximum Power Charges and Maximum Endurance Charges (implicit)", en: "+1 to Maximum Power Charges and Maximum Endurance Charges (implicit)" },
            note: { zh: "底子自帶，不需要腐化", en: "Native to the base; no corruption needed" } }
        ],
        cost: { zh: "40–50C 一支（下面的算式用 45C）", en: "40–50C each (45C used in the maths below)" },
        check: [
          { zh: "implicit 那行是 +1 Power and Endurance Charges，不是別的", en: "Implicit reads +1 Power and Endurance Charges, nothing else" },
          { zh: "是 Warstaff 的 Eventuality Rod，不要買錯杖", en: "It is an Eventuality Rod warstaff, not some other staff" },
          { zh: "ilvl 83 就夠，多花錢買高 ilvl 沒有意義", en: "ilvl 83 is enough; paying up for higher does nothing here" },
          { zh: "不要腐化，implicit 已經給滿了", en: "Do not corrupt it; the implicit is already what you want" }
        ]
      }
    },

    {
      id: "prep", type: "step",
      label: { zh: "準備素材", en: "Prepare materials" },
      sub: { zh: "三種前墜料各 6 把 · 爆擊後墜 ×1", en: "6 of each prefix feeder · 1 crit suffix" },
      next: ["baseA"],
      detail: {
        do: {
          zh: "改造洗出三種乾淨的前墜料，每種六把：① T1 Flaring 物點傷 ② T1 Merciless 物理% ③ T1 Dictator's 複合物理%。另外準備「一把」帶乾淨 of the Order 複合爆擊後墜的 veil 底子，那條後墜要是唯一的後墜。",
          en: "Alt-spam three kinds of clean prefix feeders, six of each: (1) T1 Flaring flat physical, (2) T1 Merciless increased physical, (3) T1 Dictator's hybrid physical. Separately prepare exactly ONE item carrying a clean veiled \"of the Order\" hybrid crit suffix, and that suffix must be the only suffix on it."
        },
        why: {
          zh: "「各六把」是從 3+1 那步的 p90 反推的。p90 是 6 次，每失敗一次吃掉一把底子C，每把底子C 吃掉 1 把物理% 加 1 把複合%，所以是 6 加 6。\n\n後墜只要一把，因為 of the Order 帶 Attack 標籤，全程受工藝保護，從底子A 一路活到成品。endgame 選複合爆擊是因為那階段會缺智慧，+25 Str/Int 剛好補上。\n\n16 div 是帳面數字，順利的話用不到一半，剩下的放回市場。",
          en: "\"Six of each\" is derived, not guessed. The p90 for the 3+1 combine is six attempts, each failure eats one Base C, and each Base C eats one phys-% feeder plus one hybrid-phys feeder. That is where 6 and 6 comes from.\n\nOne suffix item is enough because \"of the Order\" carries the Attack tag and stays under the craft's protection all the way from Base A to the finished weapon. Take hybrid crit over plain crit: intelligence gets tight at endgame and the +25 Str/Int covers it.\n\nThe 16 div is a paper number. A good run touches less than half and the rest goes back on the market."
        },
        mods: [
          { text: { zh: "Flaring（T1 前墜）— Adds 34–47 to 72–84 Physical Damage", en: "Flaring (T1 prefix) — Adds 34–47 to 72–84 Physical Damage" },
            note: { zh: "文中的「物點傷」；權重高，最便宜洗", en: "The \"flat phys\" feeder, high weight, cheapest to roll" } },
          { text: { zh: "Merciless（T1 前墜）— 170–179% increased Physical Damage", en: "Merciless (T1 prefix) — 170–179% increased Physical Damage" },
            note: { zh: "文中的「物理%」；約 1000 改造 + 1000 增幅", en: "The \"phys %\" feeder, roughly 1000 alts plus 1000 augs" } },
          { text: { zh: "Dictator's（T1 前墜）— 75–79% increased Physical Damage / +175–200 to Accuracy Rating", en: "Dictator's (T1 prefix) — 75–79% increased Physical Damage / +175–200 to Accuracy Rating" },
            note: { zh: "文中的「複合物理%」；跟 Merciless 一樣難洗", en: "The \"hybrid phys %\" feeder, as painful to roll as Merciless" } },
          { text: { zh: "of the Order（T1 後墜）— +25–28 to Strength and Intelligence / 28–32% increased Critical Strike Chance", en: "of the Order (T1 suffix) — +25–28 to Strength and Intelligence / 28–32% increased Critical Strike Chance" },
            note: { zh: "文中的「複合爆擊」；標籤是 Attack, Critical, Attribute，Attack 標籤就是它免疫無效的原因", en: "The \"hybrid crit\" suffix. Tagged Attack, Critical, Attribute. The Attack tag is exactly why annuls cannot touch it" } }
        ],
        cost: {
          zh: "物點傷 85C／物理% 225C／複合物理% 225C 一把，18 把共 3,210C ≈ 16 div。另外 Dead Man's Sulphur 全程平均吃掉 10 萬以內 ≈ 5 div",
          en: "85C flat phys / 225C phys % / 225C hybrid phys each; 18 feeders = 3,210C ≈ 16 div. On top of that, Dead Man's Sulphur runs about 100k across the whole craft ≈ 5 div"
        },
        check: [
          { zh: "三種前墜料各洗到六把，全部 T1", en: "Six feeders each, all T1" },
          { zh: "每一把前墜料的後墜都要是空的，夾帶一條後墜會毀掉後面的合成，而且你當下不會發現", en: "Every feeder leaves this step with one prefix and an empty suffix side. A stray suffix wrecks the recombination later, and you will not notice until it has cost you" },
          { zh: "of the Order 那把只有那一條後墜", en: "The of-the-Order item carries that suffix and nothing else" },
          { zh: "備料用不完可以賣掉，16 div 不是沉沒成本", en: "Leftover feeders resell; the 16 div is not sunk cost" },
          { zh: "Dead Man's Sulphur 要備夠，The Sovereign 上的 Allflame 工藝吃它，全程平均 10 萬以內", en: "Stock Dead Man's Sulphur. The Allflame crafting aboard The Sovereign consumes it, about 100k across the run" }
        ],
        links: [{ label: { zh: "POEDB 詞綴表", en: "POEDB modifier tables" }, url: "https://poedb.tw/tw/Modifiers" }]
      }
    },

    {
      id: "baseA", type: "step",
      label: { zh: "底子A", en: "Base A" },
      sub: { zh: "1+1 · Flaring + of the Order", en: "1+1 · Flaring + of the Order" },
      next: ["baseB"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/base-a.png", caption: { zh: "底子A：1 前墜 + 1 後墜，兩條都是 T1", en: "Base A: one prefix, one suffix, both T1" } }],
      detail: {
        do: {
          zh: "把一把乾淨物點傷（後墜必須是空的）和那把乾淨 of the Order 後墜丟進合成器。合成前，兩邊之中要有一邊掛著「眾神祝福」。黏出「1 前墜 + 1 後墜」才算過關，沒中就換一把料再來。",
          en: "Feed one clean flat-physical item (empty suffix side) and the clean of-the-Order item into the recombinator. Before you combine, one of the two sides must be carrying 眾神祝福. You are done when the result is exactly 1 prefix + 1 suffix; anything else, grab another feeder and repeat."
        },
        why: {
          zh: "把要保到最後的那條後墜和第一條物理前墜綁在同一把上。之後每一步都只在前墜側做加法，後墜不再重骰。底子A 的品質就是成品的下限，寧可在這裡多花幾把料。",
          en: "This welds the one suffix you intend to keep onto your first physical prefix. From here on every step only adds to the prefix side, and the suffix is never re-rolled. Base A is therefore the floor of the finished item, so spend extra feeders here rather than settling."
        },
        mods: [
          { text: { zh: "眾神祝福（Aspect 後墜）— Grants Level 20 Aspect of … Skill", en: "Aspect suffix — Grants Level 20 Aspect of … Skill" },
            note: { zh: "任一個 Aspect 都可以，範例那把是「of Arakaali ， Grants Level 20 Aspect of Arakaali Skill」。3.29 合成器 NNN 規則靠的就是它，每次合成一定要有一邊掛著", en: "Any Aspect works. The reference item used \"of Arakaali, Grants Level 20 Aspect of Arakaali Skill\". This is what the 3.29 recombinator NNN rule runs on; exactly one of the two sides must carry it on every combine" } }
        ],
        cost: "—",
        check: [
          { zh: "兩邊的後墜都乾淨，只有該留的那條 of the Order", en: "Both suffix sides clean apart from the of-the-Order you are keeping" },
          { zh: "有一邊掛著「眾神祝福」，這是合成器 NNN 規則的操作方式", en: "One side carries 眾神祝福. That is how the recombinator NNN rule is driven" },
          { zh: "不懂 NNN 規則就先照做，或去查 3.29 合成器 NNN 說明", en: "New to the NNN rule? Follow the steps, or go read a 3.29 recombinator NNN writeup first" },
          { zh: "成品必須是 1 前墜 + 1 後墜", en: "The result must be exactly 1 prefix + 1 suffix" }
        ]
      }
    },

    {
      id: "baseB", type: "step",
      label: { zh: "底子B", en: "Base B" },
      sub: { zh: "2+1 · 存檔點", en: "2+1 · your save point" },
      next: ["baseC"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/base-b.png", caption: { zh: "底子B：Flaring + Merciless + of the Order", en: "Base B: Flaring + Merciless + of the Order" } }],
      detail: {
        do: {
          zh: "底子A ＋ 一把乾淨的單前 Merciless（物理%）或 Dictator's（複合物理%）。一樣是每次合成後墜都要乾淨、有一邊掛眾神祝福。目標成品：兩條物理前墜 ＋ of the Order。",
          en: "Base A plus one clean single-prefix feeder, either Merciless (phys %) or Dictator's (hybrid phys). Same rules: clean suffix sides, one side carrying 眾神祝福. Target result: two physical prefixes plus of the Order."
        },
        why: {
          zh: "底子B 是整條流程的存檔點。第三條前墜黏失敗時會退回這裡，所以它一旦成形就不要再拿去做別的實驗，後面所有的失敗都靠它兜底。也因為它會被反覆使用，這一步的兩條前墜要挑好，不要為了推進快一點就收下數值難看的。",
          en: "Base B is the save point for the whole run. Every failed attempt at the third prefix drops you back here, so once it exists, stop experimenting with it. You will land on it over and over, so pick both prefixes properly instead of accepting an ugly roll to move faster."
        },
        mods: [
          { text: { zh: "Flaring — Adds 34–47 to 72–84 Physical Damage", en: "Flaring — Adds 34–47 to 72–84 Physical Damage" } },
          { text: { zh: "Merciless — 170–179% increased Physical Damage", en: "Merciless — 170–179% increased Physical Damage" },
            note: { zh: "範例這把留的是 Merciless，所以底子C 要負責補 Dictator's", en: "This run kept Merciless, so Base C has to supply Dictator's" } },
          { text: { zh: "of the Order — +25–28 Str/Int / 28–32% increased Critical Strike Chance", en: "of the Order — +25–28 Str/Int / 28–32% increased Critical Strike Chance" } }
        ],
        cost: "—",
        check: [
          { zh: "合成當下後墜只能有一條眾神祝福，不能有其他詞墜", en: "At combine time the suffix side holds 眾神祝福 and nothing extra" },
          { zh: "成品是 2 物理前墜 + of the Order", en: "Result is 2 physical prefixes + of the Order" },
          { zh: "記住你留下的是 Merciless 還是 Dictator's，下一步要用", en: "Note whether you kept Merciless or Dictator's. The next step depends on it" }
        ]
      }
    },

    {
      id: "baseC", type: "step",
      label: { zh: "底子C", en: "Base C" },
      sub: { zh: "2+0 · 耗材", en: "2+0 · consumable" },
      next: ["g1"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/base-c.png", caption: { zh: "底子C：兩條前墜、零後墜，補的是底子B 缺的 Dictator's", en: "Base C: two prefixes, zero suffixes, supplying the Dictator's that Base B lacks" } }],
      detail: {
        do: {
          zh: "先合成出帶「底子B 缺的那條前墜」的兩前墜底子，這時候後墜掉什麼都不用管；接著上工藝 Prefixes Cannot Be Changed，再用洗淨石把後墜清光。成品是乾淨的 2 前墜 + 0 後墜。",
          en: "First combine into a two-prefix item that includes the prefix Base B is missing, ignore whatever lands on the suffix side. Then apply the Prefixes Cannot Be Changed craft and scour the suffixes away. The result is a clean 2 prefixes, 0 suffixes item."
        },
        why: {
          zh: "底子C 是彈藥，不是資產。它帶著底子B 缺的那條前墜，每次嘗試都會消耗掉。這步沒有公開成功率，參考錄影跑了六次，五次失敗一次成功。它本來就不該一次就中。",
          en: "Base C is ammunition, not an asset. It carries the prefix Base B is missing and gets consumed on every attempt. There is no published success rate for this step; the reference run took six attempts, five failures and one success. It is not supposed to land first try."
        },
        mods: [
          { text: { zh: "Flaring — Adds 34–47 to 72–84 Physical Damage", en: "Flaring — Adds 34–47 to 72–84 Physical Damage" } },
          { text: { zh: "Dictator's — 75–79% increased Physical Damage / +175–200 to Accuracy Rating", en: "Dictator's — 75–79% increased Physical Damage / +175–200 to Accuracy Rating" },
            note: { zh: "這條就是底子B 缺的那一條", en: "This is the one Base B does not have" } }
        ],
        cost: { zh: "一把底子C = 1 把物理% + 1 把複合% = 450C ≈ 2.25 div", en: "One Base C = one phys-% feeder + one hybrid feeder = 450C ≈ 2.25 div" },
        check: [
          { zh: "前墜要補得上底子B 缺的那一條", en: "Its prefixes cover the one Base B is missing" },
          { zh: "順序是：合成 → Prefixes Cannot Be Changed → 洗淨石", en: "Order is: combine → Prefixes Cannot Be Changed → scour" },
          { zh: "後墜清到全空（2+0）", en: "Suffix side fully cleared (2+0)" },
          { zh: "這把是消耗品，做壞了就再做一把", en: "Disposable. If it comes out wrong, build another" }
        ]
      }
    },

    {
      id: "g1", type: "gamble",
      label: { zh: "合成底子D", en: "Combine into Base D" },
      sub: { zh: "3+1 · 33% · 第一個停損點", en: "3+1 · 33% · first bail-out" },
      next: [
        { to: "sD",    label: { zh: "3+1 成功", en: "3+1 hit" } },
        { to: "sRedo", label: { zh: "失敗", en: "miss" } }
      ],
      detail: {
        do: {
          zh: "底子B ＋ 底子C 丟合成器。丟之前確認後墜只有兩條：of the Order、眾神祝福。",
          en: "Feed Base B and Base C into the recombinator. Before committing, confirm the suffix side holds exactly two things: of the Order and 眾神祝福."
        },
        why: {
          zh: "33% 命中，三次裡有兩次什麼都拿不到。中位數 2 次、期望 3 次、p90 6 次，備料就是照 p90 準備的，參考錄影跑了 3 次。\n\n失敗損失的是底子C，不是進度。這裡是第一個停損點：底子C 用完、通貨也見底就停，兩前墜加爆擊後墜的杖照樣賣得掉。",
          en: "It is a 33% shot, so two out of three attempts give you nothing. Median 2 attempts, expected 3, p90 6, and the p90 is what your stock was sized against. The reference run took 3.\n\nA failure costs you Base C, not progress. This is the first bail-out point: if you are out of Base Cs and out of currency, stop here. A two-prefix rod with that crit suffix still sells."
        },
        cost: { zh: "每失敗一次 = 兩把備好的料 = 450C ≈ 2.25 div", en: "Every miss = two fully prepped feeders = 450C ≈ 2.25 div" },
        check: [
          { zh: "丟之前再確認一次後墜狀態", en: "Re-check the suffix side one more time before committing" },
          { zh: "成功的成品是 3 物理前墜 + of the Order", en: "A success reads 3 physical prefixes + of the Order" },
          { zh: "中位數 2 次、期望 3 次、p90 6 次", en: "Median 2 attempts, expected 3, p90 6" },
          { zh: "沒料沒錢就停在兩前墜，那把還賣得掉", en: "Out of feeders and currency? Stop at two prefixes. That item still sells" }
        ]
      }
    },

    {
      id: "sD", type: "good",
      label: { zh: "底子D 成形", en: "Base D done" },
      sub: { zh: "3 物理前墜 + of the Order", en: "3 phys prefixes + of the Order" },
      next: ["meta"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/base-d.png", caption: { zh: "底子D：Dictator's + Flaring + Merciless 全部 T1，後墜 of the Order", en: "Base D: Dictator's + Flaring + Merciless, all T1, with of the Order on the suffix" } }],
      detail: {
        do: {
          zh: "三條物理前墜（Dictator's、Flaring、Merciless）＋ of the Order，後墜還空兩格。合成階段到此結束。",
          en: "Three physical prefixes (Dictator's, Flaring, Merciless) plus of the Order, with two suffix slots still open. The recombination phase is over."
        },
        why: {
          zh: "從這裡開始不再碰合成器，後面都是在這一把上做加法，它從現在起無可取代。到目前為止花掉的還不到總帳的五分之一。",
          en: "You never touch the recombinator again. Everything from here is additive on this one item, which also means it is now irreplaceable. You have spent less than a fifth of the final bill so far."
        },
        mods: [
          { text: { zh: "Dictator's — 75% increased Physical Damage / +182 to Accuracy Rating", en: "Dictator's — 75% increased Physical Damage / +182 to Accuracy Rating" } },
          { text: { zh: "Flaring — Adds 34 to 84 Physical Damage", en: "Flaring — Adds 34 to 84 Physical Damage" } },
          { text: { zh: "Merciless — 179% increased Physical Damage", en: "Merciless — 179% increased Physical Damage" } },
          { text: { zh: "of the Order — +25 Str/Int / 29% increased Critical Strike Chance", en: "of the Order — +25 Str/Int / 29% increased Critical Strike Chance" } }
        ],
        check: [
          { zh: "三條前墜都在，of the Order 還活著", en: "All three prefixes present, of the Order still alive" },
          { zh: "後墜還有兩格空著，留給工藝和 Shaper 詞墜", en: "Two suffix slots still open for the craft and the Shaper mod" }
        ]
      }
    },

    {
      id: "sRedo", type: "warn",
      label: { zh: "退回底子B", en: "Back to Base B" },
      sub: { zh: "底子C 燒掉了", en: "Base C is gone" },
      next: ["baseC"],
      detail: {
        do: {
          zh: "回去再做一把底子C，然後重來一次。底子B 沒事，不用重做。",
          en: "Go build another Base C and try again. Base B is untouched, do not rebuild it."
        },
        why: {
          zh: "沒中只會退回底子B，存檔點還在。迴圈就是跑到 3+1 出來為止。p90 是六次，失敗到第五次都還在正常範圍。",
          en: "A miss bounces you back to Base B and the save point holds. The loop runs until 3+1 shows up. The p90 is six attempts, so a fifth miss is still normal."
        },
        cost: { zh: "每一輪 450C ≈ 2.25 div", en: "450C ≈ 2.25 div per lap" },
        check: [
          { zh: "底子B 還在，不用重做", en: "Base B survives, do not rebuild it" },
          { zh: "再黏一把底子C 回來繼續", en: "Build one more Base C and go again" },
          { zh: "料不夠就回去補，不要拿次級底子硬上", en: "Out of feeders? Restock. Do not force it with a worse base" }
        ]
      }
    },

    {
      id: "meta", type: "step",
      label: { zh: "上無法骰出攻擊", en: "Craft Cannot Roll Attack Mods" },
      sub: { zh: "全片最重要的一次點擊", en: "The single most important click" },
      next: ["g2"],
      detail: {
        do: {
          zh: "在底子D 上打上工藝「Cannot Roll Attack Modifiers（無法骰出攻擊）」。碰任何一顆 EX 之前都要先確認它在，後面的迴圈每一輪都要重打一次。",
          en: "Craft \"Cannot Roll Attack Modifiers\" onto Base D. Confirm it is on before you touch any exalt, and you will be re-applying it once per cycle in the loop below."
        },
        why: {
          zh: "這條工藝做兩件事。擋住 Shaper Ex 丟給你廢的攻擊詞，同時保護你在乎的東西：三條物理前墜都是 Damage/Physical/Attack，of the Order 是 Attack/Critical/Attribute。工藝在，它們一條都無效不掉。\n\n最後那個迴圈因此從「賭整把武器」變成「可控的清除」。",
          en: "This one craft does two jobs. It stops the Shaper exalt from handing you a junk attack mod, and it protects everything you care about: all three physical prefixes are Damage/Physical/Attack, and of the Order is Attack/Critical/Attribute. With the craft on, none of them can be annulled.\n\nThat is what turns the final loop from a coin flip on your whole weapon into a controlled removal."
        },
        mods: [
          { text: { zh: "Cannot Roll Attack Modifiers（工藝，佔一個後墜位）", en: "Cannot Roll Attack Modifiers (bench craft, occupies a suffix slot)" },
            note: { zh: "1 div 一次。後面的迴圈裡，它就是 91% 的成本", en: "1 div a time. In the loop below it is 91% of the cost" } }
        ],
        cost: { zh: "1 div 一次", en: "1 div per application" },
        check: [
          { zh: "碰 EX 之前先確認它在", en: "Confirm it is on before touching an exalt" },
          { zh: "被無效掉就先補回來，補好之前不要丟 EX", en: "If it gets annulled, re-apply before you throw another exalt" }
        ]
      }
    },

    {
      id: "g2", type: "gamble",
      label: { zh: "丟 Shaper EX", en: "Slam the Shaper exalt" },
      sub: { zh: "整套只丟這一顆 · 1/6", en: "The only one you ever use · 1/6" },
      next: [
        { to: "sHit",  label: { zh: "+1 耐力球", en: "+1 endurance charge" } },
        { to: "sMiss", label: { zh: "廢詞", en: "junk mod" } }
      ],
      detail: {
        do: {
          zh: "去 The Sovereign（boat）上面丟一顆 Shaper EX。整套流程只需要這一顆，不要再買第二顆。",
          en: "Go aboard The Sovereign (the boat) and slam one Shaper's Exalted Orb. You only ever use one, do not buy a second."
        },
        why: {
          zh: "它的工作是給武器上 Shaper 影響，順帶約六分之一機率直接掉出「of Shaping，+1 耐力球」。中了就打上耐力球增傷工藝，收工。剩下六分之五會給你一條沒用的詞，帳單從這裡開始算。",
          en: "Its job is to put Shaper influence on the weapon, and about one time in six it drops \"of Shaping, +1 to Maximum Endurance Charges\" right there. If that happens, bench the damage per endurance charge and you are done. The other five times it hands you something useless, and that is where the bill starts."
        },
        cost: { zh: "100C 一顆，整套只要一顆", en: "100C, and you only need one" },
        check: [
          { zh: "丟之前確認「Cannot Roll Attack Modifiers」還掛著", en: "Confirm Cannot Roll Attack Modifiers is still on before slamming" },
          { zh: "只丟這一顆，之後全部用普通 EX", en: "One only, everything after this is plain exalts" }
        ]
      }
    },

    {
      id: "sHit", type: "good",
      label: { zh: "中 +1 耐力球", en: "+1 endurance charge" },
      sub: { zh: "of Shaping", en: "of Shaping" },
      next: ["finish"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/ex-hit.png", caption: { zh: "+1 to Maximum Endurance Charges 落地，這一把成了", en: "+1 to Maximum Endurance Charges lands, that is the item" } }],
      detail: {
        do: {
          zh: "這把就做好了，直接收尾。",
          en: "That is the item. Go straight to the finish."
        },
        why: {
          zh: "在 Shaper Ex 上直接中，等於跳過一個中位數 50 div 的迴圈。",
          en: "Landing it on the Shaper exalt skips a loop whose median cost is 50 div."
        },
        mods: [
          { text: { zh: "of Shaping（T1 後墜）— +1 to Maximum Endurance Charges", en: "of Shaping (T1 suffix) — +1 to Maximum Endurance Charges" } }
        ],
        check: [
          { zh: "確認中的是 of Shaping，不是別的 Shaper 詞墜", en: "Confirm it is of Shaping, not some other Shaper mod" }
        ]
      }
    },

    {
      id: "sMiss", type: "warn",
      label: { zh: "中到廢詞", en: "Junk mod landed" },
      sub: { zh: "六分之五會走到這裡", en: "Five times out of six" },
      next: ["annul"],
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/ex-miss.png", caption: { zh: "範例這發丟出 8% increased Movement Speed，就是要清掉的那條", en: "This throw landed 8% increased Movement Speed. That is the mod to remove" } }],
      detail: {
        do: {
          zh: "記下要清掉的是哪一條，然後進迴圈。好消息是：武器現在已經有 Shaper 影響了，之後普通 EX 就打得到同一個池子。",
          en: "Note which mod has to go, then move into the loop. The good news: the weapon is Shaper-influenced now, so a plain exalted orb can reach that same pool."
        },
        why: {
          zh: "這不是壞結果，只是帳單開始的地方。工藝在的情況下，清理碰不到三條物理前墜和 of the Order。你賭的是通貨，不是這把武器。",
          en: "Not a bad outcome, just the point where the bill starts. With the craft on, the cleanup cannot touch the three physical prefixes or of the Order. You are gambling currency, not the item."
        },
        check: [
          { zh: "記住要清的是哪一條，不要清錯", en: "Be clear on which mod you are removing" },
          { zh: "不要再買 Shaper EX，接下來都是普通 EX", en: "Do not buy another Shaper exalt, plain exalts from here" }
        ]
      }
    },

    {
      id: "annul", type: "step",
      label: { zh: "無效 + 重上工藝", en: "Annul, then re-craft" },
      sub: { zh: "一輪約 2 顆無效石", en: "Budget two annuls per cycle" },
      next: ["cycle"],
      detail: {
        do: {
          zh: "丟無效石清掉廢詞。因為有工藝在，無效只能中兩個目標：工藝本身，或那條廢詞。中到工藝就重上（又是 1 div），繼續無效，直到廢詞被清掉，然後重上工藝、進入下一發。",
          en: "Annul the junk off. With the craft on, the orb can only reach two suffixes: the craft itself, or the junk. If it takes the craft, re-apply it (another 1 div) and annul again, until the junk is the one that goes, then re-craft and move to the next exalt."
        },
        why: {
          zh: "兩個合法目標各半，所以每輪抓 2 顆無效石。要盯的是工藝不是無效石：無效石 9C、普通 EX 2C，工藝卻是 1 div，佔整輪 220C 的 91%。你是在一次一次買那條工藝。",
          en: "Two legal targets, so budget two annuls per cycle. The thing to watch is the craft, not the annuls: annuls are 9C and a plain exalt is 2C, but the craft is a full divine. It is 91% of the 220C a cycle costs. You are buying that one craft over and over."
        },
        cost: { zh: "無效石 9C ×2 + 工藝 1 div ≈ 一輪的九成成本", en: "9C × 2 annuls plus a 1 div craft, nine tenths of a cycle's cost" },
        check: [
          { zh: "of the Order 帶 Attack 標籤，不會被無效掉，不用擔心", en: "of the Order carries the Attack tag and cannot be annulled, stop worrying about it" },
          { zh: "中到工藝就重上，那也算一次 1 div", en: "If the craft goes, re-apply it, that is another divine" },
          { zh: "丟 EX 之前工藝一定要在", en: "The craft must be on before the next exalt" }
        ]
      }
    },

    {
      id: "cycle", type: "gamble",
      label: { zh: "丟普通 EX", en: "Slam a plain exalt" },
      sub: { zh: "每發 1/66 · 一輪 1.1 div", en: "1/66 per orb · 1.1 div a cycle" },
      next: [
        { to: "sHit",  label: { zh: "+1 耐力球", en: "+1 endurance charge" } },
        { to: "annul", label: { zh: "又是廢詞，再一輪", en: "junk again, next cycle" } }
      ],
      detail: {
        do: {
          zh: "丟一顆普通 EX（2C）。沒中就回去無效、重上工藝、再丟，一直循環到 +1 耐力球出來。",
          en: "Slam a plain exalted orb (2C). If it misses, go back and annul, re-craft, slam again, loop until +1 maximum endurance charge shows up."
        },
        why: {
          zh: "這是決定你要不要做這把武器的數字。+1 耐力球大約每 66 發出一次：中位數 46 發、期望 66 發、p90 151 發。十個人裡有一個丟到第 150 發還在丟。\n\n換成錢是中位數 50 div、期望 73 div、p90 166 div，參考錄影跑了約 70 輪、約 77 div。合成器那四步只佔帳單不到五分之一。",
          en: "This is the number that decides whether you attempt the weapon at all. +1 maximum endurance charge is roughly one in sixty-six per exalt: median 46 attempts, average 66, p90 151. One in ten people will still be slamming at a hundred and fifty.\n\nIn money that is a median of 50 div, an average of 73, a p90 of 166. The reference run took about 70 cycles for roughly 77 div. The four recombinator steps are less than a fifth of the bill."
        },
        cost: { zh: "一輪 220C ≈ 1.1 div（EX 2C + 無效石 18C + 工藝 1 div）· 中位數 50 div · 期望 73 div · p90 166 div", en: "220C ≈ 1.1 div a cycle (2C exalt + 18C annuls + 1 div craft) · median 50 div · average 73 · p90 166" },
        check: [
          { zh: "這是真正的停損點，不是合成那一步", en: "This is the real bail-out point, not the recombination step" },
          { zh: "合成失敗一次是兩把料，這裡失敗一次是 1 div，而且沒有保底", en: "A recombination miss costs two rods; a miss here costs a divine, forever, with no pity timer" },
          { zh: "拿不出 70 div 就停在三前墜的那把，它已經比你買得到的都好", en: "If 70 div is not money you can lose, stop at the three-prefix weapon. It already beats anything you can buy" }
        ]
      }
    },

    {
      id: "finish", type: "done",
      label: { zh: "工藝收尾", en: "Finish the craft" },
      sub: { zh: "耐力球增傷 + enchant + 品質", en: "Charge damage + enchant + quality" },
      shots: [{ src: "assets/3.29-endurance%20charge%20stack/warstaff/final.png", caption: { zh: "成品：Q20、三條 T1 物理、of the Order、+1 耐力球、工藝耐力球增傷", en: "Finished: Q20, three T1 physical prefixes, of the Order, +1 charge, crafted charge damage" } }],
      detail: {
        do: {
          zh: "工藝打「6% increased Damage per Endurance Charge」，再上 enchant「8% increased Explicit Physical Modifier magnitudes」，品質打滿 20%，完成。",
          en: "Bench craft \"6% increased Damage per Endurance Charge\", then apply the \"8% increased Explicit Physical Modifier magnitudes\" enchant, top quality up to 20%, done."
        },
        why: {
          zh: "+1 耐力球本身不是傷害，要搭配耐力球增傷才吃得到收益。enchant 沒風險，品質時機也不重要，兩個都放最後。\n\n算一次帳：備料 16 div（帳面，用不到的拿去賣）、Dead Man's Sulphur 約 5 div、最後那個迴圈約 77 div，合計約 98 div。迴圈佔了大半。",
          en: "The +1 charge is not damage by itself; it only pays off next to damage per endurance charge. The enchant carries no risk and quality timing does not matter, so both go on last.\n\nTotal it up: 16 div of stock on paper (sell back what you never touched), about 5 div of Dead Man's Sulphur, and roughly 77 div for the final loop. About 98 div, and the loop is most of it."
        },
        mods: [
          { text: { zh: "of Craft（工藝後墜）— 5–6% increased Damage per Endurance Charge", en: "of Craft (crafted suffix) — 5–6% increased Damage per Endurance Charge" } },
          { text: { zh: "Enchantment — 8% increased Explicit Physical Modifier magnitudes", en: "Enchantment — 8% increased Explicit Physical Modifier magnitudes" },
            note: { zh: "無風險，最後丟就好", en: "Zero risk, save it for last" } }
        ],
        cost: { zh: "本次總計約 98 div（備料 16 + Sulphur 5 + 迴圈 77）", en: "This run totalled about 98 div (16 stock + 5 sulphur + 77 loop)" },
        check: [
          { zh: "implicit、三條 T1 物理前墜、of the Order、of Shaping 全在", en: "Implicit, three T1 physical prefixes, of the Order and of Shaping all present" },
          { zh: "工藝位是耐力球增傷", en: "Damage per endurance charge sitting in the crafted slot" },
          { zh: "enchant 上了、品質 20%", en: "Enchant applied, quality at 20%" },
          { zh: "沒用到的備料拿去賣，回收成本", en: "Sell the feeders you never used and claw the cost back" }
        ]
      }
    }
  ]
});
