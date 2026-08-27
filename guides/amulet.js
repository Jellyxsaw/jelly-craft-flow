// 完整項鍊製作 / Charge Stacker Endgame Amulet
//
// 事實來源：作者口述的腳本藍圖（2026-08-27）。這份跟 physweapon（武器）、glove（手套）
// 是同一套 charge stacker 的第三個部位，用的是 3.29 合成器同一條 NNN 規則。
//
// 單價全部來自作者：野獸一次（含黃野獸）約 250C、Shaper Ex 100C、底子 5C、
// 精隨與無效改造等前置約 3 div。匯率沿用 physweapon 的 1 div = 200C。
//
// 成本欄裡的「總計」是用 step4 成功率 21% 反推的期望值，不是實記帳。
// 反推方式寫在 finish 節點的 detail.why，讀者可以自己重算。
//
// 範例截圖還沒拍，節點暫時沒有 shots；之後補的話丟
// assets/3.29-endurance charge stack/amulet/ 並在節點加 shots（路徑空白寫 %20）。

window.GUIDES = window.GUIDES || [];
window.GUIDES.push({
  id: "amulet",
  title: { zh: "完整項鍊製作", en: "Charge Stacker Amulet Craft" },
  meta: {
    game: "POE 3.29",
    target: {
      zh: "Taurus Talisman · +1 耐力球 implicit · 3 前墜 3 後墜滿詞",
      en: "Taurus Talisman · +1 endurance charge implicit · full six mods, three prefixes and three suffixes"
    },
    budget: {
      zh: "前置 ≈ 3 div · 野獸 250C／輪 · Shaper Ex 100C／顆 · 底子 5C／個 · 期望總計 ≈ 30 div（用 step4 的 21% 反推）",
      en: "Prep ≈ 3 div · beasts 250C a round · Shaper Ex 100C each · bases 5C each · expected total ≈ 30 div (derived from the 21% at step 4)"
    },
    stopLoss: {
      zh: "錢燒在 step3 的 Shaper Ex 和 step4 的重試，不在前置。step4 平均要成功前跑約 4.8 次，每失敗一次就重跑一次 step3，接受不了這個數字就停在 2+3，那條項鍊本身已經能用",
      en: "The money burns at the Shaper exalts in step 3 and the retries at step 4, not in the prep. Step 4 averages about 4.8 attempts before it lands, and every failure sends you back through step 3. If that is not a number you can absorb, stop at the 2+3 amulet, it is already wearable."
    },
    video: {
      url: "",
      label: { zh: "製作影片", en: "Craft video" }
    },
    source: { label: "—", url: "" }
  },

  nodes: [
    {
      id: "prep", type: "step",
      label: { zh: "準備底子", en: "Prepare the bases" },
      sub: { zh: "Taurus Talisman ilvl 85+ · 各兩個", en: "Taurus Talisman ilvl 85+ · two of each" },
      next: ["clean"],
      detail: {
        do: {
          zh: "買 Taurus Talisman，ilvl 85 以上。這個魔符自帶 +1 耐力球的 implicit。\n\n接下來決定你要的成品組合，常見的三種：① 全能力 + 智慧 + 精隨爆傷 ② 全能力 + 全抗 + 精隨爆傷 ③ 智慧 + 全抗 + 精隨爆傷。這份示範做的是第一種。\n\n決定之後，每種你要的後墜各準備兩個底子，前墜的 T1 生命準備四個。全部用改造石洗就好。",
          en: "Buy a Taurus Talisman at ilvl 85 or higher. The talisman carries the +1 maximum endurance charge implicit natively.\n\nThen pick which finished amulet you want. Three common combinations: (1) all attributes + intelligence + essence crit multi, (2) all attributes + all resistances + essence crit multi, (3) intelligence + all resistances + essence crit multi. This guide builds the first.\n\nOnce you have picked, prepare two carrier bases for each suffix you want, plus four carrying T1 life on the prefix side. Alteration orbs are all you need for these."
        },
        why: {
          zh: "+1 耐力球只有 Taurus Talisman 有，腐化也生不出來，底子沒得選。\n\n備兩個是因為合成會失敗，沒中就換下一個。手上沒料就得停下來重洗。",
          en: "+1 endurance charge exists only on the Taurus Talisman, and no corrupt will produce it. There is no other base.\n\nTwo of each because combines fail, a miss means reaching for the next one. Run out and you stop to roll more."
        },
        mods: [
          { text: { zh: "+1 to Maximum Endurance Charges (implicit)", en: "+1 to Maximum Endurance Charges (implicit)" },
            note: { zh: "底子自帶，腐化生不出來", en: "Native to the base, corrupting cannot produce it" } },
          { text: { zh: "T1 生命（前墜）", en: "T1 maximum life (prefix)" },
            note: { zh: "準備四個。全程只有前墜這一側在做加法", en: "Prepare four. The prefix side is the only side you keep adding to" } },
          { text: { zh: "全能力（後墜）", en: "All attributes (suffix)" },
            note: { zh: "建議兩個", en: "Two recommended" } },
          { text: { zh: "智慧（後墜）", en: "Intelligence (suffix)" },
            note: { zh: "建議兩個", en: "Two recommended" } },
          { text: { zh: "精隨爆傷（後墜）", en: "Essence-only critical strike multiplier (suffix)" },
            note: { zh: "改造石洗不出來，處理方式看下一步", en: "Cannot be rolled with alterations, see the next step" } }
        ],
        cost: { zh: "底子 5C 一個", en: "5C per base" },
        check: [
          { zh: "implicit 那行是 +1 to Maximum Endurance Charges", en: "The implicit reads +1 to Maximum Endurance Charges" },
          { zh: "ilvl 85 以上", en: "ilvl 85 or higher" },
          { zh: "先決定成品組合再開始洗，中途改主意等於重來", en: "Decide the final combination before you start rolling, changing your mind means starting over" }
        ],
        links: [
          { label: { zh: "Taurus Talisman ilvl 85+ trade 搜尋", en: "Taurus Talisman ilvl 85+ trade search" },
            url: "https://www.pathofexile.com/trade/search/Allflame/Lgk64nJ7Un" }
        ]
      }
    },

    {
      id: "clean", type: "step",
      label: { zh: "洗乾淨", en: "Strip them clean" },
      sub: { zh: "一個底子只留一條目標詞", en: "One target mod per base, nothing else" },
      next: ["combine11"],
      detail: {
        do: {
          zh: "每個底子都要洗到「只有一條你要的詞」。改造石洗出來多帶一條的，用 Kishara's Ducat 把要的那條分離出來。\n\n精隨爆傷比較特別，改造石洗不出來。兩個做法：直接點精隨，然後用無效石打到只剩那一條；或是用 Kishara's Ducat 直接分離。",
          en: "Every carrier must end up with exactly one target mod. If an alteration leaves you a second mod, use a Kishara's Ducat to split the one you want off.\n\nEssence crit multi is the exception, alterations cannot roll it. Two ways: apply the essence and annul down until that line is all that remains, or use a Kishara's Ducat to split it off directly."
        },
        why: {
          zh: "夾帶的第二條詞會跟著進合成結果，當下看不出來，通常要到 step3 才發現，那時候 Shaper Ex 已經花掉了。",
          en: "A stray second mod rides into the combine result and does not show at the time. You usually find out at step 3, after the Shaper exalt is spent."
        },
        cost: { zh: "精隨與無效改造等前置合計約 3 div", en: "Essences, annuls and alteration prep total about 3 div" },
        check: [
          { zh: "Kishara's Ducat 可以單獨分一條詞出來，多帶詞和精隨爆傷都靠它", en: "A Kishara's Ducat splits a single chosen mod off, that is what handles both surplus mods and the essence crit multi" },
          { zh: "每個底子只有一條目標詞，沒有夾帶", en: "Each carrier has exactly one target mod and nothing riding along" },
          { zh: "T1 生命有四個", en: "Four T1 life carriers ready" },
          { zh: "你要的後墜各兩個", en: "Two of each suffix you picked" },
          { zh: "精隨爆傷那條也洗乾淨了", en: "The essence crit multi carrier is clean too" }
        ]
      }
    },

    {
      id: "combine11", type: "step",
      label: { zh: "合成 1+1", en: "Combine 1+1" },
      sub: { zh: "各上一個工藝獨佔詞", en: "One exclusive craft on each side" },
      next: ["combine12"],
      detail: {
        do: {
          zh: "合成之前，兩邊各上一個工藝獨佔詞（Exclusive Modifier）。不確定哪個是獨佔詞的話，就上跟示範一樣的：前墜側上「Channelling Skills have # to Total Mana Cost」，後墜側上「#% increased Effect of Non-Damaging Ailments」。\n\n然後把所有底子黏起來，準備好每種 1+1：全能力 + 生命、智慧 + 生命、爆傷 + 生命，各一組。",
          en: "Before combining, put one exclusive crafted modifier on each side. If you are not sure which crafts are exclusive, use the same ones as the reference: \"Channelling Skills have # to Total Mana Cost\" on the prefix side and \"#% increased Effect of Non-Damaging Ailments\" on the suffix side.\n\nThen combine everything into 1+1 pairs: all attributes + life, intelligence + life, and crit multi + life, one of each."
        },
        why: {
          zh: "獨佔詞佔住工藝位，合成時不會被當成一般詞帶進結果。\n\n先把每條後墜跟一條 T1 生命綁在一起，後面每次合成都是疊這些 1+1，前墜側從頭到尾都是生命。",
          en: "The exclusive craft occupies the crafted slot, so the recombinator does not treat it as a normal mod.\n\nEach suffix gets welded to a T1 life prefix first. Every later combine stacks these 1+1 pieces, and the prefix side stays life throughout."
        },
        mods: [
          { text: { zh: "Channelling Skills have # to Total Mana Cost（工藝獨佔詞，前墜側）", en: "Channelling Skills have # to Total Mana Cost (exclusive craft, prefix side)" } },
          { text: { zh: "#% increased Effect of Non-Damaging Ailments（工藝獨佔詞，後墜側）", en: "#% increased Effect of Non-Damaging Ailments (exclusive craft, suffix side)" } }
        ],
        cost: "—",
        check: [
          { zh: "兩邊各有一個工藝獨佔詞", en: "One exclusive craft on each side" },
          { zh: "全能力 + 生命、智慧 + 生命、爆傷 + 生命，三組都準備好", en: "All three pairs ready: attributes + life, intelligence + life, crit multi + life" },
          { zh: "每組結果都是 1 前墜 + 1 後墜", en: "Each result is exactly 1 prefix + 1 suffix" }
        ]
      }
    },

    {
      id: "combine12", type: "step",
      label: { zh: "合成 1+2", en: "Combine 1+2" },
      sub: { zh: "上眾神之勢 · 準備兩邊底子", en: "Add Brinehook's Ducat · build both halves" },
      next: ["shaper"],
      detail: {
        do: {
          zh: "把剛剛的 1+1 底子都上一個眾神之勢（Brinehook's Ducat），然後合成。\n\n目標是準備好兩邊的 1+2：一邊是「全能力 + 智慧 + 生命」，另一邊是「智慧 + 爆傷 + 生命」。",
          en: "Put a Brinehook's Ducat on each of the 1+1 pieces, then combine.\n\nThe goal is two 1+2 halves: one carrying all attributes + intelligence + life, the other intelligence + crit multi + life."
        },
        why: {
          zh: "Aspect 後墜是合成器 NNN 規則的操作方式，每次合成都要有一邊掛著。\n\n兩邊分開養是因為 step4 要拿兩個 2+3 對撞，組合不同才湊得出滿詞。",
          en: "The Aspect suffix is how the NNN rule is driven; one side must carry it on every combine.\n\nThe halves are grown separately because step 4 collides two 2+3 items, different combinations are what make a full six mods possible."
        },
        mods: [
          { text: { zh: "眾神之勢（Aspect 後墜）— Grants Level 20 Aspect of … Skill", en: "Aspect suffix — Grants Level 20 Aspect of … Skill" },
            note: { zh: "Brinehook's Ducat 上去隨機給一個眾神詞，是哪一個都可以。合成器 NNN 規則靠的就是它，每次合成都要有一邊掛著", en: "A Brinehook's Ducat rolls a random Aspect, any of them works. This is what the recombinator NNN rule runs on; one side must carry it on every combine" } }
        ],
        cost: "—",
        check: [
          { zh: "兩邊各是 1 前墜 + 2 後墜", en: "Each half is 1 prefix + 2 suffixes" },
          { zh: "一邊全能力 + 智慧 + 生命，一邊智慧 + 爆傷 + 生命", en: "One half attributes + intelligence + life, the other intelligence + crit multi + life" },
          { zh: "合成前有一邊掛著眾神之勢", en: "One side carries Brinehook's Ducat before each combine" }
        ]
      }
    },

    {
      id: "shaper", type: "gamble",
      label: { zh: "丟 Shaper Ex", en: "Slam Shaper exalts" },
      sub: { zh: "先拓印 · 100C 一顆", en: "Imprint first · 100C each" },
      next: [
        { to: "sTwo", label: { zh: "兩條項鍊都中了", en: "both amulets hit" } },
        { to: "shaper", label: { zh: "沒中，拓印回去再丟", en: "miss, restore and slam again" } }
      ],
      detail: {
        do: {
          zh: "先把 1+2 的底子上好眾神之勢變成 1+3。\n\n買 Fenumal Plagued Arachnid 一次十支，黃野獸（yellow beast）三十隻，沒有的話一起買。\n\n**每次操作前先拓印你的項鍊。** 拓印好之後直接丟 Shaper Ex，看有沒有出你要的詞：穿抗 / T1 額外物理冰 / T1 額外物理電。沒丟出來就拓印回去再來。\n\n跑到你有兩條項鍊分別丟出要的詞：一條「生命 + 穿抗 + 全能力 + 智慧 + 眾神」，另一條「生命 + 額外冰 + 全能力 + 爆傷 + 眾神」。",
          en: "First turn the 1+2 halves into 1+3 by adding a Brinehook's Ducat.\n\nBuy Fenumal Plagued Arachnid ten at a time, plus thirty yellow beasts if you do not have them.\n\n**Imprint the amulet before every attempt.** With the imprint safe, slam a Shaper exalt and check for the mods you want: penetration, T1 added physical-as-cold, or T1 added physical-as-lightning. On a miss, restore from the imprint and go again.\n\nRun this until you have two amulets that each hit: one reading life + penetration + attributes + intelligence + Aspect, the other life + added cold + attributes + crit multi + Aspect."
        },
        why: {
          zh: "沒拓印的話一發沒中就是整條重做，前面的合成一起賠進去。Shaper Ex 才 100C，項鍊比它貴得多。\n\n野獸一輪 250C，比 Shaper Ex 還貴，所以一次買足比較划算。",
          en: "Without an imprint, one miss means rebuilding the whole amulet and every combine behind it. The exalt is only 100C; the amulet is worth far more.\n\nA beast round is 250C, more than the exalt itself, so buying in bulk is cheaper."
        },
        mods: [
          { text: { zh: "穿抗（前墜）", en: "Penetration (prefix)" } },
          { text: { zh: "T1 額外物理轉冰（前墜）", en: "T1 adds physical damage as extra cold (prefix)" } },
          { text: { zh: "T1 額外物理轉電（前墜）", en: "T1 adds physical damage as extra lightning (prefix)" } }
        ],
        cost: { zh: "野獸一輪 250C（含黃野獸）· Shaper Ex 100C 一顆", en: "250C per beast round (yellow beasts included) · 100C per Shaper exalt" },
        check: [
          { zh: "每一次操作前都拓印了，這條沒有例外", en: "Imprinted before every single attempt, no exceptions on this one" },
          { zh: "1+2 已經上好眾神之勢變成 1+3", en: "The 1+2 halves are already 1+3 with the Ducat on" },
          { zh: "Fenumal Plagued Arachnid 一次買十支、黃野獸三十隻，不要跑一輪買一輪", en: "Buy Fenumal Plagued Arachnid ten at a time and thirty yellow beasts, do not restock every round" },
          { zh: "兩條項鍊各自丟出目標詞才能進下一步", en: "Both amulets must have hit their target mod before moving on" }
        ]
      }
    },

    {
      id: "sTwo", type: "good",
      label: { zh: "兩邊 2+3 就緒", en: "Both 2+3 halves ready" },
      sub: { zh: "這裡本身已經能用", en: "Wearable as-is" },
      next: ["final"],
      detail: {
        do: {
          zh: "確認兩條項鍊都是 2 前墜 + 3 後墜，而且詞是你要的組合。到這裡可以收手，這條項鍊本身已經能用。",
          en: "Confirm both amulets are 2 prefixes + 3 suffixes with the combination you want. You can stop here; an amulet at this stage is already wearable."
        },
        why: {
          zh: "下一步成功率 21%，失敗會吃掉一邊的底子。",
          en: "The next step lands 21% of the time, and a failure eats one of the halves."
        },
        cost: "—",
        check: [
          { zh: "兩邊都是 2 前墜 + 3 後墜", en: "Both halves are 2 prefixes + 3 suffixes" },
          { zh: "眾神之勢還在", en: "The Aspect suffix is still there" },
          { zh: "打算繼續的話，備料還夠重跑一次 step3", en: "If continuing, you still have stock to rerun step 3" }
        ]
      }
    },

    {
      id: "final", type: "gamble",
      label: { zh: "合成 2+3 / 2+3", en: "Combine 2+3 with 2+3" },
      sub: { zh: "約 21% · 前墜 30% × 後墜 70%", en: "~21% · 30% prefixes × 70% suffixes" },
      next: [
        { to: "finish", label: { zh: "三前三後滿詞", en: "full six mods" } },
        { to: "sTwoLeft", label: { zh: "失敗剩兩條", en: "failed, two mods left" } },
        { to: "sOneLeft", label: { zh: "失敗剩一條", en: "failed, one mod left" } }
      ],
      detail: {
        do: {
          zh: "把兩條 2+3 合成。要的結果是三前墜三後墜滿詞。",
          en: "Recombine the two 2+3 amulets. The result you want is a full six mods, three prefixes and three suffixes."
        },
        why: {
          zh: "21% 是兩個骰盤相乘：前墜中三條約 30%，後墜中三條約 70%，0.3 × 0.7 ≈ 0.21。平均要跑 1 / 0.21 ≈ 4.8 次。\n\n每失敗一次要重跑一次 step3 補回一邊底子，也就是再一輪野獸加 Shaper Ex。錢主要燒在這裡。",
          en: "The 21% is two rolls multiplied: about 30% to keep three prefixes, about 70% to keep three suffixes, 0.3 × 0.7 ≈ 0.21. That averages 1 / 0.21 ≈ 4.8 attempts.\n\nEach failure means rerunning step 3 to rebuild one half, another beast round plus another Shaper exalt. That is where the money goes."
        },
        cost: { zh: "成功率 21% · 平均約 4.8 次 · 每次失敗要重跑一次 step3", en: "21% per attempt · about 4.8 attempts on average · each failure costs one step-3 rerun" },
        check: [
          { zh: "前墜 30% × 後墜 70% ≈ 21%，這是每一次的機率，不會累積", en: "30% prefixes × 70% suffixes ≈ 21%, per attempt, it does not accumulate" },
          { zh: "動手前先確認備料夠重跑 step3", en: "Confirm you have stock for a step-3 rerun before you press it" },
          { zh: "這裡是真正的停損點", en: "This is the real bail-out point" }
        ]
      }
    },

    {
      id: "sTwoLeft", type: "warn",
      label: { zh: "剩兩條", en: "Two mods left" },
      sub: { zh: "回 step3 或打工藝收尾", en: "Back to step 3, or craft and stop" },
      next: ["final"],
      detail: {
        do: {
          zh: "兩條路：回 step3 繼續合成，把它養回 2+3；或是打一條工藝直接結束，拿一條堪用的項鍊。",
          en: "Two options: go back to step 3 and grow it back to 2+3, or bench craft one mod onto it and stop with a serviceable amulet."
        },
        why: {
          zh: "剩兩條還有價值，重養比從頭做便宜。繼續與否看的是備料還剩多少。",
          en: "Two mods is still worth something, and regrowing beats starting over. Whether to continue depends on how much stock is left."
        },
        cost: { zh: "回 step3 = 再一輪野獸 250C + Shaper Ex 100C", en: "Back to step 3 = another 250C beast round plus a 100C Shaper exalt" },
        check: [
          { zh: "剩下的兩條是不是你要的那兩條", en: "The two survivors are the two you wanted" },
          { zh: "備料還夠不夠再跑一輪 step3", en: "Enough stock left for another step-3 round" },
          { zh: "不想再賭就打工藝收尾", en: "If you are done gambling, bench craft and stop" }
        ]
      }
    },

    {
      id: "sOneLeft", type: "bad",
      label: { zh: "剩一條", en: "One mod left" },
      sub: { zh: "直接重作", en: "Start that half over" },
      next: ["prep"],
      detail: {
        do: {
          zh: "剩一條的話不用救，直接重作這一邊。",
          en: "One mod is not worth salvaging, rebuild that half from the start."
        },
        why: {
          zh: "從一條養回 2+3 要重走 1+1、1+2、Shaper Ex 整套，跟重做一樣，而且中間每步都可能再失敗。",
          en: "Growing one mod back to 2+3 means walking the whole 1+1, 1+2 and Shaper exalt chain again. That is a rebuild, and every step in it can fail too."
        },
        cost: { zh: "等於重跑一次前置到 step3", en: "Equivalent to rerunning everything from prep through step 3" },
        check: [
          { zh: "另一邊的 2+3 還在，不要一起丟掉", en: "The other 2+3 half is intact, do not throw it out with this one" },
          { zh: "底子和備料還夠不夠", en: "Check bases and stock before restarting" }
        ]
      }
    },

    {
      id: "finish", type: "done",
      label: { zh: "完成", en: "Finished" },
      sub: { zh: "3 前 3 後 · +1 耐力球", en: "Three prefixes, three suffixes, +1 charge" },
      detail: {
        do: {
          zh: "確認成品：implicit 的 +1 耐力球在、三條前墜（生命、穿抗、額外物理冰）、三條後墜（全能力、智慧、精隨爆傷）。",
          en: "Check the finished amulet: the +1 endurance charge implicit, three prefixes (life, penetration, added physical-as-cold) and three suffixes (all attributes, intelligence, essence crit multi)."
        },
        why: {
          zh: "算一次帳：前置約 3 div。step3 一輪是野獸 250C 加 Shaper Ex 100C，350C ≈ 1.75 div；step4 平均跑 4.8 次，等於 4.8 輪 step3 約 8.4 div。加上底子和一路的改造，期望總計約 30 div。\n\n這是用 21% 反推的，不是實記帳，運氣差可以翻倍。",
          en: "The arithmetic: prep is about 3 div. One step-3 round is 250C of beasts plus a 100C Shaper exalt, 350C ≈ 1.75 div; step 4 averages 4.8 attempts, so about 4.8 step-3 rounds ≈ 8.4 div. With bases and alterations, expect around 30 div.\n\nThat is derived from the 21%, not a logged run. Bad luck doubles it."
        },
        mods: [
          { text: { zh: "+1 to Maximum Endurance Charges (implicit)", en: "+1 to Maximum Endurance Charges (implicit)" } },
          { text: { zh: "T1 生命（前墜）", en: "T1 maximum life (prefix)" } },
          { text: { zh: "穿抗（前墜）", en: "Penetration (prefix)" } },
          { text: { zh: "T1 額外物理轉冰（前墜）", en: "T1 adds physical damage as extra cold (prefix)" } },
          { text: { zh: "全能力（後墜）", en: "All attributes (suffix)" } },
          { text: { zh: "智慧（後墜）", en: "Intelligence (suffix)" } },
          { text: { zh: "精隨爆傷（後墜）", en: "Essence critical strike multiplier (suffix)" } }
        ],
        cost: { zh: "期望總計約 30 div（前置 3 + step3 ×4.8 輪 ≈ 8.4 + 底子與改造）· 用 21% 反推，不是實記帳", en: "Expected total ≈ 30 div (3 prep + 4.8 step-3 rounds ≈ 8.4 + bases and alterations) · derived from the 21%, not a logged run" },
        check: [
          { zh: "implicit 是 +1 to Maximum Endurance Charges", en: "Implicit reads +1 to Maximum Endurance Charges" },
          { zh: "三前三後滿詞", en: "Six mods: three prefixes, three suffixes" },
          { zh: "沒用完的底子和野獸拿去賣，回收成本", en: "Sell leftover bases and beasts to claw back cost" }
        ]
      }
    }
  ]
});
