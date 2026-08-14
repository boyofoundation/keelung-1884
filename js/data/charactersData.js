// js/data/charactersData.js

export const charactersData = {
  qing: {
    id: 'qing',
    name: '林大勇（阿勇）',
    title: '霧峰林家「棟軍」右營什長',
    identity: '清軍守備部隊／在地抗法義勇',
    age: 24,
    origin: '台灣中部阿罩霧（今霧峰）墾民／熟諳山林獵戶',
    quote: '「雨水與爛泥是咱台灣人的護身符，這片山林，外夷休想踏過獅球嶺！」',
    badge: '清・棟軍勇營',
    imagePath: 'assets/images/char_qing_brave.jpg',
    colorTheme: {
      primary: '#8c2520',
      secondary: '#c89d5c',
      accent: '#2c4058',
      bgLight: '#fdf6ee'
    },
    avatarSvg: `<svg viewBox="0 0 100 100" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#8c2520" stroke="#c89d5c" stroke-width="3"/>
      <!-- 頭戴竹笠斗笠 -->
      <polygon points="15,42 50,15 85,42" fill="#d4a359" stroke="#5c3a21" stroke-width="2"/>
      <polygon points="20,42 50,20 80,42" fill="#e5bb77"/>
      <!-- 臉龐與堅毅眼神 -->
      <circle cx="50" cy="52" r="18" fill="#e0ac69"/>
      <ellipse cx="43" cy="50" rx="2.5" ry="1.5" fill="#222"/>
      <ellipse cx="57" cy="50" rx="2.5" ry="1.5" fill="#222"/>
      <path d="M40,46 Q44,43 47,46" stroke="#222" stroke-width="1.5" fill="none"/>
      <path d="M53,46 Q56,43 60,46" stroke="#222" stroke-width="1.5" fill="none"/>
      <path d="M45,59 Q50,62 55,59" stroke="#8c2520" stroke-width="2" fill="none"/>
      <!-- 號衣胸前「勇」字 -->
      <path d="M30,68 C30,68 50,64 70,68 L76,96 L24,96 Z" fill="#2c4058" stroke="#c89d5c" stroke-width="1.5"/>
      <circle cx="50" cy="80" r="10" fill="#fdf6ee" stroke="#8c2520" stroke-width="1.5"/>
      <text x="50" y="84" font-size="8" font-family="'Noto Serif TC', serif" font-weight="bold" fill="#8c2520" text-anchor="middle">勇</text>
    </svg>`,
    biography: `阿勇原為霧峰林家開墾山林之獵戶兼隘勇，練就一身敏捷的攀山與散兵伏擊本領。1884年秋，清法戰事告急，欽差大臣劉銘傳檄調中部鄉勇北上。阿勇隨林朝棟率領的500名精銳「棟軍」馳援基隆，奉命固守基隆最後天然咽喉——獅球嶺與月眉山。面對法軍現代艦砲與連發洋槍的火網壓制，阿勇必須以血肉與智慧守護家園。`,
    initialStats: {
      morale: 80,          // 士氣
      resources: 65,       // 物資與黑火藥
      trust: 85,           // 軍民與同袍信任度
      historyFidelity: 90  // 歷史契合度
    },
    initialInventory: [
      { id: 'item_bird_gun', name: '清式大抬槍與鳥銃', desc: '威力大但受潮易啞火的清軍防禦重火器' },
      { id: 'item_bamboo_hat', name: '棟軍油竹笠與草鞋', desc: '能抗基隆連綿冬雨，在泥濘山徑健步如飛' }
    ],
    startNodeId: 'qing_act1_intro'
  },

  france: {
    id: 'france',
    name: '皮埃爾·杜邦 (Pierre Dupont)',
    title: '法國遠東艦隊第4海軍陸戰步兵團中士',
    identity: '法蘭西殖民遠征軍／孤拔艦隊步兵',
    age: 22,
    origin: '法國布列塔尼沿海漁港（Saint-Malo）',
    quote: '「我原以為這是場榮耀的遠東航海冒險，但在基隆無休止的暴雨與疫病裡，我只想活著回家。」',
    badge: '法蘭西・海軍陸戰隊',
    imagePath: 'assets/images/char_french_marine.jpg',
    colorTheme: {
      primary: '#0f2c59',
      secondary: '#d4af37',
      accent: '#c93b2b',
      bgLight: '#f0f4f8'
    },
    avatarSvg: `<svg viewBox="0 0 100 100" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#0f2c59" stroke="#d4af37" stroke-width="3"/>
      <!-- 法國海軍大盤帽 / 船形軍帽 -->
      <path d="M22,38 Q50,22 78,38 L76,46 Q50,38 24,46 Z" fill="#0f2c59" stroke="#d4af37" stroke-width="1.5"/>
      <circle cx="50" cy="34" r="4" fill="#c93b2b"/>
      <circle cx="50" cy="34" r="2.5" fill="#fdf6ee"/>
      <circle cx="50" cy="34" r="1" fill="#0f2c59"/>
      <!-- 白皙面孔與深邃眼眸 -->
      <circle cx="50" cy="52" r="17" fill="#f5d3b3"/>
      <ellipse cx="44" cy="50" rx="2" ry="2" fill="#2b5278"/>
      <ellipse cx="56" cy="50" rx="2" ry="2" fill="#2b5278"/>
      <path d="M41,45 Q44,43 48,45" stroke="#4a3728" stroke-width="1.5" fill="none"/>
      <path d="M52,45 Q56,43 59,45" stroke="#4a3728" stroke-width="1.5" fill="none"/>
      <path d="M46,58 Q50,60 54,58" stroke="#9e4a3b" stroke-width="1.5" fill="none"/>
      <!-- 法國海軍雙排釦深藍軍服與金錨刺繡 -->
      <path d="M26,68 L74,68 L80,96 L20,96 Z" fill="#0f2c59" stroke="#d4af37" stroke-width="1.5"/>
      <polygon points="50,68 44,78 56,78" fill="#c93b2b"/>
      <circle cx="40" cy="80" r="2" fill="#d4af37"/>
      <circle cx="60" cy="80" r="2" fill="#d4af37"/>
      <circle cx="40" cy="88" r="2" fill="#d4af37"/>
      <circle cx="60" cy="88" r="2" fill="#d4af37"/>
    </svg>`,
    biography: `皮埃爾懷著十九世紀歐洲對遠東帝國的浪漫想像與軍人勳章夢想踏上遠征艦隊。然而，抵達基隆後，他面對的不是易如反掌的殖民征服，而是被清軍炸毀的八斗子焦黑煤礦、深及膝蓋的紅黏泥沼，以及奪去無數戰友生命的瘧疾與霍亂。在孤拔將軍的嚴苛命令與同袍死傷的悲鳴之間，他開始重新審視這場帝國擴張的代價。`,
    initialStats: {
      morale: 85,          // 軍紀與士氣
      resources: 80,       // 現代彈藥與後勤配給
      trust: 70,           // 艦隊長官與同袍信任
      historyFidelity: 90  // 歷史契合度
    },
    initialInventory: [
      { id: 'item_gras_rifle', name: 'M1874 葛拉斯步槍 (Gras)', desc: '法軍制式後膛金屬定裝彈步槍，射速快但易受泥沙卡膛' },
      { id: 'item_quinine', name: '軍醫配發奎寧水 (Quinine)', desc: '抗擊基隆致命熱帶瘴氣與瘧疾的唯一救命良藥' }
    ],
    startNodeId: 'france_act1_intro'
  },

  basay: {
    id: 'basay',
    name: '潘阿樂（Pano / 張阿財）',
    title: '基隆社寮島（和平島）巴賽族青年兼煤礦工',
    identity: '台灣在地平埔巴賽族住民／港口水手',
    age: 28,
    origin: '基隆社寮島（今和平島）／八斗子煤礦區',
    quote: '「清官炸了咱們養家的煤井，西仔搶了咱們打魚的舢舨。這片土地是祖先留下的，我們必須活下去！」',
    badge: '在地・巴賽族裔',
    imagePath: 'assets/images/char_basay_native.jpg',
    colorTheme: {
      primary: '#5c4033',
      secondary: '#8a9a5b',
      accent: '#20639b',
      bgLight: '#f5f7f2'
    },
    avatarSvg: `<svg viewBox="0 0 100 100" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#5c4033" stroke="#8a9a5b" stroke-width="3"/>
      <!-- 巴賽族傳統編織頭飾與羽毛/貝珠飾物 -->
      <path d="M28,34 Q50,28 72,34" stroke="#8a9a5b" stroke-width="4" fill="none"/>
      <circle cx="35" cy="34" r="2" fill="#fff"/>
      <circle cx="50" cy="33" r="2" fill="#fff"/>
      <circle cx="65" cy="34" r="2" fill="#fff"/>
      <!-- 健康小麥色膚質與沉穩堅定神態 -->
      <circle cx="50" cy="52" r="17" fill="#c68a4c"/>
      <ellipse cx="44" cy="50" rx="2.5" ry="1.8" fill="#1a1a1a"/>
      <ellipse cx="56" cy="50" rx="2.5" ry="1.8" fill="#1a1a1a"/>
      <path d="M40,46 Q44,44 48,46" stroke="#1a1a1a" stroke-width="1.5" fill="none"/>
      <path d="M52,46 Q56,44 60,46" stroke="#1a1a1a" stroke-width="1.5" fill="none"/>
      <path d="M45,60 Q50,62 55,60" stroke="#4a2511" stroke-width="2" fill="none"/>
      <!-- 麻布短打與巴賽傳統織紋披肩 -->
      <path d="M26,68 L74,68 L80,96 L20,96 Z" fill="#3b5938" stroke="#8a9a5b" stroke-width="1.5"/>
      <polygon points="50,68 36,96 64,96" fill="#d4a359"/>
      <line x1="50" y1="68" x2="50" y2="96" stroke="#8c2520" stroke-width="2"/>
    </svg>`,
    biography: `阿樂世居社寮島（今和平島），繼承巴賽族優越的航海操舟天賦。隨著清廷在八斗子開採現代化西式「清國井」煤礦，阿樂成為礦工兼港口舢舨駁船水手。他精通閩南語、官話與巴賽語，並在洋行交易中學會基礎外語。當兩大帝國艦隊在基隆交鋒，煤礦化為火海，阿樂必須運用對海流、暗礁與仙洞地形的熟悉，守護家人與族人的生命。`,
    initialStats: {
      morale: 85,          // 生存意志與族群向心力
      resources: 60,       // 漁獲、草藥與在地物資
      trust: 90,           // 社寮島鄉親與族人信賴
      historyFidelity: 90  // 歷史契合度
    },
    initialInventory: [
      { id: 'item_basay_oar', name: '社寮島祖傳駁船槳', desc: '能在基隆暗礁海潮中安穩穿梭的獨門技藝證明' },
      { id: 'item_herbal_bundle', name: '百草青草藥包', desc: '巴賽族世代相傳的降熱解毒草藥，能緩解熱病與創傷' }
    ],
    startNodeId: 'basay_act1_intro'
  }
};
