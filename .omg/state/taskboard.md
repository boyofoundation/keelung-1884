# Taskboard: 清法戰爭・基隆風雲 1884（西仔反）- UI/UX 圖片裁切修復與全景燈箱檢視

| Task ID | Title | Owner | Priority | Status | Verification Gate |
|---|---|---|---|---|---|
| TASK-18 | 修復首頁 Hero 歷史海戰油畫比例與無裁切適配 | oma-executor | P0 | DONE | ✅ `aspect-ratio: 16/9`, `object-fit: contain`，完整全景呈現 |
| TASK-19 | 修復角色選擇卡片肖像直向 3:4 比例與完整呈現 | oma-executor | P0 | DONE | ✅ 清軍斗笠/草鞋、法軍軍帽/刺刀、巴賽頭飾/木槳完整無截頭截尾 |
| TASK-20 | 修復劇情對話舞台戰場背景橫幅比例 | oma-executor | P0 | DONE | ✅ 二沙灣、八斗子焦土大火與仙洞全景無裁切 |
| TASK-21 | 修復軍事沙盤據點側欄古蹟照片比例 | oma-executor | P1 | DONE | ✅ 9 大古戰場據點圖片自適應無裁切 |
| TASK-22 | 修復歷史檔案館縮圖與詳情研讀彈窗文獻圖 | oma-executor | P1 | DONE | ✅ 8 大一手史料文獻文物完整無裁切 |
| TASK-23 | 全局高解析圖片 Lightbox 全螢幕放大檢視器 | oma-executor | P0 | DONE | ✅ 點擊任意圖片皆可全螢幕高清研讀，附歷史考證註解 |
| TASK-24 | 完整自動化測試與跨裝置響應式驗證 | oma-verifier | P0 | DONE | ✅ `node test/verify.js` 100% 通過 |
