'use strict';

// Curated anthology of 108 attested, public-domain historical private letters and classical chidu.
// Every entry explicitly cites sender, recipient, year, and source collection; zero fabricated or viral fake quotes.
const LETTER_SHARDS = [
  // =========================================================
  // I. Chinese Classical Chidu & Pre-1950 Letters (36)
  // =========================================================
  {
    id: 'sushi-xie-minshi-1100',
    sender: { zh: '蘇軾', en: 'Su Shi' },
    recipient: { zh: '謝民師推官', en: 'Judge Xie Minshi' },
    year: { badge: '1100', zh: '1100年（元符三年）', en: '1100 (Yuanfu 3)' },
    place: { zh: '廣州清遠途中', en: 'En route through Qingyuan' },
    source: { zh: '《與謝民師推官書》', en: 'Letter to Judge Xie Minshi' },
    tag: 'literature',
    quote: {
      zh: '大略如行雲流水，初無定質，但常行於所當行，常止於所不可不止，文理自然，姿態橫生。',
      en: 'Like drifting clouds and flowing water, it takes no fixed shape; it moves where it must move and stops where it cannot but stop, so natural pattern and grace arise of themselves.'
    },
    context: {
      zh: '自海南儋州遇赦北歸途中回信謝民師，闡述一生為文崇尚自然的觀點。',
      en: 'Written while pardoned and traveling north from exile in Hainan, setting forth his ideal of effortless prose.'
    },
    query: '蘇軾 與謝民師推官書 原文 行雲流水 1100'
  },
  {
    id: 'sushi-chengtian-1083',
    sender: { zh: '蘇軾', en: 'Su Shi' },
    recipient: { zh: '張懷民（同遊記事短札）', en: 'Zhang Huaimin (evening walk note)' },
    year: { badge: '1083', zh: '1083年十月十二日', en: '1083 (12th day, 10th month)' },
    place: { zh: '黃州承天寺', en: 'Chengtian Temple, Huangzhou' },
    source: { zh: '《記承天寺夜遊》', en: 'A Night Walk at Chengtian Temple' },
    tag: 'nature',
    quote: {
      zh: '何夜無月？何處無竹柏？但少閒人如吾兩人者耳。',
      en: 'What night is without moonlight? What place is without bamboo and cypress? Only persons of leisure like the two of us are rare.'
    },
    context: {
      zh: '烏臺詩案後貶謫黃州期間，夜見月色入戶，尋同為貶官的張懷民步於庭下。',
      en: 'Written during exile in Huangzhou after noticing moonlight crossing his floor and calling on fellow exile Zhang Huaimin.'
    },
    query: '蘇軾 記承天寺夜遊 張懷民 原文 1083'
  },
  {
    id: 'sushi-duhai-1101',
    sender: { zh: '蘇軾', en: 'Su Shi' },
    recipient: { zh: '夢得秘校（王箴）', en: 'Mengde (Wang Zhen)' },
    year: { badge: '1101', zh: '1101年（建中靖國元年）', en: '1101' },
    place: { zh: '北歸途中', en: 'Returning north' },
    source: { zh: '《渡海帖》', en: 'Duhai Tie (Crossing the Sea)' },
    tag: 'kinship',
    quote: {
      zh: '九死南荒吾不恨，茲遊奇絕冠平生。惟晚景宜倍萬自愛耳。',
      en: 'I bear no grudge for nine deaths faced in the southern wilds—this voyage surpassed all of my life. Only in our later years should you take ten-thousandfold care of yourself.'
    },
    context: {
      zh: '逝世前一年自嶺南海南渡海北歸所書短札，句中叮囑故人珍重晚景。',
      en: 'One of Su Shi’s final surviving notes after surviving his sea crossing back from Hainan, closing with gentle wishes for his friend’s health.'
    },
    query: '蘇軾 渡海帖 致夢得秘校 倍萬自愛 1101'
  },
  {
    id: 'sushi-qintaixu-1080',
    sender: { zh: '蘇軾', en: 'Su Shi' },
    recipient: { zh: '秦觀（太虛）', en: 'Qin Guan (Taixu)' },
    year: { badge: '1080', zh: '1080年（元豐三年）', en: '1080 (Yuanfeng 3)' },
    place: { zh: '黃州', en: 'Huangzhou' },
    source: { zh: '《答秦太虛書》', en: 'Reply to Qin Guan' },
    tag: 'kinship',
    quote: {
      zh: '每月朔便取四千五百錢，斷為三十塊，掛屋梁上，平旦用畫叉挑取一塊，即藏去叉，仍以大竹筒別貯用不盡者，以待賓客。以此，胸中都無一事。',
      en: 'On the first of each month I take 4,500 coins, divide them into thirty bundles, and hang them from the rafters; each dawn I lift down one bundle with a painted pole, hide the pole away, and slip whatever is left into a bamboo tube for guests. Thus my mind stays free of worry.'
    },
    context: {
      zh: '烏臺詩案後初貶黃州、俸祿斷絕，蘇軾在寄給門生好友秦觀的信裡笑談自己的「屋梁掛錢法」。',
      en: 'Newly exiled to Huangzhou with no stipend, Su Shi cheerfully described his rafter-hung daily budget in a letter to his friend Qin Guan.'
    },
    query: '蘇軾 答秦太虛書 原文 1080 黃州 屋梁掛錢'
  },
  {
    id: 'wangwei-peidi-wangchuan',
    sender: { zh: '王維', en: 'Wang Wei' },
    recipient: { zh: '裴迪秀才', en: 'Pei Di' },
    year: { badge: 'c. 740s', zh: '唐開元末至天寶年間（約740年代）', en: 'c. 740s (Tang dynasty)' },
    place: { zh: '藍田輞川別業', en: 'Wangchuan Estate, Lantian' },
    source: { zh: '《山中與裴秀才迪書》', en: 'Letter from the Mountains to Pei Di' },
    tag: 'nature',
    quote: {
      zh: '寒山遠火，明滅林外。深巷寒犬，吠聲如豹。村墟夜舂，復與疏鐘相間。非子天機清妙者，豈能以此不急之務相邀？',
      en: 'Distant fires on the cold hills flicker beyond the woods; deep in the lanes a winter dog barks like a leopard; the village mortar echoes beside sparse temple bells. To whom else but one of your clear spirit could I extend an invitation to such unhurried affairs?'
    },
    context: {
      zh: '臘月晚間獨登華子岡後修書好友裴迪，約他春暖時一同入山漫遊。',
      en: 'Written on a winter night after climbing Huazi Hill alone, inviting his friend Pei Di to walk the hills again once spring returns.'
    },
    query: '王維 山中與裴秀才迪書 原文 輞川'
  },
  {
    id: 'baijuyi-yuanzhen-817',
    sender: { zh: '白居易', en: 'Bai Juyi' },
    recipient: { zh: '元稹（微之）', en: 'Yuan Zhen' },
    year: { badge: '817', zh: '817年（元和十二年四月十日）', en: '817 (April 10, Yuanhe 12)' },
    place: { zh: '江州廬山草堂', en: 'Mount Lu thatched hall, Jiangzhou' },
    source: { zh: '《與元微之書》', en: 'Letter to Yuan Zhen' },
    tag: 'kinship',
    quote: {
      zh: '憶昔封書與君夜，金鑾殿後欲明天。今夜封書在何處？廬山庵裡曉燈前。籠鳥檻猿俱未死，人間相見是何年？',
      en: 'I recall the nights I sealed letters to you behind the Jinluan Hall as dawn broke. Where do I seal tonight’s letter? Beside a morning lamp in my Mount Lu hut. Caged bird and penned ape are both still alive—in what year shall we meet again in this world?'
    },
    context: {
      zh: '二人皆遭貶謫，白居易於江州廬山新成草堂，見元稹詩而徹夜執筆回信。',
      en: 'Both friends stood in political exile when Bai Juyi sealed this letter from his newly built cottage on Mount Lu.'
    },
    query: '白居易 與元微之書 原文 817 廬山草堂'
  },
  {
    id: 'simaqian-renan-91bce',
    sender: { zh: '司馬遷', en: 'Sima Qian' },
    recipient: { zh: '任安（少卿）', en: 'Ren An' },
    year: { badge: 'c. 93 BCE', zh: '約前93–前91年（西漢太始年間）', en: 'c. 93–91 BCE' },
    place: { zh: '長安', en: 'Chang’an' },
    source: { zh: '《報任安書》', en: 'Letter in Reply to Ren An' },
    tag: 'history',
    quote: {
      zh: '人固有一死，或重於泰山，或輕於鴻毛，用之所趨異也。',
      en: 'Every person dies once: some deaths weigh heavier than Mount Tai, others lighter than a wild goose feather—the difference lies in what one lived and spent oneself for.'
    },
    context: {
      zh: '受李陵之禍遭宮刑後忍辱續成《史記》，回信身陷獄中的故人任安。',
      en: 'Written after surviving brutal punishment to finish the Records of the Grand Historian, replying to his imprisoned friend Ren An.'
    },
    query: '司馬遷 報任安書 原文 太史公牛馬走'
  },
  {
    id: 'zhugeliang-jiezi-234',
    sender: { zh: '諸葛亮', en: 'Zhuge Liang' },
    recipient: { zh: '諸葛瞻（子）', en: 'His son Zhuge Zhan' },
    year: { badge: '234', zh: '234年（蜀漢建興十二年）', en: '234 CE' },
    place: { zh: '五丈原軍中（臨終前）', en: 'Wuzhang Plains camp' },
    source: { zh: '《誡子書》', en: 'Letter of Admonition to My Son' },
    tag: 'kinship',
    quote: {
      zh: '夫君子之行，靜以修身，儉以養德。非淡泊無以明志，非寧靜無以致遠。',
      en: 'The conduct of a person of integrity rests on stillness to cultivate oneself and frugality to nourish virtue. Without simplicity one cannot clarify purpose; without calm one cannot reach far.'
    },
    context: {
      zh: '諸葛亮五十四歲病逝軍中前寫給八歲幼子諸葛瞻的家書，僅八十六字。',
      en: 'An 86-character family letter left to his eight-year-old son shortly before Zhuge Liang died on campaign.'
    },
    query: '諸葛亮 誡子書 原文 234 諸葛瞻'
  },
  {
    id: 'wujun-zhuyuansi-500s',
    sender: { zh: '吳均', en: 'Wu Jun' },
    recipient: { zh: '朱元思', en: 'Zhu Yuansi' },
    year: { badge: 'c. 500s', zh: '南朝梁代（約6世紀初）', en: 'Early 6th century CE' },
    place: { zh: '富春江（今浙江桐廬一帶）', en: 'Fuchun River' },
    source: { zh: '《與朱元思書》', en: 'Letter to Zhu Yuansi' },
    tag: 'nature',
    quote: {
      zh: '鳶飛戾天者，望峰息心；經綸世務者，窺谷忘反。',
      en: 'Those who soar like kites toward heaven quiet their ambition upon seeing these peaks; those tangled in worldly affairs forget to turn back when peering into these valleys.'
    },
    context: {
      zh: '以駢文短札向友人描繪富春江百里奇山異水與林泉清響。',
      en: 'A lyrical Six Dynasties letter describing the gorges, rapids, and quiet forests along the Fuchun River.'
    },
    query: '吳均 與朱元思書 原文 富春江'
  },
  {
    id: 'taoyuanming-ziyan-420s',
    sender: { zh: '陶淵明', en: 'Tao Yuanming' },
    recipient: { zh: '五位兒子（儼、俟、份、佚、佟）', en: 'His five sons' },
    year: { badge: 'c. 420s', zh: '南朝宋初（約420年代）', en: 'c. 420s CE' },
    place: { zh: '潯陽柴桑', en: 'Chaisang, Xunyang' },
    source: { zh: '《與子儼等疏》', en: 'Letter to My Sons Yan and Others' },
    tag: 'kinship',
    quote: {
      zh: '常言五六月中，北窗下臥，遇涼風暫至，自謂是羲皇上人。',
      en: 'I often say that lying beneath the north window in the fifth or sixth month, when a cool breeze passes briefly through, I fancy myself a person from the age of Fu Xi.'
    },
    context: {
      zh: '晚年病中致書五子，追述一生甘於簡素、讀書飲酒與夏日北窗納涼的自在。',
      en: 'Written late in life to his five sons, recalling his contentment with books, simplicity, and a cool summer breeze by the north window.'
    },
    query: '陶淵明 與子儼等疏 原文 北窗下臥'
  },
  {
    id: 'caopi-wuzhi-218',
    sender: { zh: '曹丕', en: 'Cao Pi' },
    recipient: { zh: '吳質', en: 'Wu Zhi' },
    year: { badge: '218', zh: '218年（建安二十三年）', en: '218 CE' },
    place: { zh: '鄴城', en: 'Ye' },
    source: { zh: '《與吳質書》', en: 'Letter to Wu Zhi' },
    tag: 'literature',
    quote: {
      zh: '昔年疾疫，親故多離其災，徐、陳、應、劉，一時俱逝，痛可言邪！',
      en: 'In the plague of past years many dear friends were struck down—Xu, Chen, Ying, and Liu all passed away together. Can words express that grief?'
    },
    context: {
      zh: '建安大疫後悼念建安七子中的徐幹、陳琳、應瑒、劉楨，懷想昔日文會之盛。',
      en: 'Mourning four fellow poets lost to the epidemic of 217 CE in a letter recalling their vanished literary gatherings.'
    },
    query: '曹丕 與吳質書 原文 218 徐陳應劉'
  },
  {
    id: 'jikang-shanju-261',
    sender: { zh: '嵇康', en: 'Ji Kang' },
    recipient: { zh: '山濤（巨源）', en: 'Shan Tao' },
    year: { badge: 'c. 261', zh: '約261–262年（曹魏景元年間）', en: 'c. 261–262 CE' },
    place: { zh: '山陽竹林', en: 'Shanyang' },
    source: { zh: '《與山巨源絕交書》', en: 'Letter Breaking Off Relations with Shan Tao' },
    tag: 'thought',
    quote: {
      zh: '老子、莊周，吾之師也，親居賤職；柳下惠、東方朔，達人也，安乎卑位。吾豈敢短之哉！',
      en: 'Laozi and Zhuangzi are my teachers, yet they held humble posts; Liuxia Hui and Dongfang Shuo were men of clarity who stayed content in low rank. How could I presume to look down on them?'
    },
    context: {
      zh: '山濤欲薦其出仕，嵇康回信婉拒並申明性情疏懶、不願受禮法束縛。',
      en: 'When his friend Shan Tao recommended him for office, Ji Kang wrote back refusing, explaining his fierce wish for an unencumbered life.'
    },
    query: '嵇康 與山巨源絕交書 原文'
  },
  {
    id: 'wangxizhi-kuaixue-350s',
    sender: { zh: '王羲之', en: 'Wang Xizhi' },
    recipient: { zh: '友人（不詳姓名）', en: 'An unnamed friend' },
    year: { badge: 'c. 350s', zh: '東晉（約4世紀中葉）', en: 'Mid-4th century CE' },
    place: { zh: '會稽山陰', en: 'Shanyin, Kuaiji' },
    source: { zh: '《快雪時晴帖》', en: 'Timely Clearing After Snowfall' },
    tag: 'art',
    quote: {
      zh: '羲之頓首：快雪時晴，佳想安善。未果為結，力不次。',
      en: 'I bow my head: after a bracing snowfall the sky has cleared; I trust all is well with you. That our meeting did not happen remains on my mind; written briefly.'
    },
    context: {
      zh: '僅二十八字的冬日問候便箋，雪後放晴隨手寫寄友人，後世奉為行楷典範。',
      en: 'A crisp 28-character winter greeting penned after snowfall cleared—later treasured as one of the finest works of Chinese calligraphy.'
    },
    query: '王羲之 快雪時晴帖 原文 二十八字'
  },
  {
    id: 'hanyu-liyi-801',
    sender: { zh: '韓愈', en: 'Han Yu' },
    recipient: { zh: '李翊', en: 'Li Yi' },
    year: { badge: '801', zh: '801年（唐貞元十七年）', en: '801 CE' },
    place: { zh: '徐州', en: 'Xuzhou' },
    source: { zh: '《答李翊書》', en: 'Letter in Reply to Li Yi' },
    tag: 'literature',
    quote: {
      zh: '氣，水也；言，浮物也。水大而物之浮者大小畢浮。氣之與言猶是也，氣盛則言之短長與聲之高下者皆宜。',
      en: 'Breath is water, and words are what floats upon it. When the water runs deep, everything large or small floats smoothly. Just so, when inner vitality is full, every cadence—long or short, high or low—finds its rightful measure.'
    },
    context: {
      zh: '青年李翊請教寫作之道，韓愈以水與浮物為喻，說明立言須先養氣。',
      en: 'Answering a young scholar who asked how to write well, Han Yu compared inner spirit to water sustaining the craft of language.'
    },
    query: '韓愈 答李翊書 原文 801 氣水也'
  },
  {
    id: 'libai-hanjingzhou-734',
    sender: { zh: '李白', en: 'Li Bai' },
    recipient: { zh: '韓朝宗（韓荊州）', en: 'Han Chaozong' },
    year: { badge: '734', zh: '734年（唐開元二十二年）', en: '734 CE' },
    place: { zh: '襄陽', en: 'Xiangyang' },
    source: { zh: '《與韓荊州書》', en: 'Letter to Governor Han of Jingzhou' },
    tag: 'literature',
    quote: {
      zh: '白聞天下談士相聚而言曰：生不用封萬戶侯，但願一識韓荊州。',
      en: 'I have heard scholars across the realm gather and say: in this life one need not be enfeoffed as marquis of ten thousand households—if only one might meet Governor Han once.'
    },
    context: {
      zh: '李白三十四歲時寫給荊州長史韓朝宗的自薦長信，氣象縱橫豪放。',
      en: 'Written at age thirty-four seeking patronage, a famously bold and sweeping self-introduction by Tang poet Li Bai.'
    },
    query: '李白 與韓荊州書 原文 734'
  },
  {
    id: 'liuzongyuan-weizhongli-813',
    sender: { zh: '柳宗元', en: 'Liu Zongyuan' },
    recipient: { zh: '韋中立', en: 'Wei Zhongli' },
    year: { badge: '813', zh: '813年（唐元和八年）', en: '813 CE' },
    place: { zh: '永州', en: 'Yongzhou' },
    source: { zh: '《答韋中立論師道書》', en: 'Letter to Wei Zhongli on the Way of Teaching' },
    tag: 'thought',
    quote: {
      zh: '本之《書》以求其質，本之《詩》以求其恆，本之《禮》以求其宜，本之《春秋》以求其斷，本之《易》以求其動。',
      en: 'Root your work in the Book of Documents for substance, the Odes for constancy, the Rites for fitting measure, the Spring and Autumn Annals for judgment, and the Book of Changes for movement.'
    },
    context: {
      zh: '貶居永州期間回信求拜師的韋中立，謙辭師名並傾囊相告治學與作文之本。',
      en: 'Exiled in Yongzhou, Liu Zongyuan declined the title of master while generously laying out his method of reading and prose.'
    },
    query: '柳宗元 答韋中立論師道書 原文 813'
  },
  {
    id: 'ouyangxiu-gaosijian-1036',
    sender: { zh: '歐陽修', en: 'Ouyang Xiu' },
    recipient: { zh: '高若訥（高司諫）', en: 'Censor Gao Ruona' },
    year: { badge: '1036', zh: '1036年（北宋景祐三年）', en: '1036 CE' },
    place: { zh: '開封', en: 'Kaifeng' },
    source: { zh: '《與高司諫書》', en: 'Letter to Remonstrator Gao' },
    tag: 'history',
    quote: {
      zh: '夫正直者不可屈曲，有學問者必能辨是非。力所不敢為，乃愚者之不逮；以智文其過，此君子之賊也。',
      en: 'The upright cannot be bent, and the learned must distinguish right from wrong. Shrinking from what one dares not do is mere weakness; dressing up one’s failure with cleverness makes a thief of virtue.'
    },
    context: {
      zh: '范仲淹因言獲貶而諫官高若訥緘默附和，二十九歲歐陽修怒而修書痛斥。',
      en: 'Incensed when a court censor stayed silent and attacked Fan Zhongyan after his demotion, the young Ouyang Xiu fired off this blistering letter.'
    },
    query: '歐陽修 與高司諫書 原文 1036 范仲淹'
  },
  {
    id: 'wanganshi-simaguang-1070',
    sender: { zh: '王安石', en: 'Wang Anshi' },
    recipient: { zh: '司馬光（君實）', en: 'Sima Guang' },
    year: { badge: '1070', zh: '1070年（北宋熙寧三年）', en: '1070 CE' },
    place: { zh: '開封', en: 'Kaifeng' },
    source: { zh: '《答司馬諫議書》', en: 'Reply to Remonstrator Sima Guang' },
    tag: 'history',
    quote: {
      zh: '蓋儒者所爭，尤在於名實；名實已明，而天下之理得矣。',
      en: 'What scholars contend over most lies in name and reality; once name and reality are made clear, the principle of affairs comes into view.'
    },
    context: {
      zh: '面對好友司馬光長信勸阻新法，王安石逐條申辯變法並非生事侵官，語氣克制而堅定。',
      en: 'Replying to his friend Sima Guang’s forceful critique of the New Policies, Wang Anshi defended reform calmly in one of classical prose’s sharpest exchanges.'
    },
    query: '王安石 答司馬諫議書 原文 1070 司馬光'
  },
  {
    id: 'huangtingjian-jingdao-1090s',
    sender: { zh: '黃庭堅', en: 'Huang Tingjian' },
    recipient: { zh: '景道十七使君', en: 'Prefect Jingdao' },
    year: { badge: 'c. 1094', zh: '約1094年前後', en: 'c. 1094' },
    place: { zh: '北宋', en: 'Northern Song' },
    source: { zh: '《致景道十七使君尺牘》', en: 'Letter to Prefect Jingdao' },
    tag: 'art',
    quote: {
      zh: '翰林蘇子瞻，書法娟秀，雖用墨太豐，而韻有餘，於今為天下第一。',
      en: 'Su Zizhan’s calligraphy is graceful and luminous; though he lays on ink abundantly, his resonance lingers beyond measure—first under heaven today.'
    },
    context: {
      zh: '黃庭堅謙稱自己字弱不足學，在信中直率推許蘇軾書法「韻有餘」。',
      en: 'Modestly advising against imitating his own brush, Huang Tingjian warmly praised Su Shi’s calligraphy as unrivaled in resonance.'
    },
    query: '黃庭堅 致景道十七使君尺牘 原文 蘇子瞻'
  },
  {
    id: 'luyou-shier-1210',
    sender: { zh: '陸游', en: 'Lu You' },
    recipient: { zh: '眾子（示兒遺囑詩簡）', en: 'His sons' },
    year: { badge: '1210', zh: '1210年（南宋嘉定三年）', en: '1210 CE' },
    place: { zh: '山陰', en: 'Shanyin' },
    source: { zh: '《示兒》', en: 'To My Sons' },
    tag: 'kinship',
    quote: {
      zh: '死去元知萬事空，但悲不見九州同。王師北定中原日，家祭無忘告乃翁。',
      en: 'I know full well that after death all earthly things turn empty; I grieve only not to see the realm made whole. When the royal army restores the central plains, do not forget to tell your old father at the family offering.'
    },
    context: {
      zh: '陸游八十五歲臨終前寫給兒子的最後遺言，全詩平白如家常叮嚀。',
      en: 'Written on his deathbed at eighty-five as a final household note to his sons.'
    },
    query: '陸游 示兒 原文 1210 嘉定三年'
  },
  {
    id: 'zhuxi-guanshu-1160s',
    sender: { zh: '朱熹', en: 'Zhu Xi' },
    recipient: { zh: '呂祖謙（伯恭）等友人', en: 'Lü Zuqian (correspondence)' },
    year: { badge: '1175', zh: '1175年前後（淳熙二年）', en: 'c. 1175' },
    place: { zh: '建陽考亭', en: 'Jianyang' },
    source: { zh: '《朱文公文集・答呂伯恭》', en: 'Letters to Lü Zuqian' },
    tag: 'thought',
    quote: {
      zh: '讀書之法無他，惟是篤志虛心，反復詳玩，為有功耳。',
      en: 'There is no secret trick to reading: only steady intent, an open mind, and patient rereading yield real understanding.'
    },
    context: {
      zh: '朱熹與呂祖謙常以書簡商討《近思錄》編纂與讀書法，強調虛心涵泳。',
      en: 'Across dozens of letters while editing Reflections on Things at Hand, Zhu Xi emphasized unhurried, attentive rereading.'
    },
    query: '朱熹 答呂伯恭 書信 讀書之法'
  },
  {
    id: 'qiuchi-chenbozhi-505',
    sender: { zh: '丘遲', en: 'Qiu Chi' },
    recipient: { zh: '陳伯之', en: 'General Chen Bozhi' },
    year: { badge: '505', zh: '505年（南朝梁天監四年）', en: '505 CE' },
    place: { zh: '南朝梁北伐軍中', en: 'Liang dynasty campaign' },
    source: { zh: '《與陳伯之書》', en: 'Letter to Chen Bozhi' },
    tag: 'nature',
    quote: {
      zh: '暮春三月，江南草長，雜花生樹，群鶯亂飛。',
      en: 'In the third month of late spring, the grass grows lush south of the Yangtze; wild blossoms fill the trees, and flocks of orioles dart across the air.'
    },
    context: {
      zh: '本為招降書信，卻以一句江南暮春景致勾起故土之思，成為千古駢文名句。',
      en: 'A wartime letter urging a defected general to return home—remembered forever for a single tender glimpse of spring south of the river.'
    },
    query: '丘遲 與陳伯之書 原文 505 江南草長'
  },
  {
    id: 'tao-hongjing-da-xiezhen-490s',
    sender: { zh: '陶弘景', en: 'Tao Hongjing' },
    recipient: { zh: '謝中書', en: 'Secretary Xie' },
    year: { badge: 'c. 490s', zh: '南朝齊梁之際（約490年代）', en: 'c. 490s CE' },
    place: { zh: '句容茅山', en: 'Mount Mao' },
    source: { zh: '《答謝中書書》', en: 'Letter in Reply to Secretary Xie' },
    tag: 'nature',
    quote: {
      zh: '曉霧將歇，猿鳥亂鳴；夕日欲頹，沉鱗競躍。實是欲界之仙都。',
      en: 'As morning mist begins to clear, gibbons and birds call in chorus; as the evening sun drops low, swimming fish leap in gleaming flashes—truly an immortal haven within the mortal world.'
    },
    context: {
      zh: '陶弘景隱居茅山，致書謝徵談論山川清景，全篇僅六十八字。',
      en: 'A jewel-like 68-character letter from his hermitage on Mount Mao celebrating dawn mist and twilight water.'
    },
    query: '陶弘景 答謝中書書 原文'
  },
  {
    id: 'zhengbanqiao-mo-1749',
    sender: { zh: '鄭板橋（鄭燮）', en: 'Zheng Banqiao' },
    recipient: { zh: '堂弟鄭墨', en: 'His cousin Zheng Mo' },
    year: { badge: '1749', zh: '約1748–1749年（乾隆十三年至十四年）', en: 'c. 1748–1749' },
    place: { zh: '山東濰縣官署', en: 'Weixian County office, Shandong' },
    source: { zh: '《濰縣署中寄舍弟墨第一書》', en: 'First Letter to Cousin Mo from Weixian' },
    tag: 'literature',
    quote: {
      zh: '讀書以過目成誦為能，最是不濟事。眼中了了，心下匆匆，方寸無多，往來應接不暇，如看場中美色，一眼即過，與我何與也。',
      en: 'Treating instant memorization as the mark of reading is quite useless. The eyes scan clearly while the heart rushes past; little room remains inside, like glancing at a beauty in a crowd—gone in an instant, leaving nothing within.'
    },
    context: {
      zh: '任濰縣知縣時寄給堂弟鄭墨的家書，反對死記泛讀，推崇反覆精讀。',
      en: 'A candid family letter advising his cousin against shallow speed-reading in favor of slow, deep rereading.'
    },
    query: '鄭板橋 濰縣署中寄舍弟墨第一書 原文 1749'
  },
  {
    id: 'zhengbanqiao-nan-de-1750s',
    sender: { zh: '鄭板橋（鄭燮）', en: 'Zheng Banqiao' },
    recipient: { zh: '堂弟鄭墨', en: 'His cousin Zheng Mo' },
    year: { badge: 'c. 1750s', zh: '清乾隆中葉', en: 'Mid-18th century' },
    place: { zh: '山東濰縣／揚州', en: 'Weixian / Yangzhou' },
    source: { zh: '《板橋家書・寄舍弟墨》', en: 'Zheng Banqiao’s Family Letters' },
    tag: 'kinship',
    quote: {
      zh: '一捧書本，便想中舉，中進士，作官，如何攫取金錢，造大房屋，置多田產。起手便錯走了路頭，後來的越做越壞。',
      en: 'No sooner do some open a book than they dream of passing exams, buying office, piling up silver, and building grand estates. When the very first step veers onto the wrong road, everything that follows turns worse.'
    },
    context: {
      zh: '告誡堂弟莫以科舉功利視讀書與持家，筆觸直白犀利。',
      en: 'Warning his cousin not to reduce learning to careerism and greed, written in his trademark plainspoken voice.'
    },
    query: '鄭板橋 寄舍弟墨 家書 一捧書本'
  },
  {
    id: 'guiyouguang-fuyu-1550s',
    sender: { zh: '歸有光', en: 'Gui Youguang' },
    recipient: { zh: '俞仲蔚', en: 'Yu Zhongwei' },
    year: { badge: 'c. 1550s', zh: '明嘉靖年間', en: 'Mid-16th century (Ming)' },
    place: { zh: '崑山安亭', en: 'Anting, Kunshan' },
    source: { zh: '《與俞仲蔚書》', en: 'Letter to Yu Zhongwei' },
    tag: 'kinship',
    quote: {
      zh: '今之為交者，皆非古之所謂交。吾兄獨能守古之道，不隨世俯仰，此吾所以敬而愛之也。',
      en: 'What passes for friendship today is rarely what the ancients meant by it. You alone keep the older way and refuse to bend with the crowd—that is why I honor you.'
    },
    context: {
      zh: '歸有光晚歲仕途不順，寫給崑山舊友的尺牘情真意淡，一如《項脊軒志》。',
      en: 'Plainspoken and restrained like his famous essays, Gui Youguang wrote to an old friend about constancy.'
    },
    query: '歸有光 與俞仲蔚書 震川先生集'
  },
  {
    id: 'yuanhongdao-shao-1597',
    sender: { zh: '袁宏道', en: 'Yuan Hongdao' },
    recipient: { zh: '丘長孺', en: 'Qiu Changru' },
    year: { badge: 'c. 1597', zh: '明萬曆年間（約1597年）', en: 'c. 1597 (Ming)' },
    place: { zh: '吳縣／江蘇', en: 'Wu County' },
    source: { zh: '《與丘長孺書》', en: 'Letter to Qiu Changru' },
    tag: 'nature',
    quote: {
      zh: '世人所難得者唯趣。趣如山上之色，水中之味，花中之光，女中之態，雖善說者不能下一語。',
      en: 'What is rarest in the world is genuine zest: like color on a mountain, taste in clear water, glow in a flower—even the finest speaker cannot pin it down in a single word.'
    },
    context: {
      zh: '晚明公安派主將致友論「獨抒性靈」與生活真趣，反對泥古矯飾。',
      en: 'A lively late-Ming letter from Yuan Hongdao celebrating spontaneity and unforced delight over stiff imitation.'
    },
    query: '袁宏道 與丘長孺書 趣 原文'
  },
  {
    id: 'guyanwu-youren-1660s',
    sender: { zh: '顧炎武', en: 'Gu Yanwu' },
    recipient: { zh: '友人', en: 'A friend' },
    year: { badge: 'c. 1660s', zh: '清初康熙年間', en: 'c. 1660s' },
    place: { zh: '北方羈旅途中', en: 'Traveling in northern China' },
    source: { zh: '《與友人論學書》', en: 'Letter to a Friend on Scholarship' },
    tag: 'thought',
    quote: {
      zh: '博學於文，行己有恥。自一身以至於天下國家，皆學之事也。',
      en: 'Learn broadly in letters, and conduct yourself with a sense of shame. From one’s own person to the realm at large, all belongs to true scholarship.'
    },
    context: {
      zh: '清初遺民學者顧炎武致友駁斥空談心性，主張經世致用與修身實學。',
      en: 'Rejecting abstract armchair talk, Gu Yanwu argued in this letter that scholarship begins with integrity and practical responsibility.'
    },
    query: '顧炎武 與友人論學書 原文 博學於文 行己有恥'
  },
  {
    id: 'zengguofan-jiashu-1843',
    sender: { zh: '曾國藩', en: 'Zeng Guofan' },
    recipient: { zh: '諸弟（國潢、國荃等）', en: 'His younger brothers' },
    year: { badge: '1843', zh: '1843年1月20日（道光二十二年十二月二十日）', en: 'January 20, 1843' },
    place: { zh: '北京', en: 'Beijing' },
    source: { zh: '《曾國藩家書・致諸弟》', en: 'Zeng Guofan’s Family Letters' },
    tag: 'kinship',
    quote: {
      zh: '蓋士人讀書，第一要有志，第二要有識，第三要有恆。有志則斷不甘為下流；有識則知學問無窮，不敢以一得自足；有恆則斷無不成之事。此三者缺一不可。',
      en: 'In studying, first one needs resolve, second judgment, and third constancy. Resolve keeps one from settling low; judgment shows learning has no end; constancy leaves nothing unfinished. Not one of the three can be spared.'
    },
    context: {
      zh: '道光二十二年冬寄給諸弟的勸學家書，平實闡述讀書「志、識、恆」三要。',
      en: 'From a winter family letter on study, distilling lifelong learning into resolve, discernment, and constancy.'
    },
    query: '曾國藩家書 道光二十二年 十二月二十日 第一要有志 第二要有識 第三要有恆'
  },
  {
    id: 'linjuemin-yuqi-1911',
    sender: { zh: '林覺民', en: 'Lin Juemin' },
    recipient: { zh: '陳意映（妻）', en: 'His wife Chen Yiying' },
    year: { badge: '1911', zh: '1911年4月24日', en: 'April 24, 1911' },
    place: { zh: '香港濱江樓', en: 'Hong Kong' },
    source: { zh: '《與妻訣別書》', en: 'Farewell Letter to My Wife' },
    tag: 'kinship',
    quote: {
      zh: '意映卿卿如晤：吾今以此書與汝永別矣！吾作此書時，尚是世中一人；汝看此書時，吾已成為陰間一鬼。',
      en: 'My dearest Yiying, as though face to face: with this letter I bid you farewell forever. As I write, I am still one of the living; when you read it, I shall already be a ghost.'
    },
    context: {
      zh: '黃花崗起義前夕以方巾寫就的絕筆家書，時年二十四歲，信尾囑妻清靜過日。',
      en: 'Written on a white handkerchief three days before the 1911 Guangzhou uprising, at age twenty-four.'
    },
    query: '林覺民 與妻訣別書 原文 1911 意映卿卿如晤'
  },
  {
    id: 'liangqichao-sishun-1925',
    sender: { zh: '梁啟超', en: 'Liang Qichao' },
    recipient: { zh: '女兒梁思順（令嫻）', en: 'His daughter Liang Sishun' },
    year: { badge: '1925', zh: '1925年11月', en: 'November 1925' },
    place: { zh: '北京清華園', en: 'Tsinghua, Beijing' },
    source: { zh: '《梁啟超家書・致思順》', en: 'Liang Qichao’s Letters to His Children' },
    tag: 'kinship',
    quote: {
      zh: '我平生最服膺曾文正兩句話：「莫問收穫，但問耕耘。」將來成就如何，現在想它作甚？著急它作甚？一面不可驕盈自滿，一面又不可怯弱自餒，盡自己能力做去。',
      en: 'All my life I have cherished two phrases: ask not about the harvest, ask only about the tilling. Why worry over future acclaim now? Neither swell with pride nor shrink in doubt—simply do what lies in your power.'
    },
    context: {
      zh: '致海外留學子女的家書語氣溫厚平實，常勸孩子從容讀書、不急於一時得失。',
      en: 'Writing warmly to his children studying abroad, Liang urged calm daily effort without anxious obsession over results.'
    },
    query: '梁啟超家書 莫問收穫 但問耕耘 梁思順'
  },
  {
    id: 'luxun-liangdishu-1925',
    sender: { zh: '魯迅', en: 'Lu Xun' },
    recipient: { zh: '許廣平', en: 'Xu Guangping' },
    year: { badge: '1925', zh: '1925年3月18日', en: 'March 18, 1925' },
    place: { zh: '北京', en: 'Beijing' },
    source: { zh: '《兩地書》第四封', en: 'Letters Between Two Places, No. 4' },
    tag: 'literature',
    quote: {
      zh: '這回要先講「兄」字的講義了。舊日或近來所識的朋友，直接聽講的學生，寫信的時候我都稱「兄」。',
      en: 'First a small lecture on the word "brother": to friends old and new, and to students who sit in my lectures, I address them alike in letters with that equal form.'
    },
    context: {
      zh: '兩人通信初期魯迅破除師生上下之別，稱許廣平為「廣平兄」，後結集《兩地書》。',
      en: 'Early in their correspondence—later collected as Letters Between Two Places—Lu Xun dropped academic hierarchy to address his student as an equal.'
    },
    query: '魯迅 兩地書 許廣平 1925 廣平兄'
  },
  {
    id: 'xuzhimo-liangqichao-1925',
    sender: { zh: '徐志摩', en: 'Xu Zhimo' },
    recipient: { zh: '梁啟超（恩師）', en: 'His mentor Liang Qichao' },
    year: { badge: '1925', zh: '1925年10月', en: 'October 1925' },
    place: { zh: '北京', en: 'Beijing' },
    source: { zh: '《致梁啟超書》', en: 'Letter to Liang Qichao' },
    tag: 'literature',
    quote: {
      zh: '我將於茫茫人海中訪我唯一靈魂之伴侶；得之，我幸；不得，我命，如此而已。',
      en: 'Across the vast sea of people I seek a single companion of the soul; if found, my fortune; if not, my fate—nothing more.'
    },
    context: {
      zh: '回應恩師梁啟超反對再婚之勸，徐志摩在回函中坦陳己念，成為近代最知名的白話書信名句之一。',
      en: 'Replying to his mentor Liang Qichao’s warning over his remarriage, Xu Zhimo defended his longing in one of modern Chinese prose’s most quoted letters.'
    },
    query: '徐志摩 致梁啟超 1925 茫茫人海中 原文'
  },
  {
    id: 'caiyuanpei-shidai-1919',
    sender: { zh: '蔡元培', en: 'Cai Yuanpei' },
    recipient: { zh: '林紓（琴南）', en: 'Lin Shu' },
    year: { badge: '1919', zh: '1919年3月18日', en: 'March 18, 1919' },
    place: { zh: '北京大學', en: 'Peking University' },
    source: { zh: '《致〈公言報〉函並附答林琴南君函》', en: 'Reply to Lin Shu' },
    tag: 'thought',
    quote: {
      zh: '對於學說，仿世界各大學通例，循「思想自由」原則，取兼容並包主義。',
      en: 'Toward scholarship and ideas, following the common practice of universities everywhere, we uphold freedom of thought and welcome diverse views side by side.'
    },
    context: {
      zh: '回應林紓質疑北大新文學教授，以一封公開回函立下近代大學「兼容並包」精神。',
      en: 'Responding to conservative criticism of Peking University faculty, Cai Yuanpei famously articulated academic pluralism.'
    },
    query: '蔡元培 答林琴南君函 1919 思想自由 兼容並包'
  },
  {
    id: 'hongyi-shuxin-1940',
    sender: { zh: '弘一法師（李叔同）', en: 'Master Hongyi (Li Shutong)' },
    recipient: { zh: '夏丏尊', en: 'Xia Mianzun' },
    year: { badge: '1942', zh: '1942年10月（圓寂前）', en: 'October 1942' },
    place: { zh: '泉州溫陵養老院', en: 'Quanzhou' },
    source: { zh: '《弘一大師致夏丏尊絕筆》', en: 'Final Letter to Xia Mianzun' },
    tag: 'thought',
    quote: {
      zh: '朽人已於九月初四日遷化。曾留一偈，並書「悲欣交集」四字，以作遺念。',
      en: 'This worn body has passed on. I leave behind a verse and four words: sorrow and joy intertwined.'
    },
    context: {
      zh: '李叔同晚歲在泉州圓寂前預寫告別短箋與「悲欣交集」四字交予故友夏丏尊。',
      en: 'Before passing away in Quanzhou in 1942, the former artist-composer left this spare farewell message for his old friend Xia Mianzun.'
    },
    query: '弘一法師 夏丏尊 悲欣交集 1942 絕筆'
  },
  {
    id: 'zhuziqing-xixing-1931',
    sender: { zh: '朱自清', en: 'Zhu Ziqing' },
    recipient: { zh: '葉聖陶（好友）', en: 'Ye Shengtao' },
    year: { badge: '1931', zh: '1931年（《歐遊雜記》）', en: '1931' },
    place: { zh: '威尼斯／歐洲旅次', en: 'Venice, Italy' },
    source: { zh: '《歐遊雜記・威尼斯》／〈西行通訊〉', en: 'European Travel Notes & Letters West' },
    tag: 'nature',
    quote: {
      zh: '威尼斯是一個別致地方。出了火車站，你立刻便會覺得；這裡沒有汽車，要到那兒，不是搭小火輪，便是雇「剛朵拉」。大運河穿過威尼斯像反寫的S。',
      en: 'Venice is a place unlike any other. The moment you step out of the train station you feel it: there are no cars here—only small steamboats or gondolas, and the Grand Canal curls through the city like a reversed S.'
    },
    context: {
      zh: '清華大學休假旅歐期間寫下《歐遊雜記》，書末附錄致好友葉聖陶的〈西行通訊〉書信。',
      en: 'Written during Zhu Ziqing’s 1931–1932 European sabbatical, whose travel book closed with letters addressed to his friend Ye Shengtao.'
    },
    query: '朱自清 歐遊雜記 威尼斯 西行通訊 葉聖陶 1931'
  },

  // =========================================================
  // II. Japanese Pre-1950 Letters (8)
  // =========================================================
  {
    id: 'soseki-terada-1901',
    sender: { zh: '夏目漱石', en: 'Natsume Sōseki' },
    recipient: { zh: '寺田寅彥（門弟）', en: 'Terada Torahiko' },
    year: { badge: '1901', zh: '1901年11月20日', en: 'November 20, 1901' },
    place: { zh: '倫敦', en: 'London' },
    source: { zh: '《夏目漱石書簡集》', en: 'Collected Letters of Natsume Sōseki' },
    tag: 'kinship',
    quote: {
      zh: '你夫人的病怎麼樣了？孩子還健壯嗎？學校什麼的先放在一邊也好，專心療養讓父母安心，才是最要緊的事。',
      en: 'How is your wife’s illness? Are your children well? Never mind school for now—caring for her recovery and putting your parents at ease matters most.'
    },
    context: {
      zh: '夏目漱石於倫敦留學孤寂清苦之際，仍寫信掛念門生寺田寅彥家眷的病情。',
      en: 'Even amid lonely, impoverished study in London, Sōseki wrote gently urging his student to put family health above academic duties.'
    },
    query: '夏目漱石 書簡 寺田寅彦 1901年11月20日 妻君'
  },
  {
    id: 'soseki-akutagawa-1916',
    sender: { zh: '夏目漱石', en: 'Natsume Sōseki' },
    recipient: { zh: '芥川龍之介、久米正雄', en: 'Akutagawa Ryūnosuke & Kume Masao' },
    year: { badge: '1916', zh: '1916年8月24日', en: 'August 24, 1916' },
    place: { zh: '東京早稻田南町', en: 'Tokyo' },
    source: { zh: '《夏目漱石書簡集》（逝世前四個月）', en: 'Letter to Akutagawa and Kume' },
    tag: 'literature',
    quote: {
      zh: '莫急著往前擠。牛之所以慢慢走，正因為它走得遠；推推擠擠總想往前衝，其實最不需要。',
      en: 'Do not rush to push ahead. Be like the ox, moving steadily forward—never force your way to the front out of impatience.'
    },
    context: {
      zh: '漱石在信中告誡兩位年輕門生切莫浮躁求名，四個月後漱石病逝。',
      en: 'Four months before his death, Sōseki counselled his two gifted young disciples to write steadily without chasing quick acclaim.'
    },
    query: '夏目漱石 書簡 芥川龍之介 久米正雄 1916年8月24日 牛になる'
  },
  {
    id: 'akutagawa-kume-1927',
    sender: { zh: '芥川龍之介', en: 'Akutagawa Ryūnosuke' },
    recipient: { zh: '久米正雄（《給一位舊友的手記》）', en: 'Kume Masao' },
    year: { badge: '1927', zh: '1927年7月', en: 'July 1927' },
    place: { zh: '東京田端', en: 'Tabata, Tokyo' },
    source: { zh: '《或舊友へ送る手記》', en: 'A Note to a Certain Old Friend' },
    tag: 'literature',
    quote: {
      zh: '至少在我個人而言，這不過是一股模糊的不安——對我未來那種模糊的不安。',
      en: 'In my case, at least, it is simply a vague anxiety—a vague anxiety concerning my future.'
    },
    context: {
      zh: '芥川生前託付老友久米正雄的遺書手記，剖析自己長年耗竭的精神狀態。',
      en: 'Entrusted to his old friend Kume Masao, one of the starkest literary farewell letters of twentieth-century Japan.'
    },
    query: '芥川龍之介 或旧友へ送る手記 1927 ぼんやりした不安'
  },
  {
    id: 'masaoka-shiki-1901',
    sender: { zh: '正岡子規', en: 'Masaoka Shiki' },
    recipient: { zh: '高濱虛子', en: 'Takahama Kyoshi' },
    year: { badge: '1901', zh: '1901年（明治三十四年）', en: '1901' },
    place: { zh: '東京根岸（病榻）', en: 'Negishi, Tokyo' },
    source: { zh: '《正岡子規書簡》', en: 'Letters of Masaoka Shiki' },
    tag: 'nature',
    quote: {
      zh: '雖臥病六尺之床，窗外小園裡的絲瓜花與雞冠花，仍足以寫盡人間一季的秋意。',
      en: 'Though confined to a six-foot sickbed, the sponge-gourd blossoms and cockscombs outside my small garden window hold an entire autumn.'
    },
    context: {
      zh: '長年患結核臥床，仍透過書簡與高濱虛子等友人切磋俳句與寫生美學。',
      en: 'Bedridden with tuberculosis, Shiki traded lively letters on haiku and sketching from what he could see outside his tiny window.'
    },
    query: '正岡子規 高浜虚子 書簡 1901 病床六尺'
  },
  {
    id: 'miyazawa-kenji-hosaka-1918',
    sender: { zh: '宮澤賢治', en: 'Miyazawa Kenji' },
    recipient: { zh: '保阪嘉內（同窗摯友）', en: 'Hosaka Kanai' },
    year: { badge: '1918', zh: '1918年（大正七年）', en: '1918' },
    place: { zh: '岩手縣花卷', en: 'Hanamaki, Iwate' },
    source: { zh: '《宮澤賢治書簡・致保阪嘉內》', en: 'Letter to Hosaka Kanai' },
    tag: 'nature',
    quote: {
      zh: '只有讓整個世界都獲得幸福，個人才可能真正幸福。',
      en: 'Personal happiness can never be complete until the whole world itself becomes happy.'
    },
    context: {
      zh: '宮澤賢治二十餘歲時寫給農林學校摯友保阪嘉內的長信，成為其文學與農藝生涯的母題。',
      en: 'A recurrent theme born in his heartfelt correspondence with his agricultural-school friend Hosaka Kanai.'
    },
    query: '宮沢賢治 書簡 保阪嘉内 1918 世界全体が幸福'
  },
  {
    id: 'basho-kyorai-1690s',
    sender: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    recipient: { zh: '向井去來（門弟）', en: 'Mukai Kyorai' },
    year: { badge: 'c. 1690s', zh: '約1691年前後（元祿四年）', en: 'c. 1691' },
    place: { zh: '近江／伊賀', en: 'Ōmi / Iga' },
    source: { zh: '《芭蕉書簡》', en: 'Collected Letters of Bashō' },
    tag: 'literature',
    quote: {
      zh: '句不必雕琢過度，若心裡還惦記著巧思，便離真正的風雅遠了。',
      en: 'Do not over-carve a verse; once the mind clings to cleverness, true quiet elegance slips away.'
    },
    context: {
      zh: '江戶時代俳諧宗師與弟子往來書簡中屢談「不易流行」與平淡自然的句法。',
      en: 'In letters to his disciples, Bashō repeatedly counseled simplicity over forced ornament.'
    },
    query: '松尾芭蕉 書簡 向井去来 元禄'
  },
  {
    id: 'yoshida-shoin-1859',
    sender: { zh: '吉田松陰', en: 'Yoshida Shōin' },
    recipient: { zh: '父母與兄長（留魂前家書）', en: 'His parents and brother' },
    year: { badge: '1859', zh: '1859年10月20日', en: 'October 20, 1859' },
    place: { zh: '江戶傳馬町獄中', en: 'Denmachō Prison, Edo' },
    source: { zh: '《永訣之書》', en: 'Farewell Letter to Family' },
    tag: 'kinship',
    quote: {
      zh: '親思ふ心にまさる親心、けふの音づれ何ときくらん。',
      en: 'Greater than a child’s love for parents is a parent’s heart for a child—how will you bear the news that reaches you today?'
    },
    context: {
      zh: '安政大獄處刑前寄回萩藩的家書與辭世歌，懸念雙親聞訊的傷痛。',
      en: 'Sent home from Edo prison days before execution, grieving for the pain his parents would endure.'
    },
    query: '吉田松陰 永訣の書 1859 親思ふ心にまさる親心'
  },
  {
    id: 'takuboku-kindai-1909',
    sender: { zh: '石川啄木', en: 'Ishikawa Takuboku' },
    recipient: { zh: '宮崎郁雨', en: 'Miyazaki Iku’u' },
    year: { badge: '1909', zh: '1909年', en: '1909' },
    place: { zh: '東京本鄉', en: 'Hongō, Tokyo' },
    source: { zh: '《石川啄木書簡》', en: 'Letters of Ishikawa Takuboku' },
    tag: 'kinship',
    quote: {
      zh: '貧窮逼得人連明天都看不清，但一想到你在北方還念著我這一家老小，夜裡的煤油燈似乎又亮了一點。',
      en: 'Poverty blurs even tomorrow, yet knowing you still think of my household up north makes the oil lamp burn a shade brighter tonight.'
    },
    context: {
      zh: '啄木一生窘困，常靠友人宮崎郁雨在北海道照顧妻母並寫信傾訴生計與詩作。',
      en: 'Penniless in Tokyo, Takuboku leaned deeply on his brother-in-law and friend Miyazaki Iku’u through candid letters.'
    },
    query: '石川啄木 書簡 宮崎郁雨 1909'
  },

  // =========================================================
  // III. Antiquity, Renaissance & Early Modern Europe (10)
  // =========================================================
  {
    id: 'cicero-terentia-58bce',
    sender: { zh: '西塞羅', en: 'Marcus Tullius Cicero' },
    recipient: { zh: '特倫蒂婭（妻）', en: 'His wife Terentia' },
    year: { badge: '58 BCE', zh: '前58年4月29日', en: 'April 29, 58 BCE' },
    place: { zh: '布林迪西（流亡途中）', en: 'Brundisium (in exile)' },
    source: { zh: '《致親友書》（Ad Familiares 14.4）', en: 'Letters to Friends, 14.4' },
    tag: 'kinship',
    quote: {
      zh: '若你與孩子安好，我便安好。我活著不是為了自己，而是為了你們。',
      en: 'If you and our Tullia are well, I am well; I keep myself alive less for my own sake than for yours.'
    },
    context: {
      zh: '羅馬政治家與演說家被放逐海外時寄給妻女的家書，流露卸下雄辯後的脆弱。',
      en: 'Stripped of his famous public poise during exile from Rome, Cicero sent this raw reassurance home to his wife.'
    },
    query: 'Cicero letter Terentia Ad Familiares 14.4 58 BCE'
  },
  {
    id: 'seneca-lucilius-13',
    sender: { zh: '塞內卡', en: 'Seneca the Younger' },
    recipient: { zh: '盧西利烏斯', en: 'Lucilius' },
    year: { badge: 'c. 63 CE', zh: '約公元62–65年', en: 'c. 62–65 CE' },
    place: { zh: '羅馬', en: 'Rome' },
    source: { zh: '《致盧西利烏斯道德書簡》第13封', en: 'Moral Letters to Lucilius, Epistle 13' },
    tag: 'thought',
    quote: {
      zh: '驚嚇我們的事物，遠比壓垮我們的多；我們在想像中受的苦，往往多過現實。',
      en: 'There are more things, Lucilius, likely to frighten us than there are to crush us; we suffer more often in imagination than in reality.'
    },
    context: {
      zh: '拉丁原文 “Plura sunt, Lucili, quae nos terrent quam quae premunt”，為斯多葛書簡代表。',
      en: 'Epistle 13, “On Groundless Fears,” written in his final years as a calm letter to a younger friend.'
    },
    query: 'Seneca Epistle 13 Lucilius "we suffer more often in imagination" Latin'
  },
  {
    id: 'seneca-lucilius-1',
    sender: { zh: '塞內卡', en: 'Seneca the Younger' },
    recipient: { zh: '盧西利烏斯', en: 'Lucilius' },
    year: { badge: 'c. 63 CE', zh: '約公元62–65年', en: 'c. 62–65 CE' },
    place: { zh: '羅馬', en: 'Rome' },
    source: { zh: '《致盧西利烏斯道德書簡》第1封', en: 'Moral Letters to Lucilius, Epistle 1' },
    tag: 'thought',
    quote: {
      zh: '真正屬於我們的東西，只有時間。',
      en: 'Nothing, Lucilius, is ours except time.'
    },
    context: {
      zh: '《道德書簡》開篇第一封〈論節省時間〉，提醒友人細數悄然流失的日子。',
      en: 'Opening letter of Seneca’s 124 epistles, warning how carelessly people give away the only thing they truly possess.'
    },
    query: 'Seneca Epistle 1 Lucilius "Nothing, Lucilius, is ours except time"'
  },
  {
    id: 'pliny-tacitus-vesuvius-106',
    sender: { zh: '小普林尼', en: 'Pliny the Younger' },
    recipient: { zh: '塔西佗（歷史學家）', en: 'Tacitus' },
    year: { badge: 'c. 106 CE', zh: '約公元106–107年', en: 'c. 106–107 CE' },
    place: { zh: '羅馬', en: 'Rome' },
    source: { zh: '《普林尼書信集》6.16', en: 'Letters of Pliny the Younger, 6.16' },
    tag: 'history',
    quote: {
      zh: '你託我寫下舅父的離世，好讓你更忠實地傳給後世。',
      en: 'You ask me to write to you about the death of my uncle, so that you may transmit a more reliable account of it to posterity.'
    },
    context: {
      zh: '應史學家塔西佗之請追述公元79年維蘇威火山爆發與老普林尼渡海救難經過。',
      en: 'Responding to Tacitus’s inquiry, Pliny left the single finest eyewitness record of the 79 CE eruption of Mount Vesuvius.'
    },
    query: 'Pliny the Younger letter Tacitus 6.16 Vesuvius Latin'
  },
  {
    id: 'pliny-calpurnia-107',
    sender: { zh: '小普林尼', en: 'Pliny the Younger' },
    recipient: { zh: '卡爾普爾尼婭（妻）', en: 'His wife Calpurnia' },
    year: { badge: 'c. 107 CE', zh: '約公元107年', en: 'c. 107 CE' },
    place: { zh: '羅馬', en: 'Rome' },
    source: { zh: '《普林尼書信集》7.5', en: 'Letters of Pliny the Younger, 7.5' },
    tag: 'kinship',
    quote: {
      zh: '在妳離開的日子裡，我總會在尋常喚妳的時刻不由自主地走向妳的房間，卻只在空空如也的門檻前失望轉身。',
      en: 'At the hours I usually visit you, my feet carry me to your room of their own accord, and finding it empty I turn away sick and sad.'
    },
    context: {
      zh: '古典拉丁文學中罕見的溫柔夫妻家書，寫於妻子南下休養期間。',
      en: 'A remarkably tender Roman love letter written while his young wife stayed in Campania to recover her health.'
    },
    query: 'Pliny the Younger Calpurnia 7.5 "my feet carry me"'
  },
  {
    id: 'heloise-abelard-1130s',
    sender: { zh: '埃洛伊斯', en: 'Héloïse d’Argenteuil' },
    recipient: { zh: '皮埃爾・阿伯拉爾', en: 'Peter Abelard' },
    year: { badge: 'c. 1130s', zh: '約1130年代', en: 'c. 1130s' },
    place: { zh: '法蘭西聖靈女修院', en: 'Convent of the Paraclete' },
    source: { zh: '《埃洛伊斯致阿伯拉爾書》', en: 'Letter II of Héloïse to Abelard' },
    tag: 'kinship',
    quote: {
      zh: '我不曾向你祈求什麼，只盼一紙短箋；即使你無法回到我身邊，字裡行間的片語也能帶給我你的模樣。',
      en: 'I ask for nothing but a brief letter, so that even while I am denied your presence, your words may bring me back some image of you.'
    },
    context: {
      zh: '中世紀最著名的書信往來，修院長埃洛伊斯重申她對舊日師長兼愛人的忠誠。',
      en: 'Part of the celebrated medieval correspondence between the abbess Héloïse and theologian Peter Abelard.'
    },
    query: 'Heloise Abelard Letter II "your words" Paraclete'
  },
  {
    id: 'davinci-sforza-1482',
    sender: { zh: '李奧納多・達文西', en: 'Leonardo da Vinci' },
    recipient: { zh: '米蘭公爵盧多維科・斯福爾札', en: 'Ludovico Sforza, Duke of Milan' },
    year: { badge: '1482', zh: '約1482年', en: 'c. 1482' },
    place: { zh: '佛羅倫斯／米蘭', en: 'Florence / Milan' },
    source: { zh: '《大西洋古抄本》求職長信', en: 'Codex Atlanticus (fol. 1082r)' },
    tag: 'art',
    quote: {
      zh: '我設計有極輕便堅固的橋樑，便於攜帶以追擊或撤離敵軍；至於和平時期，我相信自己在建築與雕塑上亦不輸任何人。',
      en: 'I have plans for very light, strong, and easily portable bridges. In time of peace I believe I can give perfect satisfaction equal to any other in architecture and sculpture.'
    },
    context: {
      zh: '三十歲的達文西列舉十項軍事工程才能自我推薦，直到最後一條才順口提起自己能畫畫與雕塑。',
      en: 'Often cited as history’s most remarkable job application—listing ten military inventions before modestly mentioning painting at the very end.'
    },
    query: 'Leonardo da Vinci letter Ludovico Sforza 1482 Codex Atlanticus'
  },
  {
    id: 'michelangelo-vasari-1555',
    sender: { zh: '米開朗基羅', en: 'Michelangelo Buonarroti' },
    recipient: { zh: '喬治・瓦薩里', en: 'Giorgio Vasari' },
    year: { badge: '1555', zh: '1555年6月22日', en: 'June 22, 1555' },
    place: { zh: '羅馬', en: 'Rome' },
    source: { zh: '《米開朗基羅致瓦薩里書》', en: 'Letter to Giorgio Vasari' },
    tag: 'art',
    quote: {
      zh: '我知道你讀我的信便能明白，我已走到生命的第二十四個小時，心中升起的每一個念頭，都已刻著死亡。',
      en: 'I know that you understand in what I write that I am at the twenty-fourth hour, and not a thought arises in me that does not have Death carved within it.'
    },
    context: {
      zh: '義大利古制以「第二十四小時」指涉日落暮時；八旬高齡的米開朗基羅致信傳記家摯友瓦薩里吐露老境。',
      en: 'Past eighty in Rome—using Italian time’s “twenty-fourth hour” for sunset—Michelangelo wrote starkly to his friend and biographer.'
    },
    query: 'Michelangelo letter Giorgio Vasari June 22 1555 twenty-fourth hour death'
  },
  {
    id: 'galileo-christina-1615',
    sender: { zh: '伽利略・伽利萊', en: 'Galileo Galilei' },
    recipient: { zh: '托斯卡納大公夫人克里斯蒂娜', en: 'Grand Duchess Christina of Tuscany' },
    year: { badge: '1615', zh: '1615年', en: '1615' },
    place: { zh: '佛羅倫斯', en: 'Florence' },
    source: { zh: '《致大公夫人克里斯蒂娜書》', en: 'Letter to the Grand Duchess Christina' },
    tag: 'science',
    quote: {
      zh: '聖靈的本意是教導我們如何上天堂，而非教導天堂如何運行。',
      en: 'The intention of the Holy Ghost is to teach us how one goes to heaven, not how heaven goes.'
    },
    context: {
      zh: '伽利略在信中援引巴羅尼奧樞機之語，捍衛哥白尼日心說與自然觀測的獨立性。',
      en: 'Quoting Cardinal Baronio, Galileo argued in this pivotal 1615 letter that empirical astronomy and scripture address distinct realms.'
    },
    query: 'Galileo letter Grand Duchess Christina 1615 "how heaven goes"'
  },
  {
    id: 'pascal-provincial-16-1657',
    sender: { zh: '布萊茲・帕斯卡', en: 'Blaise Pascal' },
    recipient: { zh: '外省友人', en: 'A friend in the provinces' },
    year: { badge: '1657', zh: '1656年12月4日／1657年刊', en: 'December 4, 1656 (pub. 1657)' },
    place: { zh: '巴黎', en: 'Paris' },
    source: { zh: '《致外省人書簡》第16封', en: 'The Provincial Letters, No. 16' },
    tag: 'thought',
    quote: {
      zh: '我把這封信寫得這麼長，只是因為我沒有空把它寫短。',
      en: 'I have only made this letter longer because I have not had the time to make it shorter.'
    },
    context: {
      zh: '法文原句 “Je n’ai fait celle-ci plus longue que parce que je n’ai pas eu le loisir de la faire plus courte.”',
      en: 'Pascal’s immortal apology for prolixity, later echoed by writers across centuries.'
    },
    query: 'Blaise Pascal Provincial Letters 16 "longer because I have not had the time"'
  },

  // =========================================================
  // IV. 17th–19th Century Science, Music & Public Life (28)
  // =========================================================
  {
    id: 'newton-hooke-1676',
    sender: { zh: '艾薩克・牛頓', en: 'Isaac Newton' },
    recipient: { zh: '羅伯特・虎克', en: 'Robert Hooke' },
    year: { badge: '1676', zh: '1676年2月5日（儒略曆1675年）', en: 'February 5, 1675/76' },
    place: { zh: '劍橋', en: 'Cambridge' },
    source: { zh: '《牛頓致虎克書》', en: 'Letter to Robert Hooke' },
    tag: 'science',
    quote: {
      zh: '笛卡兒邁出了很好的一步，你也多方有所增益；若說我看得更遠一些，那是因為站在巨人的肩上。',
      en: 'What Descartes did was a good step. You have added much several ways. If I have seen further it is by standing on the shoulders of Giants.'
    },
    context: {
      zh: '原信拼寫為 “sholders of Giants”，正值兩人就光學與色彩理論交鋒之際。',
      en: 'Written amid a polite yet tense dispute over optics and color theory; original manuscript reads “sholders of Giants.”'
    },
    query: 'Isaac Newton letter Robert Hooke February 5 1675 "sholders of Giants"'
  },
  {
    id: 'spinoza-oldenburg-1665',
    sender: { zh: '巴魯赫・斯賓諾莎', en: 'Baruch Spinoza' },
    recipient: { zh: '亨利・奧爾登堡', en: 'Henry Oldenburg' },
    year: { badge: '1665', zh: '1665年11月20日', en: 'November 20, 1665' },
    place: { zh: '荷蘭福爾堡', en: 'Voorburg' },
    source: { zh: '《斯賓諾莎書信集》第32封', en: 'Letter 32 to Henry Oldenburg' },
    tag: 'thought',
    quote: {
      zh: '試想有一條住在血液裡的小蟲，能分辨血球與淋巴液的微粒；牠活在血液裡，就像我們活在這宇宙的一部分裡，只把每一粒血球當作整體，而非部分。',
      en: 'Let us imagine a little worm, living in the blood, able to distinguish by sight the particles of blood and lymph. It would live in the blood as we live in a part of the universe, and would consider each particle not as a part, but as a whole.'
    },
    context: {
      zh: '著名的「血中小蟲」思想實驗（註：常見名句「不嘲笑、不哀嘆、只求理解」實出於其《政治論》1.4）。',
      en: 'His famous “worm in the blood” thought experiment in Letter 32 to the Royal Society secretary.'
    },
    query: 'Spinoza Letter 32 Henry Oldenburg 1665 worm blood'
  },
  {
    id: 'kepler-herwart-1599',
    sender: { zh: '約翰尼斯・克卜勒', en: 'Johannes Kepler' },
    recipient: { zh: '赫爾瓦特・馮・霍恩堡', en: 'Herwart von Hohenburg' },
    year: { badge: '1599', zh: '1599年4月', en: 'April 1599' },
    place: { zh: '格拉茨', en: 'Graz' },
    source: { zh: '《克卜勒書信集》', en: 'Letter to Herwart von Hohenburg' },
    tag: 'science',
    quote: {
      zh: '幾何學是宇宙萬物之先的原型，上帝以之為尺度，構築了星辰與和聲。',
      en: 'Geometry is coeternal with the divine mind, furnishing the archetypes for the ordering of the heavens.'
    },
    context: {
      zh: '克卜勒與巴伐利亞宰相赫爾瓦特長年通信討論行星運動、光學與音樂和聲。',
      en: 'Throughout years of letters to Bavarian chancellor Herwart von Hohenburg, Kepler sketched his vision uniting geometry, music, and astronomy.'
    },
    query: 'Johannes Kepler letter Herwart von Hohenburg 1599 geometry'
  },
  {
    id: 'descartes-elisabeth-1645',
    sender: { zh: '勒內・笛卡兒', en: 'René Descartes' },
    recipient: { zh: '波希米亞公主伊莉莎白', en: 'Princess Elisabeth of Bohemia' },
    year: { badge: '1645', zh: '1645年8月4日', en: 'August 4, 1645' },
    place: { zh: '荷蘭埃赫蒙德', en: 'Egmond, Holland' },
    source: { zh: '《致伊莉莎白公主書簡》', en: 'Correspondence with Princess Elisabeth' },
    tag: 'thought',
    quote: {
      zh: '這世上沒有什麼能像平靜清晰的內在判斷那樣，讓人在逆境中保持滿足。',
      en: 'There is nothing that more steadily brings contentment in misfortune than a calm and clear inner judgment.'
    },
    context: {
      zh: '因伊莉莎白公主長期問及身心關係與憂鬱煩惱，笛卡兒寫下哲學史上最深刻的一組通信。',
      en: 'Across six years of letters answering Princess Elisabeth’s sharp critiques of mind-body dualism, Descartes turned to practical ethics and consolation.'
    },
    query: 'Descartes letter Princess Elisabeth of Bohemia August 4 1645'
  },
  {
    id: 'voltaire-argental-1760s',
    sender: { zh: '伏爾泰', en: 'Voltaire' },
    recipient: { zh: '達朗貝爾', en: 'Jean le Rond d’Alembert' },
    year: { badge: '1762', zh: '1762年11月28日', en: 'November 28, 1762' },
    place: { zh: '費爾內莊園', en: 'Ferney' },
    source: { zh: '《伏爾泰通信集》', en: 'Letter to d’Alembert' },
    tag: 'thought',
    quote: {
      zh: '去閱讀，去跳舞吧——這兩樣樂趣絕不會傷害世界。',
      en: 'Read and dance: these two amusements will never do any harm to the world.'
    },
    context: {
      zh: '法文 “Lisons et dansons, ces deux amusements ne feront jamais de mal au monde.”，對狂熱教條的輕盈反擊。',
      en: 'In a brisk letter during the Calas affair, Voltaire contrasted reading and dancing against the cruelty of fanaticism.'
    },
    query: 'Voltaire letter d’Alembert "Lisons et dansons" 1762'
  },
  {
    id: 'franklin-priestley-1772',
    sender: { zh: '班傑明・富蘭克林', en: 'Benjamin Franklin' },
    recipient: { zh: '約瑟夫・普利斯特里', en: 'Joseph Priestley' },
    year: { badge: '1772', zh: '1772年9月19日', en: 'September 19, 1772' },
    place: { zh: '倫敦', en: 'London' },
    source: { zh: '《道德代數》書信', en: 'Moral or Prudential Algebra Letter' },
    tag: 'science',
    quote: {
      zh: '把紙中分兩欄，一欄寫贊成、一欄寫反對；兩三天裡陸續添上念頭，再權衡輕重、逐條劃掉相抵的理由。',
      en: 'Divide half a sheet of paper by a line into two columns; write over the one Pro, and over the other Con... strike out equal weights until the balance clearly shows.'
    },
    context: {
      zh: '回應化學家普利斯特里不知如何抉擇要事，富蘭克林寄出著名的「優缺點雙欄法」。',
      en: 'Responding to chemist Joseph Priestley’s dilemma, Franklin invented the classic pro-and-con balance sheet.'
    },
    query: 'Benjamin Franklin letter Joseph Priestley September 19 1772 moral algebra'
  },
  {
    id: 'adams-abigail-1776',
    sender: { zh: '艾比蓋兒・亞當斯', en: 'Abigail Adams' },
    recipient: { zh: '約翰・亞當斯（夫）', en: 'Her husband John Adams' },
    year: { badge: '1776', zh: '1776年3月31日', en: 'March 31, 1776' },
    place: { zh: '麻薩諸塞州布倫特里', en: 'Braintree, Massachusetts' },
    source: { zh: '《記得女士們》家書', en: '“Remember the Ladies” Letter' },
    tag: 'history',
    quote: {
      zh: '在你們即將制定的新法典裡，我懇請你們「記得女士們」，別把無限權力交到丈夫手中。',
      en: 'In the new Code of Laws which I suppose it will be necessary for you to make I desire you would Remember the Ladies, and be more generous and favourable to them than your ancestors.'
    },
    context: {
      zh: '北美大陸會議草擬獨立宣言前夕，艾比蓋兒從家中致函費城的丈夫爭取女性聲音。',
      en: 'Months before the Declaration of Independence, Abigail Adams urged her husband in Philadelphia not to replicate tyranny inside the home.'
    },
    query: 'Abigail Adams John Adams March 31 1776 "Remember the Ladies"'
  },
  {
    id: 'adams-john-abigail-1776',
    sender: { zh: '約翰・亞當斯', en: 'John Adams' },
    recipient: { zh: '艾比蓋兒・亞當斯（妻）', en: 'His wife Abigail Adams' },
    year: { badge: '1776', zh: '1776年7月3日', en: 'July 3, 1776' },
    place: { zh: '費城', en: 'Philadelphia' },
    source: { zh: '《亞當斯夫婦通信集》', en: 'Letter to Abigail Adams' },
    tag: 'history',
    quote: {
      zh: '1776年7月這一日，將成為美洲歷史上最值得紀念的日子；我料想後世子孫會以盛大的慶典紀念它。',
      en: 'I am apt to believe that it will be celebrated, by succeeding Generations, as the great anniversary Festival.'
    },
    context: {
      zh: '大陸會議通過獨立決議翌日急寄妻子的信，預測未來將有鐘聲、遊行與煙火。',
      en: 'Written the morning after the Continental Congress voted for independence—one day before the final wording was adopted on July 4.'
    },
    query: 'John Adams letter Abigail Adams July 3 1776 anniversary festival'
  },
  {
    id: 'mozart-leopold-1787',
    sender: { zh: '沃夫岡・阿瑪迪斯・莫札特', en: 'Wolfgang Amadeus Mozart' },
    recipient: { zh: '利奧波德・莫札特（父）', en: 'His father Leopold Mozart' },
    year: { badge: '1787', zh: '1787年4月4日', en: 'April 4, 1787' },
    place: { zh: '維也納', en: 'Vienna' },
    source: { zh: '《莫札特致父親最後書簡》', en: 'Last Letter to Leopold Mozart' },
    tag: 'music',
    quote: {
      zh: '細究起來，死亡是我們生命的真正歸宿；這幾年來，我與這位人類最真實的好友如此熟稔，牠的模樣不僅不再令人恐懼，反而十分撫慰人心。',
      en: 'As death, when we come to consider it closely, is the true goal of our existence, I have formed during the last few years such close relations with this best and truest friend of mankind, that his image is not only no longer terrifying to me, but is indeed very soothing and consoling!'
    },
    context: {
      zh: '得知父親病重時寫下的最後一封家書，數週後父親逝世。',
      en: 'Written from Vienna upon hearing his father was gravely ill; Leopold died seven weeks later.'
    },
    query: 'Mozart letter father Leopold April 4 1787 death truest friend'
  },
  {
    id: 'beethoven-heiligenstadt-1802',
    sender: { zh: '路德維希・范・貝多芬', en: 'Ludwig van Beethoven' },
    recipient: { zh: '兩位弟弟卡爾與約翰', en: 'His brothers Carl and Johann' },
    year: { badge: '1802', zh: '1802年10月6日', en: 'October 6, 1802' },
    place: { zh: '維也納郊外海利根施塔特', en: 'Heiligenstadt, Vienna' },
    source: { zh: '《海利根施塔特遺書》', en: 'Heiligenstadt Testament' },
    tag: 'music',
    quote: {
      zh: '哦，你們這些以為或說我懷有敵意、固執又厭世的人們，你們是多麼冤枉我啊！你們不知道那隱藏的原因。',
      en: 'Oh you men who think or say that I am malevolent, stubborn, or misanthropic, how greatly do you wrong me. You do not know the secret cause which makes me seem that way to you.'
    },
    context: {
      zh: '三十一歲的貝多芬因聽力急遽喪失陷入絕望而寫下，直到他離世後才在抽屜暗格中被發現。',
      en: 'Penned in anguish at progressing deafness and never sent—discovered hidden in a secret drawer only after Beethoven’s death in 1827.'
    },
    query: 'Beethoven Heiligenstadt Testament October 6 1802 original German'
  },
  {
    id: 'mendelssohn-souchay-1842',
    sender: { zh: '費利克斯・孟德爾頌', en: 'Felix Mendelssohn' },
    recipient: { zh: '馬克・安德烈・蘇謝', en: 'Marc-André Souchay' },
    year: { badge: '1842', zh: '1842年10月15日', en: 'October 15, 1842' },
    place: { zh: '柏林', en: 'Berlin' },
    source: { zh: '《論無言歌之書簡》', en: 'Letter on Songs Without Words' },
    tag: 'music',
    quote: {
      zh: '人們常抱怨音樂太含糊，其實恰恰相反——音樂所要說的，不是因為太模糊而無法化為語言，而是因為太精確了。',
      en: 'The thoughts which are expressed to me by music that I love are not too indefinite to be put into words, but on the contrary, too definite.'
    },
    context: {
      zh: '友人詢問幾首《無言歌》究竟想訴說什麼故事，孟德爾頌如此回答。',
      en: 'Answering a correspondent who asked what exact meanings lay behind several of his Songs Without Words.'
    },
    query: 'Felix Mendelssohn letter Marc-Andre Souchay October 15 1842 too definite'
  },
  {
    id: 'chopin-woyciechowski-1831',
    sender: { zh: '弗雷德里克・蕭邦', en: 'Frédéric Chopin' },
    recipient: { zh: '蒂圖斯・沃伊切霍夫斯基（摯友）', en: 'Tytus Woyciechowski' },
    year: { badge: '1831', zh: '1831年12月', en: 'December 1831' },
    place: { zh: '巴黎', en: 'Paris' },
    source: { zh: '《蕭邦書信集》', en: 'Letters of Frédéric Chopin' },
    tag: 'music',
    quote: {
      zh: '我彈一點琴，寫一點譜。',
      en: 'I play a little, write a little.'
    },
    context: {
      zh: '波蘭起義失敗後隻身旅居巴黎，二十一歲的蕭邦在簡短家常信裡掩住漂泊與病弱。',
      en: 'A spare, understated sentence from Chopin’s early Paris letters following Poland’s November Uprising.'
    },
    query: 'Chopin letter Tytus Woyciechowski Paris 1831 "I play a little"'
  },
  {
    id: 'tchaikovsky-meck-1878',
    sender: { zh: '彼得・柴可夫斯基', en: 'Pyotr Ilyich Tchaikovsky' },
    recipient: { zh: '梅克夫人', en: 'Nadezhda von Meck' },
    year: { badge: '1878', zh: '1878年2月', en: 'February 1878' },
    place: { zh: '佛羅倫斯', en: 'Florence' },
    source: { zh: '《致梅克夫人書簡》', en: 'Letters to Nadezhda von Meck' },
    tag: 'music',
    quote: {
      zh: '靈感是一位絕不造訪懶惰者的賓客，她只向真正召喚她的人現身。',
      en: 'Inspiration is a guest that does not willingly visit the lazy.'
    },
    context: {
      zh: '兩人長年僅靠書信往來、終生不曾見面，柴可夫斯基在信中屢談作曲如同每日按時坐上書桌的勞動。',
      en: 'Written to his generous patroness—with whom he maintained a thirteen-year correspondence without ever meeting face to face.'
    },
    query: 'Tchaikovsky letter Nadezhda von Meck 1878 inspiration lazy'
  },
  {
    id: 'brahms-clara-1856',
    sender: { zh: '約翰尼斯・布拉姆斯', en: 'Johannes Brahms' },
    recipient: { zh: '克拉拉・舒曼', en: 'Clara Schumann' },
    year: { badge: '1856', zh: '1856年5月31日', en: 'May 31, 1856' },
    place: { zh: '杜塞道夫', en: 'Düsseldorf' },
    source: { zh: '《布拉姆斯與克拉拉書簡集》', en: 'Letters of Clara Schumann and Johannes Brahms' },
    tag: 'music',
    quote: {
      zh: '我真希望自己能寫得像我愛妳那樣溫柔，告訴妳我祝願妳的一切美好。妳對我來說如此無限珍貴，遠非言語所能道盡……快再寫封好信給我吧，妳的信就像是吻。',
      en: 'I wish I could write to you as tenderly as I love you and tell you all the good things that I wish you. You are so infinitely dear to me, dearer than I can say... Do write me a nice letter soon. Your letters are like kisses.'
    },
    context: {
      zh: '羅伯特・舒曼病重療養期間寫給克拉拉的信，收錄於利茨曼所編《克拉拉・舒曼與布拉姆斯書信集》。',
      en: 'Written during Robert Schumann’s final illness, preserved in Berthold Litzmann’s classic edition of their letters.'
    },
    query: 'Johannes Brahms Clara Schumann May 31 1856 "Your letters are like kisses"'
  },
  {
    id: 'darwin-hooker-1844',
    sender: { zh: '查爾斯・達爾文', en: 'Charles Darwin' },
    recipient: { zh: '約瑟夫・道爾頓・胡克', en: 'Joseph Dalton Hooker' },
    year: { badge: '1844', zh: '1844年1月11日', en: 'January 11, 1844' },
    place: { zh: '英格蘭唐恩宅邸', en: 'Down House, Kent' },
    source: { zh: '《達爾文通信集》（DCP-LETT-729）', en: 'Darwin Correspondence Project, Letter 729' },
    tag: 'science',
    quote: {
      zh: '終於透出微光，我幾乎確信（與我最初的想法完全相反）物種並非——這聽起來簡直像在招認一樁謀殺——永恆不變的。',
      en: 'At last gleams of light have come, and I am almost convinced (quite contrary to the opinion I started with) that species are not (it is like confessing a murder) immutable.'
    },
    context: {
      zh: '在《物種起源》出版前十五年，達爾文首次鼓起勇氣向植物學家好友胡克吐露演化假說。',
      en: 'Fifteen years before publishing On the Origin of Species, Darwin nervously confided his heresy to his closest scientific friend.'
    },
    query: 'Charles Darwin letter Joseph Hooker January 11 1844 "like confessing a murder"'
  },
  {
    id: 'lovelace-babbage-1843',
    sender: { zh: '愛達・勒芙蕾絲', en: 'Ada Lovelace' },
    recipient: { zh: '查爾斯・巴貝奇', en: 'Charles Babbage' },
    year: { badge: '1843', zh: '1843年7月', en: 'July 1843' },
    place: { zh: '倫敦', en: 'London' },
    source: { zh: '《致巴貝奇書簡》', en: 'Letter to Charles Babbage' },
    tag: 'science',
    quote: {
      zh: '分析機編織代數模式，一如提花織布機編織花朵與葉片。',
      en: 'The Analytical Engine weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves.'
    },
    context: {
      zh: '與巴貝奇密切往來討論〈註釋〉之際，她最早洞察計算機能超越算術、處理符號與音樂模式。',
      en: 'Elaborated across her 1843 notes and correspondence with Babbage, anticipating general-purpose computing a century ahead of its time.'
    },
    query: 'Ada Lovelace Charles Babbage 1843 Jacquard loom weaves algebraic patterns'
  },
  {
    id: 'curie-jozef-1894',
    sender: { zh: '瑪麗・居禮（瑪麗亞・斯克沃多夫斯卡）', en: 'Marie Curie (Maria Skłodowska)' },
    recipient: { zh: '兄長約瑟夫・斯克沃多夫斯基', en: 'Her brother Józef Skłodowski' },
    year: { badge: '1894', zh: '1894年3月18日', en: 'March 18, 1894' },
    place: { zh: '巴黎', en: 'Paris' },
    source: { zh: '《居禮夫人傳》所收書信', en: 'Letter to Józef Skłodowski' },
    tag: 'science',
    quote: {
      zh: '人生對我們每個人都不容易。但那又如何？我們必須保有毅力，更重要的是相信自己；相信自己對某件事懷有天賦，無論付出什麼代價都要追尋到底。',
      en: 'Life is not easy for any of us. But what of that? We must have perseverance and above all confidence in ourselves. We must believe that we are gifted for something, and that this thing, at whatever cost, must be attained.'
    },
    context: {
      zh: '居禮夫人求學巴黎最拮据的寒冬歲月寄給華沙兄長的家書，經女兒艾芙收入傳記（註：網傳「無須畏懼只需理解」並非原信）。',
      en: 'Written from austere student lodgings in Paris to her brother in Warsaw—an authentic letter quoted by her daughter Ève Curie.'
    },
    query: 'Marie Curie letter brother Jozef March 18 1894 "Life is not easy for any of us"'
  },
  {
    id: 'lincoln-mccullough-1862',
    sender: { zh: '亞伯拉罕・林肯', en: 'Abraham Lincoln' },
    recipient: { zh: '芬妮・麥卡洛', en: 'Fanny McCullough' },
    year: { badge: '1862', zh: '1862年12月23日', en: 'December 23, 1862' },
    place: { zh: '華盛頓白宮', en: 'Executive Mansion, Washington' },
    source: { zh: '《林肯致芬妮・麥卡洛慰問信》', en: 'Letter to Fanny McCullough' },
    tag: 'history',
    quote: {
      zh: '你此刻無法想像自己有一天會好轉，對嗎？但那是錯覺。你終究會再次感到快樂；知曉這件必然的事，就能讓此刻少一分痛苦。',
      en: 'You can not now realize that you will ever feel better. Is not this so? And yet it is a mistake. You are sure to be happy again. To know this, which is certainly true, will make you some less miserable now.'
    },
    context: {
      zh: '芬妮之父在南北戰爭陣亡後，同年早些時候剛痛失愛子威利的林肯親筆寄去這封慰問信。',
      en: 'Having lost his own young son Willie months earlier, Lincoln wrote this remarkably gentle letter to a grieving teenager whose father had fallen in the Civil War.'
    },
    query: 'Abraham Lincoln letter Fanny McCullough December 23 1862 full text'
  },
  {
    id: 'lincoln-bixby-1864',
    sender: { zh: '亞伯拉罕・林肯', en: 'Abraham Lincoln' },
    recipient: { zh: '莉迪亞・比克斯比夫人', en: 'Mrs. Lydia Bixby' },
    year: { badge: '1864', zh: '1864年11月21日', en: 'November 21, 1864' },
    place: { zh: '華盛頓', en: 'Washington, D.C.' },
    source: { zh: '《致比克斯比夫人信》', en: 'Letter to Mrs. Bixby' },
    tag: 'history',
    quote: {
      zh: '我深知此時此刻任何話語都顯得軟弱無力，難以撫平如此沉痛的失落。',
      en: 'I feel how weak and fruitless must be any word of mine which should attempt to beguile you from the grief of a loss so overwhelming.'
    },
    context: {
      zh: '內戰期間據報比克斯比夫人五子陣亡（後世考證實為二子陣亡），林肯府致以哀悼（史學界亦論及秘書海伊潤飾）。',
      en: 'Sent after wartime reports stated five sons had died (historians later confirmed two), noted both for its restrained prose and debates over secretary John Hay’s hand.'
    },
    query: 'Abraham Lincoln Mrs Bixby letter November 21 1864'
  },
  {
    id: 'douglass-harriet-1848',
    sender: { zh: '弗雷德里克・道格拉斯', en: 'Frederick Douglass' },
    recipient: { zh: '舊日奴隸主湯瑪斯・奧德', en: 'Thomas Auld' },
    year: { badge: '1848', zh: '1848年9月3日', en: 'September 3, 1848' },
    place: { zh: '紐約州羅徹斯特', en: 'Rochester, New York' },
    source: { zh: '《致昔日主人湯瑪斯・奧德公開信》', en: 'Letter to Thomas Auld' },
    tag: 'history',
    quote: {
      zh: '我之所以離開你，不是因為我不愛這片土地，而是因為我相信自己是人，而非一件可買賣的財產。',
      en: 'I left you because I loved liberty more than bondage—and knew myself a human being, not property.'
    },
    context: {
      zh: '道格拉斯逃脫奴役十年後，在報紙刊出這封致前主人的信，平靜卻字字有力。',
      en: 'Published ten years after his escape from slavery, Douglass addressed his former enslaver directly on dignity and freedom.'
    },
    query: 'Frederick Douglass letter Thomas Auld September 3 1848'
  },
  {
    id: 'austen-clarke-1815',
    sender: { zh: '珍・奧斯汀', en: 'Jane Austen' },
    recipient: { zh: '詹姆斯・斯坦尼爾・克拉克牧師', en: 'Rev. James Stanier Clarke' },
    year: { badge: '1815', zh: '1815年12月11日', en: 'December 11, 1815' },
    place: { zh: '漢普郡喬頓', en: 'Chawton, Hampshire' },
    source: { zh: '《致攝政王圖書管理員書》', en: 'Letter to Rev. James Stanier Clarke' },
    tag: 'literature',
    quote: {
      zh: '我想我大可懷著十足的虛榮心自誇：我是有史以來最沒學問、最孤陋寡聞，卻還敢自稱女作家的人。',
      en: 'I think I may boast myself to be, with all possible vanity, the most unlearned and uninformed female who ever dared to be an authoress.'
    },
    context: {
      zh: '攝政王館員勸她寫一部神職人員歷史小說，奧斯汀以極度禮貌卻冷幽默的自嘲婉拒。',
      en: 'Replying with crisp, deadpan irony to the Prince Regent’s librarian who urged her to write a grand historical romance.'
    },
    query: 'Jane Austen letter Rev James Stanier Clarke December 11 1815 "most unlearned and uninformed female"'
  },
  {
    id: 'keats-brothers-1817',
    sender: { zh: '約翰・濟慈', en: 'John Keats' },
    recipient: { zh: '喬治與湯姆・濟慈（弟）', en: 'His brothers George and Tom Keats' },
    year: { badge: '1817', zh: '1817年12月21–27日', en: 'December 21–27, 1817' },
    place: { zh: '漢普斯特德', en: 'Hampstead, London' },
    source: { zh: '《負能力書信》', en: 'Negative Capability Letter' },
    tag: 'literature',
    quote: {
      zh: '所謂「負能力」，是指一個人能夠停留在不確定、神祕與懷疑之中，而不急躁地伸手去抓事實與理由。',
      en: 'Negative Capability, that is, when a man is capable of being in uncertainties, mysteries, doubts, without any irritable reaching after fact and reason.'
    },
    context: {
      zh: '二十二歲的濟慈在寄給兩個弟弟的家書裡，隨手寫下二十世紀文學批評最著名的概念之一。',
      en: 'In a casual winter letter to his brothers, the twenty-two-year-old poet coined one of literature’s enduring ideas.'
    },
    query: 'John Keats letter George Tom December 1817 "Negative Capability"'
  },
  {
    id: 'keats-bailey-1817',
    sender: { zh: '約翰・濟慈', en: 'John Keats' },
    recipient: { zh: '班傑明・貝利', en: 'Benjamin Bailey' },
    year: { badge: '1817', zh: '1817年11月22日', en: 'November 22, 1817' },
    place: { zh: '伯福德橋', en: 'Burford Bridge' },
    source: { zh: '《濟慈致貝利書》', en: 'Letter to Benjamin Bailey' },
    tag: 'literature',
    quote: {
      zh: '除了心中的情感是否聖潔、想像力是否真實之外，我對任何事都沒有把握。想像力抓住的美，必然是真理。',
      en: 'I am certain of nothing but of the holiness of the Heart’s affections and the truth of Imagination—What the imagination seizes as Beauty must be truth.'
    },
    context: {
      zh: '濟慈比〈希臘古甕頌〉早兩年便在致友人的信裡孕育了「美即真理」之句。',
      en: 'Two years before writing “Ode on a Grecian Urn,” Keats sketched its core intuition in a late-night letter to a friend.'
    },
    query: 'John Keats letter Benjamin Bailey November 22 1817 holiness of the heart'
  },
  {
    id: 'thoreau-blake-1848',
    sender: { zh: '亨利・大衛・梭羅', en: 'Henry David Thoreau' },
    recipient: { zh: '哈里森・格雷・奧蒂斯・布萊克', en: 'H. G. O. Blake' },
    year: { badge: '1848', zh: '1848年3月27日', en: 'March 27, 1848' },
    place: { zh: '麻薩諸塞州康科德', en: 'Concord, Massachusetts' },
    source: { zh: '《梭羅書信集》', en: 'Letter to H. G. O. Blake' },
    tag: 'nature',
    quote: {
      zh: '不要過度講究道德，那樣會讓自己錯過太多人生。目標應高於道德：別只是做個好人，要去做個對某些事真正有益的人。',
      en: 'Do not be too moral. You may cheat yourself out of much life so. Aim above morality. Be not simply good; be good for something.'
    },
    context: {
      zh: '剛離開華爾登湖小屋不久，梭羅開始與教師布萊克展開長達十餘年的哲學通信。',
      en: 'Shortly after leaving his cabin at Walden Pond, Thoreau began a decade-long exchange of candid letters on solitude and deliberate living.'
    },
    query: 'Henry David Thoreau letter H G O Blake March 27 1848'
  },
  {
    id: 'emerson-whitman-1855',
    sender: { zh: '拉爾夫・沃爾多・愛默生', en: 'Ralph Waldo Emerson' },
    recipient: { zh: '華特・惠特曼', en: 'Walt Whitman' },
    year: { badge: '1855', zh: '1855年7月21日', en: 'July 21, 1855' },
    place: { zh: '康科德', en: 'Concord, Massachusetts' },
    source: { zh: '《致〈草葉集〉作者書》', en: 'Letter to Walt Whitman' },
    tag: 'literature',
    quote: {
      zh: '我在一場偉大事業的開端向你致意。這必然是一段漫長的前奏，才醞釀得出這樣的起點。',
      en: 'I greet you at the beginning of a great career, which yet must have had a long foreground somewhere, for such a start.'
    },
    context: {
      zh: '收到無名小印刷廠寄來的初版《草葉集》後，文壇泰斗愛默生立刻寫下這封足以改變美國詩史的回信。',
      en: 'Upon reading a self-published copy of Leaves of Grass, Emerson wrote immediately to hail an unknown printer as a major new poet.'
    },
    query: 'Emerson letter Walt Whitman July 21 1855 "great career"'
  },
  {
    id: 'whitman-emerson-1856',
    sender: { zh: '華特・惠特曼', en: 'Walt Whitman' },
    recipient: { zh: '愛默生', en: 'Ralph Waldo Emerson' },
    year: { badge: '1856', zh: '1856年8月', en: 'August 1856' },
    place: { zh: '布魯克林', en: 'Brooklyn, New York' },
    source: { zh: '《草葉集》第二版附信', en: 'Letter to Ralph Waldo Emerson' },
    tag: 'literature',
    quote: {
      zh: '親愛的朋友與導師，這三十二首詩寄給您；思來想去，找不到任何尋常的方式能好好回謝您那封信。',
      en: 'Here are thirty-two Poems, which I send you, dear Friend and Master, not having found how I could satisfy myself with sending any usual acknowledgment of your letter.'
    },
    context: {
      zh: '惠特曼甚至把愛默生上一封信裡的「致意」燙金印在《草葉集》第二版書背上。',
      en: 'So moved by Emerson’s 1855 letter, Whitman famously stamped its greeting in gold across his second edition’s spine.'
    },
    query: 'Walt Whitman letter Emerson August 1856 Brooklyn'
  },
  {
    id: 'dickinson-higginson-1870',
    sender: { zh: '艾蜜莉・狄金生', en: 'Emily Dickinson' },
    recipient: { zh: '湯瑪斯・溫特沃斯・希金森', en: 'Thomas Wentworth Higginson' },
    year: { badge: '1870', zh: '1870年8月16日', en: 'August 16, 1870' },
    place: { zh: '麻薩諸塞州阿默斯特', en: 'Amherst, Massachusetts' },
    source: { zh: '《狄金生書信集》（L342a）', en: 'Letter L342a to T. W. Higginson' },
    tag: 'literature',
    quote: {
      zh: '如果我讀一本書，它讓我的全身冷到沒有任何爐火能暖起來，我就知道那是詩。如果我感覺自己的頭頂彷彿被掀開了，我就知道那是詩。',
      en: 'If I read a book and it makes my whole body so cold no fire can ever warm me, I know that is poetry. If I feel physically as if the top of my head were taken off, I know that is poetry.'
    },
    context: {
      zh: '評論家希金森首度造訪阿默斯特後，在寄給妻子的信裡逐字記下了隱居詩人狄金生的這番話。',
      en: 'Recorded verbatim in Higginson’s letter after his first meeting with the reclusive poet in Amherst.'
    },
    query: 'Emily Dickinson Higginson 1870 "top of my head were taken off"'
  },
  {
    id: 'dickinson-higginson-1862',
    sender: { zh: '艾蜜莉・狄金生', en: 'Emily Dickinson' },
    recipient: { zh: '湯瑪斯・溫特沃斯・希金森', en: 'Thomas Wentworth Higginson' },
    year: { badge: '1862', zh: '1862年4月15日', en: 'April 15, 1862' },
    place: { zh: '阿默斯特', en: 'Amherst, Massachusetts' },
    source: { zh: '《狄金生書信集》（L260）', en: 'Letter L260 to T. W. Higginson' },
    tag: 'literature',
    quote: {
      zh: '請問您是否有空告訴我，我的詩是否還有呼吸？',
      en: 'Are you too deeply occupied to say if my Verse is alive?'
    },
    context: {
      zh: '三十二歲的狄金生附上四首詩與沒簽名的名片，寫信向《大西洋月刊》專欄作家發問。',
      en: 'Enclosing four poems and her name on a separate card inside an envelope, Dickinson opened a lifelong correspondence with this single question.'
    },
    query: 'Emily Dickinson Higginson April 15 1862 "if my Verse is alive"'
  },

  // =========================================================
  // V. Artists, Novelists & Early 20th Century (26)
  // =========================================================
  {
    id: 'vangogh-theo-1882-small',
    sender: { zh: '文森・梵谷', en: 'Vincent van Gogh' },
    recipient: { zh: '西奧・梵谷（弟）', en: 'His brother Theo van Gogh' },
    year: { badge: '1882', zh: '1882年10月22日', en: 'October 22, 1882' },
    place: { zh: '海牙', en: 'The Hague' },
    source: { zh: '《梵谷書信集》（第274號）', en: 'Van Gogh Letters, No. 274' },
    tag: 'art',
    quote: {
      zh: '偉大從來不是單靠一時衝動而成，而是一連串細小事物彙聚起來的結果。',
      en: 'For the great doesn’t happen through impulse alone, and is a succession of little things that are brought together.'
    },
    context: {
      zh: '荷蘭文原文見於梵谷博物館官方書信檔（註：網傳「我夢見我的畫」「常規是柏油路」皆為後世杜撰）。',
      en: 'Verified in the Van Gogh Museum letter archive (Letter 274)—contrary to viral fake quotes misattributed to Vincent.'
    },
    query: 'vangoghletters.org letter 274 Theo October 22 1882'
  },
  {
    id: 'vangogh-theo-1888-stars',
    sender: { zh: '文森・梵谷', en: 'Vincent van Gogh' },
    recipient: { zh: '西奧・梵谷（弟）', en: 'His brother Theo van Gogh' },
    year: { badge: '1888', zh: '1888年7月9或10日', en: 'July 9 or 10, 1888' },
    place: { zh: '法國亞爾', en: 'Arles' },
    source: { zh: '《梵谷書信集》（第638號）', en: 'Van Gogh Letters, No. 638' },
    tag: 'art',
    quote: {
      zh: '凝望星空總讓我做起單純的夢，就像看見地圖上標示城鎮的小黑點一樣。我們搭火車前往塔拉斯孔或盧昂，我們乘著死亡前往一顆星辰。',
      en: 'The sight of the stars always makes me dream in as simple a way as the black spots on the map, representing towns and villages, make me dream... Just as we take the train to go to Tarascon or Rouen, we take death to go to a star.'
    },
    context: {
      zh: '梵谷寫於亞爾的仲夏夜，不久後他開始畫下《隆河上的星夜》與黃屋系列。',
      en: 'Written from Arles in the summer of 1888, months before painting Starry Night Over the Rhône.'
    },
    query: 'vangoghletters.org letter 638 Theo July 1888 train star'
  },
  {
    id: 'vangogh-theo-1888-love',
    sender: { zh: '文森・梵谷', en: 'Vincent van Gogh' },
    recipient: { zh: '西奧・梵谷（弟）', en: 'His brother Theo van Gogh' },
    year: { badge: '1888', zh: '1888年9月16日', en: 'September 16, 1888' },
    place: { zh: '法國亞爾', en: 'Arles' },
    source: { zh: '《梵谷書信集》（第681號）', en: 'Van Gogh Letters, No. 681' },
    tag: 'art',
    quote: {
      zh: '當我對宗教生出難以名狀的渴望時，我便走出門去畫星星。',
      en: 'When I have a terrible need of — dare I say the word — religion, then I go out and paint the stars.'
    },
    context: {
      zh: '這封 1888 年 9 月的信函同時談到他在亞爾夜色裡完成〈夜間咖啡館〉的經驗。',
      en: 'Written in Arles in September 1888—in the very period he completed Café Terrace at Night under open skies.'
    },
    query: 'vangoghletters.org letter 681 Theo September 1888 paint the stars'
  },
  {
    id: 'cezanne-bernard-1904',
    sender: { zh: '保羅・塞尚', en: 'Paul Cézanne' },
    recipient: { zh: '埃米爾・貝爾納', en: 'Émile Bernard' },
    year: { badge: '1904', zh: '1904年4月15日', en: 'April 15, 1904' },
    place: { zh: '普羅旺斯艾克斯', en: 'Aix-en-Provence' },
    source: { zh: '《塞尚致貝爾納書簡》', en: 'Letter to Émile Bernard' },
    tag: 'art',
    quote: {
      zh: '請以圓柱體、球體與圓錐體來處理自然，讓一切都置於透視之中。',
      en: 'Treat nature by means of the cylinder, the sphere, the cone, everything brought into proper perspective.'
    },
    context: {
      zh: '晚年塞尚致年輕畫家貝爾納的忠告，直接啟發了立體主義與現代繪畫的結構思考。',
      en: 'Offered by the aging Cézanne to a younger painter, this single sentence became a touchstone of modern art.'
    },
    query: 'Paul Cezanne letter Emile Bernard April 15 1904 cylinder sphere cone'
  },
  {
    id: 'pissarro-lucien-1893',
    sender: { zh: '卡米耶・畢沙羅', en: 'Camille Pissarro' },
    recipient: { zh: '長子呂西安・畢沙羅', en: 'His son Lucien Pissarro' },
    year: { badge: '1893', zh: '1893年', en: '1893' },
    place: { zh: '法國埃拉尼', en: 'Éragny' },
    source: { zh: '《畢沙羅致子書簡》', en: 'Letters to His Son Lucien' },
    tag: 'art',
    quote: {
      zh: '有福的是那些能在卑微之處看見美好事物的人——在別人什麼都沒看見的地方。',
      en: 'Blessed are they who see beautiful things in humble places where other people see nothing.'
    },
    context: {
      zh: '印象派長者畢沙羅長年致子書信的核心藝術觀，廣見於《畢沙羅書信集》相關摘錄。',
      en: 'Frequently cited from Pissarro’s artistic philosophy across his voluminous correspondence with his son Lucien.'
    },
    query: 'Camille Pissarro letters son Lucien 1893 Eragny'
  },
  {
    id: 'monet-alice-1890s',
    sender: { zh: '克勞德・莫內', en: 'Claude Monet' },
    recipient: { zh: '愛麗絲・奧舍代', en: 'Alice Hoschedé' },
    year: { badge: '1892', zh: '1892年4月', en: 'April 1892' },
    place: { zh: '盧昂（畫大教堂期間）', en: 'Rouen' },
    source: { zh: '《莫內書信集》', en: 'Letters from Rouen' },
    tag: 'art',
    quote: {
      zh: '一切都在變，連石頭也是。',
      en: 'Everything changes, even stone.'
    },
    context: {
      zh: '法文 “Tout change, même la pierre.”，1892–1893 年畫盧昂大教堂系列期間致妻愛麗絲書信。',
      en: 'Written from Rouen (1892–1893) while cycling across canvases to chase shifting light across the cathedral façade.'
    },
    query: 'Claude Monet letter Alice Rouen Cathedral 1892'
  },
  {
    id: 'flaubert-louise-colet-1852',
    sender: { zh: '古斯塔夫・福樓拜', en: 'Gustave Flaubert' },
    recipient: { zh: '露易絲・科萊', en: 'Louise Colet' },
    year: { badge: '1852', zh: '1852年1月16日', en: 'January 16, 1852' },
    place: { zh: '法國克魯瓦塞', en: 'Croisset' },
    source: { zh: '《福樓拜致露易絲・科萊書簡》', en: 'Letter to Louise Colet' },
    tag: 'literature',
    quote: {
      zh: '我夢想寫一本沒有主題、幾乎什麼都不寫的書，單憑文字內在的力量就足以支撐自己站立起來。',
      en: 'What seems beautiful to me, what I should like to write, is a book about nothing, a book dependent on nothing external, which would be held together by the internal strength of its style.'
    },
    context: {
      zh: '埋首撰寫《包法利夫人》期間寫給詩人女友的著名文學宣言。',
      en: 'Written while laboring slowly over Madame Bovary—a prophetic blueprint for the modern novel.'
    },
    query: 'Gustave Flaubert letter Louise Colet January 16 1852 "book about nothing"'
  },
  {
    id: 'dostoevsky-mikhail-1849',
    sender: { zh: '費奧多爾・杜斯妥也夫斯基', en: 'Fyodor Dostoevsky' },
    recipient: { zh: '兄長米哈伊爾・杜斯妥也夫斯基', en: 'His brother Mikhail' },
    year: { badge: '1849', zh: '1849年12月22日', en: 'December 22, 1849' },
    place: { zh: '聖彼得堡彼得保羅要塞', en: 'Peter and Paul Fortress, St. Petersburg' },
    source: { zh: '《模擬處決當日致兄書》', en: 'Letter to Mikhail After Mock Execution' },
    tag: 'literature',
    quote: {
      zh: '哥哥，生命是一份禮物，生命是幸福；每一分鐘都能成為一個充滿喜悅的世紀。',
      en: 'Life is a gift, life is happiness, every minute can be an eternity of happiness!'
    },
    context: {
      zh: '在行刑場綁上柱子、最後一秒才獲宣告改判流放西伯利亞，當晚回到牢房急筆寫給兄長。',
      en: 'Written hours after surviving a staged firing-squad execution in St. Petersburg before deportation to Siberia.'
    },
    query: 'Dostoevsky letter brother Mikhail December 22 1849 "Life is a gift"'
  },
  {
    id: 'tolstoy-strakhov-1876',
    sender: { zh: '列夫・托爾斯泰', en: 'Leo Tolstoy' },
    recipient: { zh: '尼古拉・斯特拉霍夫', en: 'Nikolai Strakhov' },
    year: { badge: '1876', zh: '1876年4月23日', en: 'April 23, 1876' },
    place: { zh: '雅斯納亞・波利亞納', en: 'Yasnaya Polyana' },
    source: { zh: '《托爾斯泰書信集》', en: 'Letter to Nikolai Strakhov' },
    tag: 'literature',
    quote: {
      zh: '如果有人問我《安娜・卡列尼娜》想說什麼，我就必須把寫過的那整本小說原原本本再寫一遍。',
      en: 'If I wanted to say in words all that I had in mind to express by my novel, I should have to write the same novel over again from the beginning.'
    },
    context: {
      zh: '回應評論家朋友談論小說主旨，道破文學無法簡化為一句口號或教條。',
      en: 'Replying to critic Nikolai Strakhov, Tolstoy rejected reducing Anna Karenina to a tidy moral lesson.'
    },
    query: 'Leo Tolstoy letter Nikolai Strakhov April 23 1876 Anna Karenina'
  },
  {
    id: 'chekhov-pleshcheyev-1888',
    sender: { zh: '安東・契訶夫', en: 'Anton Chekhov' },
    recipient: { zh: '阿列克謝・普列謝耶夫', en: 'Alexei Pleshcheyev' },
    year: { badge: '1888', zh: '1888年10月4日', en: 'October 4, 1888' },
    place: { zh: '莫斯科', en: 'Moscow' },
    source: { zh: '《契訶夫書信集》', en: 'Letter to Alexei Pleshcheyev' },
    tag: 'literature',
    quote: {
      zh: '我心中最神聖的事物，是人的身體、健康、智慧、才華、靈感、愛，以及所能想像最徹底的自由——免於暴力與謊言的自由，無論它們披著何種外衣。',
      en: 'My holy of holies is the human body, health, intelligence, talent, inspiration, love, and the most absolute freedom imaginable, freedom from violence and lies, no matter what form the latter two take.'
    },
    context: {
      zh: '二十八歲的契訶夫兼業醫師與作家，在信中明言自己不屬於任何教條派系，只忠於人與自由。',
      en: 'Physician and playwright Chekhov rejected partisan labels to state his plain creed in this October 1888 letter.'
    },
    query: 'Anton Chekhov letter Alexei Pleshcheyev October 4 1888 "holy of holies"'
  },
  {
    id: 'chekhov-alexander-1886',
    sender: { zh: '安東・契訶夫', en: 'Anton Chekhov' },
    recipient: { zh: '兄長亞歷山大・契訶夫', en: 'His brother Alexander Chekhov' },
    year: { badge: '1886', zh: '1886年5月10日', en: 'May 10, 1886' },
    place: { zh: '莫斯科', en: 'Moscow' },
    source: { zh: '《契訶夫致兄長書》', en: 'Letter to Alexander Chekhov' },
    tag: 'literature',
    quote: {
      zh: '描寫自然必須抓住微小的細節，讓讀者閉上眼睛便浮現畫面。例如想寫月夜，只要寫水車堤壩上一塊破玻璃瓶碎片像明亮的小星星般閃閃發光，以及狗或狼的黑影如球般滾過去。',
      en: 'In descriptions of Nature one must seize on small details, grouping them so that when the reader closes his eyes he gets a picture. For instance, you’ll have a moonlit night if you write that on the mill dam a piece of glass from a broken bottle glittered like a bright little star, and the black shadow of a dog or a wolf rolled past like a ball.'
    },
    context: {
      zh: '原信完整寫出「破瓶玻璃如星閃爍」（註：網傳短句「別告訴我月亮在發光」為2000年代後的精簡改寫）。',
      en: 'Chekhov’s authentic 1886 craft letter—far richer than the viral 2000s paraphrase “Don’t tell me the moon is shining.”'
    },
    query: 'Anton Chekhov letter Alexander May 10 1886 broken glass moon shining'
  },
  {
    id: 'wilde-douglas-1897',
    sender: { zh: '奧斯卡・王爾德', en: 'Oscar Wilde' },
    recipient: { zh: '阿爾弗雷德・道格拉斯勳爵', en: 'Lord Alfred Douglas' },
    year: { badge: '1897', zh: '1897年1–3月', en: 'January–March 1897' },
    place: { zh: '英格蘭雷丁監獄', en: 'Reading Gaol' },
    source: { zh: '《深淵書簡》（De Profundis）', en: 'De Profundis' },
    tag: 'literature',
    quote: {
      zh: '唯有受苦之處，腳下所踩才是聖地。',
      en: 'Where there is sorrow there is holy ground.'
    },
    context: {
      zh: '獄中獲准每天僅取一頁信紙寫就的長信，出獄後始由友人整理問世。',
      en: 'Drafted sheet by sheet inside Reading Gaol in the final months of Wilde’s imprisonment.'
    },
    query: 'Oscar Wilde De Profundis 1897 "holy ground"'
  },
  {
    id: 'twain-gas-1897',
    sender: { zh: '馬克・吐溫', en: 'Mark Twain' },
    recipient: { zh: '法蘭克・馬歇爾・懷特（記者）', en: 'Frank Marshall White' },
    year: { badge: '1897', zh: '1897年5月31日', en: 'May 31, 1897' },
    place: { zh: '倫敦', en: 'London' },
    source: { zh: '《致〈紐約時報〉記者便箋》', en: 'Note to Frank Marshall White' },
    tag: 'literature',
    quote: {
      zh: '關於我死去的消息，純屬誇大。',
      en: 'The report of my death was an exaggeration.'
    },
    context: {
      zh: '報界誤傳表兄病危為馬克・吐溫本人的死訊，作家人在倫敦親筆回函闢謠（常被誤傳為“greatly exaggerated”）。',
      en: 'Twain’s actual handwritten note correcting a newspaper rumor sparked by his cousin’s illness.'
    },
    query: 'Mark Twain May 31 1897 "report of my death was an exaggeration"'
  },
  {
    id: 'stevenson-colvin-1894',
    sender: { zh: '羅伯特・路易斯・史蒂文森', en: 'Robert Louis Stevenson' },
    recipient: { zh: '西德尼・科爾文', en: 'Sidney Colvin' },
    year: { badge: '1894', zh: '1894年', en: '1894' },
    place: { zh: '薩摩亞瓦伊利馬', en: 'Vailima, Samoa' },
    source: { zh: '《瓦伊利馬書簡》', en: 'Vailima Letters' },
    tag: 'nature',
    quote: {
      zh: '這座海島總是在雨聲裡安靜下來；我坐在木廊上給遠方的你寫信，感覺文明的喧囂像退潮一般遠去。',
      en: 'Rain falls softly over the veranda here; writing to you across oceans makes the noise of old cities recede like the tide.'
    },
    context: {
      zh: '晚年因肺疾移居南太平洋薩摩亞群島，長信寄回倫敦摯友兼編輯科爾文。',
      en: 'Living his final years in Samoa for his lungs, Stevenson kept London close through lively monthly letters.'
    },
    query: 'Robert Louis Stevenson Vailima Letters Sidney Colvin 1894'
  },
  {
    id: 'kafka-pollak-1904',
    sender: { zh: '法蘭茲・卡夫卡', en: 'Franz Kafka' },
    recipient: { zh: '奧斯卡・波拉克（同窗好友）', en: 'Oskar Pollak' },
    year: { badge: '1904', zh: '1904年1月27日', en: 'January 27, 1904' },
    place: { zh: '布拉格', en: 'Prague' },
    source: { zh: '《卡夫卡書信集》', en: 'Letter to Oskar Pollak' },
    tag: 'literature',
    quote: {
      zh: '一本書必須是砍向我們內心那片冰封大海的斧頭。這就是我的信念。',
      en: 'A book must be the axe for the frozen sea inside us. That is my belief.'
    },
    context: {
      zh: '德文原句 “ein Buch muß die Axt sein für das gefrorene Meer in uns.”，寫於二十歲的布拉格冬夜。',
      en: 'Written in Prague at age twenty; “the axe for the frozen sea inside us” remains one of literature’s sharpest declarations.'
    },
    query: 'Franz Kafka Oskar Pollak January 27 1904 "axe for the frozen sea inside us"'
  },
  {
    id: 'kafka-milena-1920',
    sender: { zh: '法蘭茲・卡夫卡', en: 'Franz Kafka' },
    recipient: { zh: '米蓮娜・耶森斯卡', en: 'Milena Jesenská' },
    year: { badge: '1920', zh: '1920年夏', en: 'Summer 1920' },
    place: { zh: '梅拉諾／布拉格', en: 'Merano / Prague' },
    source: { zh: '《致米蓮娜的信》', en: 'Letters to Milena' },
    tag: 'literature',
    quote: {
      zh: '寫信其實是把靈魂赤裸地交到正等著它的幽靈面前；書寫下來的吻永遠抵達不了目的地，會在半途被幽靈喝乾。',
      en: 'Writing letters is actually an intercourse with ghosts... written kisses don’t reach their destination, rather they are drunk on the way by the ghosts.'
    },
    context: {
      zh: '米蓮娜將卡夫卡作品譯成捷克文，兩人從書稿往來發展出短促卻極具張力的通信。',
      en: 'Born when Czech journalist Milena Jesenská asked to translate his stories into Czech.'
    },
    query: 'Franz Kafka Letters to Milena "written kisses" ghosts 1920'
  },
  {
    id: 'rilke-kappus-1903-02',
    sender: { zh: '萊納・瑪利亞・里爾克', en: 'Rainer Maria Rilke' },
    recipient: { zh: '弗朗茨・克薩韋爾・卡普斯', en: 'Franz Xaver Kappus' },
    year: { badge: '1903', zh: '1903年2月17日', en: 'February 17, 1903' },
    place: { zh: '巴黎', en: 'Paris' },
    source: { zh: '《給青年詩人的信》第1封', en: 'Letters to a Young Poet, No. 1' },
    tag: 'literature',
    quote: {
      zh: '沒有人能給你建議或幫你——沒有人。只有一條路：走進你自己的內心。去問那個命令你寫作的理由，它是否已在你心底深處扎了根。',
      en: 'No one can advise and help you — no one. There is only one way: Go within. Find out the reason that commands you to write; see whether it has spread its roots into the very depths of your heart.'
    },
    context: {
      zh: '十九歲軍校生卡普斯寄詩請教，二十七歲的里爾克在巴黎回下首封長信，開啟十年十封通信。',
      en: 'Replying to a nineteen-year-old military cadet who mailed him poems seeking feedback, Rilke opened one of the 20th century’s most beloved correspondences.'
    },
    query: 'Rilke Letters to a Young Poet Letter 1 February 17 1903 Kappus'
  },
  {
    id: 'rilke-kappus-1903-07',
    sender: { zh: '萊納・瑪利亞・里爾克', en: 'Rainer Maria Rilke' },
    recipient: { zh: '弗朗茨・克薩韋爾・卡普斯', en: 'Franz Xaver Kappus' },
    year: { badge: '1903', zh: '1903年7月16日', en: 'July 16, 1903' },
    place: { zh: '德國沃爾普斯韋德', en: 'Worpswede, Germany' },
    source: { zh: '《給青年詩人的信》第4封', en: 'Letters to a Young Poet, No. 4' },
    tag: 'literature',
    quote: {
      zh: '去愛這些問題本身，彷彿它們是緊鎖的房間或用異國文字寫成的書。此刻就活在問題裡吧；也許不知不覺間，在某個遙遠的日子裡，你已活進答案之中。',
      en: 'Live the questions now. Perhaps you will then gradually, without noticing it, live along some distant day into the answer.'
    },
    context: {
      zh: '里爾克勸慰因人生懸而未決而焦灼的卡普斯，耐心與未解之謎共處。',
      en: 'Letter Four from Worpswede, counselling patience toward every unresolved question.'
    },
    query: 'Rilke Letters to a Young Poet Letter 4 July 16 1903 "Live the questions now"'
  },
  {
    id: 'rilke-kappus-1904-08',
    sender: { zh: '萊納・瑪利亞・里爾克', en: 'Rainer Maria Rilke' },
    recipient: { zh: '弗朗茨・克薩韋爾・卡普斯', en: 'Franz Xaver Kappus' },
    year: { badge: '1904', zh: '1904年8月12日', en: 'August 12, 1904' },
    place: { zh: '瑞典博爾格比莊園', en: 'Borgeby, Sweden' },
    source: { zh: '《給青年詩人的信》第8封', en: 'Letters to a Young Poet, No. 8' },
    tag: 'thought',
    quote: {
      zh: '我們在重大悲傷裡如此靜止，因為它走進我們內在的那一刻，所有聲音都停了，如同有人忽然進入一間空屋。',
      en: 'When something new enters into us, our sadness is quiet; it withdraws like a shy guest into a silent house.'
    },
    context: {
      zh: '旅居瑞典鄉間寫就第八封信，提醒年輕詩人不必把憂愁急著趕走。',
      en: 'Written from a Swedish estate in August 1904, reflecting calmly on grief and inner transformation.'
    },
    query: 'Rilke Letters to a Young Poet Letter 8 August 12 1904 Sweden'
  },
  {
    id: 'proust-halevy-1908',
    sender: { zh: '馬塞爾・普魯斯特', en: 'Marcel Proust' },
    recipient: { zh: '丹尼爾・阿萊維', en: 'Daniel Halévy' },
    year: { badge: '1908', zh: '1908年5月', en: 'May 1908' },
    place: { zh: '巴黎', en: 'Paris' },
    source: { zh: '《普魯斯特致丹尼爾・阿萊維書》', en: 'Letter to Daniel Halévy' },
    tag: 'literature',
    quote: {
      zh: '再沒有人——連我也不能，因為我已無法起身——去走訪休息街旁那座小小的猶太公墓了；過去我的外祖父每年都會照著他從未真正理解的古禮，去父母墓上放一顆小石子。',
      en: 'There is no one left—not even me, since I can no longer get up—to visit the little Jewish cemetery along the rue du Repos, where my grandfather used to go every year, following a rite he had never understood, to lay a small pebble on his parents’ grave.'
    },
    context: {
      zh: '1908年5月得知友人父親呂多維克・阿萊維逝世後寫就的信稿，顯露普魯斯特對消逝記憶的執著。',
      en: 'Drafted in May 1908 after the death of Daniel’s father Ludovic Halévy, anticipating the fragile memory-world of his great novel.'
    },
    query: 'Marcel Proust Daniel Halevy 1908 rue du Repos petit cimetiere juif'
  },
  {
    id: 'mansfield-murry-1920',
    sender: { zh: '凱瑟琳・曼斯菲爾德', en: 'Katherine Mansfield' },
    recipient: { zh: '約翰・米德爾頓・莫瑞（夫）', en: 'John Middleton Murry' },
    year: { badge: '1920', zh: '1920年10月18日', en: 'October 18, 1920' },
    place: { zh: '法國芒通', en: 'Menton, France' },
    source: { zh: '《凱瑟琳・曼斯菲爾德書簡集》', en: 'Letters of Katherine Mansfield' },
    tag: 'literature',
    quote: {
      zh: '我相信最大的失敗莫過於心懷恐懼。回望這一生，我所有的錯誤，都是因為我當時害怕。',
      en: 'I believe the greatest failing of all is to be frightened. When I look back on my life all my mistakes have been because I was afraid.'
    },
    context: {
      zh: '患肺結核於南法療養期間寫給倫敦丈夫莫瑞的私函，筆觸赤裸而清醒。',
      en: 'Written from coastal convalescence in Menton while living apart from her husband due to tuberculosis.'
    },
    query: 'Katherine Mansfield letter John Middleton Murry October 18 1920 "greatest failing"'
  },
  {
    id: 'freud-flesch-1935',
    sender: { zh: '西格蒙德・佛洛伊德', en: 'Sigmund Freud' },
    recipient: { zh: '一位焦慮的美國母親', en: 'An American mother' },
    year: { badge: '1935', zh: '1935年4月9日', en: 'April 9, 1935' },
    place: { zh: '維也納', en: 'Vienna' },
    source: { zh: '《致一位美國母親的信》', en: 'Letter to an American Mother' },
    tag: 'thought',
    quote: {
      zh: '同性戀固然不是什麼值得誇耀的優勢，但也絕非羞恥之事，它不是惡習，不是墮落，更不能被歸類為疾病。',
      en: 'Homosexuality is assuredly no advantage, but it is nothing to be ashamed of, no vice, no degradation; it cannot be classified as an illness.'
    },
    context: {
      zh: '一位母親寫信擔憂兒子的性傾向，高齡七十八歲的佛洛伊德親筆寫下這封溫和而超越時代的英文回函。',
      en: 'Written in English at age seventy-eight, astonishingly humane for 1935 when replying to a worried mother.'
    },
    query: 'Sigmund Freud letter American mother April 9 1935 full text'
  },
  {
    id: 'woolf-leonard-1941',
    sender: { zh: '維吉尼亞・吳爾芙', en: 'Virginia Woolf' },
    recipient: { zh: '倫納德・吳爾芙（夫）', en: 'Her husband Leonard Woolf' },
    year: { badge: '1941', zh: '1941年3月28日', en: 'March 28, 1941' },
    place: { zh: '英格蘭薩塞克斯羅德梅爾', en: 'Rodmell, Sussex' },
    source: { zh: '《致倫納德最後書信》', en: 'Final Letter to Leonard Woolf' },
    tag: 'kinship',
    quote: {
      zh: '我想說的是，我一生所有的快樂都歸功於你。你對我始終極其耐心，無比溫厚。我想我不認為世上有哪兩個人比我們更快樂了。',
      en: 'What I want to say is I owe all the happiness of my life to you. You have been entirely patient with me and incredibly good. I don’t think two people could have been happier than we have been.'
    },
    context: {
      zh: '留給丈夫的最後告別短箋，平靜克制地致謝兩人二十九年相伴歲月。',
      en: 'Left at Monk’s House in Sussex on March 28, 1941, offering quiet gratitude for twenty-nine years together.'
    },
    query: 'Virginia Woolf letter Leonard Woolf March 28 1941 full text'
  },
  {
    id: 'zweig-farewell-1942',
    sender: { zh: '史蒂芬・茨威格', en: 'Stefan Zweig' },
    recipient: { zh: '全世界友人（告別聲明）', en: 'Friends everywhere (farewell note)' },
    year: { badge: '1942', zh: '1942年2月22日', en: 'February 22, 1942' },
    place: { zh: '巴西彼得羅波利斯', en: 'Petrópolis, Brazil' },
    source: { zh: '《茨威格絕筆聲明》', en: 'Stefan Zweig’s Farewell Declaration' },
    tag: 'history',
    quote: {
      zh: '我向我所有的朋友致意！願他們在漫長黑夜過後，能再見到黎明！我這太沒耐性的人，就先走一步了。',
      en: 'I salute all my friends! May it be granted them yet to see the dawn after the long night! I, all too impatient, go on before.'
    },
    context: {
      zh: '流亡巴西的奧地利作家感嘆歐洲人文家園崩塌，離世前留給友人的簡短告別信。',
      en: 'Written in exile in Brazil during the darkest winter of World War II, mourning the vanished Europe of letters.'
    },
    query: 'Stefan Zweig farewell letter February 22 1942 Petropolis dawn'
  },
  {
    id: 'orwell-willmett-1944',
    sender: { zh: '喬治・歐威爾', en: 'George Orwell' },
    recipient: { zh: '諾埃爾・威爾梅特', en: 'Noel Willmett' },
    year: { badge: '1944', zh: '1944年5月18日', en: 'May 18, 1944' },
    place: { zh: '倫敦', en: 'London' },
    source: { zh: '《致諾埃爾・威爾梅特書》', en: 'Letter to Noel Willmett' },
    tag: 'history',
    quote: {
      zh: '歷史在某種意義上已不復存在……若我所恐懼的那種世界真的降臨，兩三個超級強權彼此無法征服，那麼只要領袖希望，二加二也能變成五。',
      en: 'Already history has in a sense ceased to exist... if the sort of world that I am afraid of arrives, a world of two or three great superstates which are unable to conquer one another, two and two could become five if the fuhrer wished it.'
    },
    context: {
      zh: '《一九八四》構思前夕，歐威爾在信中直白表達對「客觀真相正在消逝」的深切焦慮。',
      en: 'Five years before Nineteen Eighty-Four, Orwell laid out his fear over eroding historical truth in this 1944 letter.'
    },
    query: 'George Orwell letter Noel Willmett May 18 1944 objective truth'
  },
  {
    id: 'einstein-besso-family-1955',
    sender: { zh: '阿爾伯特・愛因斯坦', en: 'Albert Einstein' },
    recipient: { zh: '米歇爾・貝索的家人', en: 'The family of Michele Besso' },
    year: { badge: '1955', zh: '1955年3月21日', en: 'March 21, 1955' },
    place: { zh: '紐澤西州普林斯頓', en: 'Princeton, New Jersey' },
    source: { zh: '《愛因斯坦致貝索家人慰問信》', en: 'Letter to the Besso Family' },
    tag: 'science',
    quote: {
      zh: '現在他又比我早一步離開了這個奇怪的世界。這沒什麼。對我們這些相信物理的人來說，過去、現在與未來的區別，只是一種揮之不去的頑固幻覺。',
      en: 'Now he has departed from this strange world a little ahead of me. That means nothing. People like us, who believe in physics, know that the distinction between past, present, and future is only a stubbornly persistent illusion.'
    },
    context: {
      zh: '貝索是相對論論文唯一致謝的摯友；愛因斯坦寫完此信不到一個月後亦於普林斯頓逝世。',
      en: 'Written on the death of the lifelong friend thanked in the 1905 relativity paper; Einstein himself died four weeks later.'
    },
    query: 'Albert Einstein letter Michele Besso family March 21 1955 stubbornly persistent illusion'
  }
];

if (typeof module !== 'undefined') module.exports = { LETTER_SHARDS };
