// js/app.js
import { eventBus } from './core/EventBus.js';
import { store } from './core/Store.js';
import { router } from './core/Router.js';
import { audioEngine } from './engine/AudioEngine.js';
import { narrativeEngine } from './engine/NarrativeEngine.js';
import { factionModule } from './modules/FactionModule.js';
import { sandtableModule } from './modules/SandtableModule.js';
import { narrativeModule } from './modules/NarrativeModule.js';
import { archiveModule } from './modules/ArchiveModule.js';
import { assessmentModule } from './modules/AssessmentModule.js';

class App {
  constructor() {
    this.isMuted = false;
  }

  init() {
    console.log('[App] Initializing 1884 Keelung Campaign Web App...');

    // 1. 初始化引擎與模組
    router.init();
    narrativeEngine.init();
    factionModule.init();
    sandtableModule.init();
    narrativeModule.init();
    archiveModule.init();
    assessmentModule.init();

    // 2. 綁定全局 UI 互動事件
    this.bindGlobalEvents();

    // 3. 綁定音訊控制
    this.bindAudioControls();

    // 4. 綁定全局圖片 Lightbox 檢視器
    this.bindLightbox();

    console.log('[App] All modules ready.');
  }

  bindGlobalEvents() {
    // 監聽路由跳轉事件
    eventBus.on('router:navigate', (viewName) => {
      router.navigate(viewName);
    });

    // 歷史首頁「開始探索」大按鈕
    const btnStart = document.getElementById('btn-hero-start');
    if (btnStart) {
      btnStart.addEventListener('click', () => {
        audioEngine.init();
        eventBus.emit('audio:playSfx', 'drum');
        router.navigate('faction');
      });
    }

    // 歷史首頁「探索沙盤」按鈕
    const btnHeroMap = document.getElementById('btn-hero-sandtable');
    if (btnHeroMap) {
      btnHeroMap.addEventListener('click', () => {
        audioEngine.init();
        eventBus.emit('audio:playSfx', 'click');
        router.navigate('sandtable');
      });
    }

    // 重設進度按鈕
    const btnReset = document.getElementById('btn-reset-game');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (confirm('確定要重設當前的角色扮演進度與測驗紀錄嗎？')) {
          store.resetProgress();
          location.reload();
        }
      });
    }

    // 點擊頁面任意處解鎖 Web Audio Context
    const unlockAudio = () => {
      audioEngine.ensureContext();
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('click', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
  }

  bindAudioControls() {
    const btnAudioToggle = document.getElementById('btn-audio-toggle');
    if (btnAudioToggle) {
      btnAudioToggle.addEventListener('click', () => {
        audioEngine.init();
        const isEnabled = audioEngine.toggleMute();
        btnAudioToggle.textContent = isEnabled ? '🔊 聲音：開' : '🔇 聲音：靜音';
        btnAudioToggle.classList.toggle('audio-muted', !isEnabled);
      });
    }
  }

  bindLightbox() {
    const modal = document.getElementById('global-lightbox');
    const imgEl = document.getElementById('lightbox-img');
    const capEl = document.getElementById('lightbox-caption');
    const btnClose = document.getElementById('btn-close-lightbox');

    if (!modal || !imgEl) return;

    const openLightbox = (src, caption) => {
      if (!src) return;
      imgEl.src = src;
      capEl.textContent = caption || '歷史考證實景插圖';
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      eventBus.emit('audio:playSfx', 'parchment');
    };

    const closeLightbox = () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (btnClose) {
      btnClose.addEventListener('click', closeLightbox);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeLightbox();
      }
    });

    // 委派全局點擊事件給各類圖片容器
    document.body.addEventListener('click', (e) => {
      // 1. 首頁 Hero 圖片
      const heroBox = e.target.closest('#hero-image-box');
      if (heroBox) {
        const img = heroBox.querySelector('img');
        if (img) openLightbox(img.src, '【史實考證全景】1884年8月5日 法軍孤拔艦隊砲擊基隆大沙灣與二沙灣砲台');
        return;
      }

      // 2. 角色肖像
      const portraitBox = e.target.closest('.faction-portrait-box');
      if (portraitBox) {
        const img = portraitBox.querySelector('img');
        const card = portraitBox.closest('.faction-card');
        const charName = card ? card.querySelector('.character-name')?.textContent : '';
        if (img) openLightbox(img.src, `【角色歷史考證肖像】${charName || '歷史人物'}`);
        return;
      }

      // 3. 劇情現場橫幅
      const sceneBanner = e.target.closest('#narrative-scene-banner');
      if (sceneBanner) {
        const img = sceneBanner.querySelector('img');
        const cap = sceneBanner.querySelector('#scene-caption-overlay')?.textContent;
        if (img) openLightbox(img.src, cap || '戰場實況全景');
        return;
      }

      // 4. 沙盤據點插圖
      const poiBox = e.target.closest('#poi-image-box');
      if (poiBox) {
        const img = poiBox.querySelector('img');
        const title = document.getElementById('poi-name')?.textContent;
        if (img) openLightbox(img.src, `【古戰場據點考證】${title || '基隆古蹟'}`);
        return;
      }

      // 5. 檔案館詳情彈窗圖片
      const archiveModalBox = e.target.closest('#modal-archive-img-box');
      if (archiveModalBox) {
        const img = archiveModalBox.querySelector('img');
        const title = document.getElementById('modal-archive-title')?.textContent;
        if (img) openLightbox(img.src, `【一手史料與戰場文物】${title || '歷史檔案'}`);
        return;
      }
    });
  }
}

// 當 DOM 載入完畢後啟動
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
