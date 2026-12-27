/**
 * 岱崙美語 Tiger English Academy 3C Quiz — Week 16 (Page 33 & Page 34)
 * 實考成績：42 / 68 (61.8%，卷頂紅筆註記 61%，Batch Checked: Director 12/17 / Kenn 12/17)
 *   - Page 33：Part A 10/16 (Reading with Writing 6 U11&12 Spelling) + Part B 10/16 (Grammar 3 U16) = 20/32
 *   - Page 34：Part C 6/16 (Grammar 3 U17) + Part D 16/20 (Grammar 3 U18) = 22/36
 * 四層數位化對應原圖：IMG_4508.jpg (Page 33) & IMG_4509.jpg (Page 34)
 * 本模組為 1:1 完整原卷重寫與互動檢討（共 29 題：16 聽寫 + 13 手寫造句 + 16 關紅筆抓錯 + 2 篇示範精讀）
 */

const PART_A_TITLE = 'Part A: Reading with Writing 6 (Units 11 & 12) : Spelling';
const PART_A_INST = 'INSTRUCTIONS TO TEACHER: Test the students’ spelling for the 16 key words from these units. Listen and write out the words:';

const PART_B_TITLE = 'Part B: Grammar 3 (Unit 16) — Adjectives with Prepositions + because / so';
const PART_B_INST = 'Choose a preposition from the box below and write a sentence using the given subject and adjective. Your sentence must give a reason or purpose or result:';
const PART_B_BANK = ['by', 'at', 'about', 'in', 'with', 'of', 'for'];
const PART_B_FORM = '<subject> + <verb "to be"> + <adjective + preposition> + <object> + because / so ...';

const PART_C_TITLE = 'Part C: Grammar 3 (Unit 17) — Prepositions of Movement + Reason / Purpose';
const PART_C_INST = 'Choose a preposition from the box below and write a sentence using the given subject, noun reason / purpose and verb. Think about your verb tenses!';
const PART_C_BANK = ['into', 'out of', 'up', 'down', 'over', 'under', 'from', 'to', 'around', 'through'];
const PART_C_FORM = '<subject> + <verb + preposition> + <noun> + <reason / purpose>';

const PART_D_TITLE = 'Part D: Grammar 3 (Unit 18) — want / need / have to + because / so';
const PART_D_INST = 'Use the given words to write a sentence about a sensible topic of your choice. Your sentence must give a reason or purpose or result. Think about your verb tenses!';
const PART_D_FORM = '(... +) <given words> + ... + because / so ...';

const SPELLING_ITEMS = [
  {
    n: '01',
    num: 1,
    answer: 'Amazon jungle',
    ipa: '/ˈæməzɑn ˈdʒʌŋɡəl/',
    pos: '專有名詞片語 (Proper Noun Phrase)',
    chi: '亞馬遜叢林',
    breakdown: 'Amazon（專有名詞，首字 A 大寫）+ jungle（叢林，u 發短音 /ʌ/，結尾 -gle）',
    trick: 'Amazon 就是亞馬遜音譯；jungle 諧音「將狗」，探險時將狗狗帶進叢林！',
    scene: '巨大的河流蜿蜒流過翠綠濃密的南美洲熱帶雨林，樹冠上住著許多彩色金剛鸚鵡。',
    collocation: 'explore the Amazon jungle（探索亞馬遜叢林）',
    chant: 'Big A Amazon, deep green jungle!',
    compare: 'Amazon 字首 A 必大寫；結尾是 -gle（不是 -gal）。',
    context_eng: 'Many rare birds and monkeys live in the Amazon jungle.',
    masked_example: 'Many rare birds and monkeys live in the ________.',
    context_chi: '許多稀有的鳥類和猴子住在亞馬遜叢林裡。',
    masked_example_chi: '許多稀有的鳥類和猴子住在________裡。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "Amzon Jungal"（紅筆圈題號 ❌）— 漏了第二個 a，且把 -gle 拼成 -gal；注意專有名詞 Amazon 首字大寫、jungle 小寫。',
    trap: '漏寫母音 a（Amzon）與字尾 -gle 誤拼成 -gal（Jungal）。'
  },
  {
    n: '02',
    num: 2,
    answer: 'go to Mars',
    ipa: '/ɡoʊ tu mɑrz/',
    pos: '動詞片語 (Verb Phrase)',
    chi: '去火星',
    breakdown: 'go to（前往）+ Mars（火星，星球專有名詞首字 M 大寫，ar 發 /ɑr/）',
    trick: 'Mars 諧音「馬斯」，坐著馬斯克的太空火箭去火星！',
    scene: '身穿白色太空衣的太空人坐上火箭，飛向橘紅色的火星表面。',
    collocation: 'want to go to Mars（想去火星）',
    chant: 'Big M Mars, rocket to the stars!',
    compare: '星球名稱（Mars / Earth / Jupiter）前方不加 the，字首 M 必須大寫！',
    context_eng: 'Astronauts dream that one day people will go to Mars.',
    masked_example: 'Astronauts dream that one day people will ________.',
    context_chi: '太空人們夢想有一天人類能夠去火星。',
    masked_example_chi: '太空人們夢想有一天人類能夠________。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "go to Mars"（紅勾 ✓）— 大小寫與拼寫皆完全正確！',
    trap: '小心 Mars 字首必須大寫，且星球名稱前不要多加 the。'
  },
  {
    n: '03',
    num: 3,
    answer: 'Mount Everest',
    ipa: '/maʊnt ˈɛvərɪst/',
    pos: '專有名詞 (Proper Noun)',
    chi: '聖母峰（埃佛勒斯峰）',
    breakdown: 'Mount（山峰，常縮寫為 Mt.）+ Everest（埃佛勒斯，Ever + rest）',
    trick: 'Ever（永遠）+ rest（休息），爬上世界最高峰後想永遠休息！',
    scene: '高聳入雲、終年覆蓋白雪的世界第一高峰，登山客在山頂揮舞旗幟。',
    collocation: 'climb Mount Everest / Mt. Everest（攀登聖母峰）',
    chant: 'Mount with a capital M, Everest high above the clouds!',
    compare: '考卷接受完整拼法 Mount Everest 與縮寫 Mt. Everest（M 與 E 皆必大寫）。',
    context_eng: 'Climbers need warm jackets when they visit Mount Everest.',
    masked_example: 'Climbers need warm jackets when they visit ________.',
    context_chi: '登山客造訪聖母峰時需要穿保暖外套。',
    masked_example_chi: '登山客造訪________時需要穿保暖外套。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "Mount Everest"（紅勾 ✓）— 完整拼寫正確！補充：課本與 Spelling Bee 亦常見縮寫 Mt. Everest。',
    trap: '專有名詞 M 和 E 兩處都必須大寫；若寫縮寫 Mt. 別忘了加句點。'
  },
  {
    n: '04',
    num: 4,
    answer: 'exciting',
    ipa: '/ɪkˈsaɪtɪŋ/',
    pos: '形容詞 (Adjective)',
    chi: '令人興奮的；刺激的',
    breakdown: 'ex-（向外）+ cit（激起）+ -ing（去 e 加 -ing，c 遇 i 軟化發 /s/）',
    trick: 'ex-（出來）+ cit + -ing，心情激動到衝出來就是好刺激！',
    scene: '雲霄飛車從高處俯衝而下，全車遊客大聲尖叫歡呼，刺激極了！',
    collocation: 'an exciting trip / an exciting game（一場令人興奮的旅程／比賽）',
    chant: 'Drop the e, add I-N-G — this ride is so exciting!',
    compare: 'exciting（令人興奮的，修飾事物）vs. excited（感到興奮的，修飾人）。',
    context_eng: 'Going on a jungle adventure sounds really exciting.',
    masked_example: 'Going on a jungle adventure sounds really ________.',
    context_chi: '去叢林探險聽起來非常令人興奮。',
    masked_example_chi: '去叢林探險聽起來非常________。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "exciting"（紅勾 ✓）— 正確無誤！',
    trap: '別漏掉 x 後方的 c（e-x-c-i-t-i-n-g），且不要和修飾人的 excited 混淆。'
  },
  {
    n: '05',
    num: 5,
    answer: 'pyramid',
    ipa: '/ˈpɪrəmɪd/',
    pos: '名詞 (Noun)',
    chi: '金字塔',
    breakdown: 'py（y 發短音 /ɪ/）+ ra（/ə/）+ mid（/mɪd/）',
    trick: 'py 諧音「派」、ra 諧音「拉」、mid 諧音「迷的」，法老派人去拉石頭蓋迷人的金字塔！',
    scene: '金黃色的埃及沙漠中佇立著三座高大三角形石頭建築，駱駝從旁慢慢走過。',
    collocation: 'the Great Pyramid（大金字塔）',
    chant: 'P-Y-R-A-M-I-D, triangles in the desert sand!',
    compare: '第一個母音是 y（非 i），中間是 a（非 i），結尾是 d（無尾 e）。',
    context_eng: 'Tourists travel to Egypt to see the giant stone pyramid.',
    masked_example: 'Tourists travel to Egypt to see the giant stone ________.',
    context_chi: '遊客到埃及旅遊是為了看那座巨大的石頭金字塔。',
    masked_example_chi: '遊客到埃及旅遊是為了看那座巨大的石頭________。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "pirimide"（紅筆圈題號 ❌）— 第一母音誤寫 i（應 y）、中間誤寫 i（應 a）、字尾多了不發音的 e。',
    trap: '依發音硬拼寫成 pirimide；務必記住「Y-A-I」母音排列（pY-rA-mId，字尾無 e）。'
  },
  {
    n: '06',
    num: 6,
    answer: 'Antarctica',
    ipa: '/æntˈɑrktɪkə/',
    pos: '專有名詞 (Proper Noun)',
    chi: '南極洲',
    breakdown: 'Ant-（相反，對面）+ Arctic（北極，內含兩個 c）+ -a',
    trick: 'Ant-（對面）+ Arctic（北極）+ a = 北極的對面就是南極洲！',
    scene: '一望無際的白色冰原上，一群企鵝排排站著看藍色的冰山。',
    collocation: 'penguins in Antarctica（南極洲的企鵝）',
    chant: 'Ant-arc-ti-ca, one A at the start and two C’s inside!',
    compare: '字首只有一個 A（大寫），中間 arc-ti-ca 含有兩個 c，別漏第一個 c！',
    context_eng: 'It is freezing cold all year long in Antarctica.',
    masked_example: 'It is freezing cold all year long in ________.',
    context_chi: '南極洲一整年都非常寒冷結冰。',
    masked_example_chi: '________一整年都非常寒冷結冰。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "Aantartica"（紅筆圈題號 ❌）— 字首多寫了一個重複的 a。',
    trap: '字首多寫一個 a（Aantartica），或漏寫第一個靜弱音 c（Antartica）。'
  },
  {
    n: '07',
    num: 7,
    answer: 'culture',
    ipa: '/ˈkʌltʃər/',
    pos: '名詞 (Noun)',
    chi: '文化',
    breakdown: 'cul（/kʌl/）+ -ture（常見名詞字尾 /tʃər/）',
    trick: 'cul 諧音「靠」、ture 諧音「車」，靠這台古董車認識當地文化！',
    scene: '世界各地的人穿著傳統服飾、享用特色美食，慶祝自己獨特的節日傳統。',
    collocation: 'local culture（當地文化） / learn about a new culture（認識新文化）',
    chant: 'C-U-L plus T-U-R-E, just like picture and nature!',
    compare: '結尾 -ture 族家族：culture / picture / nature / future / adventure。',
    context_eng: 'Traveling abroad helps you learn about a different culture.',
    masked_example: 'Traveling abroad helps you learn about a different ________.',
    context_chi: '出國旅遊能幫助你了解不同的文化。',
    masked_example_chi: '出國旅遊能幫助你了解不同的________。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "cotra"（紅筆圈題號 ❌）— 尚未掌握 -ture 字尾發 /tʃər/ 的拼寫規則。',
    trap: '把 -ture 字尾聽成 tr-a 拼成 cotra；記得「picture / nature / culture」結尾都是 T-U-R-E！'
  },
  {
    n: '08',
    num: 8,
    answer: 'population',
    ipa: '/ˌpɑpjəˈleɪʃən/',
    pos: '名詞 (Noun)',
    chi: '人口；族群數量',
    breakdown: 'pop（人）+ u + la（長音 /eɪ/）+ -tion（固定名詞字尾 /ʃən/）',
    trick: 'pop（流行、人）+ u + la + tion，一個地方流行起來就會有很多人口！',
    scene: '繁華的大城市高樓林立，街道上擠滿了數百萬名通勤與逛街的居民。',
    collocation: 'a large population（龐大的人口）',
    chant: 'Pop-u-la-tion, T-I-O-N ends the nation!',
    compare: 'population（人口）常搭配動詞 has / grows；不可與 popular（受歡迎的）混淆。',
    context_eng: 'Tokyo is a huge city with a very large population.',
    masked_example: 'Tokyo is a huge city with a very large ________.',
    context_chi: '東京是一座擁有非常龐大人口的巨大城市。',
    masked_example_chi: '東京是一座擁有非常龐大________的巨大城市。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "population"（紅勾 ✓）— 完全正確！',
    trap: '小心中間母音順序 u-l-a，以及結尾是 -tion。'
  },
  {
    n: '09',
    num: 9,
    answer: 'currency',
    ipa: '/ˈkɜrənsi/',
    pos: '名詞 (Noun)',
    chi: '貨幣；流通的錢幣',
    breakdown: 'cur-（流動、跑）+ r + -ency（雙寫 rr，c 遇 y 軟化發 /s/）',
    trick: 'cur-（跑、流動）+ -rency，在市場到處跑來跑去流通的東西就是貨幣！',
    scene: '桌上擺著來自各國的紙鈔和硬幣：新台幣、美金、日圓和歐元。',
    collocation: 'foreign currency（外幣） / local currency（當地貨幣）',
    chant: 'C-U-double R-E-N-C-Y, money that flows around!',
    compare: '別拼成 carency！記住中間有 u 加上雙寫 rr（c-u-r-r-e-n-c-y）。',
    context_eng: 'You should exchange your money into the local currency before you travel.',
    masked_example: 'You should exchange your money into the local ________ before you travel.',
    context_chi: '旅遊前你應該把錢換成當地的貨幣。',
    masked_example_chi: '旅遊前你應該把錢換成當地的________。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "carency"（紅筆圈題號 ❌）— 第一母音 u 誤寫成 a，且漏了雙寫 rr。',
    trap: '容易受發音影響漏掉雙寫 r 並誤寫 a（carency）；口訣「CUR-R-EN-CY」。'
  },
  {
    n: '10',
    num: 10,
    answer: 'mountain range',
    ipa: '/ˈmaʊntən reɪndʒ/',
    pos: '名詞片語 (Noun Phrase)',
    chi: '山脈',
    breakdown: 'mountain（高山，-ain 弱讀 /ən/）+ range（範圍、排列，g 遇 e 發 /dʒ/）',
    trick: 'mountain（高山）連成一排 range（範圍），整排連綿的高山就是山脈！',
    scene: '遠方地平線上連綿起伏的一長排高大山峰，像巨龍的背脊一樣延伸到天邊。',
    collocation: 'a long mountain range（綿延的山脈）',
    chant: 'Mountain plus range, peaks all in a line!',
    compare: '單座山是 mountain，連成一排才叫 mountain range。',
    context_eng: 'The Andes is the longest mountain range in the world.',
    masked_example: 'The Andes is the longest ________ in the world.',
    context_chi: '安地斯山脈是世界上最長的山脈。',
    masked_example_chi: '安地斯________是世界上最長的________。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "mountain range"（通過 ✓）。',
    trap: '記得 mountain 裡有 ou 與 ai 雙母音組合，range 字尾有靜音 e。'
  },
  {
    n: '11',
    num: 11,
    answer: 'go kayaking',
    ipa: '/ɡoʊ ˈkaɪækɪŋ/',
    pos: '動詞片語 (Verb Phrase)',
    chi: '去划獨木舟',
    breakdown: 'go + kayaking（迴文字 kayak + -ing，不重複字尾 k）',
    trick: 'kayak（獨木舟）正著念、倒著念都一樣，就像小船兩頭尖尖的形狀！',
    scene: '戴著救生衣、手持雙頭船槳，在清澈的湖水上划著細長的獨木舟前進。',
    collocation: 'go kayaking on the lake（去湖上划獨木舟）',
    chant: 'K-A-Y-A-K reads the same both ways!',
    compare: 'go + V-ing 運動片語：go kayaking / go swimming / go rock climbing。',
    context_eng: 'In the summer, we love to go kayaking on the calm lake.',
    masked_example: 'In the summer, we love to ________ on the calm lake.',
    context_chi: '夏天時，我們喜歡去平靜的湖上划獨木舟。',
    masked_example_chi: '夏天時，我們喜歡去平靜的湖上________。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "go kayaking"（通過 ✓）。',
    trap: 'kayak 是迴文字，加 -ing 時不重複 k。'
  },
  {
    n: '12',
    num: 12,
    answer: 'glacier',
    ipa: '/ˈɡleɪʃər/',
    pos: '名詞 (Noun)',
    chi: '冰川；冰河',
    breakdown: 'gla（長音 /ɡleɪ/）+ -cier（c 發 /ʃ/，念 /ʃər/）',
    trick: 'gla（玻璃 glass，像冰一樣透明）+ cier 諧音「雪」，透明冰塊加雪就是冰川！',
    scene: '兩座高山山谷間緩慢移動的巨大冰河，閃著淡藍色的晶瑩光芒。',
    collocation: 'a giant glacier（巨大的冰川）',
    chant: 'G-L-A-C-I-E-R, a slow river of ice!',
    compare: '注意中間是 c-i-e-r（不是 s-h-e-r）。',
    context_eng: 'A huge glacier moves very slowly down the cold mountain valley.',
    masked_example: 'A huge ________ moves very slowly down the cold mountain valley.',
    context_chi: '一座巨大的冰川非常緩慢地沿著寒冷的山谷滑動。',
    masked_example_chi: '一座巨大的________非常緩慢地沿著寒冷的山谷滑動。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "glacier"（通過 ✓）。',
    trap: '記住 cier 的 c 發 /ʃ/，不要拼成 glasher。'
  },
  {
    n: '13',
    num: 13,
    answer: 'rock climbing',
    ipa: '/rɑk ˈklaɪmɪŋ/',
    pos: '名詞／動名詞片語 (Noun Phrase)',
    chi: '攀岩',
    breakdown: 'rock（岩石，字尾 ck）+ climbing（爬，內含靜音 b）',
    trick: 'rock（岩石）+ climbing（爬），抓著岩石往上爬就是攀岩！',
    scene: '繫好安全繩索，雙手抓住陡峭岩壁上的凸起點一步步向上攀登。',
    collocation: 'go rock climbing（去攀岩）',
    chant: 'Keep the silent B in climbing!',
    compare: 'climbing 裡面的 b 不發音，千萬不能漏寫成 climing！',
    context_eng: 'You must wear a helmet and harness when you try rock climbing.',
    masked_example: 'You must wear a helmet and harness when you try ________.',
    context_chi: '嘗試攀岩時你必須戴上安全帽並繫上安全吊帶。',
    masked_example_chi: '嘗試________時你必須戴上安全帽並繫上安全吊帶。',
    rexStatus: 'correct',
    rexNote: 'Rex 實戰紀錄：原寫 "rock climbing"（通過 ✓）。',
    trap: '靜音字母 b 不可省略（c-l-i-m-b-i-n-g）。'
  },
  {
    n: '14',
    num: 14,
    answer: 'the bottom of the ocean',
    ipa: '/ðə ˈbɑtəm ʌv ðə ˈoʊʃən/',
    pos: '名詞片語 (Noun Phrase)',
    chi: '海底',
    breakdown: 'the bottom（底部，雙寫 tt）+ of + the ocean（海洋，c 發 /ʃ/）',
    trick: 'bottom 雙寫 tt 像兩根柱子撐在最底下；ocean 的 c 發 /ʃ/！',
    scene: '潛水艇打開探照燈，照亮漆黑深海最底部的沙地與珊瑚礁。',
    collocation: 'at the bottom of the ocean（在海底）',
    chant: 'B-O-double T-O-M, NOT button on your shirt!',
    compare: '超級大陷阱：bottom（底部，o-tt-o-m）vs. button（按鈕／鈕扣，u-tt-o-n）！',
    context_eng: 'Deep-sea fish live in the dark water at the bottom of the ocean.',
    masked_example: 'Deep-sea fish live in the dark water at ________.',
    context_chi: '深海魚住在海底黑暗的水域裡。',
    masked_example_chi: '深海魚住在________黑暗的水域裡。',
    rexStatus: 'implicit_wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "the button of the ocean"（老師未圈出放過，但實際錯拼為 button 按鈕，正確應為 bottom 底部！）。',
    trap: '把 bottom（底部）誤拼成 button（按鈕）！兩個 o 加上字尾 m 才是底部（b-o-t-t-o-m）。'
  },
  {
    n: '15',
    num: 15,
    answer: 'national park',
    ipa: '/ˈnæʃənəl pɑrk/',
    pos: '名詞片語 (Noun Phrase)',
    chi: '國家公園',
    breakdown: 'nation（國家）+ -al（形容詞字尾）+ park（公園，ar 發 /ɑr/）',
    trick: 'nation（國家）加 -al 再加 park（公園）= 國家公園！',
    scene: '被政府保護的廣大森林與瀑布自然景觀區，遊客沿木棧道健行賞鳥。',
    collocation: 'visit a national park（造訪國家公園）',
    chant: 'Nation + al + park: T-I sounds like SH!',
    compare: 'national 中間發 /ʃ/ 的字母是 ti（不是 th），後面是 o-n-a-l。',
    context_eng: 'Yellowstone was the first national park in the world.',
    masked_example: 'Yellowstone was the first ________ in the world.',
    context_chi: '黃石公園是世界上第一座國家公園。',
    masked_example_chi: '黃石公園是世界上第一座________。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "nathinol park"（紅筆圈題號 ❌）— 把 ti 誤寫成 th，且 -onal 拼成 -inol。',
    trap: '受發音干擾將 -tional 拼成 -thinol；先寫對 nation（國家），再接 -al。'
  },
  {
    n: '16',
    num: 16,
    answer: 'determined',
    ipa: '/dɪˈtɜrmɪnd/',
    pos: '形容詞 (Adjective)',
    chi: '下定決心的；堅決的',
    breakdown: 'de-（向下）+ term（界線）+ -ined（字尾 e 不發音）',
    trick: 'de-（向下）+ term（界線）+ -ined，把目標界線釘下去就是下定決心！',
    scene: '小選手就算摔倒也不放棄，咬緊牙關再次站起衝向終點線。',
    collocation: 'be determined to win（下定決心贏得比賽）',
    chant: 'D-E + T-E-R + M-I-N-E-D — keep the quiet E!',
    compare: '開頭是 de-（非 di-），結尾是 -mined（e 不可漏寫！）。',
    context_eng: 'She was determined to finish the long race.',
    masked_example: 'She was ________ to finish the long race.',
    context_chi: '她下定決心要跑完這場長跑比賽。',
    masked_example_chi: '她________要跑完這場長跑比賽。',
    rexStatus: 'wrong',
    rexNote: 'Rex 實戰紀錄：原寫 "ditermind"（紅筆圈題號 ❌）— de- 誤寫為 di-，且字尾 -mined 漏了靜音 e。',
    trap: '弱音 de- 常被錯聽成 di-，字尾 -ed 前面別漏了 determine 的 e！'
  }
];

const spellingQuizzes = SPELLING_ITEMS.map((item) => ({
  id: `TEA_W16_A_${item.n}`,
  week: 'W16',
  page: 33,
  part: 'Part A',
  part_title: PART_A_TITLE,
  part_instructions: PART_A_INST,
  word_bank: '',
  sentence_form: '',
  tense_hint: '',
  type: 'spelling_listen',
  question: `【W16 歷史真卷·Reading with Writing 6 (Units 11 & 12) : Spelling】第 ${item.num} 題：請聽音並在紙上拼寫出單字`,
  answer: item.answer,
  ipa: item.ipa,
  target_pos: item.pos,
  target_chi: item.chi,
  masked_example: item.masked_example,
  masked_example_chi: item.masked_example_chi,
  difficulty: item.rexStatus === 'correct' ? '★★★☆☆' : '★★★★☆',
  vocab_card: {
    word: item.answer,
    ipa: item.ipa,
    pos: item.pos,
    chi: item.chi,
    breakdown: item.breakdown,
    trick: item.trick,
    scene: item.scene,
    collocation: item.collocation,
    context_eng: item.context_eng,
    context_chi: item.context_chi,
    chant: item.chant,
    compare: item.compare
  },
  explanation: {
    point: `W16 實卷 Part A 第 ${item.num} 題：${item.chi}（拼寫重點）`,
    examPurpose: '檢測 Reading with Writing 6 Units 11 & 12 核心探險與地理名詞拼寫精準度（含大小寫、雙寫子音與字尾規則）。',
    correctReason: `正確拼法為 ${item.answer}。${item.breakdown}。`,
    note: item.rexNote,
    trap: item.trap,
    commonTraps: [item.trap, item.compare],
    steps: [
      `步驟 1：聽音辨義 ➔ 中文意思「${item.chi}」。`,
      `步驟 2：拆解音節結構 ➔ ${item.breakdown}。`,
      `步驟 3：核對易錯陷阱 ➔ ${item.compare}`
    ],
    insight: `💡 記憶口訣：${item.chant}`
  }
}));

const rewriteQuizzes = [
  // =========================================================================
  // Part B: Grammar 3 (Unit 16) — Adjectives with Prepositions + because / so
  // =========================================================================
  {
    id: 'TEA_W16_B_01',
    week: 'W16',
    page: 33,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: PART_B_TITLE,
    part_instructions: PART_B_INST,
    word_bank: PART_B_BANK,
    sentence_form: PART_B_FORM,
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given cues [nice / you ...] and a preposition from the word bank (by / at / about / in / with / of / for) to write a complete sentence with a reason, purpose, or result (<subject> + <verb "to be"> + <adjective + preposition> + <object> + because / so ...).',
    answer: "It's nice of you to help me, so I will buy a gift for you.",
    options: [],
    trapCodes: ['ENG_PREP_COLLOCATION', 'ENG_CUE_OMISSION', 'ENG_CONJ_LOGIC'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U16_01', tier: 'L4-6', role: 'twist' },
    self_check: [
      '是否確實使用題幹指定形容詞 nice（不可擅自換成 kind）',
      '形容人的品格特質是否搭配介系詞 of（It’s nice of you，而非 at you）',
      '後半句為結果（「所以我買禮物給你」），是否使用 so 而非 because'
    ],
    explanation: {
      point: '固定句型 It is nice of + 人 ＋ 結果連接詞 so',
      examPurpose:
        '考查 Unit 16 核心句型「It is + 性格形容詞 (nice/kind) + of + 人」的固定介系詞 of，以及確實帶入題幹指定提示詞與正確因果連接詞 because / so 的能力。',
      correctReason:
        '評價一個人的行為「真好／很貼心」固定使用 It is nice of you（不可用 at you）；若後半句是「你人很好，『所以』我要買禮物給你」，必須使用表結果的連接詞 so。',
      note: 'Rex 實戰紀錄：原寫 "I can be kind at you, because you are good." 漏用指定字 nice 且誤配 at；老師紅筆重寫 "It\'s nice of you for being kind so I will buy a gift for you."（劃改 because → so）。',
      trap: '換掉題幹指定字 nice、把 of you 寫成 at you，以及把「結果」錯接成 because。',
      commonTraps: [
        '提示詞漏用陷阱：題幹要求 [nice / you ...]，寫成 I can be kind... 會直接因為沒用到 nice 被扣分！',
        '介系詞與因果雙重錯：nice/kind 誇獎「人」固定搭配 of（nice of you ✅ / at you ❌）；接「我會送禮物」是結果，要用 so！'
      ],
      steps: [
        '步驟 1：套用固定開頭 ➔ It’s nice of you（必須出現 nice 與 of）。',
        '步驟 2：補上具體好行為 ➔ to help me（或 for being kind）。',
        '步驟 3：串接結果子句 ➔ , so I will buy a gift for you。'
      ],
      insight: '💡 誇別人「人真好」永遠記住固定組合：It’s nice OF you（不是 at you）！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 It’s nice of you + so 結果句型槽',
        data: {
          slots: [
            { role: '1. 評價開頭', text: "It's nice of you", accent: 'warn' },
            { role: '2. 具體行為', text: 'to help me,', accent: 'pri' },
            { role: '3. 結果連接詞', text: 'so', accent: 'warn' },
            { role: '4. 結果子句', text: 'I will buy a gift for you.', accent: 'ok' }
          ]
        },
        caption: '📊 「nice of + 人」＋「so + 結果」＝ 滿分！'
      }
    },
    extensionStudy: {
      synonyms: ["It's very kind of you to...", "It's thoughtful of you to..."],
      grammarCompare: 'It’s nice of you（誇你這個人好）vs. be nice to someone（對某人態度親切）。',
      examVariations: "Past tense: It was nice of you to share your lunch with me, so I thanked you."
    }
  },
  {
    id: 'TEA_W16_B_02',
    week: 'W16',
    page: 33,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: PART_B_TITLE,
    part_instructions: PART_B_INST,
    word_bank: PART_B_BANK,
    sentence_form: PART_B_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given cues [sorry / breaking ...] and a preposition from the word bank (by / at / about / in / with / of / for) to write a complete sentence with a reason, purpose, or result (<subject> + <verb "to be"> + <adjective + preposition> + <object> + because / so ...).',
    answer: "I'm sorry about breaking your things, so I will buy a new one.",
    options: [],
    trapCodes: ['ENG_CONJ_LOGIC', 'ENG_PREP_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U16_02', tier: 'L4-6', role: 'foundation' },
    self_check: [
      'sorry 後方接動名詞 breaking 時，是否正確使用 about 或 for（sorry about/for breaking）',
      '後半句為補償結果「我會買一個新的」，是否使用連接詞 so 而非 because',
      '名詞 things 與代名詞 one 的語意是否清楚（或改為 your cup / a new one 更精準）'
    ],
    explanation: {
      point: 'sorry about/for + V-ing ＋ 補償結果連接詞 so',
      examPurpose:
        '測驗 sorry 搭配介系詞 about/for + V-ing 的用法，並辨析「原因 (because)」與「解決／結果 (so)」的邏輯方向。',
      correctReason:
        '表達對自己做錯的動作感到抱歉用 sorry about / for + V-ing（如 breaking your things）；後面寫補償行動「我會買新的」是道歉後的結果，必須用連接詞 so。',
      note: 'Rex 實戰紀錄：前半句 "I\'m sorry about breaking your things," 寫得很好！但原本接 because，老師紅筆劃改為 "so I will buy a new one."。',
      trap: '將道歉後的「補償行動」誤用原因連接詞 because 引導。',
      commonTraps: [
        'because / so 邏輯寫反：because 後面接「為什麼弄壞」（原因），so 後面接「接下來怎麼補償」（結果）！',
        '介系詞後接 V-ing：about / for 是介系詞，後面動作一定要加 -ing（breaking）。'
      ],
      steps: [
        '步驟 1：寫道歉核心 ➔ I’m sorry about breaking your things。',
        '步驟 2：判斷後句關係 ➔ 「我會買一個新的」是結果，選 so。',
        '步驟 3：檢查未來意願 ➔ , so I will buy a new one（或 new ones 對應複數 things）。'
      ],
      insight: '💡 口訣：「前面因、後面果 ➔ 用 SO！」「前面果、後面因 ➔ 用 BECAUSE！」',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ because（原因）vs. so（結果）一秒判斷',
        data: {
          headers: ['連接詞', '後面要接什麼？', '本題示範'],
          rows: [
            ['so ✅', '接下來做的「結果／補償」', "I'm sorry about breaking your things, so I will buy a new one."],
            ['because ✅', '發生事情的「原因／理由」', "I'm sorry about breaking your cup because I was careless."],
            ['because + 結果 ❌', '邏輯倒置！', "I'm sorry about breaking your things because I will buy a new one. ❌"]
          ]
        },
        caption: '📊 「買新的」是結果，不是弄壞東西的原因，一定要用 so！'
      }
    },
    extensionStudy: {
      synonyms: ["I apologize for breaking your...", "I feel bad about breaking..."],
      grammarCompare: 'sorry about + V-ing / N（為某事抱歉）與 sorry for + V-ing 皆正確。',
      examVariations: "Reason form: I'm sorry about breaking your glass because my hands were wet."
    }
  },
  {
    id: 'TEA_W16_B_03',
    week: 'W16',
    page: 33,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: PART_B_TITLE,
    part_instructions: PART_B_INST,
    word_bank: PART_B_BANK,
    sentence_form: PART_B_FORM,
    difficulty: '★★★★☆',
    difficulty_level: 5,
    question:
      'Use the given cues [astronomers / excellent] and a preposition from the word bank (by / at / about / in / with / of / for) to write a complete sentence with a reason, purpose, or result (<subject> + <verb "to be"> + <adjective + preposition> + <object> + because / so ...).',
    answer: 'Astronomers are excellent at studying space because they practice every day.',
    options: [],
    trapCodes: ['ENG_ARTICLE_ERROR', 'ENG_SVA_PLURAL_SUBJECT', 'ENG_PREP_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U16_03', tier: 'L4-6', role: 'challenge' },
    self_check: [
      '複數名詞 astronomers 前方是否絕不加不定冠詞 An',
      '複數主詞對應的 be 動詞是否拼寫為 are（絕不可拼成 ares）',
      '「擅長／精通某事」是否固定搭配 excellent at + V-ing'
    ],
    explanation: {
      point: '複數名詞禁加 An ＋ be 動詞 are（非 ares）＋ excellent at + V-ing',
      examPurpose:
        '綜合測驗三大基礎基本功：複數泛指名詞不加不定冠詞 An、be 動詞無 ares 形態、以及 excellent / good 固定搭配介系詞 at + 動名詞。',
      correctReason:
        'astronomers 是複數名詞，前面不能加單數冠詞 An；be 動詞複數形態固定為 are（永遠不加 -s 變成 ares）；表示「非常擅長」固定搭配 excellent at + V-ing。',
      note: 'Rex 實戰紀錄：原寫 "An astronomers ares excellent with ..."，老師紅筆劃掉 An 與 ares，重寫訂正為 "Astronomers are excellent at ... because they practice every day."。',
      trap: '同時犯「An + 複數 -s」、「are 多加 s 變 ares」、「excellent 誤搭 with」三項錯！',
      commonTraps: [
        '冠詞撞車陷阱：a / an 只能配「單數」名詞！看到字尾 -s（astronomers）就絕對禁止寫 An！',
        'be 動詞拼寫陷阱：世界上沒有 "ares" 這個字！複數永遠是 are。',
        '能力形容詞介系詞：good at / bad at / excellent at，後面動作記得加 -ing！'
      ],
      steps: [
        '步驟 1：去除錯誤冠詞 ➔ Astronomers（複數泛指不加 An）。',
        '步驟 2：核對 be 動詞與搭配詞 ➔ are excellent at（絕非 ares / with）。',
        '步驟 3：補上動名詞受詞與原因 ➔ studying space because they practice every day。'
      ],
      insight: '💡 三秒抓錯口訣：複數不加 An、are 沒有 s、擅長一律配 AT！',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ Astronomers 三連錯紅綠燈修正表',
        data: {
          headers: ['部位', '考場錯寫 ❌', '滿分正確 ✅', '鐵律'],
          rows: [
            ['主詞冠詞', 'An astronomers', 'Astronomers', '複數 -s 前絕不可加 a / an'],
            ['be 動詞', 'ares', 'are', 'be 動詞複數永遠無 -s'],
            ['介系詞', 'excellent with', 'excellent at + V-ing', '擅長能力類固定搭配 at']
          ]
        },
        caption: '📊 寫完這句掃描這三格，立刻救回 3 分！'
      }
    },
    extensionStudy: {
      synonyms: ['be great at studying space', 'be skilled at observing stars'],
      grammarCompare: 'good at / bad at / excellent at + V-ing（表現能力）；with 用於情緒對象（happy with）。',
      examVariations: 'Singular form: An astronomer is excellent at studying stars because he uses a telescope.'
    }
  },
  {
    id: 'TEA_W16_B_04',
    week: 'W16',
    page: 33,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part B',
    part_title: PART_B_TITLE,
    part_instructions: PART_B_INST,
    word_bank: PART_B_BANK,
    sentence_form: PART_B_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given cues [astronaut / worried] and a preposition from the word bank (by / at / about / in / with / of / for) to write a complete sentence with a reason, purpose, or result (<subject> + <verb "to be"> + <adjective + preposition> + <object> + because / so ...).',
    answer: 'The astronaut is worried about the space trip because it is his first trip.',
    options: [],
    trapCodes: ['ENG_PREP_COLLOCATION', 'ENG_SPELLING_PHONICS', 'ENG_MISSING_CLAUSE'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U16_04', tier: 'L4-6', role: 'foundation' },
    self_check: [
      'worried 拼寫是否保留字母 i（w-o-r-r-i-e-d，不可漏成 worred）',
      '「對……感到擔心」是否固定搭配 worried about（非 by）',
      '句子後半是否補上完整的 because / so 原因或結果子句'
    ],
    explanation: {
      point: '情緒搭配 worried about ＋ worried 拼寫 ＋ 必寫原因子句 because',
      examPurpose:
        '檢查 Unit 16 核心搭配 worried about、形容詞變化拼字（worry → worried）以及確實寫出題幹要求的 reason / purpose / result 子句。',
      correctReason:
        '「對某事感到擔心」固定搭配 worried about（非 by）；worry 字尾 y 改 i 加 -ed 拼成 worried；單數 astronaut 用代名詞 his/her 回指，並補完 because it is his first trip。',
      note: 'Rex 實戰紀錄：原寫 "An astronaut is worred by their rocket." — 漏寫 worried 的 i、誤搭 by 且忘記寫 because/so 子句。老師紅筆訂正整句："The astronaut is worried about the space trip because it is his first trip."。',
      trap: '漏寫 because 子句直接句點、worried 漏拼 i、以及誤用介系詞 by。',
      commonTraps: [
        '拼寫小失誤：worry 去 y 變 ied = worried（千萬別寫成 worred！）。',
        '忘記大題核心規定：題目寫 "must give a reason or purpose or result"，沒有 because / so 一定重扣分！'
      ],
      steps: [
        '步驟 1：寫出主詞與情緒搭配 ➔ The astronaut is worried about the space trip。',
        '步驟 2：檢查 worried 拼法 ➔ w-o-r-r-I-e-d（確認 i 在裡面）。',
        '步驟 3：補齊原因子句 ➔ because it is his first trip。'
      ],
      insight: '💡 「擔心＝worried ABOUT」＋「記得補 because 理由」＋「w-o-r-r-I-e-d 有 i」！',
      visualBlock: {
        kind: 'prep_ladder',
        title: '🧭 情緒形容詞搭配介系詞 ABOUT 家族',
        data: {
          levels: [
            { prep: 'about', scope: '擔心／興奮／好奇（即將或未知的事）', examples: ['worried about', 'excited about', 'curious about'], highlight: true },
            { prep: 'at', scope: '能力強弱（擅長／不擅長）', examples: ['good at', 'excellent at', 'bad at'] },
            { prep: 'by / with', scope: '驚訝(by) / 滿意失望(with)', examples: ['surprised by', 'happy with', 'disappointed with'] }
          ]
        },
        caption: '📊 看到 worried 就條件反射接 about！'
      }
    },
    extensionStudy: {
      synonyms: ['anxious about', 'nervous about'],
      grammarCompare: 'worried about + 名詞 / V-ing（擔心某件事發生）。',
      examVariations: 'Result form: The astronaut is worried about the rocket, so he checks it carefully.'
    }
  },

  // =========================================================================
  // Part C: Grammar 3 (Unit 17) — Prepositions of Movement + Reason / Purpose
  // =========================================================================
  {
    id: 'TEA_W16_C_01',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: PART_C_TITLE,
    part_instructions: PART_C_INST,
    word_bank: PART_C_BANK,
    sentence_form: PART_C_FORM,
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given cues [cars / bridge / river / drive], choose a preposition of movement from the word bank, and write a complete sentence (<subject> + <verb + preposition> + <noun> + <reason / purpose>). Think about your verb tenses!',
    answer: 'The cars drive over the bridge because they want to cross the river.',
    options: [],
    trapCodes: ['ENG_LOGIC_REPETITION', 'ENG_MISSING_PURPOSE'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U17_01', tier: 'L4-6', role: 'foundation' },
    self_check: [
      '「從橋上方開過去」是否正確使用動態位移介系詞 over（drive over the bridge）',
      '複數主詞 The cars 後方動詞是否為原形 drive 且代名詞回指 they',
      '原因目的子句是否避免重複「drive over」，清楚說出 want to cross the river'
    ],
    explanation: {
      point: '跨越橋梁 drive over the bridge ＋ 完整表達目的 want to cross the river',
      examPurpose:
        '考查 Unit 17 跨越表面／障礙物介系詞 over 的用法，並檢驗學生能否將題幹提示詞 [cars / bridge / river / drive] 整合成不重複且具明確目的的長句。',
      correctReason:
        '車子從橋的上方行駛過去使用 drive over the bridge；後句說明行駛原因是為了「橫越河流」，寫成 because they want to cross the river（不能重複寫 because they drive over the river）。',
      note: 'Rex 實戰紀錄：原寫 "The cars drive over the bridge, because they drive over the river." — 後半句重複沒有寫出過河目的；老師紅筆改寫 "He drives over the bridge because he wants to cross the river."。',
      trap: '兩半句動詞重複循環（drive over ... because ... drive over），沒有表達真正的目的或原因。',
      commonTraps: [
        '邏輯跳針陷阱：問「為什麼開車過橋？」答「因為開車過河」語意重複；改用「want to cross the river（想要越過河流）」才是完美目的句！',
        '代名詞對齊：主詞寫複數 The cars，後句就用 they want；若寫單數 He，才用 drives 與 wants。'
      ],
      steps: [
        '步驟 1：寫出過橋動作 ➔ The cars drive over the bridge。',
        '步驟 2：核對單複數代名詞 ➔ cars → they。',
        '步驟 3：補齊真正過河目的 ➔ because they want to cross the river。'
      ],
      insight: '💡 「over the bridge（越過橋）」＋「to cross the river（為了過河）」，把兩個詞功能分開寫就不跳針！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 Part C 過橋過河四格造句槽',
        data: {
          slots: [
            { role: '1. 主詞', text: 'The cars', accent: 'pri' },
            { role: '2. 動態動詞 + 介系詞', text: 'drive over', accent: 'warn' },
            { role: '3. 橋梁名詞', text: 'the bridge', accent: 'pri' },
            { role: '4. 過河目的子句', text: 'because they want to cross the river.', accent: 'ok' }
          ]
        },
        caption: '📊 檢查 cars ↔ they ↔ want，單複數一致且邏輯清晰！'
      }
    },
    extensionStudy: {
      synonyms: ['go across the bridge', 'pass over the bridge'],
      grammarCompare: 'over（從上方越過，如 bridge）vs. through（從內部穿過，如 tunnel）。',
      examVariations: 'Past tense: The cars drove over the bridge because they needed to cross the river.'
    }
  },
  {
    id: 'TEA_W16_C_02',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: PART_C_TITLE,
    part_instructions: PART_C_INST,
    word_bank: PART_C_BANK,
    sentence_form: PART_C_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given cues [frog / pond / get away / jump], choose a preposition of movement from the word bank, and write a complete sentence (<subject> + <verb + preposition> + <noun> + <reason / purpose>). Think about your verb tenses!',
    answer: 'The frog jumps out of the pond because it wants to get away.',
    options: [],
    trapCodes: ['ENG_CUE_OMISSION', 'ENG_SVA_THIRD_SINGULAR'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U17_02', tier: 'L4-6', role: 'foundation' },
    self_check: [
      '單數主詞 The frog 是否搭配三單動詞 jumps（或過去式 jumped）',
      '「跳出池塘」是否使用位移介系詞 out of the pond',
      '是否確實放進題幹指定片語 get away（不可自己改寫成 jump more）'
    ],
    explanation: {
      point: '完整代入提示詞 get away ＋ 位移片語 jumps out of the pond',
      examPurpose:
        '檢查學生是否養成「寫完勾掉題幹每個提示詞」的審題習慣，並正確搭配 out of（從裡面到外面）。',
      correctReason:
        '從池塘裡面跳出來用 jumps out of the pond；題幹明確給出目的片語 get away（逃走／離開），必須原封不動放進原因子句 because it wants to get away。',
      note: 'Rex 實戰紀錄：前半句 "The frog jumps out of the pond" 寫得超正確！但後半句忘了用指定字 get away 而寫成 "because it wants to jump more."，老師紅筆劃改為 "because it wants to get away."。',
      trap: '寫作時憑自由發揮漏掉題幹括號內指定片語 get away。',
      commonTraps: [
        '漏用提示詞大扣分：寫完句子馬上回頭數括號 [frog / pond / get away / jump] 四個提示，缺一個就立刻補上！',
        '單數代名詞：青蛙一隻用 it，後面動詞加 -s（wants to get away）。'
      ],
      steps: [
        '步驟 1：寫出逃離池塘動作 ➔ The frog jumps out of the pond。',
        '步驟 2：核對未使用的提示詞 ➔ 還剩 [get away]！',
        '步驟 3：塞進目的子句 ➔ because it wants to get away。'
      ],
      insight: '💡 交卷必做動作：把括號裡的每個字 [frog / pond / get away / jump] 用鉛筆一個個打勾！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 題幹提示詞打勾核對槽',
        data: {
          slots: [
            { role: '✓ frog', text: 'The frog', accent: 'pri' },
            { role: '✓ jump + out of', text: 'jumps out of', accent: 'ok' },
            { role: '✓ pond', text: 'the pond', accent: 'pri' },
            { role: '✓ get away', text: 'because it wants to get away.', accent: 'warn' }
          ]
        },
        caption: '📊 4 個提示詞全部進場，1 分都不白白送掉！'
      }
    },
    extensionStudy: {
      synonyms: ['run away', 'escape from danger'],
      grammarCompare: 'jump into the pond（跳進池塘）↔ jump out of the pond（跳出池塘）。',
      examVariations: 'Past tense: The frog jumped out of the pond because it wanted to get away from a snake.'
    }
  },
  {
    id: 'TEA_W16_C_03',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: PART_C_TITLE,
    part_instructions: PART_C_INST,
    word_bank: PART_C_BANK,
    sentence_form: PART_C_FORM,
    difficulty: '★★★★☆',
    difficulty_level: 5,
    question:
      'Use the given cues [bird / open door / escape / fly], choose a preposition of movement from the word bank, and write a complete sentence (<subject> + <verb + preposition> + <noun> + <reason / purpose>). Think about your verb tenses!',
    answer: 'The bird flew out of the open door because it wanted to escape.',
    options: [],
    trapCodes: ['ENG_SVA_THIRD_SINGULAR', 'ENG_TENSE_MISMATCH', 'ENG_CUE_OMISSION'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U17_03', tier: 'L7-10', role: 'twist' },
    self_check: [
      '單數主詞 The bird 動詞是否為三單 flies 或過去式 flew（絕不可寫原形 fly）',
      '是否完整使用題幹指定名詞片語 the open door 與動詞 escape',
      '整句時態是否前後一致（flew ... wanted，或 flies ... wants）'
    ],
    explanation: {
      point: '不規則過去式 fly → flew ＋ 時態前後一致 ＋ 提示詞 open door / escape',
      examPurpose:
        '同時測驗第三人稱單數動詞變化（或過去式 flew）、出門介系詞 out of / through，以及把 [open door] 與 [escape] 全部織入句子的能力。',
      correctReason:
        'The bird 為單數主詞，絕不可配原形 fly！若寫過去事件用 flew（fly 的不規則過去式），後面也同步用過去式 wanted to escape；若寫現在習慣則用 flies ... wants to escape。',
      note: 'Rex 實戰紀錄：原寫 "The bird fly out of the house, because I open the door." — 漏變動詞 fly、沒用 escape、把 open door 拆到後句；老師紅筆改寫 "The bird flew out of the open door because it wants to escape."。',
      trap: '單數主詞配原形 fly（漏 -s 也忘轉過去式 flew），以及漏寫指定提示詞 escape。',
      commonTraps: [
        '動詞三態必背：fly ➔ flew（過去式）➔ flown；現在單數第三人稱則是 flies！絕不會出現 The bird fly！',
        '提示詞整合：把 [open door] 放成受詞 the open door，把 [escape] 放進目的子句 to escape。'
      ],
      steps: [
        '步驟 1：選對時態動詞 ➔ The bird flew（或 flies）。',
        '步驟 2：接上位移片語與提示名詞 ➔ out of the open door。',
        '步驟 3：補上逃脫目的並對齊時態 ➔ because it wanted to escape（flew 配 wanted；flies 配 wants）。'
      ],
      insight: '💡 主詞 The bird 是「單數 1 隻」，動詞絕對不能裸奔寫 fly！過去用 FLEW，現在用 FLIES！',
      visualBlock: {
        kind: 'timeline',
        title: '⏱️ fly / flew 時態一致鎖鏈',
        data: {
          events: [
            { time: '現在式 (習慣)', label: 'The bird flies ... wants to escape.' },
            { time: '過去式 (剛發生)', label: 'The bird flew ... wanted to escape.', highlight: true }
          ],
          rule: '前後兩個動詞必須在同一條時間線上！絕不能寫 The bird fly ❌'
        },
        caption: '📊 選過去式就全部過去式（flew + wanted），最不容易被扣分！'
      }
    },
    extensionStudy: {
      synonyms: ['flew away through the open door', 'wanted to break free'],
      grammarCompare: 'open 當形容詞放在名詞前：the open door（開著的門）。',
      examVariations: 'Present form: The bird flies out of the open door because it wants to escape.'
    }
  },
  {
    id: 'TEA_W16_C_04',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part C',
    part_title: PART_C_TITLE,
    part_instructions: PART_C_INST,
    word_bank: PART_C_BANK,
    sentence_form: PART_C_FORM,
    difficulty: '★★★★★',
    difficulty_level: 5,
    question:
      'Use the given cues [grandma / car / back home / turn], choose a preposition of movement from the word bank, and write a complete sentence (<subject> + <verb + preposition> + <noun> + <reason / purpose>). Think about your verb tenses!',
    answer: 'My grandma turned her car around because she wanted to get back home.',
    options: [],
    trapCodes: ['ENG_TENSE_CONSISTENCY', 'ENG_SVA_THIRD_SINGULAR', 'ENG_CUE_OMISSION'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U17_04', tier: 'L7-10', role: 'challenge' },
    self_check: [
      '單數主詞 My grandma 與 she 是否正確加上 -s 或統一轉為過去式（turned / drove / wanted）',
      '語意邏輯是否通順（避免「從她家轉回她家」的矛盾句）',
      '是否完整使用 grandma / car / back home / turn 與位移介系詞 around / to'
    ],
    explanation: {
      point: '迴轉片語 turn ... around ＋ 過去式一致（turned / wanted）＋ 邏輯通順',
      examPurpose:
        '綜合考驗位移介系詞 around / to、單數動詞變化（turned / turns）與跨子句邏輯完整性。',
      correctReason:
        '「把車迴轉」搭配 around（turned her car around，或 turned to the right）；後句說「因為她想回家」用 because she wanted to get back home，前後一致使用過去式且完全用齊四個提示詞。',
      note: 'Rex 實戰紀錄：原寫 "My grandma turn back home from her home, because she drive a car." — 兩處單數動詞漏 -s 且「從她家回她家」語意打架；老師紅筆重寫 "My grandma turned to the right because she has to get back home."。',
      trap: '兩次第三人稱單數（grandma turn / she drive）全漏 -s 或未轉過去式，且前後地點自相矛盾。',
      commonTraps: [
        '邏輯矛盾陷阱：不能寫「從家裡轉回她家 (back home from her home)」！迴轉開車目的是要「回家 (get back home)」。',
        '單數主詞警報：My grandma / she 都是單數第三人稱，動詞絕對不能寫原形 turn 或 drive！'
      ],
      steps: [
        '步驟 1：寫迴轉開車動作 ➔ My grandma turned her car around（含 turn, car, around）。',
        '步驟 2：核對後句代名詞 ➔ grandma → she。',
        '步驟 3：對齊過去式寫目的 ➔ because she wanted to get back home（含 back home）。'
      ],
      insight: '💡 把車迴轉回家 ＝「turned her car around」＋「wanted to get back home」，語意超自然又滿分！',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ 奶奶開車回家句型修整表',
        data: {
          headers: ['檢查點', '考場錯寫 ❌', '滿分正確 ✅'],
          rows: [
            ['單數主詞動詞', 'My grandma turn / she drive', 'My grandma turned / she wanted'],
            ['移動介系詞', 'back home from her home（矛盾）', 'turned her car around / turned to the right'],
            ['原因目的', 'because she drive a car', 'because she wanted to get back home']
          ]
        },
        caption: '📊 寫完先念一遍中文意思，馬上抓出「從家裡回家」的邏輯bug！'
      }
    },
    extensionStudy: {
      synonyms: ['made a U-turn', 'head back home'],
      grammarCompare: 'turn around（迴轉掉頭）vs. turn right / left（右轉／左轉）。',
      examVariations: 'Teacher example: My grandma turned to the right because she had to get back home.'
    }
  },

  // =========================================================================
  // Part D: Grammar 3 (Unit 18) — want / need / have to + because / so
  // =========================================================================
  {
    id: 'TEA_W16_D_01',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part D',
    part_title: PART_D_TITLE,
    part_instructions: PART_D_INST,
    word_bank: '',
    sentence_form: PART_D_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given words [I / had to] to write a sensible sentence that gives a reason, purpose, or result ((... +) <given words> + ... + because / so ...). Think about your verb tenses!',
    answer: 'I had to do my homework because my teacher told me to do that.',
    options: [],
    trapCodes: ['ENG_TENSE_MISMATCH', 'ENG_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U18_01', tier: 'L4-6', role: 'foundation' },
    self_check: [
      '前句為過去式 had to，後句 because 子句中的動詞是否同步轉為過去式 told（非 tell）',
      '「做功課」是否使用道地搭配詞 do my homework（而非 write homework）',
      '一句中是否避免同時堆疊 so 與 because 造成結構冗長'
    ],
    explanation: {
      point: '過去式一致（had to ... told）＋ do my homework 固定搭配',
      examPurpose:
        '測驗 Unit 18 核心句型「had to + 原形動詞」與原因子句的過去式一致性，以及常見動詞搭配詞 do homework。',
      correctReason:
        '前半句使用過去式 had to 表達「當時必須」，後半句原因「因為老師叫我做」必須維持過去式 told（tell 的不規則過去式）；「做／寫功課」英文固定用 do homework，不使用 write homework。',
      note: 'Rex 實戰紀錄：原寫 "I go to school everyday, so I had to write homework everyday, because my teacher tell me to do that." — 老師紅筆精簡訂正為 "I had to do my homework because my teacher told me to do that."。',
      trap: '前句用過去式 had to，後句卻漏轉 tell → told，且誤用中式搭配 write homework。',
      commonTraps: [
        '中式直譯搭配錯誤：「寫作業／做功課」固定說 DO homework（絕對不是 write homework）。',
        '過去式忘記同步：前面寫 had to（過去），後面「老師告訴我」就必須寫 told（tell → told）！'
      ],
      steps: [
        '步驟 1：用過去式寫核心動作 ➔ I had to do my homework。',
        '步驟 2：選單一連接詞 ➔ because（不要在同一句又塞 so 又塞 because）。',
        '步驟 3：同步轉過去式寫原因 ➔ my teacher told me to do that。'
      ],
      insight: '💡 had to ➔ 配 TOLD！功課一律配 DO（do my homework）！',
      visualBlock: {
        kind: 'timeline',
        title: '⏱️ Unit 18 過去義務鎖鏈（had to → told）',
        data: {
          events: [
            { time: '原因發生', label: 'my teacher told me (tell → told)', highlight: true },
            { time: '我必須做', label: 'I had to do my homework', highlight: true }
          ],
          rule: '主句是 had to（過去），原因子句動詞也要轉過去式 told！'
        },
        caption: '📊 一句裡只留一個「因為 (because)」，句子俐落又高分！'
      }
    },
    extensionStudy: {
      synonyms: ['finished my homework', 'was told to do my homework'],
      grammarCompare: 'have to / has to（現在必須）→ had to（過去必須），後面一律接原形動詞 V。',
      examVariations: 'Result form: My teacher told me to do my homework, so I had to stay home.'
    }
  },
  {
    id: 'TEA_W16_D_02',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part D',
    part_title: PART_D_TITLE,
    part_instructions: PART_D_INST,
    word_bank: '',
    sentence_form: PART_D_FORM,
    difficulty: '★★★★☆',
    difficulty_level: 4,
    question:
      'Use the given words [mom / needed to] to write a sensible sentence that gives a reason, purpose, or result ((... +) <given words> + ... + because / so ...). Think about your verb tenses!',
    answer: 'My mom needed to do a lot of work yesterday because she had a big project.',
    options: [],
    trapCodes: ['ENG_UNCOUNTABLE_SVA', 'ENG_TENSE_CONSISTENCY'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U18_02', tier: 'L4-6', role: 'twist' },
    self_check: [
      '不可數名詞 work 前方是否使用 a lot of 或 much（絕不可寫 many work）',
      '主句為過去式 needed to + 原形動詞 do，時間副詞搭配 yesterday',
      '原因子句是否使用過去式 had 並避免無意義重複「a lot of work」兩次'
    ],
    explanation: {
      point: '不可數名詞 work 禁配 many（用 a lot of work / much work）＋ 過去式 needed to',
      examPurpose:
        '檢查學生對「needed to + 原形動詞」的過去式結構與不可數名詞 work 的正確量詞搭配。',
      correctReason:
        'work 是不可數名詞，只能用 a lot of work / much work，絕對不能寫 many work ❌！整句搭配時間詞 yesterday，主句 needed to do 與原因子句 had 皆保持過去式。',
      note: 'Rex 實戰紀錄：卷面原句與紅筆多處疊改，曾誤寫 "many work"，修正後為 "a lot of work yesterday because she had a lot of work."（建議後句換成具體原因如 she had a big project 避免重複）。',
      trap: '將不可數名詞 work 誤搭複數可數修飾詞 many（many work ❌）。',
      commonTraps: [
        '可數 vs 不可數陷阱：many 只配「可數複數」（many jobs / many books）；work 與 homework 都是不可數，要用 a lot of 或 much！',
        'needed to 後面要接「原形動詞」do，不可寫 needed to did。'
      ],
      steps: [
        '步驟 1：寫出主詞與過去式需要 ➔ My mom needed to do。',
        '步驟 2：選對不可數修飾詞 ➔ a lot of work yesterday（絕不用 many）。',
        '步驟 3：補上不重複的過去式原因 ➔ because she had a big project。'
      ],
      insight: '💡 work / homework / water 都不可數，一律搭「a lot of」或「much」，禁用 MANY！',
      visualBlock: {
        kind: 'compare_table',
        title: '⚖️ work 不可數修飾詞紅綠燈表',
        data: {
          headers: ['用法', '是否正確', '說明'],
          rows: [
            ['many work', '❌ 錯誤', 'many 只能接可數複數名詞'],
            ['a lot of work', '✅ 正確', 'a lot of 可數／不可數通吃，最安全！'],
            ['much work / too much work', '✅ 正確', 'much 專門搭配不可數名詞']
          ]
        },
        caption: '📊 記住「a lot of」最安全，never write many work！'
      }
    },
    extensionStudy: {
      synonyms: ['had to finish a lot of tasks', 'needed to work overtime'],
      grammarCompare: 'work（工作，不可數）vs. job（一份工作，可數，many jobs ✅）。',
      examVariations: 'Result form: My mom had a big meeting today, so she needed to work late yesterday.'
    }
  },
  {
    id: 'TEA_W16_D_03',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part D',
    part_title: PART_D_TITLE,
    part_instructions: PART_D_INST,
    word_bank: '',
    sentence_form: PART_D_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given words [children / not / want to] to write a sensible sentence that gives a reason, purpose, or result ((... +) <given words> + ... + because / so ...). Think about your verb tenses!',
    answer: "The children don't want to do their homework because they have too much homework.",
    options: [],
    trapCodes: ['ENG_COLLOCATION', 'ENG_UNCOUNTABLE_SVA'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U18_03', tier: 'L4-6', role: 'foundation' },
    self_check: [
      '複數主詞 The children 否定是否使用 don’t want to（非 doesn’t）',
      '「做功課」是否使用 do their homework（而非 write their homework）',
      '不可數名詞 homework 是否使用 too much homework（而非 too many）'
    ],
    explanation: {
      point: '不規則複數 children + don’t want to + do homework + too much homework',
      examPurpose:
        '測驗不規則複數主詞 children 的否定助動詞選擇（don’t）、動詞搭配 do homework，以及不可數修飾詞 too much 的掌握度。',
      correctReason:
        'children 是 child 的複數形（雖無字尾 -s 但代表多人），現在式否定必須用 don’t want to；功課固定搭動詞 do，不可數數量用 too much homework。',
      note: 'Rex 實戰紀錄：原寫 "The children don\'t want to write their homework, because they have too much homework." — don\'t 與 too much 寫得非常棒！老師紅筆僅將 write 劃改為 do。',
      trap: '中式直譯誤寫 write their homework（應為 do their homework）。',
      commonTraps: [
        '固定搭配詞：write a story / write a letter，但功課一定是 DO homework！',
        '不規則複數陷阱：children 沒有 s 卻是「複數」，一定要配 don’t / have（不可配 doesn’t / has）。'
      ],
      steps: [
        '步驟 1：寫複數否定句型 ➔ The children don’t want to。',
        '步驟 2：換用正確搭配詞 ➔ do their homework。',
        '步驟 3：接上不可數原因 ➔ because they have too much homework。'
      ],
      insight: '💡 Rex 已經抓對 children → don’t 和 too much homework 了！只要把 write 換成 DO 就 100% 滿分！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 children 否定句＋搭配詞槽',
        data: {
          slots: [
            { role: '1. 不規則複數主詞', text: 'The children', accent: 'pri' },
            { role: '2. 複數否定', text: "don't want to", accent: 'ok' },
            { role: '3. 正確搭配詞', text: 'do their homework', accent: 'warn' },
            { role: '4. 不可數原因', text: 'because they have too much homework.', accent: 'ok' }
          ]
        },
        caption: '📊 write homework ❌ ➔ do homework ✅！'
      }
    },
    extensionStudy: {
      synonyms: ['dislike doing their homework', 'want to play instead of doing homework'],
      grammarCompare: 'too much + 不可數名詞（homework / water）vs. too many + 複數可數名詞（tests / books）。',
      examVariations: "Past tense: The children didn't want to do their homework because they were tired."
    }
  },
  {
    id: 'TEA_W16_D_04',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part D',
    part_title: PART_D_TITLE,
    part_instructions: PART_D_INST,
    word_bank: '',
    sentence_form: PART_D_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given words [children / need to] to write a sensible sentence that gives a reason, purpose, or result ((... +) <given words> + ... + because / so ...). Think about your verb tenses!',
    answer: 'The children need to do their homework because their teacher told them to do that.',
    options: [],
    trapCodes: ['ENG_SPELLING_PHONICS', 'ENG_COLLOCATION'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U18_04', tier: 'L4-6', role: 'foundation' },
    self_check: [
      '複數主詞 The children 是否配原形 need to（不可寫 needs to）',
      '「做功課」是否使用 do their homework（而非 write）',
      'teacher 是否拼寫正確（t-e-a-c-h-e-r，不可漏寫字母 a）'
    ],
    explanation: {
      point: 'children + need to + do homework ＋ teacher 拼寫檢核',
      examPurpose:
        '檢查不規則複數名詞 children 搭配 need to 原形的掌握度，並糾正高頻拼寫與搭配錯誤（techer / write homework）。',
      correctReason:
        'children 為複數主詞，現在式搭配原形 need to；做功課固定搭配 do their homework；原因「因為老師已經告訴過他們了」使用過去式 told；注意 teacher 中間含有 ea 組合。',
      note: 'Rex 實戰紀錄：原寫 "The children need to write their homework, because their techer told them to do that." — 老師紅筆修正 write → do、techer → teacher、並加強 told。',
      trap: '漏寫 teacher 的字母 a（techer），以及再度寫成 write homework。',
      commonTraps: [
        '高頻基礎拼字：teach（教，t-e-a-c-h）+ -er = teacher（絕對別漏了 ea 的 a！）。',
        '功課固定搭 do，全卷 Part D 第 1、3、4 題連續錯了三次 write homework，記一次就救回 3 題！'
      ],
      steps: [
        '步驟 1：寫出複數需要句型 ➔ The children need to do their homework。',
        '步驟 2：檢查 teacher 拼字 ➔ t-E-A-c-h-e-r。',
        '步驟 3：核對賓格代名詞 ➔ told them to do that。'
      ],
      insight: '💡 Part D 全場唯一金科玉律：功課用 DO，老師是 tEAcher（有喝茶 tea）！',
      visualBlock: {
        kind: 'slot_box',
        title: '📦 t-EA-cher + DO homework 防呆槽',
        data: {
          slots: [
            { role: '1. 複數主詞 + need', text: 'The children need to', accent: 'pri' },
            { role: '2. 功課搭配', text: 'do their homework', accent: 'warn' },
            { role: '3. 老師拼寫', text: 'because their teacher', accent: 'warn' },
            { role: '4. 過去交代 + 受格', text: 'told them to do that.', accent: 'ok' }
          ]
        },
        caption: '📊 記住 teacher 裡有 tea（茶）＋ 功課用 do！'
      }
    },
    extensionStudy: {
      synonyms: ['must finish their assignments', 'have to do their homework'],
      grammarCompare: 'tell + 人 + to + V（叫某人去做某事），過去式 tell → told。',
      examVariations: 'Result form: Their teacher gave them a test, so the children need to study hard.'
    }
  },
  {
    id: 'TEA_W16_D_05',
    week: 'W16',
    page: 34,
    type: 'paper_rewrite',
    category_tag: 'rewrite',
    part: 'Part D',
    part_title: PART_D_TITLE,
    part_instructions: PART_D_INST,
    word_bank: '',
    sentence_form: PART_D_FORM,
    difficulty: '★★★☆☆',
    difficulty_level: 3,
    question:
      'Use the given words [Mozart / wanted to] to write a sensible sentence that gives a reason, purpose, or result ((... +) <given words> + ... + because / so ...). Think about your verb tenses!',
    answer: 'Mozart wanted to make beautiful music because he wanted to be rich.',
    options: [],
    trapCodes: ['ENG_TENSE_MISMATCH'],
    triadGroup: { groupId: 'TEA_W16_ODG3_U18_05', tier: 'L4-6', role: 'foundation' },
    self_check: [
      'Mozart 是歷史人物，前後兩個子句的動詞是否都維持過去式（wanted ... because he wanted）',
      'to 後方是否接原形動詞（wanted to make / wanted to be）',
      '常識細節：莫札特是知名音樂家，寫 beautiful music 比 drawings 更貼合事實'
    ],
    explanation: {
      point: '歷史人物過去式前後一致：wanted to ... because he wanted to ...',
      examPurpose:
        '考核學生在寫歷史人物句子時，主句與從屬子句必須保持一致的過去式，不可前半句過去式、後半句跳回原形 want。',
      correctReason:
        '莫札特是過去的歷史人物，主句已經用了 wanted to，後面的原因子句「因為他想變有錢」也必須同步寫過去式 he wanted to be rich（不可寫 he want to be rich ❌）。',
      note: 'Rex 實戰紀錄：原寫 "Mozart wanted to make beautiful drawings, because he want to be rich." — 老師紅筆圈起 want，下方訂正寫 "wanted"（另外貼心提醒：Mozart 是作曲家，改寫 music 會更完美！）。',
      trap: '主句用過去式 wanted，後句卻漏加 -ed（且就算用現在式單數 he 也不該配原形 want）。',
      commonTraps: [
        '雙重檢查：he want 在英文裡永遠不存在！（單數現在式是 wants，過去式是 wanted！）',
        '人物常識加分：Mozart 是偉大的音樂家（compose / make beautiful music），畫家才是 da Vinci 或 Van Gogh。'
      ],
      steps: [
        '步驟 1：寫出主句過去式 ➔ Mozart wanted to make beautiful music。',
        '步驟 2：連接原因子句 ➔ because he。',
        '步驟 3：同步加 -ed ➔ wanted to be rich。'
      ],
      insight: '💡 鐵律：主詞 he / she / it 後面永遠不可能單獨出現原形 want！過去式一律 WANTED！',
      visualBlock: {
        kind: 'timeline',
        title: '⏱️ 莫札特過去式雙胞胎鎖鏈',
        data: {
          events: [
            { time: '主句 (18世紀)', label: 'Mozart wanted to make beautiful music', highlight: true },
            { time: '原因 (18世紀)', label: 'because he wanted to be rich', highlight: true }
          ],
          rule: '兩個 wanted 手牽手一起加 -ed！'
        },
        caption: '📊 寫完圈出所有動詞，歷史人物一律檢查有沒有 -ed！'
      }
    },
    extensionStudy: {
      synonyms: ['compose beautiful music', 'become wealthy'],
      grammarCompare: 'he want ❌ → he wants（現在單數）/ he wanted（過去式）。',
      examVariations: 'Result form: Mozart wanted to be famous, so he practiced music every day.'
    }
  }
];

const quizzes = [...spellingQuizzes, ...rewriteQuizzes];

// ===========================================================================
// Mistake Buster (16 關來自 Rex Week 16 實卷紅筆真錯)
// 嚴格不變量：tokens.join(' ') === sentence && tokens[wrong_index] === wrong_word
// ===========================================================================
const mistake_buster = [
  {
    id: 'MB_TEA_W16_01',
    week: 'W16',
    trap_id: 'TRAP_CONFUSING_WORD',
    point: 'W16 Part A #14 形近字誤拼：bottom（底部）vs. button（按鈕）',
    sentence: 'Deep-sea fish live at the button of the ocean.',
    tokens: ['Deep-sea', 'fish', 'live', 'at', 'the', 'button', 'of', 'the', 'ocean.'],
    wrong_index: 5,
    error_token_index: 5,
    wrong_word: 'button',
    correct_word: 'bottom',
    correct_text: 'Deep-sea fish live at the bottom of the ocean.',
    fixed_sentence: 'Deep-sea fish live at the bottom of the ocean.',
    reason: '【W16 實卷真錯 #1】button 是衣服的「鈕扣／按鈕」，海底的「底部」必須拼成兩個 o 加字尾 m 的 bottom！',
    explanation: '【W16 實卷真錯 #1】button 是衣服的「鈕扣／按鈕」，海底的「底部」必須拼成兩個 o 加字尾 m 的 bottom！'
  },
  {
    id: 'MB_TEA_W16_02',
    week: 'W16',
    trap_id: 'ENG_PREP_COLLOCATION',
    point: 'W16 Part B #1 誇獎人格特質介系詞：nice of you（非 at you）',
    sentence: 'I can be kind at you because you are good.',
    tokens: ['I', 'can', 'be', 'kind', 'at', 'you', 'because', 'you', 'are', 'good.'],
    wrong_index: 4,
    error_token_index: 4,
    wrong_word: 'at',
    correct_word: 'to (或改寫 It’s nice of you)',
    correct_text: "It's nice of you to help me, so I will buy a gift for you.",
    fixed_sentence: "It's nice of you to help me, so I will buy a gift for you.",
    reason: '【W16 實卷真錯 #2】本題指定提示詞為 nice，且誇人「很友善」用 It’s nice of you；「對某人友善」用 kind to，絕不可寫 kind at you！',
    explanation: '【W16 實卷真錯 #2】本題指定提示詞為 nice，且誇人「很友善」用 It’s nice of you；「對某人友善」用 kind to，絕不可寫 kind at you！'
  },
  {
    id: 'MB_TEA_W16_03',
    week: 'W16',
    trap_id: 'ENG_CONJ_LOGIC',
    point: 'W16 Part B #2 因果連接詞倒置：結果應用 so（非 because）',
    sentence: "I'm sorry about breaking your things, because I will buy a new one.",
    tokens: ["I'm", 'sorry', 'about', 'breaking', 'your', 'things,', 'because', 'I', 'will', 'buy', 'a', 'new', 'one.'],
    wrong_index: 6,
    error_token_index: 6,
    wrong_word: 'because',
    correct_word: 'so',
    correct_text: "I'm sorry about breaking your things, so I will buy a new one.",
    fixed_sentence: "I'm sorry about breaking your things, so I will buy a new one.",
    reason: '【W16 實卷真錯 #3】「我會買一個新的」是弄壞東西後的補償『結果』，並非原因，老師紅筆劃掉 because 改為 so！',
    explanation: '【W16 實卷真錯 #3】「我會買一個新的」是弄壞東西後的補償『結果』，並非原因，老師紅筆劃掉 because 改為 so！'
  },
  {
    id: 'MB_TEA_W16_04',
    week: 'W16',
    trap_id: 'ENG_ARTICLE_ERROR',
    point: 'W16 Part B #3 複數名詞前禁用不定冠詞 An',
    sentence: 'An astronomers are excellent at studying space.',
    tokens: ['An', 'astronomers', 'are', 'excellent', 'at', 'studying', 'space.'],
    wrong_index: 0,
    error_token_index: 0,
    wrong_word: 'An',
    correct_word: '（刪除 An）',
    correct_text: 'Astronomers are excellent at studying space.',
    fixed_sentence: 'Astronomers are excellent at studying space.',
    reason: '【W16 實卷真錯 #4】astronomers 是複數名詞，前面絕不能加上單數不定冠詞 An，老師紅筆直接劃掉 An！',
    explanation: '【W16 實卷真錯 #4】astronomers 是複數名詞，前面絕不能加上單數不定冠詞 An，老師紅筆直接劃掉 An！'
  },
  {
    id: 'MB_TEA_W16_05',
    week: 'W16',
    trap_id: 'ENG_SVA_PLURAL_SUBJECT',
    point: 'W16 Part B #3 be 動詞複數無 -s（are，絕無 ares）',
    sentence: 'Astronomers ares excellent at studying space because they practice every day.',
    tokens: ['Astronomers', 'ares', 'excellent', 'at', 'studying', 'space', 'because', 'they', 'practice', 'every', 'day.'],
    wrong_index: 1,
    error_token_index: 1,
    wrong_word: 'ares',
    correct_word: 'are',
    correct_text: 'Astronomers are excellent at studying space because they practice every day.',
    fixed_sentence: 'Astronomers are excellent at studying space because they practice every day.',
    reason: '【W16 實卷真錯 #5】英文中沒有 "ares" 這個 be 動詞形態！複數主詞 Astronomers 一律搭配 are。',
    explanation: '【W16 實卷真錯 #5】英文中沒有 "ares" 這個 be 動詞形態！複數主詞 Astronomers 一律搭配 are。'
  },
  {
    id: 'MB_TEA_W16_06',
    week: 'W16',
    trap_id: 'ENG_PREP_COLLOCATION',
    point: 'W16 Part B #3 能力形容詞固定介系詞：excellent at（非 with）',
    sentence: 'Astronomers are excellent with studying space.',
    tokens: ['Astronomers', 'are', 'excellent', 'with', 'studying', 'space.'],
    wrong_index: 3,
    error_token_index: 3,
    wrong_word: 'with',
    correct_word: 'at',
    correct_text: 'Astronomers are excellent at studying space.',
    fixed_sentence: 'Astronomers are excellent at studying space.',
    reason: '【W16 實卷真錯 #6】表示「非常擅長」與 good at / bad at 一樣，固定搭配介系詞 at + V-ing，不可用 with！',
    explanation: '【W16 實卷真錯 #6】表示「非常擅長」與 good at / bad at 一樣，固定搭配介系詞 at + V-ing，不可用 with！'
  },
  {
    id: 'MB_TEA_W16_07',
    week: 'W16',
    trap_id: 'ENG_SPELLING_PHONICS',
    point: 'W16 Part B #4 拼寫漏字母：worried（非 worred）',
    sentence: 'The astronaut is worred about the space trip because it is his first trip.',
    tokens: ['The', 'astronaut', 'is', 'worred', 'about', 'the', 'space', 'trip', 'because', 'it', 'is', 'his', 'first', 'trip.'],
    wrong_index: 3,
    error_token_index: 3,
    wrong_word: 'worred',
    correct_word: 'worried',
    correct_text: 'The astronaut is worried about the space trip because it is his first trip.',
    fixed_sentence: 'The astronaut is worried about the space trip because it is his first trip.',
    reason: '【W16 實卷真錯 #7】worry 變形容詞／過去分詞要去 y 改 i 再加 -ed，正確拼法是 w-o-r-r-i-e-d，不可漏掉 i！',
    explanation: '【W16 實卷真錯 #7】worry 變形容詞／過去分詞要去 y 改 i 再加 -ed，正確拼法是 w-o-r-r-i-e-d，不可漏掉 i！'
  },
  {
    id: 'MB_TEA_W16_08',
    week: 'W16',
    trap_id: 'ENG_PREP_COLLOCATION',
    point: 'W16 Part B #4 情緒形容詞搭配：worried about（非 by）',
    sentence: 'An astronaut is worried by their rocket because it is his first trip.',
    tokens: ['An', 'astronaut', 'is', 'worried', 'by', 'their', 'rocket', 'because', 'it', 'is', 'his', 'first', 'trip.'],
    wrong_index: 4,
    error_token_index: 4,
    wrong_word: 'by',
    correct_word: 'about',
    correct_text: 'The astronaut is worried about the space trip because it is his first trip.',
    fixed_sentence: 'The astronaut is worried about the space trip because it is his first trip.',
    reason: '【W16 實卷真錯 #8】「對某事感到擔心」固定搭配 worried about（而非 surprised by 的 by）！',
    explanation: '【W16 實卷真錯 #8】「對某事感到擔心」固定搭配 worried about（而非 surprised by 的 by）！'
  },
  {
    id: 'MB_TEA_W16_09',
    week: 'W16',
    trap_id: 'ENG_SVA_THIRD_SINGULAR',
    point: 'W16 Part C #3 單數主詞配動詞：The bird flew / flies（非原形 fly）',
    sentence: 'The bird fly out of the open door because it wanted to escape.',
    tokens: ['The', 'bird', 'fly', 'out', 'of', 'the', 'open', 'door', 'because', 'it', 'wanted', 'to', 'escape.'],
    wrong_index: 2,
    error_token_index: 2,
    wrong_word: 'fly',
    correct_word: 'flew',
    correct_text: 'The bird flew out of the open door because it wanted to escape.',
    fixed_sentence: 'The bird flew out of the open door because it wanted to escape.',
    reason: '【W16 實卷真錯 #9】單數主詞 The bird 絕不可接原形動詞 fly！配合後句 wanted，必須改用不規則過去式 flew！',
    explanation: '【W16 實卷真錯 #9】單數主詞 The bird 絕不可接原形動詞 fly！配合後句 wanted，必須改用不規則過去式 flew！'
  },
  {
    id: 'MB_TEA_W16_10',
    week: 'W16',
    trap_id: 'ENG_TENSE_CONSISTENCY',
    point: 'W16 Part C #4 單數主詞過去式／三單：My grandma turned（非原形 turn）',
    sentence: 'My grandma turn her car around because she wanted to get back home.',
    tokens: ['My', 'grandma', 'turn', 'her', 'car', 'around', 'because', 'she', 'wanted', 'to', 'get', 'back', 'home.'],
    wrong_index: 2,
    error_token_index: 2,
    wrong_word: 'turn',
    correct_word: 'turned',
    correct_text: 'My grandma turned her car around because she wanted to get back home.',
    fixed_sentence: 'My grandma turned her car around because she wanted to get back home.',
    reason: '【W16 實卷真錯 #10】My grandma 為單數第三人稱且後句是過去式 wanted，主句動詞不可寫原形 turn，應為 turned！',
    explanation: '【W16 實卷真錯 #10】My grandma 為單數第三人稱且後句是過去式 wanted，主句動詞不可寫原形 turn，應為 turned！'
  },
  {
    id: 'MB_TEA_W16_11',
    week: 'W16',
    trap_id: 'ENG_SVA_THIRD_SINGULAR',
    point: 'W16 Part C #4 單數代名詞配動詞：she drives / drove（非原形 drive）',
    sentence: 'My grandma turned back home because she drive a car.',
    tokens: ['My', 'grandma', 'turned', 'back', 'home', 'because', 'she', 'drive', 'a', 'car.'],
    wrong_index: 7,
    error_token_index: 7,
    wrong_word: 'drive',
    correct_word: 'drove',
    correct_text: 'My grandma turned back home because she drove a car.',
    fixed_sentence: 'My grandma turned back home because she drove a car.',
    reason: '【W16 實卷真錯 #11】主詞 she 永遠不可能配原形 drive！搭配前句過去式 turned，應改為過去式 drove。',
    explanation: '【W16 實卷真錯 #11】主詞 she 永遠不可能配原形 drive！搭配前句過去式 turned，應改為過去式 drove。'
  },
  {
    id: 'MB_TEA_W16_12',
    week: 'W16',
    trap_id: 'ENG_TENSE_MISMATCH',
    point: 'W16 Part D #1 過去式一致：had to ... told（非原形 tell）',
    sentence: 'I had to do my homework because my teacher tell me to do that.',
    tokens: ['I', 'had', 'to', 'do', 'my', 'homework', 'because', 'my', 'teacher', 'tell', 'me', 'to', 'do', 'that.'],
    wrong_index: 9,
    error_token_index: 9,
    wrong_word: 'tell',
    correct_word: 'told',
    correct_text: 'I had to do my homework because my teacher told me to do that.',
    fixed_sentence: 'I had to do my homework because my teacher told me to do that.',
    reason: '【W16 實卷真錯 #12】前面主句是過去式 had to，原因子句「老師叫我做」必須同步改為不規則過去式 told！',
    explanation: '【W16 實卷真錯 #12】前面主句是過去式 had to，原因子句「老師叫我做」必須同步改為不規則過去式 told！'
  },
  {
    id: 'MB_TEA_W16_13',
    week: 'W16',
    trap_id: 'ENG_UNCOUNTABLE_SVA',
    point: 'W16 Part D #2 不可數名詞 work 禁用 many（應用 a lot of / much）',
    sentence: 'My mom needed to do many work yesterday because she was busy.',
    tokens: ['My', 'mom', 'needed', 'to', 'do', 'many', 'work', 'yesterday', 'because', 'she', 'was', 'busy.'],
    wrong_index: 5,
    error_token_index: 5,
    wrong_word: 'many',
    correct_word: 'a lot of (或 much)',
    correct_text: 'My mom needed to do a lot of work yesterday because she was busy.',
    fixed_sentence: 'My mom needed to do a lot of work yesterday because she was busy.',
    reason: '【W16 實卷真錯 #13】work 是不可數名詞，只能用 a lot of work 或 much work，絕不可寫 many work！',
    explanation: '【W16 實卷真錯 #13】work 是不可數名詞，只能用 a lot of work 或 much work，絕不可寫 many work！'
  },
  {
    id: 'MB_TEA_W16_14',
    week: 'W16',
    trap_id: 'ENG_COLLOCATION',
    point: 'W16 Part D #3 固定搭配詞：do homework（非 write homework）',
    sentence: "The children don't want to write their homework because they have too much homework.",
    tokens: ['The', 'children', "don't", 'want', 'to', 'write', 'their', 'homework', 'because', 'they', 'have', 'too', 'much', 'homework.'],
    wrong_index: 5,
    error_token_index: 5,
    wrong_word: 'write',
    correct_word: 'do',
    correct_text: "The children don't want to do their homework because they have too much homework.",
    fixed_sentence: "The children don't want to do their homework because they have too much homework.",
    reason: '【W16 實卷真錯 #14】中文說「寫功課」，但英文固定搭配是 do homework，不是 write homework！',
    explanation: '【W16 實卷真錯 #14】中文說「寫功課」，但英文固定搭配是 do homework，不是 write homework！'
  },
  {
    id: 'MB_TEA_W16_15',
    week: 'W16',
    trap_id: 'ENG_SPELLING_PHONICS',
    point: 'W16 Part D #4 基礎單字漏字母：teacher（非 techer）',
    sentence: 'The children need to do their homework because their techer told them to do that.',
    tokens: ['The', 'children', 'need', 'to', 'do', 'their', 'homework', 'because', 'their', 'techer', 'told', 'them', 'to', 'do', 'that.'],
    wrong_index: 9,
    error_token_index: 9,
    wrong_word: 'techer',
    correct_word: 'teacher',
    correct_text: 'The children need to do their homework because their teacher told them to do that.',
    fixed_sentence: 'The children need to do their homework because their teacher told them to do that.',
    reason: '【W16 實卷真錯 #15】teacher 中間含有長母音 ea（像 tea 茶），不可漏寫字母 a 拼成 techer！',
    explanation: '【W16 實卷真錯 #15】teacher 中間含有長母音 ea（像 tea 茶），不可漏寫字母 a 拼成 techer！'
  },
  {
    id: 'MB_TEA_W16_16',
    week: 'W16',
    trap_id: 'ENG_TENSE_MISMATCH',
    point: 'W16 Part D #5 過去式一致：Mozart wanted ... he wanted（非 he want）',
    sentence: 'Mozart wanted to make beautiful music because he want to be rich.',
    tokens: ['Mozart', 'wanted', 'to', 'make', 'beautiful', 'music', 'because', 'he', 'want', 'to', 'be', 'rich.'],
    wrong_index: 8,
    error_token_index: 8,
    wrong_word: 'want',
    correct_word: 'wanted',
    correct_text: 'Mozart wanted to make beautiful music because he wanted to be rich.',
    fixed_sentence: 'Mozart wanted to make beautiful music because he wanted to be rich.',
    reason: '【W16 實卷真錯 #16】Mozart 是過去的歷史人物且前句用了 wanted，老師紅筆圈起 want，下方訂正為 wanted！',
    explanation: '【W16 實卷真錯 #16】Mozart 是過去的歷史人物且前句用了 wanted，老師紅筆圈起 want，下方訂正為 wanted！'
  }
];

// ===========================================================================
// Passages (真卷示範解答與失分診斷精讀)
// ===========================================================================
const passages = [
  {
    section_title: '【Week 16 真卷】Part B / C / D Grammar 3 十三題滿分示範解答對照',
    eng: "It's nice of you to help me, so I will buy a gift for you. I'm sorry about breaking your things, so I will buy a new one. Astronomers are excellent at studying space because they practice every day. The astronaut is worried about the space trip because it is his first trip. The cars drive over the bridge because they want to cross the river. The frog jumps out of the pond because it wants to get away. The bird flew out of the open door because it wanted to escape. My grandma turned her car around because she wanted to get back home. I had to do my homework because my teacher told me to do that. My mom needed to do a lot of work yesterday because she had a big project. The children don't want to do their homework because they have too much homework. The children need to do their homework because their teacher told them to do that. Mozart wanted to make beautiful music because he wanted to be rich.",
    chi: '你願意幫我真好，所以我會買一份禮物給你。我很抱歉弄壞了你的東西，所以我會買一個新的。天文學家非常擅長研究太空，因為他們每天練習。這位太空人很擔心這趟太空旅行，因為這是他的第一次旅行。汽車開過大橋，因為它們想要過河。青蛙跳出池塘，因為牠想要逃離。那隻鳥飛出開著的門，因為牠想要逃脫。我奶奶把車迴轉，因為她想要回家。我當時必須做功課，因為老師叫我那樣做。我媽媽昨天需要做很多工作，因為她有一個大專案。孩子們不想做功課，因為他們有太多功課。孩子們需要做功課，因為他們的老師叫他們那樣做。莫札特想要創作出優美的音樂，因為他想要變富有。',
    sentences: [
      { en: "It's nice of you to help me, so I will buy a gift for you.", zh: '你願意幫我真好，所以我會買一份禮物給你。（Part B #1：nice of + so）' },
      { en: "I'm sorry about breaking your things, so I will buy a new one.", zh: '我很抱歉弄壞了你的東西，所以我會買一個新的。（Part B #2：結果用 so）' },
      { en: 'Astronomers are excellent at studying space because they practice every day.', zh: '天文學家非常擅長研究太空，因為他們每天練習。（Part B #3：禁加 An／are／at）' },
      { en: 'The astronaut is worried about the space trip because it is his first trip.', zh: '這位太空人很擔心這趟太空旅行，因為這是他的第一次旅行。（Part B #4：worried about + 理由）' },
      { en: 'The cars drive over the bridge because they want to cross the river.', zh: '汽車開過大橋，因為它們想要過河。（Part C #1：避免動詞跳針）' },
      { en: 'The frog jumps out of the pond because it wants to get away.', zh: '青蛙跳出池塘，因為牠想要逃離。（Part C #2：補回提示詞 get away）' },
      { en: 'The bird flew out of the open door because it wanted to escape.', zh: '那隻鳥飛出開著的門，因為牠想要逃脫。（Part C #3：flew + wanted 時態一致）' },
      { en: 'My grandma turned her car around because she wanted to get back home.', zh: '我奶奶把車迴轉，因為她想要回家。（Part C #4：迴轉邏輯＋過去式一致）' },
      { en: 'I had to do my homework because my teacher told me to do that.', zh: '我當時必須做功課，因為老師叫我那樣做。（Part D #1：had to + told）' },
      { en: 'My mom needed to do a lot of work yesterday because she had a big project.', zh: '我媽媽昨天需要做很多工作，因為她有一個大專案。（Part D #2：a lot of work 不可數）' },
      { en: "The children don't want to do their homework because they have too much homework.", zh: '孩子們不想做功課，因為他們有太多功課。（Part D #3：do homework + too much）' },
      { en: 'The children need to do their homework because their teacher told them to do that.', zh: '孩子們需要做功課，因為他們的老師叫他們那樣做。（Part D #4：do + teacher 拼寫）' },
      { en: 'Mozart wanted to make beautiful music because he wanted to be rich.', zh: '莫札特想要創作出優美的音樂，因為他想要變富有。（Part D #5：歷史人物雙 wanted）' }
    ],
    key_sentences: [
      {
        sentence: 'Astronomers are excellent at studying space because they practice every day.',
        point: 'Part B 三大基本功：複數前不加 An、複數 be 動詞永遠是 are（無 ares）、擅長固定配 at。'
      },
      {
        sentence: 'The bird flew out of the open door because it wanted to escape.',
        point: 'Part C 6/16 大急救：交卷前先把括號每個提示詞打勾，再檢查單數主詞有沒有變過去式或加 -s！'
      },
      {
        sentence: 'I had to do my homework because my teacher told me to do that.',
        point: 'Part D 三題共通扣分：功課一律用 DO（do homework），過去式一律同步轉（told / wanted）。'
      }
    ]
  },
  {
    section_title: '【Week 16 真卷】Rex 42/68 (61%) 紅筆失分盲點診斷與重寫防呆攻略',
    eng: 'Practice the seven missed spelling words and watch out for bottom versus button. Check every cue word in brackets before finishing your sentence. Match singular subjects with flies, turns, drives, or past tense flew, turned, drove. Keep both clauses in the same tense, always say do homework, and use a lot of work instead of many work.',
    chi: '確實重練七個錯拼單字，並小心區分 bottom（底部）與 button（按鈕）。寫完句子前務必核對括號裡的每個提示詞。單數主詞記得搭配 flies/turns/drives 或過去式 flew/turned/drove。前後子句維持相同時態、功課一律說 do homework，並用 a lot of work 取代 many work。',
    sentences: [
      { en: 'Practice the seven missed spelling words and watch out for bottom versus button.', zh: '【盲點 1：Part A 10/16】重練 Amazon jungle, pyramid, Antarctica, culture, currency, national park, determined，並多加注意 bottom（非 button）。' },
      { en: 'Check every cue word in brackets before finishing your sentence.', zh: '【盲點 2：漏用提示詞】nice、get away、open door、escape 缺任何一個都會扣分，重寫時務必邊寫邊打勾。' },
      { en: 'Match singular subjects with flies, turns, drives, or past tense flew, turned, drove.', zh: '【盲點 3：Part C 6/16 最大失分源】單數主詞絕不能配原形動詞（bird fly ❌、grandma turn ❌、she drive ❌）。' },
      { en: 'Keep both clauses in the same tense, always say do homework, and use a lot of work instead of many work.', zh: '【盲點 4：Part D 16/20 搶分關鍵】had to 配 told、wanted 配 wanted、功課用 do、work 不可數禁用 many。' }
    ],
    key_sentences: [
      {
        sentence: 'Check every cue word in brackets before finishing your sentence.',
        point: '重寫這張 29 題考卷目標：Part A 衝 16/16、Part B/C/D 提示詞 100% 打勾＋動詞時態全對，分數直接從 61% 暴衝到 90%+！'
      }
    ]
  }
];

module.exports = {
  passages,
  mistake_buster,
  quizzes
};
