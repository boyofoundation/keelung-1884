# 《基隆風雲 1884：西仔反的抉擇》
## 清末清法戰爭基隆戰役・多視角歷史情境角色扮演與 3D 戰場探究學習平台

---

## 📖 專案簡介 (Introduction)
《基隆風雲 1884：西仔反的抉擇》是一個**完全依賴瀏覽器原生技術**、**100% 離線可用且無外部 CDN 依賴**的沉浸式歷史教育角色扮演與探究學習網頁平台。

專案以 1884 至 1885 年爆發於台灣基隆的**清法戰爭（民間俗稱「西仔反」）**為歷史核心，引導學生透過**清軍守軍/在地義勇**、**法國遠東遠征軍**與**在地平埔巴賽族（Basay）原住民/庶民**三種不同立場的角色扮演，體驗當時人物在科技代差、焦土政策、連綿冬雨、熱帶疫病與生存困境下的真實感受與歷史抉擇。

---

## 🌟 核心特色 (Key Features)

1. **🌐 3D 沉浸式戰場沙盤與動態導覽 (Three.js WebGL 3D Battlefield & Flyover Tour)**：
   - **立體基隆地形**：精確模擬獅球嶺主峰、二沙灣海崖、八斗子岬角、仙洞海蝕岩與基隆港水系。
   - **歷史 3D 模型與結構**：
     - 法軍遠東艦隊 Bayard / La Galissonnière 黑色蒸汽鐵甲巡洋艦（雙煙囪、旋轉砲塔、法國三色旗、起伏海浪）。
     - 二沙灣「海門天險」石砌城壘與克虜伯重砲。
     - 獅球嶺「地營」竹木戰壕與大清黃龍旗。
     - 八斗子清國井蒸汽採煤井塔與焦土烈焰。
   - **🎥 戰場動態導覽 (Cinematic Tour Mode)**：一鍵啟動無人機視角環場巡航，依照五大戰事階段自動推進並解說歷史戰術。
   - **🌦️ 動態天氣與特效**：2,500 顆基隆冬雨粒子、艦砲試射彈道拋物線與崖壁爆破火光。
   - **2D / 3D 雙模式隨時切換**：兼顧 2D 戰術地圖的清晰概覽與 3D 的沉浸感。

2. **🎭 三重大視角角色扮演 (Multi-Perspective Role-Playing)**：
   - **清軍守軍・在地義勇篇（林大勇 / 棟軍什長）**：隨林朝棟與曹志忠駐守二沙灣與獅球嶺，親歷「棄基保滬」戰略、焦土毀礦與雨夜塹壕游擊戰。
   - **法蘭西遠征軍篇（皮埃爾·杜邦 / 海軍陸戰隊中士）**：跟隨孤拔艦隊遠征，經歷基隆無休止的冬雨泥濘、瘧疾與霍亂肆虐、密林伏擊與對殖民侵略的幻滅反思。
   - **台灣在地原住民篇（潘阿樂 / 社寮島巴賽族青年）**：世代居於社寮島（和平島）與八斗子，面對煤礦被炸、舢舨被徵與強索帶路的生死夾縫，運用海洋與洞窟智慧守護族人。

3. **🖼️ 嚴謹考證歷史名畫與全局 Lightbox 檢視 (Historical Artworks & Lightbox)**：
   - 包含 1884 基隆港海戰全景、二沙灣海門天險、八斗子焦土火海、仙洞避難洞窟及三大角色寫實肖像。
   - 圖片自適應比例排版（直向 3:4 / 橫向 16:9，完全無裁切），點擊任何圖片皆可開啟全螢幕高解析燈箱。

4. **🔊 原生 Web Audio API 程序化聲音合成器 (Procedural Audio Engine)**：
   - 零音訊檔案依賴，純靠代碼振盪器即時合成：
     - 基隆冬雨連綿雨聲、海浪波濤、風聲
     - 遠近艦砲轟鳴衝擊波、步槍點射、中式戰鼓
     - 法軍進攻號角（Bugle）與中式銅角號（Horn）
     - 古典中國五聲音階（宮商角徵羽）與歐洲小調管弦氛圍音樂

5. **🏛️ 歷史一手檔案館與文物解碼器 (Historical Archives & Relics)**：
   - 收錄《劉壯肅公奏議》（劉銘傳奏折）、外商陶德《北台封鎖記》日記、孤拔將軍戰報、民間《西仔反歌》唸歌、二沙灣大砲遺構、葛拉斯 M1874 步槍及巴賽族文獻考證。

6. **🎓 素養評量、歷史同理反思札記與研習證書 (Assessment & Certificate)**：
   - 7 道涵蓋初階、進階與專家級的戰役知識與戰略情境評量，附即時史實深度解析。
   - Socratic 歷史同理心反思引導寫作。
   - 一鍵匯出並支援 `@media print` 列印標準 A4「1884 西仔反 歷史探究研習證書與學習成果報告」。

---

## 🛠️ 技術架構 (Architecture)

- **架構風格**：純前端單頁應用程式 (Pure Vanilla SPA / ES6 Modules)
- **3D 算繪**：Three.js WebGL (本地 ES 模組，零外部 CDN 依賴)
- **零依賴**：100% 依賴瀏覽器標準 API（WebGL, Canvas 2D, Web Audio API, LocalStorage, History/Hash, Print Media Query），無需 npm build 或網路 CDN。
- **目錄結構**：
  ```
  /
  ├── index.html                  # 遊戲主程式入口 (SPA Shell)
  ├── README.md                   # 專案詳細說明文件
  ├── assets/
  │   └── images/                 # 歷史油畫、角色肖像與戰場場景插圖
  ├── css/
  │   ├── main.css                # 全域設計系統與歷史色彩 Tokens
  │   ├── sandtable.css           # 1884 基隆軍事沙盤與 3D WebGL 樣式
  │   ├── narrative.css           # 互動敘事與對話框樣式
  │   ├── archive.css             # 歷史檔案館與史料專用樣式
  │   └── print.css               # 學生學習成果報告列印樣式 (@media print)
  ├── js/
  │   ├── app.js                  # 應用程式啟動與全局控制
  │   ├── libs/
  │   │   ├── three.module.js     # Three.js 本地獨立模組
  │   │   └── OrbitControls.js    # 軌道相機控制器
  │   ├── core/
  │   │   ├── EventBus.js         # 發布訂閱事件總線
  │   │   ├── Store.js            # 中央狀態管理者 (含 LocalStorage 同步)
  │   │   └── Router.js           # SPA 畫面切換控制器
  │   ├── engine/
  │   │   ├── AudioEngine.js      # Web Audio API 原生程序化聲音合成器
  │   │   ├── NarrativeEngine.js  # 故事分支決策引擎 (打字機、數值檢定)
  │   │   ├── SandtableEngine.js  # 1884 基隆軍事形勢 Canvas 2D 沙盤引擎
  │   │   └── Sandtable3DEngine.js# 1884 基隆戰場 Three.js 3D WebGL 導覽引擎
  │   ├── data/
  │   │   ├── charactersData.js   # 三方角色檔案、初始屬性與肖像路徑
  │   │   ├── storyTreeData.js    # 21 個章節分支對話樹與歷史鏡頭
  │   │   ├── mapPointsData.js    # 9 大關鍵古戰場座標與 5 階段情勢
  │   │   ├── archivesData.js     # 歷史奏摺、日記、歌謠與文物數據
  │   │   └── quizData.js         # 素養測驗題庫與同理心反思提示
  │   └── modules/
  │       ├── FactionModule.js    # 視角選擇 UI 模組
  │       ├── SandtableModule.js  # 沙盤操作（2D/3D 切換、動態導覽、據點詳情）
  │       ├── NarrativeModule.js  # 劇情對話與決策 HUD 模組
  │       ├── ArchiveModule.js    # 歷史檔案館檢索與展演模組
  │       └── AssessmentModule.js # 學生評量與 A4 證書匯出模組
  └── test/
      ├── verify.js               # 資料完整性、3D 引擎與圖片資源自動化驗證腳本
      └── gameplay.js              # 分支門檻、結局評估與派系存檔驗證腳本
  ```

---

## 🚀 如何執行 (How to Run)

只需以任何靜態網頁伺服器開啟即可：

### 方法一：使用 Python 內建伺服器（推薦）
```bash
cd /Users/johnchen/AICode/0815-camp
python3 -m http.server 8000
```
在瀏覽器中開啟 `http://localhost:8000` 即可暢玩。

### 方法二：使用 Node.js `npx serve` 或 `http-server`
```bash
npx serve .
```

---

## 🧪 驗證與測試 (Verification)
專案包含資料關聯、3D 引擎模組與圖片資源自動化測試腳本：
```bash
node test/verify.js
node test/gameplay.js
```
`verify.js` 檢查角色、故事樹、地圖、史料、題庫、3D 引擎與圖片資源；`gameplay.js` 則驗證策略選項的資源門檻、不同結局評估，以及切換派系後的時間線保存。
測試輸出：
```
--- Starting 1884 Keelung Campaign Data & 3D Visual Assets Integrity Test ---
✅ Character 林大勇（阿勇） (qing) verified.
  🖼️ Portrait verified: assets/images/char_qing_brave.jpg (927055 bytes)
✅ Character 皮埃爾·杜邦 (Pierre Dupont) (france) verified.
  🖼️ Portrait verified: assets/images/char_french_marine.jpg (809798 bytes)
✅ Character 潘阿樂（Pano / 張阿財） (basay) verified.
  🖼️ Portrait verified: assets/images/char_basay_native.jpg (1003028 bytes)
✅ Story tree verified. Total nodes: 21
✅ Map points and phases verified. Total points: 9
✅ Archives data verified. Total items: 8
✅ Quiz data verified. Total questions: 7
✅ 3D Module verified: js/libs/three.module.js (1272972 bytes)
✅ 3D Module verified: js/libs/OrbitControls.js (29880 bytes)
✅ 3D Module verified: js/engine/Sandtable3DEngine.js (30545 bytes)

🎉 ALL INTEGRITY, 3D ENGINE AND ASSET CHECKS PASSED PERFECTLY WITH ZERO ERRORS!
```
