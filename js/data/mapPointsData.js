// js/data/mapPointsData.js

export const mapPhasesData = [
  {
    id: 'phase_1',
    name: '第一階段：砲火初臨 (1884.08)',
    dateStr: '1884年8月4日 - 8月6日',
    summary: '法國海軍少將李士卑斯率艦隊砲轟基隆大沙灣與二沙灣砲台，孫開華提督指揮清軍奮勇還擊，法軍登陸部隊被曹志忠擊退。',
    qingControl: ['shi_qiu_ling', 'er_sha_wan', 'da_sha_wan', 'xian_dong', 'yue_mei_shan', 'ba_dou_zi', 'nan_nuan'],
    frenchControl: [],
    contested: ['da_sha_wan', 'er_sha_wan']
  },
  {
    id: 'phase_2',
    name: '第二階段：登陸與焦土 (1884.10)',
    dateStr: '1884年10月1日 - 10月8日',
    summary: '孤拔將軍親率遠征軍主力大舉登陸。劉銘傳權衡全局，執行「棄基保滬」戰略並炸毀八斗子煤礦，清軍退守獅球嶺，滬尾大捷粉碎法軍直搗台北企圖。',
    qingControl: ['shi_qiu_ling', 'yue_mei_shan', 'nan_nuan'],
    frenchControl: ['da_sha_wan', 'er_sha_wan', 'xian_dong', 'she_liao_dao', 'ba_dou_zi'],
    contested: ['shi_qiu_ling']
  },
  {
    id: 'phase_3',
    name: '第三階段：雨夜泥濘對峙 (1884.11 - 12)',
    dateStr: '1884年11月 - 1884年12月',
    summary: '基隆進入連綿冬雨，清軍依託獅球嶺「地營」戰壕與棟軍鄉勇展開夜間游擊，法軍深陷泥濘並爆發大規模瘧疾與霍亂。',
    qingControl: ['shi_qiu_ling', 'yue_mei_shan', 'tian_liao_gang', 'nan_nuan'],
    frenchControl: ['da_sha_wan', 'er_sha_wan', 'xian_dong', 'she_liao_dao', 'ba_dou_zi'],
    contested: ['shi_qiu_ling', 'tian_liao_gang']
  },
  {
    id: 'phase_4',
    name: '第四階段：月眉山血戰 (1885.01 - 03)',
    dateStr: '1885年1月 - 1885年3月',
    summary: '杜舍尼中校發動兩次月眉山大攻勢，清軍林朝棟與曹志忠頑強阻擊，最終有序後撤至基隆河南岸（暖暖防線），法軍耗盡兵力無力渡河。',
    qingControl: ['nan_nuan'],
    frenchControl: ['da_sha_wan', 'er_sha_wan', 'xian_dong', 'she_liao_dao', 'ba_dou_zi', 'shi_qiu_ling', 'yue_mei_shan'],
    contested: ['nan_nuan']
  },
  {
    id: 'phase_5',
    name: '第五階段：終局與撤軍 (1885.04 - 06)',
    dateStr: '1885年4月 - 1885年6月',
    summary: '清法巴黎和談成立，孤拔將軍於澎湖病逝。6月21日法軍全數撤出基隆，台灣隨後於1885年底獲准建省，劉銘傳就任首任巡撫。',
    qingControl: ['shi_qiu_ling', 'er_sha_wan', 'da_sha_wan', 'xian_dong', 'yue_mei_shan', 'ba_dou_zi', 'she_liao_dao', 'nan_nuan', 'tian_liao_gang'],
    frenchControl: [],
    contested: []
  }
];

export const mapPointsData = {
  er_sha_wan: {
    id: 'er_sha_wan',
    name: '二沙灣砲台（海門天險）',
    category: 'fortress',
    coords: { x: 580, y: 260 },
    icon: '🏰',
    elevation: '標高 105 公尺海崖制高點',
    imagePath: 'assets/images/scene_ershawan_fort.jpg',
    strategicValue: '扼守基隆港出入口之核心海防堡壘，居高臨下俯瞰航道。',
    historicalNote: '1884年8月5日，法艦「維拉號」與「拉加利索尼埃號」猛烈轟炸二沙灣，提督孫開華親自指揮還擊。砲台石垣雖損毀，但官兵憑藉險要山壁頑強抵抗，挫敗法軍初次奪港意圖。現為國定古蹟「海門天險」。',
    relicTag: '國定古蹟 / 仿克虜伯前膛大砲',
    details: '二沙灣砲台依山面海構築，採「抱子抱孫」階梯式防禦配置。主砲台設於高處，兵舍與彈藥庫隱蔽於後方山坳谷地，使海上艦砲難以直接命中兵營，展現清末洋務運動時期精湛的築城工藝。'
  },

  da_sha_wan: {
    id: 'da_sha_wan',
    name: '大沙灣灘頭',
    category: 'beach',
    coords: { x: 630, y: 310 },
    icon: '⚓',
    elevation: '海平面灘頭海灣',
    imagePath: 'assets/images/hero_keelung_1884.jpg',
    strategicValue: '基隆港東側寬闊沙灘，為大型登陸艇搶灘之首選地點。',
    historicalNote: '1884年8月與10月，法軍兩度選在大沙灣作為海軍陸戰隊登陸灘頭。清軍在沙灘修築矮牆地壕阻擊，雙方在此展開激烈的搶灘與反登陸肉搏戰。',
    relicTag: '歷史登陸場 / 清法戰爭紀念園區',
    details: '大沙灣平緩的沙岸在退潮時露出廣闊灘地，法軍登陸艇在此運送重機槍與山砲。如今該地已成為清法戰爭紀念園區（法國公墓），安葬戰歿的法軍水兵與軍官。'
  },

  xian_dong: {
    id: 'xian_dong',
    name: '仙洞天然海蝕巖洞',
    category: 'cave',
    coords: { x: 330, y: 270 },
    icon: '⛰️',
    elevation: '港西天然海蝕石壁',
    imagePath: 'assets/images/scene_xian_dong_cave.jpg',
    strategicValue: '天然岩窟防空掩體、西岸制高瞭望點與民眾避難所。',
    historicalNote: '戰火中，基隆西岸居民與巴賽族人躲入深邃的仙洞岩窟避難。法軍佔領西岸後，在此設立警戒哨。仙洞壁上至今留有清末文人與外國水手的石刻題字。',
    relicTag: '市定古蹟 / 觀音石刻群',
    details: '仙洞為深達數十公尺的天然海蝕洞穴，冬暖夏涼且可避砲火。洞內幽暗曲折，宛如迷宮，是在地庶民在戰火蹂躪下保全性命的天然庇護所。'
  },

  she_liao_dao: {
    id: 'she_liao_dao',
    name: '社寮島（今和平島）',
    category: 'island',
    coords: { x: 670, y: 150 },
    icon: '🏝️',
    elevation: '離島海防前哨',
    imagePath: 'assets/images/char_basay_native.jpg',
    strategicValue: '基隆港東北門戶，巴賽族（Basay）主要聚落與航海補給點。',
    historicalNote: '社寮島自大航海時代即為國際貿易要衝（西班牙聖薩爾瓦多城遺址）。清法戰爭期間，法軍艦隊封鎖此島，徵用在地舢舨，巴賽族青年阿樂在此周旋於兩軍之間保護族人。',
    relicTag: '和平島地質公園 / 聖薩爾瓦多城遺址',
    details: '島上居民多為精通操舟與漁獵的平埔巴賽族後裔。因地處兩軍艦砲交火航道，社寮島首當其衝，展現了在地族群在大國紛爭下的生存韌性。'
  },

  ba_dou_zi: {
    id: 'ba_dou_zi',
    name: '八斗子煤礦（清國井）',
    category: 'mine',
    coords: { x: 800, y: 220 },
    icon: '⛏️',
    elevation: '東部沿海煤礦區',
    imagePath: 'assets/images/scene_badouzi_scorched.jpg',
    strategicValue: '全台第一座西式蒸氣動力官辦現代化煤礦，法軍覬覦的核心能源。',
    historicalNote: '1884年10月，劉銘傳為防止法艦獲取煤炭以戰養戰，下令執行「焦土政策」：炸毀英國進口蒸汽機、灌水淹沒礦坑、石油焚毀15,000噸存煤。大火燃燒數日，令法軍撲空。',
    relicTag: '歷史建築 / 清國井官礦遺址',
    details: '八斗子煤礦引進英國工程師翟薩（David Tyzack）與現代化直井抽水設備，年產高品質煙煤。劉銘傳壯士斷腕的焦土決策，徹底粉碎了法國遠東艦隊在台灣就地補給煤炭的企圖。'
  },

  shi_qiu_ling: {
    id: 'shi_qiu_ling',
    name: '獅球嶺天然要塞',
    category: 'mountain_fort',
    coords: { x: 450, y: 480 },
    icon: '⛰️',
    elevation: '標高 150 公尺，基隆港正南咽喉',
    imagePath: 'assets/images/char_qing_brave.jpg',
    strategicValue: '通往台北盆地之唯一天然脊樑隘口，清軍最後核心防線。',
    historicalNote: '劉銘傳撤離基隆市街後，命總兵曹志忠與林朝棟率淮軍與棟軍死守獅球嶺。清軍構築綿延數里的「地營」戰壕，利用連綿冬雨與泥濘山地，屢次擊退法軍精銳步兵的強攻。',
    relicTag: '市定古蹟 / 獅球嶺砲台與戰壕遺址',
    details: '獅球嶺地勢險峻，群山環抱。清軍依山勢修築東、中、西砲台與密密麻麻的散兵壕溝，使得法軍優勢艦砲受限於射角無法支援，成為阻絕法軍長達八個月的銅牆鐵壁。'
  },

  tian_liao_gang: {
    id: 'tian_liao_gang',
    name: '田寮港溪谷泥沼',
    category: 'marsh',
    coords: { x: 560, y: 400 },
    icon: '🌧️',
    elevation: '低窪水澤溪谷',
    imagePath: 'assets/images/char_french_marine.jpg',
    strategicValue: '市區與月眉山之間的沼澤阻絕帶，雨季泥濘難行。',
    historicalNote: '基隆冬季東北季風帶來的連日豪雨使田寮港化為一片澤國。法軍步兵軍靴深陷爛泥、槍機受潮，林朝棟的棟軍鄉勇在此多次發動赤足夜襲，重創法軍後勤。',
    relicTag: '田寮河水系 / 游擊戰古戰場',
    details: '田寮港溪谷在1884年是一片長滿芒草與泥潭的水網地帶。在暴雨天候下，清軍熟悉地形之優勢發揮得淋漓盡致，使法軍現代化重裝步兵寸步難行。'
  },

  yue_mei_shan: {
    id: 'yue_mei_shan',
    name: '月眉山制高點',
    category: 'mountain_fort',
    coords: { x: 660, y: 470 },
    icon: '🚩',
    elevation: '標高 160 公尺，東南戰略高峰',
    imagePath: 'assets/images/scene_ershawan_fort.jpg',
    strategicValue: '俯瞰基隆港與基隆河谷之要塞，1885年清法決戰主戰場。',
    historicalNote: '1885年1月至3月爆發兩次月眉山戰役。法軍杜舍尼中校率精銳部隊發動迂迴包抄。清軍曹志忠、林朝棟率部血戰數晝夜，展現驚人韌性，掩護主力有序撤過基隆河。',
    relicTag: '月眉山戰役紀念地 / 砲壘古戰壕',
    details: '月眉山戰役是清法戰爭在台灣本土最慘烈的陸上陣地爭奪戰。雙方在暴風雨與濃霧中進行近身肉搏，法軍雖付出慘重傷亡佔領山頂，但已無力越過基隆河進攻台北。'
  },

  nan_nuan: {
    id: 'nan_nuan',
    name: '暖暖基隆河防線',
    category: 'river_defense',
    coords: { x: 380, y: 560 },
    icon: '🛡️',
    elevation: '基隆河南岸天然水防線',
    imagePath: 'assets/images/char_qing_brave.jpg',
    strategicValue: '守護台北城之最後水際防線，徹底封死法軍西進通道。',
    historicalNote: '第二次月眉山戰役後，劉銘傳將防線後移至基隆河南岸，以暖暖為核心建立堅固阻擊陣地。法軍因戰力耗盡、疫病肆虐與河流天塹，終究無法踏入台北盆地半步。',
    relicTag: '暖暖金山寺清軍壕溝群 / 安德宮',
    details: '暖暖依山傍水，清軍在金山寺後方山頭挖掘了極為完備的環形壕溝（地營），並由地方民團與清軍聯防，成為清法戰爭最終的和平分界線。'
  }
};
