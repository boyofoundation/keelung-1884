// js/modules/NarrativeModule.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { router } from '../core/Router.js';
import { mapPointsData } from '../data/mapPointsData.js';
import { phaseMeta } from '../engine/NarrativeEngine.js';

export class NarrativeModule {
  constructor() {
    this.container = document.getElementById('view-story');
    this.currentNode = null;
    this.typewriterIndex = 0;
    this.typewriterTimer = null;
    this.fullText = '';
  }

  init() {
    if (!this.container) return;
    this.renderInitial();
    this.bindEvents();
  }

  renderInitial() {
    this.container.innerHTML = `
      <div class="narrative-stage-wrapper">
        <!-- 頂部即時角色與數值 HUD -->
        <header class="narrative-hud" id="narrative-hud">
          <div class="hud-character-info">
            <div class="hud-avatar" id="hud-avatar" aria-label="目前角色肖像"></div>
            <div class="hud-meta">
              <h4 id="hud-name">尚未選擇視角</h4>
              <span class="hud-title" id="hud-title">請先選擇視角</span>
            </div>
          </div>

          <div class="hud-stats-group" id="hud-stats-group">
            <div class="hud-stat-item">
              <span class="hud-stat-name">士氣/意志</span>
              <div class="hud-bar-track" role="progressbar" aria-label="士氣/意志" aria-valuemin="0" aria-valuemax="100" aria-valuenow="80"><div class="hud-bar-fill" id="bar-morale" style="width: 80%;"></div></div>
              <span class="hud-stat-val" id="val-morale">80</span>
            </div>
            <div class="hud-stat-item">
              <span class="hud-stat-name">物資/彈藥</span>
              <div class="hud-bar-track" role="progressbar" aria-label="物資/彈藥" aria-valuemin="0" aria-valuemax="100" aria-valuenow="70"><div class="hud-bar-fill" id="bar-resources" style="width: 70%;"></div></div>
              <span class="hud-stat-val" id="val-resources">70</span>
            </div>
            <div class="hud-stat-item">
              <span class="hud-stat-name">同袍/民心</span>
              <div class="hud-bar-track" role="progressbar" aria-label="同袍/民心" aria-valuemin="0" aria-valuemax="100" aria-valuenow="75"><div class="hud-bar-fill" id="bar-trust" style="width: 75%;"></div></div>
              <span class="hud-stat-val" id="val-trust">75</span>
            </div>
            <div class="hud-stat-item">
              <span class="hud-stat-name">史實契合</span>
              <div class="hud-bar-track" role="progressbar" aria-label="史實契合" aria-valuemin="0" aria-valuemax="100" aria-valuenow="85"><div class="hud-bar-fill" id="bar-fidelity" style="width: 85%;"></div></div>
              <span class="hud-stat-val" id="val-fidelity">85</span>
            </div>
          </div>

          <div class="hud-quick-actions">
            <button type="button" class="btn btn-sm btn-outline" id="btn-switch-faction" title="切換角色視角">
              🔄 切換視角
            </button>
            <button type="button" class="btn btn-sm btn-outline" id="btn-view-sandtable" title="在沙盤上查看當前戰場位置">
              🗺️ 查看沙盤
            </button>
          </div>
        </header>

        <section class="campaign-status-strip" aria-label="目前戰役狀態">
          <div class="campaign-status-copy">
            <span class="status-eyebrow">目前戰局</span>
            <strong id="phase-label">尚未進入戰局</strong>
            <span id="phase-goal">選擇一個視角，讓每個取捨留下可追蹤的結果。</span>
          </div>
          <div class="campaign-progress-wrap">
            <div class="campaign-progress-label">
              <span>五階段戰役壓力</span>
              <strong id="phase-progress-value">0 / 5</strong>
            </div>
            <div class="campaign-progress-track" aria-hidden="true">
              <span id="phase-progress-bar" class="campaign-progress-bar" style="width: 0%"></span>
            </div>
          </div>
          <div class="campaign-inventory" id="campaign-inventory">
            <span class="status-eyebrow">手上資源</span>
            <span class="inventory-summary">尚未選擇視角</span>
          </div>
        </section>

        <!-- 劇情核心主視窗 -->
        <section class="narrative-dialogue-area" id="narrative-dialogue-area" aria-labelledby="speaker-name">
          <div class="dialogue-top-meta">
            <div class="dialogue-location-tag" id="dialogue-location-tag">
              <span class="loc-icon">📍</span>
              <span class="loc-name" id="loc-name">基隆古戰場</span>
            </div>
            <div class="choice-status" id="choice-status" role="status" aria-live="polite"></div>
          </div>

          <!-- 歷史真實場景插圖 -->
          <div class="narrative-scene-banner" id="narrative-scene-banner" style="display: none;" role="button" tabindex="0" aria-label="放大查看戰場場景">
            <img src="" alt="戰場實況" id="scene-banner-img" class="scene-banner-img">
            <div class="scene-caption-overlay" id="scene-caption-overlay"></div>
          </div>

          <div class="dialogue-box">
            <div class="speaker-header">
              <span class="speaker-name" id="speaker-name">歷史人物</span>
              <span class="speaker-title" id="speaker-title">身份職稱</span>
            </div>

            <div class="dialogue-content-box">
              <p class="dialogue-text" id="dialogue-text">
                正在加載歷史情境……若未載入，請點擊「切換視角」選擇角色。
              </p>
              <button class="btn-skip-typewriter" id="btn-skip-typewriter" style="display: none;">⏩ 跳過打字</button>
            </div>

            <div class="historical-footnote-box" id="historical-footnote-box">
              <span class="fn-icon">📜</span>
              <span class="fn-text" id="historical-footnote-text"></span>
            </div>
          </div>

          <!-- 關鍵決策選項列表 -->
          <div class="narrative-choices-container" id="narrative-choices-container">
            <!-- 動態生成決策按鈕 -->
          </div>
        </section>

        <!-- 歷史真相反饋與反思彈窗 (Modal) -->
        <div class="modal-overlay" id="feedback-modal" role="dialog" aria-modal="true" aria-labelledby="feedback-title" aria-hidden="true">
          <div class="modal-card feedback-card" tabindex="-1">
            <div class="modal-header">
              <span class="modal-badge">HISTORICAL PERSPECTIVE</span>
              <h3 class="modal-title" id="feedback-title">歷史鏡頭：你的決策與史實對照</h3>
            </div>
            <div class="modal-body">
              <div class="stat-impact-pill" id="feedback-stats"></div>
              <div class="feedback-text-box" id="feedback-text"></div>
              
              <div class="reflection-inquiry-box" id="feedback-reflection-box" style="display: none;">
                <h4 class="inquiry-title">💡 深度歷史思辨提問：</h4>
                <p class="inquiry-prompt" id="feedback-inquiry-prompt"></p>
                <textarea class="inquiry-textarea" id="feedback-inquiry-input" placeholder="（可選）在此記錄你的反思觀點，將自動匯入你的學習成果報告中……"></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary" id="btn-feedback-continue">繼續前進 ➔</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    eventBus.on('narrative:render', (data) => this.renderNode(data));
    eventBus.on('stats:updated', () => this.updateHudStats());
    eventBus.on('narrative:showFeedback', (data) => this.showFeedbackModal(data));
    eventBus.on('narrative:choiceBlocked', ({ missing }) => this.showChoiceBlocked(missing));
    eventBus.on('ui:closeModal', () => this.closeFeedbackModal());

    // 切換視角按鈕
    const btnSwitch = document.getElementById('btn-switch-faction');
    if (btnSwitch) {
      btnSwitch.addEventListener('click', () => {
        router.navigate('faction');
      });
    }

    // 查看沙盤按鈕
    const btnSandtable = document.getElementById('btn-view-sandtable');
    if (btnSandtable) {
      btnSandtable.addEventListener('click', () => {
        if (this.currentNode && this.currentNode.mapPointId) {
          store.setActiveMapPoint(this.currentNode.mapPointId);
        }
        router.navigate('sandtable');
      });
    }

    // 跳過打字效果按鈕
    const btnSkip = document.getElementById('btn-skip-typewriter');
    if (btnSkip) {
      btnSkip.addEventListener('click', () => this.skipTypewriter());
    }

    // 點擊對話框快速完成打字
    const dialogueBox = document.querySelector('.dialogue-content-box');
    if (dialogueBox) {
      dialogueBox.addEventListener('click', () => this.skipTypewriter());
    }
  }

  renderNode({ node, character, stats, outcome, phaseMeta: nodePhaseMeta }) {
    this.currentNode = node;

    // 更新 HUD
    if (character) {
      document.getElementById('hud-name').textContent = character.name;
      document.getElementById('hud-title').textContent = character.title;
      if (character.imagePath) {
        document.getElementById('hud-avatar').innerHTML = `<img src="${character.imagePath}" alt="${character.name}" class="hud-avatar-img">`;
      } else {
        document.getElementById('hud-avatar').innerHTML = character.avatarSvg;
      }
    }
    this.updateHudStats();
    this.updateCampaignStatus(node.phase, nodePhaseMeta || phaseMeta[node.phase]);
    this.renderOutcome(outcome);

    // 更新據點標籤與場景大圖
    const mapPoint = mapPointsData[node.mapPointId];
    const locNameEl = document.getElementById('loc-name');
    const sceneBanner = document.getElementById('narrative-scene-banner');
    const sceneImg = document.getElementById('scene-banner-img');
    const sceneCap = document.getElementById('scene-caption-overlay');

    if (locNameEl && mapPoint) {
      locNameEl.textContent = `${mapPoint.icon} ${mapPoint.name}`;
      if (mapPoint.imagePath) {
        sceneBanner.style.display = 'block';
        sceneImg.src = mapPoint.imagePath;
        sceneCap.textContent = `【歷史場景】${mapPoint.name} — ${mapPoint.elevation}`;
      } else {
        sceneBanner.style.display = 'none';
      }
    } else {
      sceneBanner.style.display = 'none';
    }

    // 更新說話者
    document.getElementById('speaker-name').textContent = node.speaker || '神秘人物';
    document.getElementById('speaker-title').textContent = node.speakerTitle || '';

    // 更新歷史備註
    const fnBox = document.getElementById('historical-footnote-box');
    const fnText = document.getElementById('historical-footnote-text');
    if (node.historicalNote) {
      fnBox.style.display = 'flex';
      fnText.textContent = node.historicalNote;
    } else {
      fnBox.style.display = 'none';
    }

    // 打字機動畫輸出對話文字
    this.startTypewriter(node.dialogue);

    // 渲染選擇按鈕
    this.renderChoices(node.choices || []);
  }

  updateHudStats() {
    const stats = store.getState().stats;
    if (!stats) return;

    const setStat = (name, val) => {
      const bar = document.getElementById(`bar-${name}`);
      const txt = document.getElementById(`val-${name}`);
      if (bar) bar.style.width = `${Math.min(100, Math.max(0, val))}%`;
      if (txt) txt.textContent = val;
      const track = bar?.closest('.hud-bar-track');
      if (track) track.setAttribute('aria-valuenow', String(val));
    };

    setStat('morale', stats.morale);
    setStat('resources', stats.resources);
    setStat('trust', stats.trust);
    setStat('fidelity', stats.historyFidelity);

    const statItems = document.querySelectorAll('.hud-stat-item');
    statItems.forEach(item => {
      const track = item.querySelector('.hud-bar-track');
      const value = Number(item.querySelector('.hud-stat-val')?.textContent || 0);
      item.classList.toggle('stat-critical', value <= 25);
      item.classList.toggle('stat-healthy', value >= 75);
      if (track) track.setAttribute('aria-valuenow', String(value));
    });

    this.updateInventorySummary();
    if (this.currentNode?.choices) {
      this.renderChoices(this.currentNode.choices);
    }
  }

  updateCampaignStatus(phaseId, phaseInfo = phaseMeta.phase_1) {
    const phaseNumber = Number(String(phaseId || 'phase_1').replace('phase_', '')) || 1;
    const label = document.getElementById('phase-label');
    const goal = document.getElementById('phase-goal');
    const value = document.getElementById('phase-progress-value');
    const bar = document.getElementById('phase-progress-bar');
    if (label) label.textContent = `第 ${phaseNumber} 階段・${phaseInfo?.label || '戰役推進'}`;
    if (goal) goal.textContent = phaseInfo?.goal || '觀察局勢，讓取捨留下痕跡。';
    if (value) value.textContent = `${phaseNumber} / 5`;
    if (bar) bar.style.width = `${Math.min(100, phaseNumber / 5 * 100)}%`;
    this.updateInventorySummary();
  }

  updateInventorySummary() {
    const summary = document.querySelector('.inventory-summary');
    const state = store.getState();
    if (!summary || !state.activeFaction) return;
    const items = state.inventory || [];
    const explored = state.exploredMapPoints?.length || 0;
    summary.textContent = `${items.length} 件隨身物資 · 已勘查 ${explored} 個據點`;
  }

  renderOutcome(outcome) {
    let panel = document.getElementById('outcome-summary');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'outcome-summary';
      panel.className = 'outcome-summary';
      const statusStrip = document.querySelector('.campaign-status-strip');
      statusStrip?.appendChild(panel);
    }
    if (!outcome) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }
    panel.hidden = false;
    panel.dataset.tone = outcome.tone || 'neutral';
    panel.innerHTML = `<span class="status-eyebrow">本條時間線的結局</span><strong>${outcome.label}</strong><span>${outcome.description}</span>`;
  }

  startTypewriter(text) {
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
    }

    this.fullText = text;
    this.typewriterIndex = 0;
    const dialogueTextEl = document.getElementById('dialogue-text');
    const btnSkip = document.getElementById('btn-skip-typewriter');
    
    dialogueTextEl.textContent = '';
    btnSkip.style.display = 'inline-block';
    this.isTyping = true;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.skipTypewriter();
      return;
    }

    this.typewriterTimer = setInterval(() => {
      if (this.typewriterIndex < this.fullText.length) {
        dialogueTextEl.textContent += this.fullText[this.typewriterIndex];
        this.typewriterIndex++;
        // 偶爾發出微弱字鍵打字音
        if (this.typewriterIndex % 4 === 0) {
          eventBus.emit('audio:playSfx', 'click');
        }
      } else {
        this.skipTypewriter();
      }
    }, 25);
  }

  skipTypewriter() {
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
    }
    const dialogueTextEl = document.getElementById('dialogue-text');
    const btnSkip = document.getElementById('btn-skip-typewriter');
    if (dialogueTextEl) dialogueTextEl.textContent = this.fullText;
    if (btnSkip) btnSkip.style.display = 'none';
    this.isTyping = false;
  }

  renderChoices(choices) {
    const container = document.getElementById('narrative-choices-container');
    container.innerHTML = '';

    choices.forEach((choice, index) => {
      const availability = this.getChoiceAvailability(choice);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-choice-card${availability.available ? '' : ' choice-locked'}`;
      if (!availability.available) btn.setAttribute('aria-describedby', `choice-requirements-${index}`);
      const effectSummary = this.formatChoiceEffects(choice.statEffects);
      const requirementSummary = availability.available
        ? effectSummary
        : `需要 ${availability.missing.map(item => `${this.statLabel(item.key)} ${item.minimum}`).join('、')}（目前不足）`;
      btn.innerHTML = `
        <span class="choice-num">抉擇 ${index + 1}</span>
        <span class="choice-copy">
          <span class="choice-text">${choice.text}</span>
          <span class="choice-meta" id="choice-requirements-${index}">${availability.available ? '可執行' : '🔒 '}${requirementSummary}</span>
        </span>
      `;
      btn.addEventListener('click', () => {
        if (!availability.available) {
          this.showChoiceBlocked(availability.missing);
          return;
        }
        // 選項是明確的行動，不再要求玩家先點兩次才能在打字動畫後做決策。
        if (this.isTyping) this.skipTypewriter();
        eventBus.emit('story:makeChoice', index);
      });
      container.appendChild(btn);
    });
  }

  getChoiceAvailability(choice) {
    const stats = store.getState().stats || {};
    const missing = Object.entries(choice?.requires || {})
      .filter(([key, minimum]) => (stats[key] ?? 0) < minimum)
      .map(([key, minimum]) => ({ key, minimum, actual: stats[key] ?? 0 }));
    return { available: missing.length === 0, missing };
  }

  statLabel(key) {
    return { morale: '士氣', resources: '物資', trust: '信任', historyFidelity: '史實契合' }[key] || key;
  }

  formatChoiceEffects(effects = {}) {
    const entries = Object.entries(effects).filter(([, value]) => value);
    if (!entries.length) return '不直接改變數值';
    return entries.map(([key, value]) => `${this.statLabel(key)} ${value > 0 ? '+' : ''}${value}`).join(' · ');
  }

  showChoiceBlocked(missing = []) {
    const feedback = document.getElementById('choice-status');
    if (!feedback) return;
    const message = missing.length
      ? `目前無法執行：${missing.map(item => `${this.statLabel(item.key)}需要 ${item.minimum}（目前 ${item.actual}）`).join('；')}`
      : '目前無法執行這個選項。';
    feedback.textContent = `🔒 ${message}`;
    feedback.classList.add('status-visible', 'status-warning');
    clearTimeout(this.choiceStatusTimer);
    this.choiceStatusTimer = setTimeout(() => feedback.classList.remove('status-visible'), 4200);
  }

  showFeedbackModal({ choice, onContinue }) {
    const modal = document.getElementById('feedback-modal');
    const statsBox = document.getElementById('feedback-stats');
    const textBox = document.getElementById('feedback-text');
    const reflBox = document.getElementById('feedback-reflection-box');
    const reflPrompt = document.getElementById('feedback-inquiry-prompt');
    const reflInput = document.getElementById('feedback-inquiry-input');
    const btnCont = document.getElementById('btn-feedback-continue');

    // 格式化數值變動
    let statHtml = '';
    if (choice.statEffects) {
      for (const [k, v] of Object.entries(choice.statEffects)) {
        const sign = v >= 0 ? `+${v}` : `${v}`;
        const colClass = v >= 0 ? 'stat-pos' : 'stat-neg';
        const labelMap = { morale: '士氣', resources: '物資', trust: '信任', historyFidelity: '歷史契合' };
        statHtml += `<span class="stat-chip ${colClass}">${labelMap[k] || k} ${sign}</span>`;
      }
    }
    statsBox.innerHTML = statHtml;

    textBox.innerHTML = `
      <p class="fb-main">${choice.historicalFeedback || '你的決策已記錄於戰役歷程中。'}</p>
    `;

    // 若有反思提問
    if (choice.reflectionPrompt) {
      reflBox.style.display = 'block';
      reflPrompt.textContent = choice.reflectionPrompt;
      reflInput.value = '';
    } else {
      reflBox.style.display = 'none';
    }

    modal.classList.add('modal-active');
    modal.setAttribute('aria-hidden', 'false');
    this.activeFeedback = { modal, btnCont, handleContinue: null };
    btnCont.focus();

    const handleContinue = () => {
      // 儲存學生的即時反思文字
      if (choice.reflectionPrompt && reflInput.value.trim()) {
        const faction = store.getState().activeFaction || 'overall';
        store.saveReflection(faction, reflInput.value.trim());
      }

      modal.classList.remove('modal-active');
      modal.setAttribute('aria-hidden', 'true');
      btnCont.removeEventListener('click', handleContinue);
      this.activeFeedback = null;
      this.updateHudStats();
      if (onContinue) onContinue();
    };

    this.activeFeedback.handleContinue = handleContinue;

    btnCont.addEventListener('click', handleContinue);
  }

  closeFeedbackModal() {
    if (!this.activeFeedback) return;
    this.activeFeedback.handleContinue?.();
  }
}

export const narrativeModule = new NarrativeModule();
