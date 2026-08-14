// js/modules/SandtableModule.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { router } from '../core/Router.js';
import { SandtableEngine } from '../engine/SandtableEngine.js';
import { Sandtable3DEngine } from '../engine/Sandtable3DEngine.js';
import { mapPointsData, mapPhasesData } from '../data/mapPointsData.js';

export class SandtableModule {
  constructor() {
    this.container = document.getElementById('view-sandtable');
    this.engine2D = null;
    this.engine3D = null;
    this.currentMode = '3d'; // 預設以震撼的 3D 模式啟動
    this.currentPhaseIndex = 0;
  }

  init() {
    if (!this.container) return;
    this.render();
    this.initEngines();
    this.bindEvents();
  }

  render() {
    this.container.innerHTML = `
      <div class="sandtable-view-wrapper">
        <!-- 頂部功能工具列：模式切換與 3D 導覽控制 -->
        <div class="sandtable-top-toolbar">
          <div class="mode-switch-group">
            <button class="btn-mode-toggle ${this.currentMode === '3d' ? 'mode-active' : ''}" id="btn-mode-3d">
              🌐 3D 沉浸沙盤 (Three.js WebGL)
            </button>
            <button class="btn-mode-toggle ${this.currentMode === '2d' ? 'mode-active' : ''}" id="btn-mode-2d">
              🗺️ 2D 戰術地圖
            </button>
          </div>

          <div class="controls-3d-group" id="controls-3d-group">
            <button class="btn btn-sm btn-outline btn-tour" id="btn-toggle-tour" title="啟動或暫停全戰場無人機視角動態飛行導覽">
              <span id="tour-icon">▶️</span> <span id="tour-text">戰場動態導覽</span>
            </button>
            <button class="btn btn-sm btn-outline" id="btn-toggle-rain" title="切換基隆冬雨天氣系統">
              🌧️ 雨霧：開
            </button>
            <button class="btn btn-sm btn-outline" id="btn-fire-cannon" title="法軍艦砲向二沙灣試射砲擊">
              💥 艦砲試射
            </button>
            <button class="btn btn-sm btn-outline" id="btn-reset-cam" title="重設 3D 俯瞰相機角度">
              🎯 重設視角
            </button>
          </div>
        </div>

        <!-- 階段時間軸導航列 -->
        <div class="sandtable-timeline-bar">
          <div class="timeline-title-wrap">
            <span class="timeline-label">戰事時間軸</span>
            <span class="timeline-sub">點擊切換戰局五大歷史階段（3D 相機將自動導航至各階段戰略要地）</span>
          </div>
          <div class="timeline-buttons" id="timeline-phase-buttons">
            ${mapPhasesData.map((p, idx) => `
              <button class="btn-phase ${idx === 0 ? 'phase-active' : ''}" data-phase-index="${idx}">
                <span class="phase-badge">Phase ${idx + 1}</span>
                <span class="phase-name">${p.name.split('：')[1]}</span>
                <span class="phase-date">${p.dateStr.split(' - ')[0]}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- 主體：左側 3D/2D 沙盤視窗 + 右側據點檔案與情勢面板 -->
        <div class="sandtable-layout-grid">
          <!-- 沙盤視窗容器 -->
          <div class="canvas-wrapper" id="sandtable-viewport-box">
            <!-- 3D Three.js Container -->
            <div id="sandtable-3d-container" class="sandtable-3d-container" style="display: block;"></div>

            <!-- 2D Canvas Container -->
            <canvas id="sandtable-canvas" width="960" height="640" style="display: none;"></canvas>

            <div class="canvas-legend">
              <span class="legend-item"><span class="legend-dot dot-qing"></span> 清軍防守</span>
              <span class="legend-item"><span class="legend-dot dot-french"></span> 法軍佔領</span>
              <span class="legend-item"><span class="legend-dot dot-contested"></span> 激戰爭奪區</span>
              <span class="legend-item hint-text" id="viewport-hint-text">💡 3D 操作：滑鼠左鍵旋轉俯仰、右鍵平移、滾輪縮放；點擊地標浮空標籤查看文獻</span>
            </div>
          </div>

          <!-- 右側 據點歷史檔案與戰術詳情卡片 -->
          <aside class="sandtable-sidebar" id="sandtable-sidebar">
            <div class="sidebar-header">
              <span class="badge-tag" id="poi-category">HISTORICAL FORT</span>
              <h3 class="poi-title" id="poi-name">二沙灣砲台（海門天險）</h3>
              <p class="poi-elevation" id="poi-elevation">標高 105 公尺海崖制高點</p>
            </div>

            <!-- 歷史場景視覺插圖（點擊可全螢幕放大檢視） -->
            <div class="poi-image-box" id="poi-image-box" title="點擊全螢幕放大檢視">
              <img src="assets/images/scene_ershawan_fort.jpg" alt="據點實況" id="poi-image" class="poi-image">
            </div>

            <div class="sidebar-body">
              <div class="poi-section">
                <h4 class="section-sub">📌 戰略地理地位</h4>
                <p class="poi-text" id="poi-strategic">扼守基隆港出入口之核心海防堡壘，居高臨下俯瞰航道。</p>
              </div>

              <div class="poi-section">
                <h4 class="section-sub">📜 1884 歷史戰事實錄</h4>
                <p class="poi-text" id="poi-history">1884年8月5日，法艦猛烈轟炸二沙灣，提督孫開華親自指揮還擊，挫敗法軍初次奪港意圖。</p>
              </div>

              <div class="poi-section">
                <h4 class="section-sub">🏛️ 建築構造與文化資產</h4>
                <p class="poi-text" id="poi-details">現為國定古蹟「海門天險」，依山面海構築，採抱子抱孫階梯式防禦配置。</p>
              </div>
            </div>

            <div class="sidebar-footer">
              <button class="btn btn-primary btn-block" id="btn-sandtable-story">
                📖 進入該據點角色劇情
              </button>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  initEngines() {
    // 1. 初始化 3D WebGL 引擎
    const container3D = document.getElementById('sandtable-3d-container');
    if (container3D) {
      this.engine3D = new Sandtable3DEngine(container3D);
      this.engine3D.init();
    }

    // 2. 初始化 2D Canvas 引擎（平滑備援與對照）
    const canvas2D = document.getElementById('sandtable-canvas');
    if (canvas2D) {
      this.engine2D = new SandtableEngine(canvas2D);
    }
  }

  bindEvents() {
    // 1. 2D / 3D 模式切換按鈕
    const btn3D = document.getElementById('btn-mode-3d');
    const btn2D = document.getElementById('btn-mode-2d');

    if (btn3D) {
      btn3D.addEventListener('click', () => this.switchMode('3d'));
    }
    if (btn2D) {
      btn2D.addEventListener('click', () => this.switchMode('2d'));
    }

    // 2. 3D 自動動態導覽按鈕
    const btnTour = document.getElementById('btn-toggle-tour');
    if (btnTour) {
      btnTour.addEventListener('click', () => {
        if (!this.engine3D) return;
        const isPlaying = this.engine3D.toggleTour();
        const icon = document.getElementById('tour-icon');
        const text = document.getElementById('tour-text');
        if (isPlaying) {
          icon.textContent = '⏸️';
          text.textContent = '暫停動態導覽';
          btnTour.classList.add('btn-tour-active');
        } else {
          icon.textContent = '▶️';
          text.textContent = '戰場動態導覽';
          btnTour.classList.remove('btn-tour-active');
        }
      });
    }

    // 3. 雨霧切換按鈕
    const btnRain = document.getElementById('btn-toggle-rain');
    if (btnRain) {
      btnRain.addEventListener('click', () => {
        if (!this.engine3D) return;
        const isRain = this.engine3D.toggleRain();
        btnRain.textContent = isRain ? '🌧️ 雨霧：開' : '☀️ 雨霧：關';
        eventBus.emit('audio:playSfx', 'click');
      });
    }

    // 4. 艦砲試射按鈕
    const btnCannon = document.getElementById('btn-fire-cannon');
    if (btnCannon) {
      btnCannon.addEventListener('click', () => {
        if (this.engine3D) {
          this.engine3D.triggerNavalBombardment();
        }
      });
    }

    // 5. 重設視角按鈕
    const btnResetCam = document.getElementById('btn-reset-cam');
    if (btnResetCam) {
      btnResetCam.addEventListener('click', () => {
        if (this.engine3D) {
          this.engine3D.focusPhaseCamera(this.currentPhaseIndex);
          eventBus.emit('audio:playSfx', 'click');
        }
      });
    }

    // 6. 階段切換按鈕
    const buttonsContainer = document.getElementById('timeline-phase-buttons');
    if (buttonsContainer) {
      buttonsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-phase');
        if (btn) {
          const index = parseInt(btn.getAttribute('data-phase-index'), 10);
          this.setActivePhase(index);
          eventBus.emit('audio:playSfx', 'drum');
        }
      });
    }

    // 7. 監聽據點選擇事件更新側邊欄
    eventBus.on('sandtable:pointSelected', (pointData) => {
      this.updateSidebar(pointData);
    });

    // 8. 監聽導覽自動推進階段事件
    eventBus.on('sandtable:phaseChanged', (nextPhase) => {
      this.setActivePhase(nextPhase);
    });

    // 9. 點擊「進入該據點角色劇情」按鈕
    const btnStory = document.getElementById('btn-sandtable-story');
    if (btnStory) {
      btnStory.addEventListener('click', () => {
        const activeFaction = store.getState().activeFaction;
        if (!activeFaction) {
          router.navigate('faction');
        } else {
          router.navigate('story');
        }
      });
    }
  }

  switchMode(mode) {
    this.currentMode = mode;
    const container3D = document.getElementById('sandtable-3d-container');
    const canvas2D = document.getElementById('sandtable-canvas');
    const btn3D = document.getElementById('btn-mode-3d');
    const btn2D = document.getElementById('btn-mode-2d');
    const controls3D = document.getElementById('controls-3d-group');
    const hint = document.getElementById('viewport-hint-text');

    if (mode === '3d') {
      if (container3D) container3D.style.display = 'block';
      if (canvas2D) canvas2D.style.display = 'none';
      if (btn3D) btn3D.classList.add('mode-active');
      if (btn2D) btn2D.classList.remove('mode-active');
      if (controls3D) controls3D.style.display = 'flex';
      if (hint) hint.textContent = '💡 3D 操作：滑鼠左鍵旋轉俯仰、右鍵平移、滾輪縮放；點擊地標浮空標籤查看文獻';
      if (this.engine3D) this.engine3D.onResize();
    } else {
      if (container3D) container3D.style.display = 'none';
      if (canvas2D) canvas2D.style.display = 'block';
      if (btn3D) btn3D.classList.remove('mode-active');
      if (btn2D) btn2D.classList.add('mode-active');
      if (controls3D) controls3D.style.display = 'none';
      if (hint) hint.textContent = '💡 2D 戰術地圖：點擊據點查看文獻；點擊海面可試射艦砲';
    }

    eventBus.emit('audio:playSfx', 'click');
  }

  setActivePhase(index) {
    this.currentPhaseIndex = index;
    if (this.engine3D) {
      this.engine3D.setPhase(index);
    }
    if (this.engine2D) {
      this.engine2D.setPhase(index);
    }

    document.querySelectorAll('.btn-phase').forEach((btn, idx) => {
      if (idx === index) {
        btn.classList.add('phase-active');
      } else {
        btn.classList.remove('phase-active');
      }
    });
  }

  updateSidebar(point) {
    if (!point) return;
    document.getElementById('poi-name').textContent = `${point.icon} ${point.name}`;
    document.getElementById('poi-elevation').textContent = point.elevation;
    document.getElementById('poi-strategic').textContent = point.strategicValue;
    document.getElementById('poi-history').textContent = point.historicalNote;
    document.getElementById('poi-details').textContent = point.details;
    document.getElementById('poi-category').textContent = point.relicTag || 'HISTORICAL SITE';

    const imgEl = document.getElementById('poi-image');
    if (imgEl) {
      imgEl.src = point.imagePath || 'assets/images/hero_keelung_1884.jpg';
    }
  }
}

export const sandtableModule = new SandtableModule();
