/**
 * 岱崙美語 Tiger English Academy 3C Quiz — Week 14 (Page 29 & Page 30)
 * 實考成績：65.5 / 70 (93.6%，卷頂紅筆註記 94%，Bonus +5)
 *   - Page 29：Part A 18/18 + Part B 15.5/16 = 33.5/34
 *   - Page 30：Part C 14/16 + Part D 18/20 = 32/36
 * 四層數位化對應原圖：IMG_4480.jpg (Page 29) & IMG_4481.jpg (Page 30)
 * 本模組專攻 Grammar 3 重測（Part B U17 + Part C U16 共 8 題）、Part B/C/D 紅筆文法抓錯（14 題）與失分診斷範文（2 篇）
 */

const quizzes = [
  // =========================================================================
  // Part B: Grammar 3 (Unit 17) — Prepositions of Movement + Reason (because ...)
  // =========================================================================
  {
    id: 'TEA_W14_B_01',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: 'Part B: Grammar 3 (Unit 17) — Prepositions of Movement + Reason',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject, noun and reason. You will need to add the verb! Also, think about your verb tenses!',
    word_bank: ['into', 'out of', 'up', 'down', 'over', 'under', 'from', 'to', 'around', 'through'],
    sentence_form: '<subject> + <verb + preposition> + <noun> + <reason>',
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given cues [cat / box / hide], choose a preposition of movement from the word bank, add an action verb, and write a complete sentence using the form (<subject> + <verb + preposition> + <noun> + <reason>).',
    answer: "The cat jumps into the box because it's hiding there.",
    options: [],
    trapCodes: ['ENG_VERB_OMISSION', 'ENG_CHINGLISH_LITERAL', 'ENG_PREP_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U17_01', tier: 'L1-3', role: 'foundation' },
    self_check: [
      '位移介系詞 into 前方是否加上動態動作動詞（如 jumps / jumped / is jumping），而非靜態寫成 is into',
      '主詞 The cat 為第三人稱單數，現在式動詞是否加上 -s（jumps）',
      'because 後方的原因子句是否包含完整主詞與動詞（it’s hiding there）'
    ],
    explanation: {
      point: '位移介系詞 into 必搭動態動詞（jumps into），嚴禁靜態寫成 is into',
      examPurpose:
        '測驗學生能否依據題目指示 "You will need to add the verb!"，為位移介系詞 into 補上具體動作動詞，而非把介系詞當狀態動詞用。',
      correctReason:
        'into 表示「從外面移動到裡面」的動態方向，英文不能單用 be 動詞寫成 The cat is into the box ❌，必須搭配動作動詞 jumps / runs / walks（或進行式 is jumping），構成「動態動詞＋位移介系詞」。',
      note: 'Rex 實戰紀錄：原寫 "The cat is into the box because it\'s hiding there." 老師紅筆圈起 is，於下方改寫 jumps（亦接受 jumped / is jumping）。',
      trap: '受中文「貓在盒子裡面」靜態語意干擾，忘記題幹要求補動詞而直接寫 is into（靜止「在裡面」應為 is in，移動「進入」才用 jumps into）。',
      commonTraps: [
        '靜態 be 動詞誤搭位移介系詞：is in the box 表靜止位置「在盒內」；只要選了位移介系詞 into，前面就一定要配動作動詞 jumps / walks / runs！',
        '忽略題幹提示：題目明確提醒 "You will need to add the verb!"，看到這句就要立刻檢查寫出來的動詞是不是動作動詞，而不是隨便填 is/are。'
      ],
      steps: [
        '步驟 1：判斷位置變化 ➔ 貓從盒外進到盒內躲藏，選位移介系詞 into。',
        '步驟 2：補上動態動詞 ➔ 配合單數主詞 The cat 與後句現在進行式 it’s hiding，用 jumps（或 is jumping）。',
        '步驟 3：串接原因子句 ➔ because it’s hiding there（檢查代名詞 it 指代 cat）。'
      ],
      insight: '💡 into / out of / through 都是「移動路線」，前面一定要有會動的動詞（jumps / runs / goes），不能只寫 is！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 Unit 17 位移介系詞四格造句槽',
        data: {
          slots: [
            { role: '1. 主詞 (Subject)', text: 'The cat', accent: 'pri' },
            { role: '2. 動態動詞 + 位移介系詞', text: 'jumps into', accent: 'warn' },
            { role: '3. 目標名詞 (Noun)', text: 'the box', accent: 'pri' },
            { role: '4. 原因子句 (Reason)', text: "because it's hiding there.", accent: 'ok' }
          ]
        },
        caption: '📊 第 2 格把 is 換成 jumps，立刻從扣分變成滿分！'
      }
    },
    extensionStudy: {
      synonyms: ['leaps into (躍入)', 'sneaks into (偷偷溜進)'],
      grammarCompare: 'is in the box（靜止位置：在盒子裡）vs. jumps into the box（移動過程：跳進盒子裡）。',
      examVariations: '若改為過去式敘事：The cat jumped into the box because it wanted to hide from the dog.'
    }
  },
  {
    id: 'TEA_W14_B_02',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: 'Part B: Grammar 3 (Unit 17) — Prepositions of Movement + Reason',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject, noun and reason. You will need to add the verb! Also, think about your verb tenses!',
    word_bank: ['into', 'out of', 'up', 'down', 'over', 'under', 'from', 'to', 'around', 'through'],
    sentence_form: '<subject> + <verb + preposition> + <noun> + <reason>',
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given cues [students / classroom / fire], choose a preposition of movement from the word bank, add an action verb, and write a complete sentence using the form (<subject> + <verb + preposition> + <noun> + <reason>).',
    answer: 'The students run out of the classroom because there is a fire in the classroom.',
    options: [],
    trapCodes: ['ENG_UNCOUNTABLE_SVA', 'ENG_SPELLING_PHONICS', 'ENG_VERB_OMISSION'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U17_02', tier: 'L4-6', role: 'twist' },
    self_check: [
      '複數主詞 The students 後方動詞是否為複數形態（run / rush / are，絕不可寫 is）',
      '複合名詞 classroom 是否合併為單一單字（非分開寫成 class room）',
      '原因子句「教室裡有火災」是否正確使用存在句 there is a fire'
    ],
    explanation: {
      point: '複數主詞 The students 主謂一致 ＋ 動作動詞 run out of ＋ classroom 拼寫整合',
      examPurpose:
        '測驗複數主詞與動詞的單複數一致性（students 不可配 is），並練習結合火災逃生情境選用位移片語 out of 與正確動作動詞 run。',
      correctReason:
        '主詞 The students 帶有複數詞尾 -s，動詞必須對應複數形態（首選動作動詞 run out of / ran out of / are running out of；老師批改亦寬容接受複數 be 動詞 are out of）；此外 classroom 為單一複合名詞，不可拆成兩個字 class room。',
      note: 'Rex 實戰紀錄：原寫 "The students is out of the class room because there is a fire in the classroom." 老師紅筆劃掉 is，於上方改寫 are；另 classroom 前半曾誤拆為 class room。',
      trap: '忽略主詞 students 的複數詞尾 -s 而順手寫成單數 is，且將 classroom 拆寫成 class room。',
      commonTraps: [
        '主謂一致失手陷阱：寫出主詞 The students 時先圈出字尾 -s，提醒自己後面絕對不能出現單數動詞 is / was / needs！',
        '複合名詞拆字與動態升級：classroom 是單字不空格；表達逃離火場用 run out of（或 are running out of）比靜態的 are out of 更符合題幹 "add the verb!" 要求。'
      ],
      steps: [
        '步驟 1：檢查主詞單複數 ➔ The students 是複數，鎖定複數動詞 run（或 are running / are）。',
        '步驟 2：搭配方向介系詞 ➔ 火災要逃離教室，選用 out of the classroom（注意 classroom 連寫）。',
        '步驟 3：補齊原因 ➔ because there is a fire in the classroom（或簡潔寫 because there is a fire）。'
      ],
      insight: '💡 主詞看到 -s（students），動詞絕對禁寫 is！逃出火場優先配動作動詞 run out of！',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ 複數主詞逃生句紅綠燈對照表',
        data: {
          headers: ['考場錯寫 ❌', '老師與滿分寫法 ✅', '修正關鍵'],
          rows: [
            ['The students is out of...', 'The students run out of... / are out of...', '複數主詞 students 不可搭單數動詞 is'],
            ['the class room', 'the classroom', 'classroom 為單一複合名詞，不可拆開空格'],
            ['have a fire', 'there is a fire', '表達某處「發生／存在火災」固定用存在句 there is']
          ]
        },
        caption: '📊 寫完主詞立刻掃描詞尾有沒有 -s，3 秒鐘就能攔截 is/are 誤用！'
      }
    },
    extensionStudy: {
      synonyms: ['rush out of (衝出)', 'hurry out of (急忙走出)'],
      grammarCompare: 'run out of + 地點（跑出某處）vs. run out of + 物品（把某物用光，如 run out of water）。',
      examVariations: '若改為過去式報導：The students ran out of the classroom quickly because there was a fire.'
    }
  },
  {
    id: 'TEA_W14_B_03',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: 'Part B: Grammar 3 (Unit 17) — Prepositions of Movement + Reason',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject, noun and reason. You will need to add the verb! Also, think about your verb tenses!',
    word_bank: ['into', 'out of', 'up', 'down', 'over', 'under', 'from', 'to', 'around', 'through'],
    sentence_form: '<subject> + <verb + preposition> + <noun> + <reason>',
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given cues [spaceship / moon / take pictures], choose a preposition of movement from the word bank, add an action verb, and write a complete sentence using the form (<subject> + <verb + preposition> + <noun> + <reason>).',
    answer: 'The spaceship is flying around the moon because it needs to take pictures.',
    options: [],
    trapCodes: ['ENG_UNCOUNTABLE_SVA', 'ENG_CHINGLISH_LITERAL'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U17_03', tier: 'L4-6', role: 'twist' },
    self_check: [
      '先行詞 The spaceship 為單數，because 子句是否用單數代名詞 it 回指（不可寫 they）',
      '單數代名詞 it 後方的動詞 needs 是否加 -s（且不可出現 they needs 的衝突組合）',
      '「繞著月球飛行」是否正確搭配位移介系詞 around 與定冠詞 the moon'
    ],
    explanation: {
      point: '單數先行詞 The spaceship 回指代名詞 it ＋ 動作動詞 fly around',
      examPurpose:
        '考查代名詞與先行詞的單複數一致性（spaceship → it），並檢視學生在「太空船繞月」語境中選用 around 與現在進行式 is flying 的精準度。',
      correctReason:
        '前句主詞 The spaceship 是單數物體，後句用代名詞指代時必須保持單數 it（而非複數 they），且因為主詞是單數 it，後方動詞才搭配 needs to take pictures；繞行天體固定使用 around the moon。',
      note: 'Rex 實戰紀錄：原寫 "The spaceship is flying around the moon because they needs to take pictures." 老師紅筆圈起 they，於下方改寫 it（Rex 自己寫出 needs 卻前面寫 they，造成主詞代名詞與動詞互相打架）。',
      trap: '腦中把太空船想成「裡面的太空人們 (they)」，導致單數主詞 The spaceship 後面錯用複數代名詞 they，還接出文法衝突的 they needs。',
      commonTraps: [
        '代名詞偷換概念陷阱：前句主詞寫的是 The spaceship（一艘太空船），後句不能無端換成 they（太空人）；若真要寫太空人，前面也要明說 astronauts！',
        '主詞動詞互相矛盾：they needs ❌ 絕對不存在！複數 they 配原形 need；單數 it 才配 needs（it needs ✅）。'
      ],
      steps: [
        '步驟 1：寫出太空船移動動作 ➔ The spaceship is flying around the moon（現在進行式 is flying 表正在繞行）。',
        '步驟 2：鎖定代名詞單複數 ➔ 回頭看主詞 The spaceship（單數、無生命），只能用 it。',
        '步驟 3：核對動詞變化 ➔ it + needs to take pictures（單數配 -s，needs 後接 to V）。'
      ],
      insight: '💡 看到後面動詞寫了 needs，就知道主詞一定是單數 it，絕對不會是 they！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 先行詞與代名詞單數鎖鏈槽',
        data: {
          slots: [
            { role: '單數主詞', text: 'The spaceship', accent: 'pri' },
            { role: '進行式 + 位移介系詞', text: 'is flying around the moon', accent: 'ok' },
            { role: '單數代名詞回指', text: 'because it', accent: 'warn' },
            { role: '三單動詞 + 不定詞', text: 'needs to take pictures.', accent: 'ok' }
          ]
        },
        caption: '📊 第 1 格 spaceship ➔ 第 3 格 it ➔ 第 4 格 needs，三處單數一條線對齊！'
      }
    },
    extensionStudy: {
      synonyms: ['orbiting / circling around (繞著……運行)', 'capturing photos (拍攝照片)'],
      grammarCompare: 'it needs to + V（單數主詞）vs. they need to + V（複數主詞）；「在太空船裡的人」才用 they。',
      examVariations: '若改為複數主詞測試：The astronauts are flying around the moon because they need to take pictures.'
    }
  },
  {
    id: 'TEA_W14_B_04',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: 'Part B: Grammar 3 (Unit 17) — Prepositions of Movement + Reason',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject, noun and reason. You will need to add the verb! Also, think about your verb tenses!',
    word_bank: ['into', 'out of', 'up', 'down', 'over', 'under', 'from', 'to', 'around', 'through'],
    sentence_form: '<subject> + <verb + preposition> + <noun> + <reason>',
    difficulty: '★★★★★',
    difficulty_level: 5,
    question:
      'Use the given cues [train / tunnel / other side of ...], choose a preposition of movement from the word bank, add an action verb, and write a complete sentence using the form (<subject> + <verb + preposition> + <noun> + <reason>).',
    answer: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
    options: [],
    trapCodes: ['ENG_POS_CONFUSION', 'ENG_PREP_COLLOCATION', 'ENG_ARTICLE_ERROR'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U17_04', tier: 'L7-10', role: 'challenge' },
    self_check: [
      '「穿過隧道」是否使用介系詞 through（through the tunnel）',
      'needs 後接動作 go 時是否補上不定詞 to（needs to go，絕不可漏寫成 needs go）',
      '「前往山的另一邊」是否寫齊介系詞 to 與定冠詞 the（go to the other side of the mountain）'
    ],
    explanation: {
      point: '雙重 to 結構（needs to go to the other side）＋ 穿過隧道 through',
      examPurpose:
        '綜合測驗穿越立體空間介系詞 through，以及學生在長句中常因連續出現兩個 to 而下意識漏掉不定詞 to 與方向介系詞 to the 的雙重細節。',
      correctReason:
        '火車「穿過」封閉或長條狀隧道空間須用 through；動詞 need 後接另一個動詞必須補不定詞 to（needs to go）；而 go 之後接目的地名詞片語「山的另一邊」時，必須補齊方向介系詞 to 與特指兩側之一的定冠詞 the，構成 go to the other side of the mountain。',
      note: 'Rex 實戰紀錄：原寫 "The train is going through the tunnel because the train needs go other side of the mountain." 老師紅筆一連補寫兩處：在 needs 與 go 間補 "/ to"，在 go 與 other 間上方補 "/ to the"。',
      trap: '同時漏掉「不定詞 to」（needs go ❌）、「目的地介系詞 to」與「定冠詞 the」（go other side ❌），且後句重複寫 the train 而不替換成代名詞 it。',
      commonTraps: [
        '雙重漏 to 陷阱：第一個 to 是不定詞標記（needs to go），第二個 to 是方向介系詞（go to the other side），兩個功能完全不同，一個都不能省略！',
        'the other side 漏 the：山或隧道通常有兩側，「另一側」為特定明確的一邊，固定搭配定冠詞 the（the other side）。'
      ],
      steps: [
        '步驟 1：寫出穿越動作 ➔ The train is going through the tunnel（穿過隧道用 through）。',
        '步驟 2：連接原因與代名詞 ➔ because it needs to go（避免重複 the train，且牢記 need + to + V）。',
        '步驟 3：補齊目的地介冠詞 ➔ to the other side of the mountain（口訣：to go + to the other side）。'
      ],
      insight: '💡 連念三次保命口訣：「needs TO go TO THE other side」——兩個 to 加上一個 the，少一個就扣分！',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ 穿山火車「雙 to ＋ 冠詞 the」拆解對照表',
        data: {
          headers: ['元件位置', '考場漏字 ❌', '老師紅筆補齊 ✅', '文法功能'],
          rows: [
            ['第 1 個 to', 'needs go ❌', 'needs to go ✅', '不定詞標記 (need + to + V)'],
            ['第 2 個 to', 'go other side ❌', 'go to ... ✅', '方向介系詞 (go + to + 地點)'],
            ['定冠詞 the', 'other side ❌', 'the other side ✅', '特指兩邊中的「另一邊」']
          ]
        },
        caption: '📊 寫完長句檢查「needs to go to the」，四個字連續念順才算過關！'
      }
    },
    extensionStudy: {
      synonyms: ['passing through (正穿過)', 'heading to the opposite side (前往對面那一側)'],
      grammarCompare: 'through（穿過立體內部，如 tunnel / forest）vs. across（橫越平面表面，如 road / bridge）vs. over（從上方越過，如 mountain / wall）。',
      examVariations: '若改為過去式考題：The train went through the tunnel because it needed to get to the other side of the mountain.'
    }
  },

  // =========================================================================
  // Part C: Grammar 3 (Unit 16) — Adjective + Preposition + so ... Result Sentences
  // =========================================================================
  {
    id: 'TEA_W14_C_01',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: 'Part C: Grammar 3 (Unit 16) — Adjectives with Prepositions + so ...',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject and adjective. Your sentence must state the result of this feeling.',
    word_bank: ['by', 'at', 'about', 'in', 'with', 'of', 'for'],
    sentence_form: '<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...',
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given cues [parents / happy], choose a preposition from the box (by / at / about / in / with / of / for), and write a sentence stating the result using the form (<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...).',
    answer: 'My parents were happy with my score, so they bought me a dog.',
    options: [],
    trapCodes: ['ENG_SPELLING_PHONICS', 'ENG_PREP_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U16_01', tier: 'L1-3', role: 'foundation' },
    self_check: [
      '複數主詞 My parents 是否正確搭配複數過去式 were（本題為 Part C 唯一用 were 的複數主詞）',
      '「對成績感到開心／滿意」是否搭配介系詞 with（happy with my score）',
      '不規則過去式 bought 是否拼寫完整，沒有漏掉字尾字母 t（不可寫成 bough）'
    ],
    explanation: {
      point: 'happy with ＋ 複數主詞 parents 配 were ＋ 不規則過去式 bought 拼寫',
      examPurpose:
        '測驗 happy with（對某結果／表現感到滿意）與「因此……」結果連接詞 so 的句構，同時抓出高頻不規則動詞 bought 漏寫字尾 t 的拼寫失誤。',
      correctReason:
        'My parents（父母兩人）是複數主詞，過去式 be 動詞用 were；對某個具體分數或結果滿意常用 happy with（亦可用 happy about）；so 後方延續過去時態，buy 的過去式為 bought（結尾必須有 t）。',
      note: 'Rex 實戰紀錄：原寫 "My parents were happy with my score, so they bough me a dog." 老師紅筆在 My 首字母處描修，並在 bough 結尾紅筆補上 t（bought）。',
      trap: '不規則過去式 bought 僅寫成 bough（樹枝），漏掉字尾發 /t/ 音的字母 t。',
      commonTraps: [
        '過去式拼寫漏尾音：buy ➔ bought（音 /bɔːt/），跟 thought、brought 一樣，-ought 結尾一定有 t；少了 t 就變成 bough（大樹枝）！',
        '因果方向別寫反：Part A/B 用 because（接原因），Part C 用 so（接結果）：先寫感覺「很開心」，so 後面寫結果「所以買狗給我」。'
      ],
      steps: [
        '步驟 1：套用前半句公式 ➔ My parents（複數）+ were + happy with + my score,。',
        '步驟 2：接續結果連接詞 ➔ , so they（代名詞指代 parents）。',
        '步驟 3：檢查過去式拼寫 ➔ bought me a dog（默念 /t/ 尾音確認 b-o-u-g-h-t 拼全）。'
      ],
      insight: '💡 -ought 家族（bought / brought / thought）結尾永遠有 t，寫完念出 /t/ 音檢查才不會寫成 bough！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 happy with + so 結果句五格槽',
        data: {
          slots: [
            { role: '複數主詞', text: 'My parents', accent: 'pri' },
            { role: '複數過去 be', text: 'were', accent: 'ok' },
            { role: '形容詞 + 介系詞', text: 'happy with', accent: 'warn' },
            { role: '受詞', text: 'my score,', accent: 'pri' },
            { role: 'so 結果子句', text: 'so they bought me a dog.', accent: 'ok' }
          ]
        },
        caption: '📊 parents 是複數才用 were；後面的 bought 記得補緊字尾 t！'
      }
    },
    extensionStudy: {
      synonyms: ['pleased with (對……感到滿意)', 'glad about (對……感到高興)'],
      grammarCompare: 'because 接原因（I got a dog because my parents were happy.）vs. so 接結果（My parents were happy, so they bought me a dog.），兩者不可在同句並用！',
      examVariations: '若改為現在式習慣或替換受詞：My parents are happy with my grades, so they always let me play after homework.'
    }
  },
  {
    id: 'TEA_W14_C_02',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: 'Part C: Grammar 3 (Unit 16) — Adjectives with Prepositions + so ...',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject and adjective. Your sentence must state the result of this feeling.',
    word_bank: ['by', 'at', 'about', 'in', 'with', 'of', 'for'],
    sentence_form: '<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...',
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given cues [little sister / excited], choose a preposition from the box (by / at / about / in / with / of / for), and write a sentence stating the result using the form (<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...).',
    answer: 'My little sister was excited about her present, so she played happily the whole day.',
    options: [],
    trapCodes: ['ENG_UNCOUNTABLE_SVA', 'ENG_POS_CONFUSION', 'ENG_PREP_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U16_02', tier: 'L4-6', role: 'twist' },
    self_check: [
      '單數主詞 My little sister 是否搭配單數過去式 was（不可受上一題 parents were 慣性影響而誤用 were）',
      'excited 後方是否正確搭配介系詞 about（excited about her present）',
      '動詞 played 後方修飾語是否使用副詞 happily（不可將形容詞 happy 直接接在一般動詞後面）'
    ],
    explanation: {
      point: '單數主詞 was（防慣性誤寫 were）＋ 一般動詞 played 配副詞 happily',
      examPurpose:
        '檢查學生在寫完第 1 題複數 parents were 之後，切換到第 2 題單數 little sister 時能否即時切換回 was，並檢驗動詞修飾詞性（happily vs. happy）。',
      correctReason:
        'My little sister 是單數第三人稱，過去式 be 動詞必須用 was；「對禮物感到興奮」搭配 excited about；後句動詞 played 是動作動詞，修飾「玩得很開心」須用副詞 happily（字尾 y 去 y 加 -ily）。',
      note: 'Rex 實戰紀錄：原寫 "My little sister were excited about her present, so she played happy the whole day." 老師紅筆圈起 were，於上方改寫 was；另句末 played happy 雖未畫記，但屬形容詞誤飾動詞的隱藏盲點（應為 happily）。',
      trap: '受到第 1 題 parents were 的連續書寫慣性干擾，接下來第 2、3、4 題連續三題單數主詞全誤寫成 were；且習慣性把 happy 當副詞接在 played 後面。',
      commonTraps: [
        '跨題慣性連環錯陷阱：Part C 第 1 題是 parents were，第 2 題換成 little sister 就立刻要變回 was！千萬不要整大題全部自動填入 were！',
        '詞性錯位陷阱（複現 W12 drew beautiful）：一般動作動詞（played / drew / ran）後面只能接副詞 -ly（played happily ✅），不可直接接形容詞 happy ❌！'
      ],
      steps: [
        '步驟 1：判定主詞單複數 ➔ My little sister 只有一個人，選單數過去式 was。',
        '步驟 2：選對情緒搭配詞 ➔ excited + about + her present。',
        '步驟 3：檢查結果子句詞性 ➔ played 是動作動詞，把 happy 去 y 加 ily 變成 happily！'
      ],
      insight: '💡 寫每題都先問「主詞幾個人？」1 個人用 was，2 個人以上才用 were！動作動詞 played 後面要配 happily！',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ 單數主詞 be 動詞與詞性雙重排雷表',
        data: {
          headers: ['檢查項目', '考場錯寫 ❌', '標準滿分寫法 ✅', '規則口訣'],
          rows: [
            ['主詞單複數', 'My little sister were', 'My little sister was', '單數主詞過去式一律用 was'],
            ['修飾動詞詞性', 'she played happy', 'she played happily', '動作動詞後接副詞 (-ily)，be 動詞才接形容詞'],
            ['情緒介系詞', 'excited with / of', 'excited about', '對事件或禮物感到興奮用 excited about']
          ]
        },
        caption: '📊 W12 錯過 drew beautiful、W14 寫出 played happy——看到動作動詞就警覺 -ly！'
      }
    },
    extensionStudy: {
      synonyms: ['thrilled about (對……感到欣喜若狂)', 'joyfully (開心地 / happily)'],
      grammarCompare: 'happy（形容詞：She was happy.）vs. happily（副詞：She played happily.），y 結尾雙音節形容詞變副詞去 y 加 -ily。',
      examVariations: '若改為寫 be 動詞路線避錯：...so she was very happy the whole day.'
    }
  },
  {
    id: 'TEA_W14_C_03',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: 'Part C: Grammar 3 (Unit 16) — Adjectives with Prepositions + so ...',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject and adjective. Your sentence must state the result of this feeling.',
    word_bank: ['by', 'at', 'about', 'in', 'with', 'of', 'for'],
    sentence_form: '<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...',
    difficulty: '★★★★★',
    difficulty_level: 5,
    question:
      'Use the given cues [cat / curious], choose a preposition from the box (by / at / about / in / with / of / for), and write a sentence stating the result using the form (<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...).',
    answer: "The cat was curious about my brother's food, so it always walked behind my brother.",
    options: [],
    trapCodes: ['ENG_UNCOUNTABLE_SVA', 'ENG_PREP_COLLOCATION', 'ENG_TENSE_MISMATCH'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U16_03', tier: 'L7-10', role: 'challenge' },
    self_check: [
      '單數主詞 The cat 是否搭配單數過去式 was（而非 were）',
      'curious 後方是否搭配正確介系詞 about（curious about，絕非 curious of）',
      'so 後方子句是否補齊主詞 it，且動詞配合前句過去式或三單時態變化（walked 或 walks，不可寫原形 always walk）'
    ],
    explanation: {
      point: 'curious about 固定搭配 ＋ 單數 was ＋ so 子句主詞與動詞時態齊全',
      examPurpose:
        '一次整合三大文法檢核：單數主詞配 was、Unit 16 必考介系詞搭配 curious about、以及擦改修改句子後容易遺漏主詞與動詞時態變形的自我校對能力。',
      correctReason:
        'The cat 為單數名詞，過去式 be 動詞用 was；「對……感到好奇」固定搭配介系詞 about（curious about something），不可用 of；so 連接對等子句時必須保留明確主詞 it（或 the cat），且動詞須與前句一致用過去式 walked（若表達現在習慣，整句改為 is curious ... so it always walks）。',
      note: 'Rex 實戰紀錄：原寫 "The cat were curious of my brother\'s food, so [擦改殘留] always walk behind my brother." 老師紅筆圈起 were 上方改寫 was；另外 curious of 應改為 curious about，且第 2 行因擦改導致 so 後缺主詞 it、動詞 walk 亦漏變化（walked / walks）。',
      trap: '將 curious 誤搭不存在的 of（curious of ❌），單數 cat 再次錯用 were，並在塗改換行時把主詞 it 擦掉忘記補回。',
      commonTraps: [
        '介系詞搭配錯用：curious 的標準介系詞是 about（對事物好奇），不是 of（afraid of / proud of 才用 of）。',
        '擦改漏字陷阱：用橡皮擦修改句子後半段後，一定要從 so 開始重念一次「連接詞 + 主詞 + 動詞」，才能立刻發現少了 it 且 walk 沒變位！'
      ],
      steps: [
        '步驟 1：單數主詞配對 ➔ The cat + was（非 were）。',
        '步驟 2：鎖定 Unit 16 介系詞 ➔ curious + about + my brother’s food,。',
        '步驟 3：補齊結果子句主詞與動詞變化 ➔ so it always walked behind my brother（或改為 him 避免重複 my brother）。'
      ],
      insight: '💡 好奇用 curious ABOUT（別寫成 of）！橡皮擦擦過的地方，交卷前一定要重點指讀有沒有漏主詞！',
      visualBlock: {
        kind: 'prep_ladder',
        title: '🧭 Unit 16 易混「about vs. of」形容詞搭配階梯',
        data: {
          levels: [
            {
              prep: 'about ✅',
              scope: '「好奇、興奮、擔心、困惑」類情緒對事物的關注',
              examples: ['curious about', 'excited about', 'worried about', 'confused about'],
              highlight: true
            },
            {
              prep: 'of (專屬族群)',
              scope: '「害怕、驕傲、厭倦、充滿」等固定詞組（不含 curious！）',
              examples: ['afraid of', 'proud of', 'tired of', 'full of'],
              highlight: false
            },
            {
              prep: 'curious of ❌',
              scope: '錯誤搭配！表示好奇時一律用 curious about',
              examples: ['curious of my brother’s food ❌ ➔ curious about ✅'],
              highlight: false
            }
          ]
        },
        caption: '📊 about 管「好奇/興奮/擔心/困惑」，of 管「害怕/驕傲」，兩組千萬別串門！'
      }
    },
    extensionStudy: {
      synonyms: ['interested in (對……感興趣)', 'eager to know about (渴望知道……)'],
      grammarCompare: 'curious about + 名詞/V-ing（對……好奇）vs. curious to + 原形動詞（很想知道，如 curious to see what happened）。',
      examVariations: '若改為現在習慣時態：The cat is curious about my brother’s food, so it always walks behind him.'
    }
  },
  {
    id: 'TEA_W14_C_04',
    week: 'W14',
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: 'Part C: Grammar 3 (Unit 16) — Adjectives with Prepositions + so ...',
    part_instructions:
      'Choose a preposition from the box below and write a sentence using the given subject and adjective. Your sentence must state the result of this feeling.',
    word_bank: ['by', 'at', 'about', 'in', 'with', 'of', 'for'],
    sentence_form: '<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...',
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given cues [best friend / disappointed], choose a preposition from the box (by / at / about / in / with / of / for), and write a sentence stating the result using the form (<subject> + <verb "to be"> + <adjective + preposition> + <object> + so ...).',
    answer: 'My best friend was disappointed with his score, so he was not happy.',
    options: [],
    trapCodes: ['ENG_UNCOUNTABLE_SVA', 'ENG_PREP_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W14_ODG3_U16_04', tier: 'L4-6', role: 'twist' },
    self_check: [
      '單數主詞 My best friend（注意 friend 無 -s）是否搭配單數過去式 was（而非 were）',
      '「對成績感到失望」是否正確使用 disappointed with（不可誤用 by 或 of）',
      '前後兩個子句是否時態一致（皆為過去式 was ... so he was not happy）'
    ],
    explanation: {
      point: 'disappointed with（非 by/of）＋ 單數主詞 My best friend 配 was',
      examPurpose:
        '再次確認 Unit 16 核心高頻搭配 disappointed with（對事物/結果失望），並徹底根除單數主詞連續誤用 were 的壞習慣。',
      correctReason:
        'My best friend 指一位最好的朋友（單數名詞，無 -s），過去式 be 動詞須用 was；「對考試分數／物品感到失望」標準介系詞為 with（對人感到失望才用 in；surprised 才常搭 by），絕不可寫 disappointed by 或 disappointed of。',
      note: 'Rex 實戰紀錄：原寫 "My best friend were disappointed by his score, so he was not happy." 老師紅筆連改兩處：圈起 were 上方改寫 was；劃掉 by 並於後方改寫 with（有趣的是後半句 he was not happy 寫對了 was，但前半句卻寫成 were）。',
      trap: '把 surprised by 的介系詞誤用到 disappointed 身上（disappointed by ❌），且前半句習慣性順手寫成 were。',
      commonTraps: [
        '介系詞張冠李戴陷阱：surprised 才會配 by / at（surprised by the news）；disappointed 要配 with（物/成績）或 in（人），不可寫成 disappointed by（W12 錯成 of、W14 錯成 by，兩次都錯在同一詞）！',
        '同句前後 be 動詞分裂：Rex 自己後半句寫了 he was not happy（正確），前半句卻寫 My best friend were（錯誤）——只要交卷前比對前後句主詞是不是同一個人，就能抓出這個矛盾！'
      ],
      steps: [
        '步驟 1：檢查主詞單複數 ➔ My best friend 沒有 -s，且後面用 he 指代，必用單數 was。',
        '步驟 2：鎖定 disappointed 搭配 ➔ 對象是 his score（分數/事物），選擇 with。',
        '步驟 3：接續結果子句 ➔ , so he was not happy（前後一致維持過去式 was）。'
      ],
      insight: '💡 disappointed 只有兩個好朋友：對事 WITH、對人 IN；看到 by / of 直接紅筆畫掉！',
      visualBlock: {
        kind: 'prep_ladder',
        title: '🧭 disappointed 介系詞完全防呆階梯（W12 + W14 總複習）',
        data: {
          levels: [
            {
              prep: 'with ✅',
              scope: '對具體事物、考試成績、結果感到失望（本題正解）',
              examples: ['disappointed with his score', 'disappointed with the quiz'],
              highlight: true
            },
            {
              prep: 'in',
              scope: '對某人的行為或表現感到失望',
              examples: ['disappointed in you', 'disappointed in her friend'],
              highlight: false
            },
            {
              prep: 'by / of ❌',
              scope: 'Rex 雙週連環地雷（W12 誤寫 of、W14 誤寫 by）➔ 一律禁寫！',
              examples: ['disappointed by ❌', 'disappointed of ❌'],
              highlight: false
            }
          ]
        },
        caption: '📊 surprised 才配 by/at；disappointed 對成績一律配 with！'
      }
    },
    extensionStudy: {
      synonyms: ['upset about (對……感到沮喪)', 'unhappy with (對……不滿意)'],
      grammarCompare: 'surprised by/at（對意外之事感到驚訝）vs. disappointed with（對結果感到失望）；兩者雖都是情緒過去分詞當形容詞，但介系詞不可混用！',
      examVariations: '若改為對人失望：My coach was disappointed in me because I forgot to bring my running shoes.'
    }
  }
];

// ===========================================================================
// Mistake Buster (神探點詞抓錯) — 100% 源自 Rex Week 14 Page 29 & Page 30 紅筆錯處
// 嚴格遵守：tokens.join(' ') === sentence、tokens[wrong_index] === wrong_word
// ===========================================================================
const mistake_buster = [
  {
    id: 'MB_TEA_W14_01',
    week: 'W14',
    trap_id: 'ENG_VERB_OMISSION',
    point: 'W14 Part B Q1：位移介系詞 into 誤搭靜態 is（缺動作動詞）',
    sentence: "The cat is into the box because it's hiding there.",
    tokens: ['The', 'cat', 'is', 'into', 'the', 'box', 'because', "it's", 'hiding', 'there.'],
    wrong_index: 2,
    error_token_index: 2,
    wrong_word: 'is',
    correct_word: 'jumps',
    correct_text: "The cat jumps into the box because it's hiding there.",
    fixed_sentence: "The cat jumps into the box because it's hiding there.",
    reason:
      '【W14 實卷真錯 #1】into 是表示「從外面進入裡面」的位移介系詞，前面不能只放靜態 be 動詞 is！老師紅筆圈起 is 並改寫為動態動詞 jumps（jumps into the box）。',
    explanation:
      '【W14 實卷真錯 #1】into 是表示「從外面進入裡面」的位移介系詞，前面不能只放靜態 be 動詞 is！老師紅筆圈起 is 並改寫為動態動詞 jumps（jumps into the box）。'
  },
  {
    id: 'MB_TEA_W14_02',
    week: 'W14',
    trap_id: 'ENG_UNCOUNTABLE_SVA',
    point: 'W14 Part B Q2：複數主詞 The students 誤用單數動詞 is',
    sentence: 'The students is out of the classroom because there is a fire.',
    tokens: ['The', 'students', 'is', 'out', 'of', 'the', 'classroom', 'because', 'there', 'is', 'a', 'fire.'],
    wrong_index: 2,
    error_token_index: 2,
    wrong_word: 'is',
    correct_word: 'run (或 are)',
    correct_text: 'The students run out of the classroom because there is a fire.',
    fixed_sentence: 'The students run out of the classroom because there is a fire.',
    reason:
      '【W14 實卷真錯 #2】主詞 The students 帶有複數 -s，絕對不能配單數動詞 is！老師紅筆劃掉 is 改為 are，若搭配逃生動作動詞則寫 run out of 最道地。',
    explanation:
      '【W14 實卷真錯 #2】主詞 The students 帶有複數 -s，絕對不能配單數動詞 is！老師紅筆劃掉 is 改為 are，若搭配逃生動作動詞則寫 run out of 最道地。'
  },
  {
    id: 'MB_TEA_W14_03',
    week: 'W14',
    trap_id: 'ENG_CHINGLISH_LITERAL',
    point: 'W14 Part B Q3：單數先行詞 The spaceship 後誤用複數代名詞 they',
    sentence: 'The spaceship is flying around the moon because they needs to take pictures.',
    tokens: [
      'The',
      'spaceship',
      'is',
      'flying',
      'around',
      'the',
      'moon',
      'because',
      'they',
      'needs',
      'to',
      'take',
      'pictures.'
    ],
    wrong_index: 8,
    error_token_index: 8,
    wrong_word: 'they',
    correct_word: 'it',
    correct_text: 'The spaceship is flying around the moon because it needs to take pictures.',
    fixed_sentence: 'The spaceship is flying around the moon because it needs to take pictures.',
    reason:
      '【W14 實卷真錯 #3】前句主詞 The spaceship 為單數，後句代名詞不可跳換成複數 they（否則還會跟後面的單數動詞 needs 互相衝突），老師紅筆圈起 they 改寫為 it。',
    explanation:
      '【W14 實卷真錯 #3】前句主詞 The spaceship 為單數，後句代名詞不可跳換成複數 they（否則還會跟後面的單數動詞 needs 互相衝突），老師紅筆圈起 they 改寫為 it。'
  },
  {
    id: 'MB_TEA_W14_04',
    week: 'W14',
    trap_id: 'ENG_UNCOUNTABLE_SVA',
    point: 'W14 Part B Q3 延伸盲點：複數代名詞 they 後動詞誤加 -s (they needs)',
    sentence: 'The astronauts flew to the moon because they needs to take pictures.',
    tokens: ['The', 'astronauts', 'flew', 'to', 'the', 'moon', 'because', 'they', 'needs', 'to', 'take', 'pictures.'],
    wrong_index: 8,
    error_token_index: 8,
    wrong_word: 'needs',
    correct_word: 'need',
    correct_text: 'The astronauts flew to the moon because they need to take pictures.',
    fixed_sentence: 'The astronauts flew to the moon because they need to take pictures.',
    reason:
      '【W14 實卷真錯 #4】Rex 原卷寫出「they needs」的衝突組合！複數主詞 they 絕對不可配單數 -s 動詞 needs，必須用原形 need（若主詞為單數 it 才配 needs）。',
    explanation:
      '【W14 實卷真錯 #4】Rex 原卷寫出「they needs」的衝突組合！複數主詞 they 絕對不可配單數 -s 動詞 needs，必須用原形 need（若主詞為單數 it 才配 needs）。'
  },
  {
    id: 'MB_TEA_W14_05',
    week: 'W14',
    trap_id: 'ENG_POS_CONFUSION',
    point: 'W14 Part B Q4：needs 後接動詞漏寫不定詞 to (needs go)',
    sentence: 'The train is going through the tunnel because it needs go to the other side of the mountain.',
    tokens: [
      'The',
      'train',
      'is',
      'going',
      'through',
      'the',
      'tunnel',
      'because',
      'it',
      'needs',
      'go',
      'to',
      'the',
      'other',
      'side',
      'of',
      'the',
      'mountain.'
    ],
    wrong_index: 10,
    error_token_index: 10,
    wrong_word: 'go',
    correct_word: 'to go',
    correct_text: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
    fixed_sentence: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
    reason:
      '【W14 實卷真錯 #5】一般動詞 need 後面若再接動作動詞，必須加上不定詞標記 to（need to + 原形動詞），老師紅筆於 needs 與 go 之間補上 / to。',
    explanation:
      '【W14 實卷真錯 #5】一般動詞 need 後面若再接動作動詞，必須加上不定詞標記 to（need to + 原形動詞），老師紅筆於 needs 與 go 之間補上 / to。'
  },
  {
    id: 'MB_TEA_W14_06',
    week: 'W14',
    trap_id: 'ENG_ARTICLE_ERROR',
    point: 'W14 Part B Q4：go other side 同時漏掉方向介系詞 to 與定冠詞 the',
    sentence: 'The train is going through the tunnel because it needs to go other side of the mountain.',
    tokens: [
      'The',
      'train',
      'is',
      'going',
      'through',
      'the',
      'tunnel',
      'because',
      'it',
      'needs',
      'to',
      'go',
      'other',
      'side',
      'of',
      'the',
      'mountain.'
    ],
    wrong_index: 12,
    error_token_index: 12,
    wrong_word: 'other',
    correct_word: 'to the other',
    correct_text: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
    fixed_sentence: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
    reason:
      '【W14 實卷真錯 #6】表示「前往（山／隧道的）另一邊」時，go 後須接方向介系詞 to，且兩側中的特定另一側必加定冠詞 the，老師紅筆於 go 與 other 間補 / to the。',
    explanation:
      '【W14 實卷真錯 #6】表示「前往（山／隧道的）另一邊」時，go 後須接方向介系詞 to，且兩側中的特定另一側必加定冠詞 the，老師紅筆於 go 與 other 間補 / to the。'
  },
  {
    id: 'MB_TEA_W14_07',
    week: 'W14',
    trap_id: 'ENG_SPELLING_PHONICS',
    point: 'W14 Part C Q1：buy 過去式 bought 漏寫字尾 t (bough)',
    sentence: 'My parents were happy with my score, so they bough me a dog.',
    tokens: ['My', 'parents', 'were', 'happy', 'with', 'my', 'score,', 'so', 'they', 'bough', 'me', 'a', 'dog.'],
    wrong_index: 9,
    error_token_index: 9,
    wrong_word: 'bough',
    correct_word: 'bought',
    correct_text: 'My parents were happy with my score, so they bought me a dog.',
    fixed_sentence: 'My parents were happy with my score, so they bought me a dog.',
    reason:
      '【W14 實卷真錯 #7】buy 的不規則過去式是 bought（-ought 結尾含 /t/ 音）；漏掉 t 的 bough 意思是「樹枝」，老師紅筆在 bough 結尾補上 t。',
    explanation:
      '【W14 實卷真錯 #7】buy 的不規則過去式是 bought（-ought 結尾含 /t/ 音）；漏掉 t 的 bough 意思是「樹枝」，老師紅筆在 bough 結尾補上 t。'
  },
  {
    id: 'MB_TEA_W14_08',
    week: 'W14',
    trap_id: 'ENG_UNCOUNTABLE_SVA',
    point: 'W14 Part C Q2：單數主詞 My little sister 誤用複數過去式 were',
    sentence: 'My little sister were excited about her present, so she played happily the whole day.',
    tokens: [
      'My',
      'little',
      'sister',
      'were',
      'excited',
      'about',
      'her',
      'present,',
      'so',
      'she',
      'played',
      'happily',
      'the',
      'whole',
      'day.'
    ],
    wrong_index: 3,
    error_token_index: 3,
    wrong_word: 'were',
    correct_word: 'was',
    correct_text: 'My little sister was excited about her present, so she played happily the whole day.',
    fixed_sentence: 'My little sister was excited about her present, so she played happily the whole day.',
    reason:
      '【W14 實卷真錯 #8】My little sister 是單數主詞，不可受第 1 題 parents were 慣性影響而誤用 were！Rex 在 Part C 第 2、3、4 題連續三次把單數寫成 were，全被老師紅筆改為 was（另提醒 played 後應配副詞 happily）。',
    explanation:
      '【W14 實卷真錯 #8】My little sister 是單數主詞，不可受第 1 題 parents were 慣性影響而誤用 were！Rex 在 Part C 第 2、3、4 題連續三次把單數寫成 were，全被老師紅筆改為 was（另提醒 played 後應配副詞 happily）。'
  },
  {
    id: 'MB_TEA_W14_09',
    week: 'W14',
    trap_id: 'ENG_PREP_COLLOCATION',
    point: 'W14 Part C Q3：curious 介系詞誤用 of（應為 curious about）',
    sentence: "The cat was curious of my brother's food, so it always walked behind my brother.",
    tokens: [
      'The',
      'cat',
      'was',
      'curious',
      'of',
      'my',
      "brother's",
      'food,',
      'so',
      'it',
      'always',
      'walked',
      'behind',
      'my',
      'brother.'
    ],
    wrong_index: 4,
    error_token_index: 4,
    wrong_word: 'of',
    correct_word: 'about',
    correct_text: "The cat was curious about my brother's food, so it always walked behind my brother.",
    fixed_sentence: "The cat was curious about my brother's food, so it always walked behind my brother.",
    reason:
      '【W14 實卷真錯 #9】表達「對某事物感到好奇」固定搭配介系詞 about（curious about），不可寫成 curious of！（同題 The cat 原卷也錯寫成 were，須一併改為 was。）',
    explanation:
      '【W14 實卷真錯 #9】表達「對某事物感到好奇」固定搭配介系詞 about（curious about），不可寫成 curious of！（同題 The cat 原卷也錯寫成 were，須一併改為 was。）'
  },
  {
    id: 'MB_TEA_W14_10',
    week: 'W14',
    trap_id: 'ENG_TENSE_MISMATCH',
    point: 'W14 Part C Q3：單數主詞 it / cat 後方動詞漏三單 -s（或過去式 -ed）',
    sentence: "The cat is curious about my brother's food, so it always walk behind my brother.",
    tokens: [
      'The',
      'cat',
      'is',
      'curious',
      'about',
      'my',
      "brother's",
      'food,',
      'so',
      'it',
      'always',
      'walk',
      'behind',
      'my',
      'brother.'
    ],
    wrong_index: 11,
    error_token_index: 11,
    wrong_word: 'walk',
    correct_word: 'walks (若前句為 was 則用 walked)',
    correct_text: "The cat is curious about my brother's food, so it always walks behind my brother.",
    fixed_sentence: "The cat is curious about my brother's food, so it always walks behind my brother.",
    reason:
      '【W14 實卷真錯 #10】Rex 原卷在塗改後留下「always walk」且漏掉主詞！單數主詞（the cat / it）在現在簡單式必須加 -s 寫成 walks（若前句為過去式 was，則應一致改為 walked）。',
    explanation:
      '【W14 實卷真錯 #10】Rex 原卷在塗改後留下「always walk」且漏掉主詞！單數主詞（the cat / it）在現在簡單式必須加 -s 寫成 walks（若前句為過去式 was，則應一致改為 walked）。'
  },
  {
    id: 'MB_TEA_W14_11',
    week: 'W14',
    trap_id: 'ENG_PREP_COLLOCATION',
    point: 'W14 Part C Q4：disappointed 介系詞誤用 by（應為 disappointed with）',
    sentence: 'My best friend was disappointed by his score, so he was not happy.',
    tokens: ['My', 'best', 'friend', 'was', 'disappointed', 'by', 'his', 'score,', 'so', 'he', 'was', 'not', 'happy.'],
    wrong_index: 5,
    error_token_index: 5,
    wrong_word: 'by',
    correct_word: 'with',
    correct_text: 'My best friend was disappointed with his score, so he was not happy.',
    fixed_sentence: 'My best friend was disappointed with his score, so he was not happy.',
    reason:
      '【W14 實卷真錯 #11】老師紅筆劃掉 by 並於後方改寫 with！「對成績／結果感到失望」固定搭配 disappointed with（對人失望用 in；surprised 才配 by）。同題 My best friend 原卷也誤寫為 were，須改為 was。',
    explanation:
      '【W14 實卷真錯 #11】老師紅筆劃掉 by 並於後方改寫 with！「對成績／結果感到失望」固定搭配 disappointed with（對人失望用 in；surprised 才配 by）。同題 My best friend 原卷也誤寫為 were，須改為 was。'
  },
  {
    id: 'MB_TEA_W14_12',
    week: 'W14',
    trap_id: 'ENG_TENSE_MISMATCH',
    point: 'W14 Part D 共通文法：受提綱原形誘導漏轉過去式 (fall ➔ fell / get ➔ got)',
    sentence: 'I heard from Darren that you fall out of bed and sprained your ankle.',
    tokens: ['I', 'heard', 'from', 'Darren', 'that', 'you', 'fall', 'out', 'of', 'bed', 'and', 'sprained', 'your', 'ankle.'],
    wrong_index: 6,
    error_token_index: 6,
    wrong_word: 'fall',
    correct_word: 'fell',
    correct_text: 'I heard from Darren that you fell out of bed and sprained your ankle.',
    fixed_sentence: 'I heard from Darren that you fell out of bed and sprained your ankle.',
    reason:
      '【W14 實卷真錯 #12】提綱寫的是原形筆記 "fall out of bed, ... get a cast"，但轉寫成已發生的受傷經過時，必須全部改成過去式 fell 與 got（Rex 原卷第 3 行 fall 被紅筆改 fell、第 5 行 get 被紅筆改 got 且 coast 改 cast）。',
    explanation:
      '【W14 實卷真錯 #12】提綱寫的是原形筆記 "fall out of bed, ... get a cast"，但轉寫成已發生的受傷經過時，必須全部改成過去式 fell 與 got（Rex 原卷第 3 行 fall 被紅筆改 fell、第 5 行 get 被紅筆改 got 且 coast 改 cast）。'
  },
  {
    id: 'MB_TEA_W14_13',
    week: 'W14',
    trap_id: 'ENG_VERB_OMISSION',
    point: 'W14 Part D 共通文法：一般動詞否定句漏助動詞 does (ankle not hurt)',
    sentence: 'How awful! I hope your ankle not hurt too much.',
    tokens: ['How', 'awful!', 'I', 'hope', 'your', 'ankle', 'not', 'hurt', 'too', 'much.'],
    wrong_index: 6,
    error_token_index: 6,
    wrong_word: 'not',
    correct_word: 'does not (或 doesn\'t)',
    correct_text: 'How awful! I hope your ankle does not hurt too much.',
    fixed_sentence: 'How awful! I hope your ankle does not hurt too much.',
    reason:
      '【W14 實卷真錯 #13】提綱寫精簡筆記 "ankle not hurt"，但 hurt 是一般動詞，轉為完整英文否定句時不可直接放 not hurt，老師紅筆劃掉 not 並於上方補寫 does not！',
    explanation:
      '【W14 實卷真錯 #13】提綱寫精簡筆記 "ankle not hurt"，但 hurt 是一般動詞，轉為完整英文否定句時不可直接放 not hurt，老師紅筆劃掉 not 並於上方補寫 does not！'
  },
  {
    id: 'MB_TEA_W14_14',
    week: 'W14',
    trap_id: 'ENG_POS_CONFUSION',
    point: 'W14 Part D / U18 共通文法：want + O. + to V 不定詞結構漏寫 to come',
    sentence: 'We all want you back to school soon.',
    tokens: ['We', 'all', 'want', 'you', 'back', 'to', 'school', 'soon.'],
    wrong_index: 4,
    error_token_index: 4,
    wrong_word: 'back',
    correct_word: 'to come back',
    correct_text: 'We all want you to come back to school soon.',
    fixed_sentence: 'We all want you to come back to school soon.',
    reason:
      '【W14 實卷真錯 #14】受提綱名詞方向片語 "back to school" 誘導而直接寫 want you back ❌！表達「想要某人做某事」固定句型為 want + 受詞 + to + 原形動詞，老師紅筆於 you 與 back 間補寫 to come。',
    explanation:
      '【W14 實卷真錯 #14】受提綱名詞方向片語 "back to school" 誘導而直接寫 want you back ❌！表達「想要某人做某事」固定句型為 want + 受詞 + to + 原形動詞，老師紅筆於 you 與 back 間補寫 to come。'
  }
];

// ===========================================================================
// Passages (真卷示範解答與失分盲點診斷精讀)
// ===========================================================================
const passages = [
  {
    section_title: '【Week 14 真卷】Part B & Part C Grammar 3 標準示範解答與高分對照',
    eng: "The cat jumps into the box because it's hiding there. The students run out of the classroom because there is a fire in the classroom. The spaceship is flying around the moon because it needs to take pictures. The train is going through the tunnel because it needs to go to the other side of the mountain. My parents were happy with my score, so they bought me a dog. My little sister was excited about her present, so she played happily the whole day. The cat was curious about my brother's food, so it always walked behind my brother. My best friend was disappointed with his score, so he was not happy.",
    chi: '那隻貓跳進箱子裡，因為牠正躲在那裡。學生們跑出教室，因為教室裡發生了火災。太空船正繞著月球飛行，因為它需要拍照。火車正穿過隧道，因為它需要前往山的另一邊。我父母對我的成績感到很滿意，所以他們買了一隻狗給我。我妹妹對她的禮物感到很興奮，所以她整天都開心地玩耍。那隻貓對我哥哥的食物感到很好奇，所以牠總是跟在我哥哥後面走。我最好的朋友對他的分數感到很失望，所以他很不開心。',
    sentences: [
      {
        en: "The cat jumps into the box because it's hiding there.",
        zh: '那隻貓跳進箱子裡，因為牠正躲在那裡。（位移介系詞 into 必搭動態動詞 jumps）'
      },
      {
        en: 'The students run out of the classroom because there is a fire in the classroom.',
        zh: '學生們跑出教室，因為教室裡發生了火災。（複數主詞 students 配 run/are；classroom 連寫）'
      },
      {
        en: 'The spaceship is flying around the moon because it needs to take pictures.',
        zh: '太空船正繞著月球飛行，因為它需要拍照。（單數 spaceship 用 it 回指並配 needs）'
      },
      {
        en: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
        zh: '火車正穿過隧道，因為它需要前往山的另一邊。（雙 to＋the 結構：needs to go to the other side）'
      },
      {
        en: 'My parents were happy with my score, so they bought me a dog.',
        zh: '我父母對我的成績感到滿意，所以他們買了一隻狗給我。（複數 parents 配 were；bought 尾音 t）'
      },
      {
        en: 'My little sister was excited about her present, so she played happily the whole day.',
        zh: '我妹妹對她的禮物感到興奮，所以她整天都開心地玩耍。（單數 sister 配 was；動詞配副詞 happily）'
      },
      {
        en: "The cat was curious about my brother's food, so it always walked behind my brother.",
        zh: '那隻貓對我哥哥的食物感到好奇，所以牠總是跟在我哥哥後面走。（curious about；so 後補主詞 it）'
      },
      {
        en: 'My best friend was disappointed with his score, so he was not happy.',
        zh: '我最好的朋友對他的分數感到失望，所以他很不開心。（單數 friend 配 was；disappointed with）'
      }
    ],
    key_sentences: [
      {
        sentence: "The cat jumps into the box because it's hiding there.",
        point: 'Part B 動態動詞鐵律：into / out of / through 表移動方向，不可寫成靜態 is into，必須補動詞 jumps / runs / goes。'
      },
      {
        sentence: 'The train is going through the tunnel because it needs to go to the other side of the mountain.',
        point: 'Part B 雙 to 完整鏈：不定詞 needs to go 加上目的地介冠詞 to the other side，交卷前默念確認四字完整。'
      },
      {
        sentence: "The cat was curious about my brother's food, so it always walked behind my brother.",
        point: 'Part C 單數 was ＋ 固定介系詞：避免寫完 parents were 後慣性連錯三題 were；好奇搭配 curious about（非 of）。'
      },
      {
        sentence: 'My best friend was disappointed with his score, so he was not happy.',
        point: 'Part C 失望固定搭配：對成績或事物失望用 disappointed with（不可用 by 或 of），且前後單數主詞一致用 was。'
      }
    ]
  },
  {
    section_title: '【Week 14 真卷】Rex 65.5/70 紅筆五大失分盲點診斷（交卷 10 秒防呆）',
    eng: 'The cat jumps into the box instead of staying static. The students are running out, and the single spaceship needs it, not they. My little sister, the cat, and my best friend are all singular, so each one takes was. Always pair curious about and disappointed with, and spell bought and cast carefully. When turning card outlines into sentences, change fall to fell, write does not hurt for negation, and remember want you to come back.',
    chi: '貓跳進箱子而不是靜止不動。學生們是複數，而單數的太空船要配 it 而不是 they。我妹妹、那隻貓和我最好的朋友都是單數，所以每一題都該用 was。永遠記得搭配 curious about 與 disappointed with，並小心拼寫 bought 與 cast。把卡片提綱轉成句子時，要把 fall 改成 fell、否定補上 does not hurt，並牢記 want you to come back。',
    sentences: [
      {
        en: 'The cat jumps into the box instead of staying static.',
        zh: '【盲點 1：位移介系詞缺動作動詞】into / through / around 必須搭配動作動詞（jumps / runs / flies），不可直接用 is into。'
      },
      {
        en: 'The students are running out, and the single spaceship needs it, not they.',
        zh: '【盲點 2：主詞與代名詞單複數打架】複數 students 不配 is；單數 spaceship 用 it 回指並配 needs，不可寫 they needs。'
      },
      {
        en: 'My little sister, the cat, and my best friend are all singular, so each one takes was.',
        zh: '【盲點 3：Part C 慣性連錯三題 were】寫完第 1 題 parents were 後，第 2~4 題主詞全變回單數，必須切換回 was。'
      },
      {
        en: 'Always pair curious about and disappointed with, and spell bought and cast carefully.',
        zh: '【盲點 4：介系詞搭配與形近字拼寫】curious about（非 of）、disappointed with（非 by）；bought 勿漏 t（bough）、cast 石膏勿多 o（coast）。'
      },
      {
        en: 'When turning card outlines into sentences, change fall to fell, write does not hurt for negation, and remember want you to come back.',
        zh: '【盲點 5：提綱直譯陷阱】受傷經過要改過去式 fell / got；一般動詞否定 ankle not hurt 要補 does not；want you back 須補不定詞 to come。'
      }
    ],
    key_sentences: [
      {
        sentence: 'My little sister, the cat, and my best friend are all singular, so each one takes was.',
        point: '交卷前 10 秒主謂掃描：把每題主詞圈起來標 S（單）或 P（複），S 配 was/needs，P 配 were/are/need，立刻救回大半紅筆扣分！'
      },
      {
        sentence: 'When turning card outlines into sentences, change fall to fell, write does not hurt for negation, and remember want you to come back.',
        point: 'Write Right 提綱轉寫三關：一看時態（fall ➔ fell、get ➔ got）、二看否定助動詞（does not hurt）、三看補動詞（want + O. + to V）。'
      }
    ]
  }
];

module.exports = {
  passages,
  mistake_buster,
  quizzes
};
