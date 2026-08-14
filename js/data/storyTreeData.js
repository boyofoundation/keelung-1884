// js/data/storyTreeData.js

export const storyTreeData = {
  // ==========================================
  // 1. 清軍陣營：林大勇（棟軍鄉勇）劇情線
  // ==========================================
  qing_act1_intro: {
    id: 'qing_act1_intro',
    faction: 'qing',
    phase: 'phase_1',
    mapPointId: 'er_sha_wan',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'artillery',
    speaker: '曹志忠',
    speakerTitle: '清軍前營統領兼提督',
    dialogue: '「阿勇！你看外海！法國兵艦『拉加利索尼埃號』黑煙滾滾，大砲已經轉向二沙灣了！欽差劉撫台有令，全軍進入陣位，人在陣地在！」海面上傳來如雷鳴般的巨響，法軍重砲砲彈呼嘯而來，砸在二沙灣的石階上，碎石四濺。你手中的抬槍微微發燙，身邊的鄉勇弟兄們面面相覷。',
    historicalNote: '【歷史現場】1884年8月5日，法軍李士卑斯少將率艦砲擊基隆大沙灣與二沙灣砲台。清軍提督孫開華與曹志忠沉著應戰，砲台雖被摧毀數門大砲，但守軍鬥志未泯。',
    choices: [
      {
        text: '【冷靜沉著】引導鄉勇躲入後山土壕避開砲火直擊，待法軍步兵登陸再行伏擊。',
        targetNodeId: 'qing_act1_ambush',
        statEffects: { morale: +10, resources: 0, trust: +10, historyFidelity: +15 },
        historicalFeedback: '【戰術契合】你運用了二沙灣砲台「山前打砲、後山隱蔽」的巧妙地形，成功保存了弟兄實力！',
        reflectionPrompt: '面對西方列強射程與威力巨大的現代艦砲，清軍採取「掩體隱蔽、後發制人」的策略體現了怎樣的軍事智慧？'
      },
      {
        text: '【奮勇反擊】立即點燃大抬槍與鳥銃，頂著彈雨向海面法艦猛烈開火還擊！',
        targetNodeId: 'qing_act1_frontal',
        statEffects: { morale: +15, resources: -15, trust: +5, historyFidelity: -10 },
        historicalFeedback: '【戰術警惕】雖然士氣大振，但舊式鳥銃射程有限，無法傷及數百米外的裝甲法艦，白白浪費了寶貴黑火藥。',
        reflectionPrompt: null
      }
    ]
  },

  qing_act1_ambush: {
    id: 'qing_act1_ambush',
    faction: 'qing',
    phase: 'phase_1',
    mapPointId: 'da_sha_wan',
    ambientAudio: 'rain_light',
    sfxTrigger: 'qing_horn',
    speaker: '林朝棟',
    speakerTitle: '棟軍統領（阿勇的長官）',
    dialogue: '「幹得好！法軍派了兩百多個陸戰水兵划舢舨登上大沙灣了，正想摸上二沙灣砸毀咱們的大砲！阿勇，你帶五名什長，從側翼竹林包抄過去，給他們個措手不及！」',
    historicalNote: '【歷史現場】8月6日，法軍水兵登陸破壞大砲後，遭曹志忠與在地義勇奮力反撲，法軍指揮官見勢不妙，下令撤回艦上，清軍初戰告捷。',
    choices: [
      {
        text: '【山林奇襲】利用熟悉的密林伏地潛行，以鳥銃集火與砍刀突襲法軍灘頭小隊。',
        targetNodeId: 'qing_act2_scorched',
        statEffects: { morale: +15, resources: +10, trust: +15, historyFidelity: +20 },
        historicalFeedback: '【大獲全勝】法軍不諳地形，被竹林內的伏火打得陣腳大亂，丟下數具洋槍狼狽退回海面！',
        reflectionPrompt: '台灣在地義勇「棟軍」為何能在山林小規模作戰中屢建奇功？'
      },
      {
        text: '【正面衝鋒】大吼衝出密林，與法軍在沙灘展開刺刀肉搏！',
        targetNodeId: 'qing_act2_scorched',
        statEffects: { morale: +5, resources: -10, trust: +5, historyFidelity: 0 },
        historicalFeedback: '【慘勝】雖然擊退法軍，但法軍的連發後膛步槍在近距離火力猛烈，數名鄉勇弟兄負傷。',
        reflectionPrompt: null
      }
    ]
  },

  qing_act1_frontal: {
    id: 'qing_act1_frontal',
    faction: 'qing',
    phase: 'phase_1',
    mapPointId: 'er_sha_wan',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'drum',
    speaker: '曹志忠',
    speakerTitle: '清軍前營統領',
    dialogue: '「砲台的石牆坍了半邊，法軍水兵趁煙霧登陸了！阿勇，快帶受傷的弟兄退入後山，林朝棟統領的棟軍弟兄已經從側翼包抄上來了！」在曹總兵的掩護下，你們重整隊伍，將法軍驅回海上。',
    historicalNote: '初戰雖勝，但清廷高層意識到法軍主力艦隊即將全至，更大的考驗在後頭。',
    choices: [
      {
        text: '【重整旗鼓】協助搶救負傷弟兄，並檢查剩餘的抬槍與火藥箱。',
        targetNodeId: 'qing_act2_scorched',
        statEffects: { morale: +5, resources: -5, trust: +10, historyFidelity: +10 },
        historicalFeedback: '【團結互助】弟兄們見你不離不棄，對你深感信賴。',
        reflectionPrompt: null
      }
    ]
  },

  qing_act2_scorched: {
    id: 'qing_act2_scorched',
    faction: 'qing',
    phase: 'phase_2',
    mapPointId: 'ba_dou_zi',
    ambientAudio: 'rain_light',
    sfxTrigger: 'warning',
    speaker: '劉銘傳',
    speakerTitle: '欽差大臣督辦臺灣防務',
    dialogue: '兩個月後（1884年10月初），孤拔親率法國主力軍隊數千人兵臨基隆，港口防線告急。劉銘傳面色凝重地召集眾將：「法軍勢大，其所圖者，八斗子之煤與台北之根本！若滬尾（淡水）失守，台北立危！本官決意：棄守基隆市街，移師後路扼守獅球嶺；撤退前，命你們將八斗子煤井徹底炸毀，萬噸存煤悉數焚毀，絕不資敵！」',
    historicalNote: '【重大歷史決策】劉銘傳的「棄基保滬」與「八斗子焦土政策」是清法戰爭最受爭議卻最關鍵的戰略抉擇。炸毀現代化煤礦使法軍無法獲得蒸汽艦隊燃料，而移師台北則成功贏得了「滬尾大捷」。',
    choices: [
      {
        text: '【堅決執行軍令】引導礦工安全撤離，親手點燃引信炸毀採煤蒸汽機並放火燒煤！',
        targetNodeId: 'qing_act3_shiqioling',
        statEffects: { morale: +5, resources: -10, trust: +5, historyFidelity: +25 },
        historicalFeedback: '【歷史見證】八斗子火光沖天，法軍登陸後面對廢墟一片，蒸汽艦隊陷入無煤可用的窘境。',
        reflectionPrompt: '劉銘傳為何寧可背負朝廷內部的彈劾與罵名，也要炸毀全台唯一的現代化煤礦？這對戰爭全局有何影響？'
      },
      {
        text: '【憐憫民生困境】向劉巡撫進言：煤礦是百姓生計所繫，是否只拆卸關鍵零件，留下礦井與存煤？',
        targetNodeId: 'qing_act2_debate',
        statEffects: { morale: -5, resources: +10, trust: +15, historyFidelity: -15 },
        historicalFeedback: '【歷史警示】劉銘傳厲聲斥責：「若留存煤，法艦得煤橫行，台北與全台百姓將遭屠戮！大局當前，安得婦人之仁！」',
        reflectionPrompt: '在國家存亡與地方百姓生計之間，古代與近代將領常面臨何等殘酷的抉擇？'
      }
    ]
  },

  qing_act2_debate: {
    id: 'qing_act2_debate',
    faction: 'qing',
    phase: 'phase_2',
    mapPointId: 'ba_dou_zi',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'artillery',
    speaker: '林朝棟',
    speakerTitle: '棟軍統領',
    dialogue: '「阿勇，撫台大人的話雖然刺耳，但句句是實情！快，法軍前鋒已經登上田寮港了，立即點燃炸藥，隨大隊後撤獅球嶺！」轟隆一聲巨響，礦井塌陷，濃煙蔽日。你們伴著焦煤的刺鼻氣味，頂著大雨奔向獅球嶺。與此同時，後方傳來捷報——孫開華提督在滬尾大獲全勝，擊潰法軍登陸部隊！',
    historicalNote: '1884年10月8日「滬尾大捷」，法軍在淡水登陸受重創，劉銘傳「保滬尾」的戰略設想完全應驗。',
    choices: [
      {
        text: '【奔赴獅球嶺】滬尾大捷振奮人心！我們定要在獅球嶺死死釘住法軍！',
        targetNodeId: 'qing_act3_shiqioling',
        statEffects: { morale: +20, resources: -5, trust: +10, historyFidelity: +15 },
        historicalFeedback: '【士氣高昂】全軍將士高唱凱歌，進駐獅球嶺險要要塞。',
        reflectionPrompt: null
      }
    ]
  },

  qing_act3_shiqioling: {
    id: 'qing_act3_shiqioling',
    faction: 'qing',
    phase: 'phase_3',
    mapPointId: 'shi_qiu_ling',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'gunshot',
    speaker: '曹志忠',
    speakerTitle: '獅球嶺守將',
    dialogue: '1884年11月，基隆進入嚴酷的東北季風雨季。獅球嶺陣地上，雨水如注，戰壕（地營）化為沒過膝蓋的紅泥漿。弟兄們衣衫盡濕，黑火藥受潮難發。然而，法軍更是苦不堪言，在寒雨中被凍得發抖，營地裡霍亂病號哀嚎連連。曹總兵召集你：「阿勇，今夜大霧，正是法軍視線最差之時。林朝棟統領提議趁雨夜發動散兵襲擾，你願否帶隊？」',
    historicalNote: '【歷史現場】清軍在獅球嶺廣修「地營」（防禦土壕），將法軍死死限制在基隆港區狹小地帶。清軍利用夜雨發動散兵襲擊，法軍精神瀕臨崩潰。',
    choices: [
      {
        text: '【雨夜散兵游擊】換上草鞋、攜帶砍刀與防潮油紙包火藥，由小徑摸入法軍前哨帳篷發動奇襲！',
        targetNodeId: 'qing_act4_yuemeishan',
        requires: { resources: 55, morale: 40 },
        statEffects: { morale: +15, resources: +15, trust: +15, historyFidelity: +20 },
        historicalFeedback: '【戰術大獲成功】棟軍發揮山林夜戰優勢，繳獲法軍十餘支葛拉斯步槍與珍貴的奎寧藥品！',
        reflectionPrompt: '在裝備劣勢下，清軍如何將「天候、地形、戰法」轉化為防禦優勢？'
      },
      {
        text: '【固守塹壕待變】雨大路滑，夜襲風險過高，建議加固地營竹樁與滾木，以逸待勞防守法軍強攻。',
        targetNodeId: 'qing_act4_yuemeishan',
        statEffects: { morale: +5, resources: -5, trust: +5, historyFidelity: +5 },
        historicalFeedback: '【防守穩固】次日法軍進攻被地營的深溝與滾木擊退，但清軍也錯失了繳獲補給的良機。',
        reflectionPrompt: null
      }
    ]
  },

  qing_act4_yuemeishan: {
    id: 'qing_act4_yuemeishan',
    faction: 'qing',
    phase: 'phase_4',
    mapPointId: 'yue_mei_shan',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'artillery',
    speaker: '林朝棟',
    speakerTitle: '棟軍統領',
    dialogue: '1885年3月初，法軍陸軍中校杜舍尼發動了基隆戰役中最慘烈的「第二次月眉山戰役」。法軍集中精銳山砲與機槍，迂迴繞過獅球嶺正面，直撲月眉山側翼！陣地上彈如雨下，山林被炸得焦黑。前方陣地幾近失守，曹總兵已下令主力有序後撤過基隆河（暖暖防線）。但左側山坳中，還有十幾名受傷的棟軍弟兄被泥漿困住！',
    historicalNote: '【月眉山決戰】1885年3月4-7日，清法兩軍在月眉山爆發肉搏激戰。清軍雖失月眉山，但成功退守基隆河南岸建立暖暖防線，法軍精疲力竭，再無力進逼台北。',
    choices: [
      {
        text: '【捨身掩護同袍】率五名義勇折返山坳，利用竹林地勢死死阻擊法軍先頭部隊，護送傷兵過河！',
        targetNodeId: 'qing_act5_epilogue',
        requires: { morale: 55, trust: 65 },
        statEffects: { morale: +20, resources: -10, trust: +25, historyFidelity: +25 },
        historicalFeedback: '【義薄雲天】你憑藉地形熟稔與神出鬼沒的槍法擊斃法軍前鋒軍官，全員平安撤過基隆河！林朝棟親自為你斟酒慶功！',
        reflectionPrompt: '在殘酷的戰火中，義勇軍人展現的同袍情誼與鄉土情懷對歷史記憶有何深遠意涵？'
      },
      {
        text: '【保全大局撤退】軍令如山，立即隨主力過河構築暖暖防線，避免被法軍合圍全殲。',
        targetNodeId: 'qing_act5_epilogue',
        statEffects: { morale: -10, resources: +5, trust: -10, historyFidelity: +5 },
        historicalFeedback: '【冷靜自保】主力雖順利過河，但你心中對被俘與死難的弟兄久久難以釋懷。',
        reflectionPrompt: null
      }
    ]
  },

  qing_act5_epilogue: {
    id: 'qing_act5_epilogue',
    faction: 'qing',
    phase: 'phase_5',
    mapPointId: 'nan_nuan',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'success',
    speaker: '劉銘傳',
    speakerTitle: '首任臺灣巡撫',
    dialogue: '1885年6月，巴黎傳來和約簽訂消息，法國內閣倒台，遠征軍總司令孤拔病死澎湖，法軍全數乘艦撤離基隆！陽光穿透基隆長達數月的陰霾，照在暖暖的古樟樹下。劉銘傳巡視前線，望著身披硝煙、赤足草鞋的鄉勇們感嘆道：「朝廷已准奏臺灣單獨建省！這座海島能夠保全，非朝廷之恩，乃爾等鄉勇義民與山川地利之血肉長城！」',
    historicalNote: '【歷史終局】西仔反戰役讓清廷徹底認識到台灣極其重要的海防戰略地位，1885年底正式宣布台灣建省，劉銘傳出任首任巡撫，開啟了基隆至台北鐵路、電報與現代化建設的新篇章。',
    choices: [
      {
        text: '【迎向未來・完成學習】回顧這場西仔反戰役，撰寫我的戰役反思與學習心得。',
        targetNodeId: 'story_completed',
        statEffects: { morale: +10, resources: 0, trust: +10, historyFidelity: +10 },
        historicalFeedback: '你已完整體驗清軍與台灣義勇視角的西仔反歷史！',
        reflectionPrompt: '經歷了整場戰役，你認為「西仔反」對台灣近代史與基隆的發展產生了哪些最深遠的影響？'
      }
    ]
  },

  // ==========================================
  // 2. 法國陣營：皮埃爾（遠征軍海軍陸戰隊）劇情線
  // ==========================================
  france_act1_intro: {
    id: 'france_act1_intro',
    faction: 'france',
    phase: 'phase_1',
    mapPointId: 'da_sha_wan',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'artillery',
    speaker: '李士卑斯少將 (Sébastien Lespès)',
    speakerTitle: '法國遠東分艦隊司令官',
    dialogue: '「中士杜邦！看著這座港口，福爾摩沙的基隆煤礦就在眼前！我們的拉加利索尼埃號（La Galissonnière）需要這批煤炭！艦砲已摧毀了二沙灣砲台，現在帶領你的陸戰小隊登陸，徹底砸毀清國人的大砲，樹立法蘭西帝國的旗幟！」身邊的法軍水兵們高呼著「Vive la France!」，但遠處東方密林中神秘的薄霧，讓你感到一絲異樣的寒意。',
    historicalNote: '【歷史現場】1884年8月，法軍試圖以速戰速決的艦砲威懾逼迫清廷就範，佔領基隆煤礦作為在遠東擴張的基地。',
    choices: [
      {
        text: '【嚴守軍紀】率小隊嚴密保持歐式橫隊陣型，端著葛拉斯步槍向灘頭推進。',
        targetNodeId: 'france_act1_clash',
        statEffects: { morale: +10, resources: -5, trust: +10, historyFidelity: +15 },
        historicalFeedback: '【標準作戰】你的小隊成功登陸二沙灣下方，但歐式密集的隊形在崎嶇礁石上顯得笨重。',
        reflectionPrompt: '十九世紀歐洲列強的正規軍戰術在遭遇亞洲亞熱帶海島地形時，面臨了哪些局限性？'
      },
      {
        text: '【謹慎偵察】提醒少將：前方叢林密布，應先派出散兵偵察是否有清軍伏兵。',
        targetNodeId: 'france_act1_clash',
        statEffects: { morale: 0, resources: 0, trust: -5, historyFidelity: +10 },
        historicalFeedback: '【先見之明】長官雖斥責你過於謹慎，但你的提醒避免了小隊踩入灘頭暗樁。',
        reflectionPrompt: null
      }
    ]
  },

  france_act1_clash: {
    id: 'france_act1_clash',
    faction: 'france',
    phase: 'phase_1',
    mapPointId: 'da_sha_wan',
    ambientAudio: 'rain_light',
    sfxTrigger: 'gunshot',
    speaker: '法軍戰友 雅克 (Jacques)',
    speakerTitle: '第4海軍陸戰團下士',
    dialogue: '「皮埃爾！小心竹林！該死，清國的鄉勇赤著腳從草叢裡鑽出來了！他們的抬槍威力巨大，鉛彈打在石頭上把我的帽子削飛了！少將下達了撤退信號，我們必須撤回舢舨上！」',
    historicalNote: '法軍在8月6日的登陸嘗試中遭到清軍激烈反撲，損兵折將後被迫退回艦上，速勝神話破滅。',
    choices: [
      {
        text: '【交替掩護撤退】下令全班以精準的葛拉斯步槍點射壓制追兵，依序登艇撤離。',
        targetNodeId: 'france_act2_scorched',
        statEffects: { morale: +5, resources: -10, trust: +15, historyFidelity: +20 },
        historicalFeedback: '【臨危不亂】你冷靜的指揮挽救了全班水兵的性命，平安返回艦隊。',
        reflectionPrompt: '從法軍水兵的視角看，這場出乎意料的頑抗如何改變了他們對這場「遠征」的預期？'
      }
    ]
  },

  france_act2_scorched: {
    id: 'france_act2_scorched',
    faction: 'france',
    phase: 'phase_2',
    mapPointId: 'ba_dou_zi',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'warning',
    speaker: '孤拔海軍中將 (Amédée Courbet)',
    speakerTitle: '法國遠東艦隊總司令',
    dialogue: '1884年10月初，孤拔將軍親率主力艦隊再次登陸基隆。然而，當你跟隨大隊滿懷希望地趕到八斗子煤礦時，眼前的景象令人目瞪口呆——現代化的蒸汽機械被砸成廢鐵，礦井咕嘟咕嘟冒著泥水，萬噸煤堆正燃燒著熊熊烈火，空氣中瀰漫著刺鼻的硫磺味！孤拔將軍臉色鐵青：「清國人……竟然把整座煤礦給徹底毀了！這是一座空城！」',
    historicalNote: '【孤拔的挫敗】八斗子焦土政策讓法國海軍企圖在台灣就地取煤的戰略目標徹底落空。法軍被迫花費巨資從日本長崎運煤，後勤負擔劇增。',
    choices: [
      {
        text: '【組織搶救煤炭】嘗試率隊撲滅邊緣火勢，搶救哪怕幾百公斤尚可使用的原煤。',
        targetNodeId: 'france_act3_rain_illness',
        statEffects: { morale: -5, resources: +5, trust: +10, historyFidelity: +15 },
        historicalFeedback: '【徒勞無功】大火燒得太透，搶出的煤炭多已碳化，戰艦蒸汽鍋爐依然缺乏燃料。',
        reflectionPrompt: '焦土政策為何能給依賴先進蒸汽科技的西方艦隊造成如此致命的打擊？'
      },
      {
        text: '【搜查周邊聚落】率小隊前往社寮島與周邊漁村，徵調淡水、糧食與嚮導。',
        targetNodeId: 'france_act3_rain_illness',
        statEffects: { morale: +5, resources: +10, trust: -10, historyFidelity: +10 },
        historicalFeedback: '【在地摩擦】村落大多人去樓空，村民充滿敵意，你深切體會到身為侵略者的孤立無援。',
        reflectionPrompt: null
      }
    ]
  },

  france_act3_rain_illness: {
    id: 'france_act3_rain_illness',
    faction: 'france',
    phase: 'phase_3',
    mapPointId: 'shi_qiu_ling',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'warning',
    speaker: '法軍隨軍軍醫 勒克萊爾 (Dr. Leclerc)',
    speakerTitle: '遠征軍首席軍醫官',
    dialogue: '1884年12月，基隆的冬雨已經連續下了四十天。大沙灣營地裡到處是泥濘與污水，毛氈軍服發出令人作嘔的霉味。比清軍子彈更可怕的死神降臨了——帳篷裡傳來撕心裂肺的咳嗽與嘔吐聲，霍亂、瘧疾與痢疾在士兵間瘋狂傳播。軍醫拿著僅剩的半瓶奎寧水找到你：「杜邦中士，營地裡發燒的士兵超過了三分之一，奎寧藥劑快用完了，連孤拔將軍的腸胃也開始惡化……」',
    historicalNote: '【非戰鬥減員的慘劇】基隆冬季陰雨濕冷，熱帶傳染病在法軍中大爆發。法軍因疫病死亡與喪失戰力的人數遠超實際戰鬥陣亡數，極大瓦解了侵略軍的士氣。',
    choices: [
      {
        text: '【配給救命藥品】將最後的奎寧優先發給發高燒的年輕列兵，並下令嚴格煮沸飲水、清掃泥濘營區。',
        targetNodeId: 'france_act4_yuemeishan',
        requires: { resources: 85, morale: 40 },
        statEffects: { morale: +15, resources: -15, trust: +20, historyFidelity: +25 },
        historicalFeedback: '【人性光輝】你的嚴格衛生防護與同理心救活了全班戰友，士兵們視你如兄長。',
        reflectionPrompt: '在遠征異國的困境中，面對疫病與生存絕境，軍人的榮譽感與對同伴生命的人道關懷該如何平衡？'
      },
      {
        text: '【保全戰鬥核心】將珍貴奎寧留給即將執行進攻任務的先鋒士官，維持部隊戰力。',
        targetNodeId: 'france_act4_yuemeishan',
        statEffects: { morale: -10, resources: +5, trust: -10, historyFidelity: 0 },
        historicalFeedback: '【士氣低落】雖然維持了部分骨幹體力，但看著病逝的戰友被草草掩埋在沙灘，全軍瀰漫著厭戰情緒。',
        reflectionPrompt: null
      }
    ]
  },

  france_act4_yuemeishan: {
    id: 'france_act4_yuemeishan',
    faction: 'france',
    phase: 'phase_4',
    mapPointId: 'yue_mei_shan',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'bugle_charge',
    speaker: '杜舍尼中校 (Jacques Duchesne)',
    speakerTitle: '基隆陸戰指揮官',
    dialogue: '1885年3月，杜舍尼中校拔出軍刀：「陸戰隊員們！這是最後的進攻！拿下月眉山制高點，我們就能俯瞰基隆河，打開通往台北的道路！」在狂風暴雨中，你們艱難地攀爬著泥濘陡峭的月眉山。清軍的壕溝裡射出密集的彈雨。你的好友雅克在你身邊中彈倒下，前方是清軍險要的竹堡壘，後方是杜舍尼催促衝鋒的軍號聲！',
    historicalNote: '【杜舍尼的勝利與極限】法軍雖在月眉山戰役中付出重大代價攻佔了山頂，但面對基隆河對岸清軍堅固的暖暖防線，已成強弩之末，無力再戰。',
    choices: [
      {
        text: '【冒死救助戰友】暫緩衝鋒，將重傷的雅克拖入岩石掩體後包紮止血，再帶隊迂迴包抄清軍火力點。',
        targetNodeId: 'france_act5_epilogue',
        requires: { morale: 60, trust: 65 },
        statEffects: { morale: +15, resources: -10, trust: +20, historyFidelity: +20 },
        historicalFeedback: '【救人成仁】雅克活了下來，你們在血戰後佔領了山頂，但所有人都望著基隆河對岸沉默不語。',
        reflectionPrompt: '當一場戰爭的勝利只能換來無盡的傷亡與無法前進的泥沼時，侵略者的「勝利」究竟意味著什麼？'
      },
      {
        text: '【盲從命令衝鋒】跨過戰友的軀體，端著刺刀高呼口號衝入清軍地營！',
        targetNodeId: 'france_act5_epilogue',
        statEffects: { morale: -5, resources: -15, trust: -5, historyFidelity: +5 },
        historicalFeedback: '【慘烈的代價】你們奪取了陣地，但雅克因失血過多在泥水中嚥下最後一口氣。你陷入深深的自責與迷茫。',
        reflectionPrompt: null
      }
    ]
  },

  france_act5_epilogue: {
    id: 'france_act5_epilogue',
    faction: 'france',
    phase: 'phase_5',
    mapPointId: 'da_sha_wan',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'success',
    speaker: '皮埃爾·杜邦',
    speakerTitle: '法軍中士的日記',
    dialogue: '1885年6月21日，基隆大沙灣碼頭。在法蘭西國旗緩緩降下的那一刻，撤軍的號角終於吹響。孤拔將軍十天前已在澎湖旗艦上因痢疾殞命。你站在運兵船的甲板上，望著岸邊一座座新立的法軍水兵木十字架，以及遠處雲霧繚繞的獅球嶺。你合上滿是水漬的日記本，輕聲自語：「我們來時帶著征服者的狂妄，走時只留下了滿海灘的墳墓。願上帝保佑這片美麗而堅韌的土地，願戰爭永遠不再降臨。」',
    historicalNote: '【孤拔之死與撤軍】1885年6月，法國遠東艦隊全數撤離基隆與澎湖。基隆大沙灣的法國公墓，成為這場跨洋侵略戰爭永遠的歷史見證。',
    choices: [
      {
        text: '【乘船歸鄉・完成學習】帶著對和平與歷史的反思，完成法軍視角的探究學習。',
        targetNodeId: 'story_completed',
        statEffects: { morale: +10, resources: 0, trust: +10, historyFidelity: +10 },
        historicalFeedback: '你已完整體驗法軍水兵視角的西仔反歷史！',
        reflectionPrompt: '從皮埃爾的心境轉折中，你如何看待殖民帝國主義對普通士兵生命與人性的摧殘？'
      }
    ]
  },

  // ==========================================
  // 3. 在地巴賽族/庶民視角：潘阿樂 (Pano) 劇情線
  // ==========================================
  basay_act1_intro: {
    id: 'basay_act1_intro',
    faction: 'basay',
    phase: 'phase_1',
    mapPointId: 'she_liao_dao',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'water_splash',
    speaker: '社寮島長老 潘根土',
    speakerTitle: '巴賽族老耆老',
    dialogue: '「阿樂！外海有幾艘大如山丘的西洋火輪船開過來了，船桅上掛著三色旗！二沙灣砲台冒煙了！」阿樂站在社寮島（和平島）海岬上，海風吹拂著他粗布衣衫。港內巨浪翻滾，法艦的砲聲震得社寮島祖靈石碑嗡嗡作響。島上的族人驚慌失措，漁船不敢出海，採煤的工友們聚在海邊不知何去何從。',
    historicalNote: '【在地視角】基隆社寮島是台灣北部原住民巴賽族（Basay）的重要聚落。大國軍艦在門口開戰，首當其衝承受災難的，正是世代生活於此的在地住民。',
    choices: [
      {
        text: '【安撫族人避險】組織老弱婦孺帶上糧食，撤往社寮島深處的天然海蝕洞與仙洞避難。',
        targetNodeId: 'basay_act1_rescue',
        statEffects: { morale: +15, resources: +10, trust: +20, historyFidelity: +20 },
        historicalFeedback: '【守護族人】巴賽族人熟悉島上隱蔽洞窟，全村在第一波猛烈砲擊中無一人傷亡！',
        reflectionPrompt: '在地原住民利用天然海蝕洞地形躲避現代艦砲，展現了怎樣的生活智慧？'
      },
      {
        text: '【冒險搶救舢舨】趁著砲火間隙，奔向海灘將賴以為生的漁船與運煤舢舨拉上高地藏匿。',
        targetNodeId: 'basay_act1_rescue',
        statEffects: { morale: +5, resources: +20, trust: +10, historyFidelity: +10 },
        historicalFeedback: '【保全財產】你冒著彈雨保住了五艘大舢舨，這將成為日後全族求生的關鍵資產！',
        reflectionPrompt: null
      }
    ]
  },

  basay_act1_rescue: {
    id: 'basay_act1_rescue',
    faction: 'basay',
    phase: 'phase_1',
    mapPointId: 'xian_dong',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'water_splash',
    speaker: '基隆茶商 魏掌櫃',
    speakerTitle: '在地商號掌櫃',
    dialogue: '仙洞幽暗的岩窟裡，聚滿了從市區逃來的避難百姓。魏掌櫃拉住阿樂的手：「阿樂兄弟！多虧你熟悉這海蝕洞的暗道，帶我們躲進來！海面上洋船封鎖，官兵與洋人打得昏天黑地，我們老百姓該怎麼在這夾縫裡活下去啊？」',
    historicalNote: '仙洞為基隆著名的天然海蝕岩洞，深邃曲折，戰時成為基隆庶民與各族群互相扶持的避難所。',
    choices: [
      {
        text: '【分發青草藥與糧食】拿出巴賽族傳承的草藥與魚乾，為洞內受驚生病的鄉親熬湯調治。',
        targetNodeId: 'basay_act2_mine_fire',
        statEffects: { morale: +15, resources: -10, trust: +25, historyFidelity: +15 },
        historicalFeedback: '【大愛無私】洞內百姓不分漢原，在你的感召下緊緊團結在一起。',
        reflectionPrompt: '在戰亂巨變前，台灣多元族群間的互助合作如何成為社會存續的基石？'
      }
    ]
  },

  basay_act2_mine_fire: {
    id: 'basay_act2_mine_fire',
    faction: 'basay',
    phase: 'phase_2',
    mapPointId: 'ba_dou_zi',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'warning',
    speaker: '八斗子礦工工頭 阿土伯',
    speakerTitle: '清國井採煤領班',
    dialogue: '1884年10月，清軍官差來到八斗子礦場，宣讀劉巡撫的焦土毀礦手諭。工友們痛哭流涕，阿土伯拉著官差的衣角求告：「官爺啊！這煤礦是咱們幾百個家庭養家糊口的命根子啊！砸了機器、淹了坑道，戰後我們吃什麼啊！」遠處已傳來法軍登陸的槍聲，官兵正把一桶桶火油倒在黑亮的高品質煤堆上。',
    historicalNote: '【庶民的血淚代價】焦土政策在軍事戰略上至關重要，但對依託八斗子煤礦為生的數百名在地礦工與家屬而言，卻是生計的毀滅性打擊。',
    choices: [
      {
        text: '【協助疏散並搶救私人物品】勸解阿土伯大局為重，組織礦工搬走生活物資並撤往內山，防止被官軍誤傷或被法軍俘虜。',
        targetNodeId: 'basay_act3_dilemma',
        statEffects: { morale: +10, resources: +15, trust: +20, historyFidelity: +20 },
        historicalFeedback: '【理性避禍】你成功引導全體礦工及家小撤入安全山區，保存了百姓骨幹力量。',
        reflectionPrompt: '軍事戰略的「宏大敘事」與底層庶民的「生存微觀」往往存在巨大落差，我們該如何看待這段歷史中的犧牲？'
      },
      {
        text: '【暗中標記關鍵機具埋藏點】與熟悉坑道的礦工偷偷將部分精密採礦手工具藏匿於山壁暗縫，以備戰後復工。',
        targetNodeId: 'basay_act3_dilemma',
        statEffects: { morale: +5, resources: +20, trust: +15, historyFidelity: +15 },
        historicalFeedback: '【智慧傳承】這些被隱藏的工具成為戰後基隆煤礦迅速重啟的寶貴火種。',
        reflectionPrompt: null
      }
    ]
  },

  basay_act3_dilemma: {
    id: 'basay_act3_dilemma',
    faction: 'basay',
    phase: 'phase_3',
    mapPointId: 'she_liao_dao',
    ambientAudio: 'rain_heavy',
    sfxTrigger: 'gunshot',
    speaker: '法軍巡邏軍官',
    speakerTitle: '法蘭西陸戰隊搜捕隊長',
    dialogue: '1884年11月底，一隊飢寒交迫的法軍搜捕隊闖入社寮島村落，用槍口指著阿樂的胸口，另一手掏出一袋銀幣。法軍翻譯用生硬的官話喝道：「你！懂水路、懂山路！帶我們的小隊從小路繞過獅球嶺清軍側翼！如果不帶路，就燒光你們的村子；若是帶路，這些銀子全是你的！」此時你心知肚明，山坳裡正藏著受傷的清軍鄉勇與避難的鄉親。',
    historicalNote: '【生死夾縫的忠奸抉擇】侵略者常以武力威逼利誘在地住民充當嚮導，而一旦答應，事後將面臨清軍殘酷的「奸細」處決；若不答應，則眼前村落難保。',
    choices: [
      {
        text: '【巴賽生存智慧：瞞天過海】假裝答應收下銀幣，將法軍引向潮退後極易陷沒的深水爛泥沼澤，為鄉親爭取轉移時間後跳海脫身！',
        targetNodeId: 'basay_act4_night_sail',
        statEffects: { morale: +25, resources: +10, trust: +25, historyFidelity: +25 },
        historicalFeedback: '【智勇雙全】法軍重裝士兵深陷泥沼動彈不得，你如游魚般躍入海中潛水遁走，鄉親們全數安全轉移！',
        reflectionPrompt: '阿樂在兩大強權逼迫下展現的機智與勇氣，對今天我們理解「在地主體性」有何啟示？'
      },
      {
        text: '【堅決不屈・拒絕合作】大聲喝斥法軍，寧死不當侵略者的帶路走狗！',
        targetNodeId: 'basay_act4_night_sail',
        statEffects: { morale: +10, resources: -20, trust: +10, historyFidelity: -10 },
        historicalFeedback: '【驚險脫逃】法軍惱羞成怒開槍射擊，你負傷跳海逃生，但社寮島數間茅屋不幸被法軍焚毀。',
        reflectionPrompt: null
      }
    ]
  },

  basay_act4_night_sail: {
    id: 'basay_act4_night_sail',
    faction: 'basay',
    phase: 'phase_4',
    mapPointId: 'she_liao_dao',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'water_splash',
    speaker: '社寮島族人 希浪 (Silang)',
    speakerTitle: '巴賽族青年水手',
    dialogue: '1885年2月，基隆陸上戰事已進入月眉山決戰，海面封鎖愈加森嚴。社寮島上的存糧幾乎告罄，島上亦有法軍遺留的熱病傳染開來。希浪焦急地看著阿樂：「阿樂哥，海上有法軍巡邏砲艦『巴雅號』巡弋，但今晚東北風呼嘯、黑雲蔽月，只有你懂這片海灣的暗礁海流。我們要不要駕舢舨冒險突破海鎖，去宜蘭或淡水運送糧食藥品回來救大家？」',
    historicalNote: '【巴賽族的海洋天賦】巴賽族人世代為北台灣最優秀的操舟者，在黑夜、風浪與軍艦封鎖線中穿梭自如，維持了戰時民間的物資交換。',
    choices: [
      {
        text: '【黑夜弄潮・破浪運糧】利用對暗礁海流的精準記憶，駕舢舨貼著海岸礁岩陰影破浪出航，成功運回救命藥品與稻米！',
        targetNodeId: 'basay_act5_epilogue',
        requires: { resources: 85, trust: 70 },
        statEffects: { morale: +20, resources: +25, trust: +25, historyFidelity: +25 },
        historicalFeedback: '【海上傳奇】法艦探照燈根本照不到礁石死角，你成功帶回了滿載的藥品與米糧，拯救了全島！',
        reflectionPrompt: '巴賽族優異的海洋航海知識在現代社會如何被重新認識與傳承？'
      },
      {
        text: '【謹慎留島・採集海產】風浪過大風險極高，改為組織族人在島嶼礁岩採集石花菜與海貝渡過難關。',
        targetNodeId: 'basay_act5_epilogue',
        statEffects: { morale: +5, resources: +10, trust: +10, historyFidelity: +10 },
        historicalFeedback: '【平安度過】全島雖生活清苦，但安全維持到了停戰時刻。',
        reflectionPrompt: null
      }
    ]
  },

  basay_act5_epilogue: {
    id: 'basay_act5_epilogue',
    faction: 'basay',
    phase: 'phase_5',
    mapPointId: 'she_liao_dao',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'success',
    speaker: '潘阿樂 (Pano)',
    speakerTitle: '社寮島巴賽青年的省思',
    dialogue: '1885年初夏，最後一艘法國兵艦駛離了基隆港。硝煙散盡，社寮島的海浪依然拍打著千百年的豆腐岩。阿樂站在重新平靜下來的海灘上，看著鄉親們修補漁網、礦工們重整工具準備重建家園。老長老將象徵巴賽族守護者的貝珠項鍊掛在阿樂頸上：「阿樂，朝廷的官員會換，外國的軍艦會走，但只要我們還守著這片海洋、這片土地，巴賽人的子孫就會永遠生生不息。」',
    historicalNote: '【歷史回聲】清法戰爭「西仔反」見證了台灣在地住民在近代帝國爭霸的巨浪中，如何以堅韌的生命力與土地深情，跨越族群界線，守護家園的尊嚴。',
    choices: [
      {
        text: '【薪火相傳・完成學習】深切體會在地族群在歷史中的主體價值，完成本篇探究學習。',
        targetNodeId: 'story_completed',
        statEffects: { morale: +10, resources: 0, trust: +10, historyFidelity: +10 },
        historicalFeedback: '你已完整體驗在地巴賽族視角的西仔反歷史！',
        reflectionPrompt: '透過阿樂的經歷，你對台灣歷史上「多元族群與在地觀點」有了哪些新的體悟？'
      }
    ]
  },

  // ==========================================
  // 通用通關節點
  // ==========================================
  story_completed: {
    id: 'story_completed',
    faction: 'all',
    phase: 'phase_5',
    mapPointId: 'shi_qiu_ling',
    ambientAudio: 'ocean_wind',
    sfxTrigger: 'success',
    speaker: '歷史導師',
    speakerTitle: '1884 西仔反 探究學習總結',
    dialogue: '恭喜你！你已經透過深度的歷史角色扮演，親身體驗了 1884-1885 年清法戰爭基隆戰役中不同立場人物的痛苦、抉擇與信念。歷史不是冷冰冰的年代與條約，而是由無數像林大勇、皮埃爾、潘阿樂這樣有血有肉的人物抉擇所匯聚而成的浩瀚長河。現在，請前往【歷史沙盤】自由探索古戰場，或進入【素養評量】檢驗學習成效並領取你的歷史研習證書！',
    historicalNote: '【學習建議】建議你切換其他兩方視角再次體驗，以獲得更全面、客觀的歷史多元同理視角！',
    choices: [
      {
        text: '【前往素養評量與心得寫作】測驗戰役知識並產出學習歷程檔案報告',
        targetAction: 'navigate:assessment',
        statEffects: {},
        historicalFeedback: '',
        reflectionPrompt: null
      },
      {
        text: '【探索 1884 基隆軍事沙盤】深入研究九大古戰場地標與文物歷史',
        targetAction: 'navigate:sandtable',
        statEffects: {},
        historicalFeedback: '',
        reflectionPrompt: null
      }
    ]
  }
};
