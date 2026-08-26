// 完整手套製作 / Charge Stacker Endgame Gloves
//
// 事實來源：assets/3.29-endurance charge stack/glove/craft pipelint.txt
// 詞墜字串與數值全部來自同資料夾的實拍 tooltip（screenshots/step1–4.png、final.png），
// 沒有一條是憑印象打的。範例成品 = Brimstone Claw（Leviathan Gauntlets, ilvl 85）。
//
// 這份跟 physweapon（武器）是同一套 charge stacker 的兩個部位，合成器的「眾神祝福」
// 在這裡換成 Brinehook's Ducat 給的 Aspect 後墜，機制是同一個。
//
// 雙語：任何字串欄位都可以寫成 "文字" 或 { zh: "...", en: "..." }。
// 通貨價格：神廟底子手 1 div／雙、破裂石 2 div（平均 4 顆）、化石一次約 3 div 來自作者；
// 化石平均約 8 次（= 24 div，全套最大的一筆）、異能通貨 ≈ 10 div 都是作者的整段估計，不是實記帳，
// 所以只出現在「整段」層級，不拆到單一步驟。
// Leviathan 底子和 Brinehook's Ducat 仍未標價，總計欄有註明沒含它們。

window.GUIDES = window.GUIDES || [];
window.GUIDES.push({
  id: "glove",
  title: { zh: "完整手套製作", en: "Charge Stacker Gloves Craft" },
  meta: {
    game: "POE 3.29",
    target: {
      zh: "Leviathan Gauntlets · 破裂神廟後墜 · 深淵洞 · T1 命中 · 血量前墜 · 雙王墜",
      en: "Leviathan Gauntlets · fractured temple suffix · abyssal socket · T1 accuracy · life prefixes · both eldritch implicits"
    },
    budget: {
      zh: "化石 3 div ×約 8 次 = 24 div · 異能通貨 ≈ 10 div · 破裂石 2 div ×平均 4 顆 = 8 div · 神廟底子手 1 div · 總計 ≈ 43 div（未含 Leviathan 底子與 Ducat）",
      en: "Fossils 3 div × ~8 passes = 24 div · eldritch currency ≈ 10 div · fracturing orbs 2 div × 4 on average = 8 div · temple carrier 1 div · roughly 43 div, excluding Leviathan bases and Ducats"
    },
    stopLoss: {
      zh: "兩個吃錢的地方性質不同：破裂 1/4、期望 8 div、p90 16 div；化石一次 3 div、平均八次 = 24 div",
      en: "Two money sinks, different in kind: the fracture at 1/4 — 8 div expected, 16 at p90 — and the fossils at 3 div a pass, about eight passes, 24 div."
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
      label: { zh: "準備素材", en: "Prepare materials" },
      sub: { zh: "Leviathan ×4 起 · 一雙神廟底子手", en: "4+ Leviathans · 1 temple carrier" },
      next: ["strip"],
      detail: {
        do: {
          zh: "買兩種東西。① ilvl 85+ 的 Leviathan Gauntlets 至少四雙，要不要追 Q20+ 看個人。② ilvl 83+ 的神廟底子手，後墜要求是「乾淨的一條」——熟的話可以買屬性詞墜再去轉，不熟就直接買只有一條後墜的。神廟後墜可以直接找頂的 60% 爆率，或是買便宜的再去花園把抗性轉成你要的那一種。",
          en: "Two shopping lists. (1) At least four pairs of ilvl 85+ Leviathan Gauntlets; whether you pay up for Q20+ is your call. (2) One pair of ilvl 83+ temple gloves whose suffix side is exactly one clean mod — if you know the conversion tricks you can buy an attribute suffix and convert it, otherwise just buy one that already has a single suffix. For the temple suffix itself you can either pay for a top 60% crit roll, or buy a cheap one and convert the resistance in the Harvest garden until it is the one you want."
        },
        why: {
          zh: "破裂成功機率 1/4，四次的累積機率是 68%，中位數 3 次、期望 4 次、p90 要 8 次。Leviathan 是耗材，每破裂失敗一次就燒掉一雙；神廟底子手只要一雙，操作正確後墜不會消失——它一旦轉到 Leviathan 身上，之後就是靠「合成」一路傳下去，不需要每次重買。",
          en: "The fracture is a 1/4 shot: four attempts is a cumulative 68%, median 3, average 4, p90 8. Leviathans are the consumable — every failed fracture burns one. You only need one temple carrier because with correct play the suffix is never lost: once it is on a Leviathan it gets passed forward by recombination instead of re-bought."
        },
        mods: [
          { text: { zh: "Suffix Modifier \"of Puhuarte\" — Elemental, Lightning, Resistance, Critical", en: "Suffix Modifier \"of Puhuarte\" — Elemental, Lightning, Resistance, Critical" },
            note: { zh: "+48(46-48)% to Lightning Resistance／60(40-60)% increased Critical Strike Chance against Shocked Enemies。這就是整套流程要保下來的那一條，示範那雙抗性和爆率都是頂", en: "+48(46-48)% to Lightning Resistance / 60(40-60)% increased Critical Strike Chance against Shocked Enemies. This is the one mod the entire craft exists to preserve; the reference pair rolled max on both halves" } },
          { text: { zh: "Brinehook's Ducat — Grants Level 20 Aspect of Solaris Skill", en: "Brinehook's Ducat — Grants Level 20 Aspect of Solaris Skill" },
            note: { zh: "合成用的 Aspect 後墜，跟武器那份的「眾神祝福」是同一個東西。任一個 Aspect 都可以", en: "The Aspect suffix the recombinator runs on — the same thing the warstaff guide calls 眾神祝福. Any Aspect works" } }
        ],
        cost: {
          zh: "神廟底子手 1 div／雙（等級 47、157 armour，本體一文不值，錢全在後墜上） · Leviathan 底子未標價",
          en: "Temple carrier 1 div (level 47, 157 armour — the glove is worthless, you are paying purely for the suffix) · Leviathan bases still unpriced"
        },
        check: [
          { zh: "Leviathan ilvl 85+，至少四雙", en: "Leviathans at ilvl 85+, at least four pairs" },
          { zh: "神廟底子手 ilvl 83+，後墜只有一條而且乾淨", en: "Temple carrier at ilvl 83+, suffix side exactly one clean mod" },
          { zh: "抗性要先轉好再開工，做到一半才發現抗性不對就沒救了", en: "Get the resistance right before you start — discovering it is wrong halfway through is unrecoverable" },
          { zh: "Brinehook's Ducat 要備夠，每次合成都要用一個", en: "Stock Brinehook's Ducats — one goes into every recombination" }
        ],
        links: [
          { label: { zh: "Leviathan Gauntlets 85ilv+", en: "Leviathan Gauntlets ilvl 85+" }, url: "https://www.pathofexile.com/trade/search/Allflame/9zRX02OzTK" },
          { label: { zh: "神廟底子手 83ilv+", en: "Temple carrier gloves ilvl 83+" }, url: "https://www.pathofexile.com/trade/search/Allflame/RJGZGe5GF7" }
        ]
      }
    },

    {
      id: "strip", type: "step",
      label: { zh: "洗到一條前墜", en: "Strip to one prefix" },
      sub: { zh: "重鑄 → 蛻變 → 改造 → Ducat", en: "Scour → transmute → alt → Ducat" },
      next: ["recomb"],
      detail: {
        do: {
          zh: "拿一雙 Leviathan：重鑄洗乾淨，蛻變成藍裝，改造到「只有一條前墜」的狀態，然後上 Brinehook's Ducat 給它 Aspect 後墜。這一雙就是這一輪的彈藥，破裂失敗就要再做一雙。",
          en: "Take one pair of Leviathans: scour it clean, transmute, then alt until it sits at exactly one prefix and nothing else, and finish with a Brinehook's Ducat to give it the Aspect suffix. That pair is this round's ammunition — a failed fracture means building another."
        },
        why: {
          zh: "「只有一條前墜」是因為要上aspect 在神廟那邊上也可以。Ducat 給的 Aspect 後墜則是讓合成必成的那把鑰匙——跟武器那份用「眾神祝福」的原理一樣，每次合成都要有一邊掛著它。",
          en: "You strip to one prefix to make room for the Aspect — you can put it on the temple glove side instead if you prefer. The Aspect suffix from the Ducat is what makes the combine deterministic; same principle as 眾神祝福 in the warstaff guide, and one of the two sides has to carry it on every combine."
        },
        cost: "—",
        check: [
          { zh: "前墜剩一條、後墜是空的，然後才上 Ducat", en: "One prefix, empty suffix side — then apply the Ducat" },
          { zh: "上完 Ducat 後，後墜應該只有 Aspect 那一條", en: "After the Ducat the suffix side holds the Aspect and nothing else" },
          { zh: "多做幾雙備著，不要做一雙用一雙", en: "build a few pairs up front instead of one at a time" }
        ]
      }
    },

    {
      id: "recomb", type: "step",
      label: { zh: "合成", en: "Recombine" },
      sub: { zh: "選 Leviathan 必定成功", en: "Pick the Leviathan — always succeeds" },
      next: ["fill"],
      shots: [{
        src: "assets/3.29-endurance%20charge%20stack/glove/screenshots/step1.png",
        caption: { zh: "合成結果：神廟後墜 of Puhuarte 已經在 Leviathan Gauntlets 上了，抗性 48%、爆率 60% 都是頂", en: "The combine result: of Puhuarte now sits on a Leviathan Gauntlets, both halves at max — 48% resistance, 60% crit" }
      }],
      detail: {
        do: {
          zh: "把備好的 Leviathan（一條前墜 + Ducat 的 Aspect 後墜）和神廟底子手丟進合成器，底子選 Leviathan。只要底子選到 Leviathan，這一步必定成功。",
          en: "Feed the prepped Leviathan (one prefix plus the Ducat's Aspect suffix) and the temple carrier into the recombinator, and pick the Leviathan as the base. As long as the Leviathan is the base, this step always succeeds."
        },
        why: {
          zh: "這一步在做的是把後墜轉到 Leviathan ，只要上去了後面每一次失敗重來都會保留。",
          en: "This step moves the temple suffix onto the Leviathan. Once it is there, it is kept through every failure and restart that follows."
        },
        mods: [
          { text: { zh: "Prefix Modifier \"Layered\" (Tier: 6) — Defences, Armour", en: "Prefix Modifier \"Layered\" (Tier: 6) — Defences, Armour" },
            note: { zh: "30(27-42)% increased Armour。這條前墜是什麼完全不重要，下一步會被蓋掉", en: "30(27-42)% increased Armour. What this prefix is does not matter at all — the next step buries it" } },
          { text: { zh: "Suffix Modifier \"of Puhuarte\" — Elemental, Lightning, Resistance, Critical", en: "Suffix Modifier \"of Puhuarte\" — Elemental, Lightning, Resistance, Critical" },
            note: { zh: "+48(46-48)% to Lightning Resistance／60(40-60)% increased Critical Strike Chance against Shocked Enemies。從這裡開始，它是唯一一條不能掉的東西", en: "+48(46-48)% to Lightning Resistance / 60(40-60)% increased Critical Strike Chance against Shocked Enemies. From here on, this is the one line that must not be lost" } }
        ],
        cost: "—",
        check: [
          { zh: "底子要選 Leviathan，選錯就不是必成", en: "The Leviathan must be the base — pick the other one and the guarantee is gone" },
          { zh: "成品後墜只有一條神廟後墜，前墜若干", en: "The result carries one temple suffix and however many prefixes" },
          { zh: "這一步不會失敗，失敗代表前一步的條件沒做對", en: "This step cannot fail — if it did, the previous step's conditions were not met" }
        ]
      }
    },

    {
      id: "fill", type: "step",
      label: { zh: "插滿前墜", en: "Fill the prefixes" },
      sub: { zh: "Lesser Ember + Eldritch EX", en: "Lesser Ember + eldritch exalts" },
      next: ["g1"],
      shots: [{
        src: "assets/3.29-endurance%20charge%20stack/glove/screenshots/step2.png",
        caption: { zh: "破裂前的狀態：三條前墜 + 一條神廟後墜 = 四條，破裂需要四條才能點", en: "The state you fracture from: three prefixes plus the temple suffix — the orb needs four modifiers before it can be used at all" }
      }],
      detail: {
        do: {
          zh: "上一顆最低階的 Lesser Eldritch Ember，然後用 Eldritch Exalted Orb 把前墜插到滿（三條）。前墜出什麼完全不用挑，這一步只是在湊數量。",
          en: "Apply a Lesser Eldritch Ember — the lowest tier — then use Eldritch Exalted Orbs to fill the prefix side to three. Do not select for what lands; this step is purely about count."
        },
        why: {
          zh: "破裂石是「在現有詞墜裡隨機挑一條鎖住」 四條詞墜（三前墜 + 一後墜）意味著 1/4 命中你要的那條後墜。Ember 用最低階是因為它唯一的作用是讓 Eldritch Exalted Orb 只會增加前墜。",
          en: "A fracturing orb locks one random existing modifier. Four modifiers — three prefixes plus the suffix — makes it a 1/4 shot at the one you want. The Ember is the lowest tier because its only job is to make Eldritch Exalted Orbs add prefixes."
        },
        cost: { zh: "Lesser Ember 一顆 + Eldritch EX 若干；跟骰血量、點王墜共用「異能通貨 ≈ 10 div」那個池子", en: "One Lesser Ember plus a handful of eldritch exalts — drawn from the same ≈10 div eldritch pool as the life rolls and the implicits" },
        check: [
          { zh: "Ember（紅王）給的是前墜方向，不要拿成 Ichor", en: "Ember is the Exarch side and points exalts at prefixes — do not reach for an Ichor here" },
          { zh: "前墜要滿三條才破裂，少一條不能破 也可以上工藝", en: "Three prefixes before you fracture — one short and the orb cannot be used at all. A bench craft can make up the count" },
          { zh: "前墜內容不用挑，破裂之後全部會被洗掉", en: "Do not select for prefix quality — everything here gets rerolled after the fracture" }
        ]
      }
    },

    {
      id: "g1", type: "gamble",
      label: { zh: "破裂", en: "Fracture" },
      sub: { zh: "1/4 · 唯一的真賭點", en: "1/4 · the only real gamble" },
      next: [
        { to: "sLock", label: { zh: "鎖到後墜", en: "locked the suffix" } },
        { to: "sBust", label: { zh: "鎖到前墜", en: "locked a prefix" } }
      ],
      detail: {
        do: {
          zh: "丟破裂石。中神廟後墜就過關，中前墜就是這一雙結束了。",
          en: "Slam the fracturing orb. Land on the temple suffix and you are through; land on a prefix and that pair is finished."
        },
        why: {
          zh: "整份攻略只有這一個地方是真的在賭，而且沒有保底。單次 1/4，中位數 3 次、期望 4 次、p90 8 次——原始筆記寫「準備至少四雙」、作者估「平均四顆破裂石」，兩個四都是同一個期望值算出來的，不是保證——期望值 4 顆是 8 div，p90 的 8 顆是 16 div。失敗不是你操作錯，是這一步本來就有四分之三會失敗；心裡先接受這件事，比較不會在第三雙的時候開始亂改流程。",
          en: "This is the only place in the whole guide where you are genuinely gambling, and there is no pity timer. One in four, median 3 attempts, average 4, p90 8 — the source's \"at least four pairs\" and its \"about four fracturing orbs\" are the same expected value seen twice, and an average is not a guarantee — four orbs is 8 div, the p90 of eight is 16. A miss is not something you did wrong; three quarters of attempts are supposed to miss. Accepting that up front is what stops people from improvising a new process on their third pair."
        },
        cost: { zh: "破裂石 2 div 一顆 · 平均 4 顆 = 8 div · p90 8 顆 = 16 div · 每失敗一次另外賠掉一雙備好的 Leviathan 和一次合成", en: "2 div per fracturing orb · four on average = 8 div · p90 eight orbs = 16 div · every miss additionally costs one prepped Leviathan and one recombination" },
        check: [
          { zh: "丟之前確認前墜滿三條、後墜就是你要的那條", en: "Before slamming: three prefixes, and the suffix is the one you want" },
          { zh: "中了會看到後墜前面掛上 Fractured 標記", en: "A hit shows the suffix relabelled as a Fractured Suffix Modifier" },
          { zh: "1/4 · 中位數 3 次 · 期望 4 次 · p90 8 次", en: "1/4 · median 3 · average 4 · p90 8" }
        ]
      }
    },

    {
      id: "sLock", type: "good",
      label: { zh: "後墜鎖住", en: "Suffix locked" },
      sub: { zh: "Fractured of Puhuarte", en: "Fractured of Puhuarte" },
      next: ["fossil"],
      detail: {
        do: {
          zh: "確認詞墜列寫的是 Fractured Suffix Modifier \"of Puhuarte\"。從這裡開始，這條後墜怎麼洗都掉不了。",
          en: "Confirm the line reads Fractured Suffix Modifier \"of Puhuarte\". From this point that suffix survives anything you do to the item."
        },
        why: {
          zh: "破裂的意義是把正常洗不出來的神廟詞鎖住，才能丟出深淵洞。這雙從現在起是不可替代的，別再拿去做實驗。",
          en: "The fracture locks in a temple mod you cannot otherwise roll, which is what lets you go and roll for the abyssal socket. This pair is irreplaceable from here — stop experimenting with it."
        },
        check: [
          { zh: "詞墜列寫的是 Fractured Suffix Modifier，不是普通 Suffix", en: "The line says Fractured Suffix Modifier, not plain Suffix" },
          { zh: "抗性和爆率的數值跟你買的時候一樣", en: "Resistance and crit values match what you bought" }
        ]
      }
    },

    {
      id: "sBust", type: "bad",
      label: { zh: "鎖到前墜", en: "Prefix locked" },
      sub: { zh: "四分之三會走到這裡", en: "Three times out of four" },
      next: ["strip"],
      detail: {
        do: {
          zh: "這雙不用救了。把它拿去跟下一雙備好的 Leviathan（一條前墜 + Ducat）再合成一次。合成結果有 50% 會落在新底子上，神廟詞不管落在哪一邊都會留著；落在舊底子上就再合一次，因為舊底子那條破裂前墜是拆不掉的。拿到新底子之後回到「插滿前墜」重來一次破裂。",
          en: "Do not try to save the pair. Recombine it with your next prepped Leviathan — one prefix plus a Ducat. The result lands on the new base half the time, and the temple suffix is kept either way; if it lands on the old base, combine again, because that fractured prefix can never be removed. Once you are on a new base, go back to filling prefixes and fracture again."
        },
        why: {
          zh: "破裂失敗不會弄丟神廟詞，它在合成裡兩邊都留得住，所以神廟底子手只要一雙。你賠掉的是那雙 Leviathan 和一顆破裂石，不是那條後墜。",
          en: "A failed fracture never loses the temple suffix — it survives the recombination on either base, which is why one temple carrier is enough. What you lose is that Leviathan and a fracturing orb, not the line you paid for."
        },
        cost: { zh: "一顆破裂石 2 div + 一雙 Leviathan + 一次合成。合成只有 50% 會落到新底子，沒中就要再燒一雙 Leviathan 再合一次；後墜本身不用重買", en: "A 2 div orb plus a Leviathan and a recombination. Only half of combines land on the new base, so a miss there costs another Leviathan and another combine — the suffix itself is never re-bought" },
        check: [
          { zh: "神廟後墜還在那雙上，不要當垃圾丟掉", en: "The temple suffix is still on that pair — do not vendor it" },
          { zh: "下一雙 Leviathan 一樣要洗到只有一條前墜再上 Ducat", en: "The next Leviathan still needs stripping to one prefix before the Ducat" },
          { zh: "料見底就停在這裡，不要拿沒洗好的底子硬上", en: "Out of stock? Stop here. Do not force it with a half-prepped base" }
        ]
      }
    },

    {
      id: "fossil", type: "step",
      label: { zh: "化石點後墜", en: "Fossil the suffixes" },
      sub: { zh: "深淵洞 + 命中 · 平均 8 次", en: "Socket + accuracy · ~8 passes" },
      next: ["g2"],
      detail: {
        do: {
          zh: "用化石重點後墜，四顆分別是：① Hollow Fossil 出深淵洞 ② Serrated Fossil 出命中 ③ Corroded Fossil 擋掉元素抗性 ④（可選）Sanctified Fossil 把命中的階級推高。目標是後墜變成「神廟閃電（破裂）＋ 深淵洞 ＋ 命中（建議 T2 以上）」。",
          en: "Reroll with fossils. The four are: (1) Hollow Fossil for the abyssal socket, (2) Serrated Fossil for accuracy, (3) Corroded Fossil to block elemental resistances out of the pool, (4) optionally Sanctified Fossil to push the accuracy tier higher. The target suffix side reads: fractured temple lightning, abyssal socket, accuracy at T2 or better."
        },
        why: {
          zh: "Corroded 那顆是這組化石裡最容易被跳過、但最不能跳的一顆：不擋掉元素抗性的話，抗性詞墜會一直來搶後墜位，而你已經有一條抗性了（就是那條破裂的）。剩下兩格要放深淵洞和命中，每被抗性佔掉一次就是一次重洗。深淵洞是 Hollow 保證出的，所以真正在賭的只有命中的階級——而這一格就是整套最花錢的地方：平均要丟八次才會滿意，一次 3 div，加起來 24 div。Corroded 沒放，就是在這個 24 div 上再乘一個係數，所以它不是可選的。",
          en: "The Corroded is the one people skip and the one you cannot skip: without it, resistance mods keep competing for the suffix slots — and you already have a resistance, the fractured one. The two remaining slots are for the socket and accuracy, and every resistance that lands there is another reroll. Hollow guarantees the socket, so the only thing actually being rolled here is the accuracy tier — and this node is where the money goes: about eight passes at 3 div each, 24 div in total. Skipping the Corroded just multiplies that 24, which is why it is not optional."
        },
        mods: [
          { text: { zh: "Suffix Modifier \"of the Underground\" (Tier: 1) — Has 1 Abyssal Socket", en: "Suffix Modifier \"of the Underground\" (Tier: 1) — Has 1 Abyssal Socket" },
            note: { zh: "Hollow Fossil 必出，不用賭", en: "Guaranteed by the Hollow Fossil — not a gamble" } },
          { text: { zh: "Suffix Modifier \"of Lioneye\" (Tier: 1) — Attack — +591(481-600) to Accuracy Rating", en: "Suffix Modifier \"of Lioneye\" (Tier: 1) — Attack — +591(481-600) to Accuracy Rating" },
            note: { zh: "示範那雙滾到 591／上限 600。建議至少 T2，命中不夠的話 charge stacker 的傷害是假的", en: "The reference pair landed 591 out of a 600 cap. Aim for T2 minimum — a charge stacker with bad accuracy has fake damage" } }
        ],
        cost: { zh: "一次約 3 div，平均要丟八次 = 24 div。這是全套最大的一筆，比那個 1/4 的破裂還貴", en: "About 3 div a pass, roughly eight passes = 24 div. The single largest line in the craft — more than the 1/4 fracture costs" },
        check: [
          { zh: "四顆化石要塞進同一顆共振器，孔數不夠就先把 Sanctified 拿掉", en: "All four fossils go in one resonator — short on sockets, drop the Sanctified first" },
          { zh: "破裂的那條後墜不會被化石洗掉，放心洗", en: "The fractured suffix is immune to the reroll — spam freely" },
          { zh: "深淵洞是保證的，會反覆重來的只有命中，平均八次", en: "The socket is guaranteed; accuracy is the only thing you re-roll for — about eight times" }
        ]
      }
    },

    {
      id: "g2", type: "gamble",
      label: { zh: "看命中結果", en: "Read the accuracy roll" },
      sub: { zh: "階級夠不夠", en: "Is the tier good enough" },
      next: [
        { to: "sSuf", label: { zh: "命中 T2+", en: "accuracy T2+" } },
        { to: "sFix", label: { zh: "沒命中／階級太低", en: "no accuracy / tier too low" } }
      ],
      detail: {
        do: {
          zh: "看後墜那兩格：深淵洞一定在，命中在不在、階級多少？T2 以上就收，不然就繼續。",
          en: "Look at the two open suffix slots: the socket is always there — is accuracy there too, and at what tier? T2 or better, take it. Otherwise, keep going."
        },
        why: {
          zh: "這一格跟破裂那一格的差別在於：這裡沒有東西會被毀掉。破裂已經把值錢的那條焊死了，所以「不滿意」的代價只是通貨和時間，不是重來一雙。",
          en: "Unlike the fracture, nothing here can be destroyed. The expensive line is already welded on, so \"not good enough\" costs currency and time, never a restart."
        },
        check: [
          { zh: "深淵洞在不在（應該一定在）", en: "Socket present (it should always be)" },
          { zh: "命中至少 T2，示範那雙是 T1 的 591", en: "Accuracy at T2 minimum — the reference pair got T1 at 591" }
        ]
      }
    },

    {
      id: "sSuf", type: "good",
      label: { zh: "後墜完成", en: "Suffixes done" },
      sub: { zh: "破裂 + 深淵洞 + T1 命中", en: "Fracture + socket + T1 accuracy" },
      next: ["life"],
      shots: [{
        src: "assets/3.29-endurance%20charge%20stack/glove/screenshots/step3.png",
        caption: { zh: "後墜三格到位：Fractured of Puhuarte、of the Underground（深淵洞）、of Lioneye +591 命中。前墜還是隨便的 Crab's", en: "All three suffix slots landed: fractured of Puhuarte, of the Underground (socket) and of Lioneye at +591. The prefix side is still a throwaway Crab's" }
      }],
      detail: {
        do: {
          zh: "後墜三格全部定案，之後不會再動它們。接下來整段都只在前墜那一側作業。",
          en: "All three suffix slots are final and will not be touched again. Everything from here happens on the prefix side."
        },
        why: {
          zh: "這是整套流程的分水嶺：後墜側已經沒有變數了，剩下的全部是可以無限重來的操作。",
          en: "The watershed of the craft: the suffix side has no variables left, and everything remaining is infinitely repeatable."
        },
        mods: [
          { text: { zh: "Fractured Suffix Modifier \"of Puhuarte\" — +48(46-48)% to Lightning Resistance / 60(40-60)% increased Critical Strike Chance against Shocked Enemies", en: "Fractured Suffix Modifier \"of Puhuarte\" — +48(46-48)% to Lightning Resistance / 60(40-60)% increased Critical Strike Chance against Shocked Enemies" } },
          { text: { zh: "Suffix Modifier \"of the Underground\" (Tier: 1) — Has 1 Abyssal Socket", en: "Suffix Modifier \"of the Underground\" (Tier: 1) — Has 1 Abyssal Socket" } },
          { text: { zh: "Suffix Modifier \"of Lioneye\" (Tier: 1) — Attack — +591(481-600) to Accuracy Rating", en: "Suffix Modifier \"of Lioneye\" (Tier: 1) — Attack — +591(481-600) to Accuracy Rating" } }
        ],
        check: [
          { zh: "三格後墜全滿，之後不再碰後墜", en: "Three suffixes filled — never touched again" },
          { zh: "前墜現在是什麼都無所謂", en: "Whatever is on the prefix side right now does not matter" }
        ]
      }
    },

    {
      id: "sFix", type: "warn",
      label: { zh: "修命中", en: "Fix the accuracy" },
      sub: { zh: "藍王溶液 + Eldritch 無效", en: "Greater Ichor + eldritch annul" },
      next: ["fossil"],
      detail: {
        do: {
          zh: "兩條路：① 直接用普通無效石清掉那條後墜 ② 上一顆 greater 藍王溶液（Eldritch Ichor），再用 Eldritch Annulment Orb 清。清掉之後回去重點化石，直到命中滿意為止。",
          en: "Two routes: (1) plain annulment orb on the offending suffix, or (2) apply a greater Eldritch Ichor and then use an Eldritch Annulment Orb. Either way, clear it and go back to the fossil pass until the accuracy is acceptable."
        },
        why: {
          zh: "第二條路貴一點但精準得多：Ichor 是藍王（Eater）方向，會把 Eldritch 無效的目標壓到後墜側，所以你不會誤傷前墜。反過來說，這也是為什麼前面插前墜要用 Ember 而不是 Ichor——同一組通貨，兩個方向，用錯就是把力氣花在錯的那一半。破裂的那條在這裡完全免疫，怎麼清都清不掉它。",
          en: "The second route costs more and aims much better: Ichor is the Eater side, which points eldritch annulment at suffixes, so you cannot clip a prefix by accident. That is also the mirror of why the earlier prefix-filling used Ember and not Ichor — one currency family, two directions, and picking wrong just spends effort on the wrong half of the item. The fractured line is immune here regardless."
        },
        cost: { zh: "無效／Eldritch 無效算在異能通貨裡，但清完要再點一次化石 = 又一個 3 div，平均會走這條路七次左右", en: "The annuls come out of the eldritch pool, but clearing a suffix means another fossil pass — another 3 div, and you come through here about seven times" },
        check: [
          { zh: "破裂的後墜不會被無效掉，不用擔心", en: "The fractured suffix cannot be annulled — stop worrying about it" },
          { zh: "Ichor 是藍王方向（後墜），Ember 是紅王方向（前墜），不要拿錯", en: "Ichor points at suffixes, Ember at prefixes — do not mix them up" },
          { zh: "清完再回去點化石，不要直接補 EX", en: "Clear it, then go back to fossils — do not just exalt over it" }
        ]
      }
    },

    {
      id: "life", type: "step",
      label: { zh: "前墜滾血量", en: "Roll the prefixes" },
      sub: { zh: "紅王溶液 + 異能C · 留一格", en: "Ember + eldritch chaos · leave one slot" },
      next: ["implicit"],
      shots: [{
        src: "assets/3.29-endurance%20charge%20stack/glove/screenshots/step4.png",
        caption: { zh: "前墜收工：Virile T2 +112 血、Urchin's T1 +45 armour/+25 血，第三格還被工藝的 +68 armour 佔著當擋牌", en: "Prefix side done: Virile T2 for +112 life, Urchin's T1 for +45 armour and +25 life, with the crafted +68 armour still sitting in the third slot as a blocker" }
      }],
      detail: {
        do: {
          zh: "上更高階的紅王溶液（Eldritch Ember），然後用 Eldritch Chaos Orb 反覆重洗前墜，直到血量你滿意。丟 Eldritch EX 補詞之前，先在工藝台打一條 +flat armour 佔住一個前墜位。最後要留一格給轉傷工藝。",
          en: "Apply a higher-tier Eldritch Ember, then reroll the prefix side with Eldritch Chaos Orbs until the life rolls satisfy you. Before adding mods with an Eldritch Exalted Orb, bench-craft a +flat armour prefix to occupy a slot. Leave one prefix slot free for the conversion craft at the end."
        },
        why: {
          zh: "那條 +flat armour 工藝不是為了 armour，是block：把 armour 那組詞墜從池子裡踢掉，骰到血量的機率會提高。它是暫時的，最後會被轉傷工藝取代——所以你在 step4 的截圖看到工藝位是 +68 armour，在成品上卻是 24% 轉冷，那不是兩雙不同的手套。這一步沒有風險也沒有次數限制，唯一的成本是通貨和耐性。",
          en: "The flat-armour craft is not for the armour — it is a block: it takes the armour mod group out of the pool, which raises the chance of rolling life. It is temporary and gets replaced by the conversion craft, which is why the crafted line reads +68 armour in the step-4 shot and 24% cold conversion on the finished item — same gloves. No risk and no attempt limit here; it costs currency and patience."
        },
        mods: [
          { text: { zh: "Prefix Modifier \"Virile\" (Tier: 2) — Life — +112(100-114) to maximum Life", en: "Prefix Modifier \"Virile\" (Tier: 2) — Life — +112(100-114) to maximum Life" },
            note: { zh: "示範那雙滾到 112／T2 上限 114", en: "The reference pair landed 112 against a T2 cap of 114" } },
          { text: { zh: "Prefix Modifier \"Urchin's\" (Tier: 1) — Life, Defences, Armour — +45(33-48) to Armour / +25(24-28) to maximum Life", en: "Prefix Modifier \"Urchin's\" (Tier: 1) — Life, Defences, Armour — +45(33-48) to Armour / +25(24-28) to maximum Life" },
            note: { zh: "複合前墜，一格拿兩樣", en: "Hybrid prefix — two stats in one slot" } },
          { text: { zh: "Master Crafted Prefix Modifier \"Upgraded\" — Defences, Armour — +68(50-75) to Armour", en: "Master Crafted Prefix Modifier \"Upgraded\" — Defences, Armour — +68(50-75) to Armour" },
            note: { zh: "這是擋牌，不是成品的一部分，最後會被拆掉換成轉傷", en: "This is the blocker, not part of the finished item — it comes off and is replaced by conversion" } }
        ],
        cost: { zh: "Ember + Eldritch Chaos／EX，算在「異能通貨 ≈ 10 div」裡。沒有次數上限，滾到滿意為止", en: "Embers plus eldritch chaos and exalts, out of the ≈10 div eldritch pool. No attempt cap — roll until you are happy" },
        check: [
          { zh: "丟 Eldritch EX 之前先 block 掉 +flat armour", en: "Block flat armour on the bench before any eldritch exalt" },
          { zh: "後墜三格全程不動，破裂那條也不會掉", en: "The three suffixes stay put the whole time, fracture included" },
          { zh: "一定要留一格前墜給轉傷工藝，滿三條真詞就沒地方放了", en: "Keep one prefix slot free for the conversion craft — three real prefixes leaves nowhere to put it" }
        ]
      }
    },

    {
      id: "implicit", type: "step",
      label: { zh: "點紅藍王墜", en: "Roll the implicits" },
      sub: { zh: "紅王要打擊+1 · 藍王轉傷", en: "Exarch: Strike +1 · Eater: conversion" },
      next: ["finish"],
      shots: [{
        src: "assets/3.29-endurance%20charge%20stack/glove/screenshots/step4.png",
        caption: { zh: "這一發紅王墜滾到 8% increased Attack Speed——不是打擊+1，繼續點", en: "This Exarch roll came out as 8% increased Attack Speed — not Strike +1, so keep going" }
      }],
      detail: {
        do: {
          zh: "點紅王溶液（Eldritch Ember）直到紅王墜是「打擊技能額外命中一個敵人」；藍王墜（Eldritch Ichor）點轉傷，最高可以衝到 25%。兩邊各點各的，互不影響。",
          en: "Roll the Exarch implicit with Eldritch Embers until it reads \"Non-Vaal Strike Skills target 1 additional nearby Enemy\", and roll the Eater implicit with Eldritch Ichors for conversion, which can go up to 25%. The two sides roll independently."
        },
        why: {
          zh: "紅王那條沒得妥協：打擊+1 是 charge stacker 清怪速度的全部，其他選項（例如上面截圖那個 8% 攻速）看起來不差，實際上差一個檔次。藍王的轉傷則是要跟前墜那條轉傷工藝相加的——王墜 25% + 工藝 24% ≈ 49%，這也是為什麼前墜一定要留那一格。點王墜不會傷到任何明詞，沒有風險，只是花溶液。",
          en: "The Exarch line is not negotiable: Strike +1 is the entire clear speed of a charge stacker, and the alternatives — the 8% attack speed in the shot above, for instance — look fine and are a tier worse. The Eater conversion stacks with the crafted conversion prefix: 25% from the implicit plus 24% from the craft is roughly 49%, which is exactly why that prefix slot was reserved. Rolling implicits cannot damage any explicit mod, so there is no risk here, only currency."
        },
        mods: [
          { text: { zh: "Searing Exarch Implicit Modifier (Lesser) — Attack — Non-Vaal Strike Skills target 1 additional nearby Enemy", en: "Searing Exarch Implicit Modifier (Lesser) — Attack — Non-Vaal Strike Skills target 1 additional nearby Enemy" },
            note: { zh: "紅王，必須是這條", en: "The Exarch side — it has to be this one" } },
          { text: { zh: "Eater of Worlds Implicit Modifier (Exceptional) — Damage, Physical, Elemental, Cold — 25% of Physical Damage Converted to Cold Damage", en: "Eater of Worlds Implicit Modifier (Exceptional) — Damage, Physical, Elemental, Cold — 25% of Physical Damage Converted to Cold Damage" },
            note: { zh: "藍王，轉哪一種元素依你的 build 決定，25% 是上限", en: "The Eater side. Which element you convert to depends on your build; 25% is the cap" } },
          { text: { zh: "Searing Exarch Implicit Modifier (Lesser) — Attack, Speed — 8% increased Attack Speed", en: "Searing Exarch Implicit Modifier (Lesser) — Attack, Speed — 8% increased Attack Speed" },
            note: { zh: "上面截圖裡的那一發，是要繼續點掉的結果，不是目標", en: "The roll in the screenshot above — a result to roll past, not the target" } }
        ],
        cost: { zh: "紅藍王溶液，同樣算在「異能通貨 ≈ 10 div」裡", en: "Embers and Ichors, also out of the ≈10 div eldritch pool" },
        check: [
          { zh: "紅王墜寫的是打擊技能額外命中一個敵人，不是攻速", en: "Exarch line reads Strike Skills target 1 additional Enemy, not attack speed" },
          { zh: "藍王轉的元素要跟你的 build 對得上", en: "The Eater conversion element matches your build" },
          { zh: "點王墜不會動到明詞，放心點", en: "Rolling implicits never touches explicit mods" }
        ]
      }
    },

    {
      id: "finish", type: "done",
      label: { zh: "工藝收尾", en: "Finish the craft" },
      sub: { zh: "轉傷工藝 + 品質", en: "Conversion craft + quality" },
      shots: [{
        src: "assets/3.29-endurance%20charge%20stack/glove/screenshots/final.png",
        caption: { zh: "成品 Brimstone Claw：雙王墜、Virile + Urchin's + 24% 轉冷工藝、破裂 of Puhuarte、深淵洞、T1 命中 591", en: "Brimstone Claw, finished: both implicits, Virile + Urchin's + a 24% cold conversion craft, fractured of Puhuarte, abyssal socket and T1 accuracy at 591" }
      }],
      detail: {
        do: {
          zh: "把當初佔位的 +flat armour 工藝拆掉，換上轉傷工藝（示範那雙是 24% of Physical Damage Converted to Cold Damage），品質補到你要的數字，深淵洞塞珠子，完成。",
          en: "Remove the flat-armour blocker you crafted earlier, put the conversion craft in its place — 24% of Physical Damage Converted to Cold Damage on the reference pair — top up quality, socket an abyss jewel, done."
        },
        why: {
          zh: "把帳攤開看：化石 24 div 佔了總價一半以上，異能通貨 10 div，破裂石期望才 8 div，神廟後墜 1 div——總計約 43 div。所以這雙手套真正的價格不在那個大家都在緊張的 1/4 破裂，而在它後面那個看起來很安全的化石迴圈。破裂決定你會不會重來，化石決定你會花多少，兩件事不要搞混：省化石的錢會讓你在最貴的那一段做最差的決定。備料備夠、抗性先轉好，剩下的就只是時間。",
          en: "Lay the bill out: fossils are 24 div, more than half the total; eldritch currency is 10; fracturing orbs only 8 in expectation; the temple suffix 1 — about 43 div all in. So the real price of these gloves is not the 1/4 fracture everyone gets nervous about, it is the safe-looking fossil loop that follows it. The fracture decides whether you start over; the fossils decide what it costs. Do not confuse the two — economising on fossils means making your worst decisions in the most expensive part of the craft. Stock properly, sort the resistance out first, and the rest is just time."
        },
        mods: [
          { text: { zh: "Master Crafted Prefix Modifier \"Upgraded\" — Damage, Physical, Elemental, Cold — 24(20-25)% of Physical Damage Converted to Cold Damage", en: "Master Crafted Prefix Modifier \"Upgraded\" — Damage, Physical, Elemental, Cold — 24(20-25)% of Physical Damage Converted to Cold Damage" },
            note: { zh: "取代先前那條擋牌用的 +68 armour", en: "Replaces the +68 armour blocker from earlier" } },
          { text: { zh: "Suffix Modifier \"of the Underground\" (Tier: 1) — Has 1 Abyssal Socket (Only Abyss Jewels can be Socketed in Abyssal Sockets)", en: "Suffix Modifier \"of the Underground\" (Tier: 1) — Has 1 Abyssal Socket (Only Abyss Jewels can be Socketed in Abyssal Sockets)" },
            note: { zh: "記得真的去塞一顆深淵珠", en: "Remember to actually put a jewel in it" } }
        ],
        cost: { zh: "整套 ≈ 43 div：化石 24（3 div ×約 8 次）+ 異能通貨 10 + 破裂石 8（平均 4 顆）+ 神廟底子手 1。未含 Leviathan 底子與 Ducat", en: "About 43 div all in: 24 for fossils (3 div × ~8 passes), 10 eldritch, 8 for fracturing orbs (four on average), 1 for the temple carrier. Leviathan bases and Ducats not included" },
        check: [
          { zh: "擋牌工藝換成轉傷了", en: "Blocker craft swapped out for conversion" },
          { zh: "紅王打擊+1、藍王轉傷都在", en: "Exarch Strike +1 and the Eater conversion both present" },
          { zh: "破裂後墜、深淵洞、命中三格完整", en: "Fractured suffix, abyssal socket and accuracy all in place" },
          { zh: "深淵洞塞了珠子、品質補滿", en: "Abyss jewel socketed, quality topped up" }
        ]
      }
    }
  ]
});
