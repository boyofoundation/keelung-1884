// js/modules/FactionModule.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { router } from '../core/Router.js';
import { charactersData } from '../data/charactersData.js';

export class FactionModule {
  constructor() {
    this.container = document.getElementById('view-faction');
  }

  init() {
    if (!this.container) return;
    this.render();
    this.bindEvents();
  }

  render() {
    this.container.innerHTML = `
      <div class="faction-selection-wrapper">
        <header class="section-header">
          <span class="badge-tag">PERSPECTIVE SELECTION</span>
          <h2 class="section-title">選擇你的歷史體驗視角</h2>
          <p class="section-subtitle">「歷史不是只有一種聲音」—— 選擇清軍守將、法國水兵或在地原住民巴賽族，親歷 1884 基隆西仔反的風雲變幻。</p>
        </header>

        <div class="faction-cards-grid">
          <!-- 1. 清軍守軍 -->
          <div class="faction-card faction-qing" data-faction="qing">
            <div class="faction-card-header">
              <span class="faction-badge badge-qing">清廷守軍・在地義勇</span>
              <div class="faction-portrait-box" role="button" tabindex="0" aria-label="放大查看 ${charactersData.qing.name} 肖像">
                <img src="${charactersData.qing.imagePath}" alt="${charactersData.qing.name}" class="faction-portrait-img">
              </div>
              <h3 class="character-name">${charactersData.qing.name}</h3>
              <p class="character-title">${charactersData.qing.title}</p>
            </div>
            
            <div class="faction-quote">
              <p>${charactersData.qing.quote}</p>
            </div>

            <div class="faction-bio">
              <p>${charactersData.qing.biography}</p>
            </div>

            <div class="faction-stats-preview">
              <div class="stat-bar-mini">
                <span class="stat-label">士氣</span>
                <div class="bar-track"><div class="bar-fill" style="width: 80%; background: #8c2520;"></div></div>
                <span class="stat-val">80</span>
              </div>
              <div class="stat-bar-mini">
                <span class="stat-label">物資</span>
                <div class="bar-track"><div class="bar-fill" style="width: 65%; background: #c89d5c;"></div></div>
                <span class="stat-val">65</span>
              </div>
              <div class="stat-bar-mini">
                <span class="stat-label">民心信任</span>
                <div class="bar-track"><div class="bar-fill" style="width: 85%; background: #2c4058;"></div></div>
                <span class="stat-val">85</span>
              </div>
            </div>

            <button type="button" class="btn btn-primary btn-select-faction" data-select="qing">
              以林大勇視角啟程 ➔
            </button>
          </div>

          <!-- 2. 法軍陣營 -->
          <div class="faction-card faction-france" data-faction="france">
            <div class="faction-card-header">
              <span class="faction-badge badge-france">法蘭西・遠東遠征軍</span>
              <div class="faction-portrait-box" role="button" tabindex="0" aria-label="放大查看 ${charactersData.france.name} 肖像">
                <img src="${charactersData.france.imagePath}" alt="${charactersData.france.name}" class="faction-portrait-img">
              </div>
              <h3 class="character-name">${charactersData.france.name}</h3>
              <p class="character-title">${charactersData.france.title}</p>
            </div>
            
            <div class="faction-quote">
              <p>${charactersData.france.quote}</p>
            </div>

            <div class="faction-bio">
              <p>${charactersData.france.biography}</p>
            </div>

            <div class="faction-stats-preview">
              <div class="stat-bar-mini">
                <span class="stat-label">軍紀士氣</span>
                <div class="bar-track"><div class="bar-fill" style="width: 85%; background: #0f2c59;"></div></div>
                <span class="stat-val">85</span>
              </div>
              <div class="stat-bar-mini">
                <span class="stat-label">現代裝備</span>
                <div class="bar-track"><div class="bar-fill" style="width: 80%; background: #d4af37;"></div></div>
                <span class="stat-val">80</span>
              </div>
              <div class="stat-bar-mini">
                <span class="stat-label">長官信任</span>
                <div class="bar-track"><div class="bar-fill" style="width: 70%; background: #c93b2b;"></div></div>
                <span class="stat-val">70</span>
              </div>
            </div>

            <button type="button" class="btn btn-primary btn-select-faction btn-france" data-select="france">
              以皮埃爾視角啟程 ➔
            </button>
          </div>

          <!-- 3. 在地巴賽族/庶民 -->
          <div class="faction-card faction-basay" data-faction="basay">
            <div class="faction-card-header">
              <span class="faction-badge badge-basay">台灣在地・社寮巴賽族</span>
              <div class="faction-portrait-box" role="button" tabindex="0" aria-label="放大查看 ${charactersData.basay.name} 肖像">
                <img src="${charactersData.basay.imagePath}" alt="${charactersData.basay.name}" class="faction-portrait-img">
              </div>
              <h3 class="character-name">${charactersData.basay.name}</h3>
              <p class="character-title">${charactersData.basay.title}</p>
            </div>
            
            <div class="faction-quote">
              <p>${charactersData.basay.quote}</p>
            </div>

            <div class="faction-bio">
              <p>${charactersData.basay.biography}</p>
            </div>

            <div class="faction-stats-preview">
              <div class="stat-bar-mini">
                <span class="stat-label">生存意志</span>
                <div class="bar-track"><div class="bar-fill" style="width: 85%; background: #5c4033;"></div></div>
                <span class="stat-val">85</span>
              </div>
              <div class="stat-bar-mini">
                <span class="stat-label">在地資源</span>
                <div class="bar-track"><div class="bar-fill" style="width: 60%; background: #8a9a5b;"></div></div>
                <span class="stat-val">60</span>
              </div>
              <div class="stat-bar-mini">
                <span class="stat-label">族人信任</span>
                <div class="bar-track"><div class="bar-fill" style="width: 90%; background: #20639b;"></div></div>
                <span class="stat-val">90</span>
              </div>
            </div>

            <button type="button" class="btn btn-primary btn-select-faction btn-basay" data-select="basay">
              以潘阿樂視角啟程 ➔
            </button>
          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    this.container.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-select-faction');
      if (btn) {
        const factionKey = btn.getAttribute('data-select');
        this.selectFaction(factionKey);
      }
    });
  }

  selectFaction(factionKey) {
    const charData = charactersData[factionKey];
    if (!charData) return;

    store.selectFaction(factionKey, charData);
    eventBus.emit('audio:playSfx', 'drum');
    eventBus.emit('audio:playTheme', factionKey);

    // 切換至劇情畫面並開始主線節點
    router.navigate('story');
    eventBus.emit('node:start', store.getState().currentNodeId || charData.startNodeId);
  }
}

export const factionModule = new FactionModule();
