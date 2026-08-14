// js/modules/AssessmentModule.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { quizData } from '../data/quizData.js';

export class AssessmentModule {
  constructor() {
    this.container = document.getElementById('view-assessment');
    this.selectedAnswers = {};
    this.quizSubmitted = false;
  }

  init() {
    if (!this.container) return;
    this.render();
    this.bindEvents();
    this.updateCertificatePreview();
  }

  render() {
    this.container.innerHTML = `
      <div class="assessment-view-wrapper">
        <header class="section-header">
          <span class="badge-tag">LEARNING PORTFOLIO & INQUIRY</span>
          <h2 class="section-title">歷史素養探究、反思評量與研習證書</h2>
          <p class="section-subtitle">檢驗戰役歷史探究成效，記錄多角度共情反思，匯出專屬於你的「1884 西仔反 歷史探究研習證書與成果報告」。</p>
        </header>

        <!-- 頁籤切換：1. 素養測驗 2. 同理心反思寫作 3. 學習成果報告與證書 -->
        <div class="assessment-tabs-bar">
          <button class="btn-assess-tab assess-tab-active" data-tab="tab-quiz">
            📝 1. 戰役素養挑戰
          </button>
          <button class="btn-assess-tab" data-tab="tab-reflection">
            💡 2. 多視角同理反思札記
          </button>
          <button class="btn-assess-tab" data-tab="tab-certificate">
            🎓 3. 研習證書與學習歷程匯出
          </button>
        </div>

        <!-- 區塊 1: 素養測驗 -->
        <section class="assess-tab-pane pane-active" id="tab-quiz">
          <div class="quiz-container">
            <div class="quiz-info-banner">
              <span class="quiz-badge">素養檢定</span>
              <p>請依據你在沙盤探索、角色扮演與歷史文獻中的發現，回答以下 7 道戰役歷史與戰略決策關鍵題：</p>
            </div>

            <div class="quiz-questions-list" id="quiz-questions-list">
              ${quizData.questions.map((q, qIdx) => `
                <div class="quiz-question-card" data-qid="${q.id}">
                  <div class="q-header">
                    <span class="q-num">第 ${qIdx + 1} 題</span>
                    <span class="q-level level-${q.level}">${q.level}</span>
                  </div>
                  <p class="q-text">${q.question}</p>
                  <div class="q-options-group">
                    ${q.options.map((opt, optIdx) => `
                      <label class="q-option-label" data-qid="${q.id}" data-opt-index="${optIdx}">
                        <input type="radio" name="q_${q.id}" value="${optIdx}">
                        <span class="opt-text">${opt}</span>
                      </label>
                    `).join('')}
                  </div>
                  <div class="q-explanation-box" id="exp_${q.id}" style="display: none;">
                    <h5 class="exp-title">💡 史實解析：</h5>
                    <p class="exp-text">${q.explanation}</p>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="quiz-submit-bar">
              <button class="btn btn-primary btn-lg" id="btn-submit-quiz">
                繳交測驗答案並查看評析 ➔
              </button>
              <div class="quiz-score-banner" id="quiz-score-banner" style="display: none;"></div>
            </div>
          </div>
        </section>

        <!-- 區塊 2: 同理心反思寫作 -->
        <section class="assess-tab-pane" id="tab-reflection">
          <div class="reflection-container">
            <div class="reflection-info-banner">
              <span class="quiz-badge">深度探究</span>
              <p>「站在歷史人物的鞋子裡思考」—— 請選擇或完成以下三大探究主題，記錄你在清軍、法軍與在地原住民立場間的心境體悟：</p>
            </div>

            <div class="reflection-prompts-list">
              ${quizData.reflectionPrompts.map((prompt, pIdx) => `
                <div class="reflection-card">
                  <div class="ref-card-header">
                    <span class="ref-num">探究主題 ${pIdx + 1}</span>
                    <h4 class="ref-title">${prompt.title}</h4>
                  </div>
                  <p class="ref-prompt-text">${prompt.prompt}</p>
                  <textarea class="ref-textarea" id="input_ref_${prompt.id}" placeholder="在此輸入你的探究心得與歷史評價（系統將根據歷史依據、同理維度與批判性思維自動評估）..."></textarea>
                  <div class="ref-footer">
                    <button class="btn btn-sm btn-outline btn-save-ref" data-ref-id="${prompt.id}">
                      💾 儲存心得至學習報告
                    </button>
                    <span class="ref-status-msg" id="msg_ref_${prompt.id}"></span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 區塊 3: 研習證書與學習歷程成果報告 -->
        <section class="assess-tab-pane" id="tab-certificate">
          <div class="certificate-container">
            <div class="cert-controls-bar">
              <div class="student-inputs">
                <label>學員姓名：<input type="text" id="input-student-name" value="歷史探究學員" placeholder="輸入學員姓名"></label>
                <label>學校/班級：<input type="text" id="input-student-school" value="台灣歷史探索班" placeholder="輸入學校或單位"></label>
              </div>
              <div class="cert-actions">
              <div class="certificate-readiness" id="certificate-readiness" role="status" aria-live="polite"></div>
              <button type="button" class="btn btn-primary" id="btn-print-certificate">
                  🖨️ 一鍵列印 / 匯出 PDF 學習成果報告
                </button>
              </div>
            </div>

            <!-- 可列印 A4 研習證書與成果報告主體 -->
            <div class="printable-report-card" id="printable-report">
              <!-- 證書外邊框 -->
              <div class="cert-border-outer">
                <div class="cert-border-inner">
                  <header class="cert-header">
                    <div class="cert-emblem">⚓ 📜 🛡️</div>
                    <h1 class="cert-main-title">1884 西仔反・清法戰爭基隆戰役</h1>
                    <h2 class="cert-sub-title">歷史素養探究與多視角角色扮演研習證明書</h2>
                    <p class="cert-certify-line">茲證明學員 <span class="cert-underline" id="cert-display-name">歷史探究學員</span>（<span id="cert-display-school">台灣歷史探索班</span>）</p>
                    <p class="cert-desc" id="cert-description">完成角色視角、沙盤探索與素養評量後，這裡會生成你的真實學習成果摘要。</p>
                  </header>

                  <div class="cert-body-grid">
                    <!-- 左欄：歷史決策素養雷達數據 -->
                    <div class="cert-col-stats">
                      <h4 class="cert-col-title">📊 歷史素養實踐指標</h4>
                      <div class="cert-stat-row">
                        <span>歷史考據與契合度：</span>
                        <b id="cert-val-fidelity">尚未開始</b>
                      </div>
                      <div class="cert-stat-row">
                        <span>多角度歷史同理心：</span>
                        <b id="cert-val-empathy">0 分 (待拓展)</b>
                      </div>
                      <div class="cert-stat-row">
                        <span>戰略與局勢洞察力：</span>
                        <b id="cert-val-strategy">0 分 (持續累積)</b>
                      </div>
                      <div class="cert-stat-row">
                        <span>戰役知識測驗得分：</span>
                        <b id="cert-val-quiz">尚未完成</b>
                      </div>
                    </div>

                    <!-- 右欄：體驗視角與決策歷程摘錄 -->
                    <div class="cert-col-summary">
                      <h4 class="cert-col-title">🗺️ 戰場歷程與視角紀錄</h4>
                      <p class="cert-text-small">
                        <b>完成視角體驗：</b><span id="cert-factions-completed">尚未完成角色視角</span><br>
                        <b>關鍵決策里程碑：</b><br>
                        <span id="cert-milestones">完成角色視角後，這裡會列出你留下的決策痕跡。</span>
                      </p>
                    </div>
                  </div>

                  <!-- 學生反思摘錄區 -->
                  <div class="cert-reflections-section">
                    <h4 class="cert-col-title">✍️ 學員歷史同理反思觀點精選</h4>
                    <div class="cert-reflection-quote" id="cert-display-reflection">
                      尚未填寫反思札記。
                    </div>
                  </div>

                  <footer class="cert-footer-row">
                    <div class="cert-seal-box">
                      <div class="cert-seal">基隆風雲<br>歷史研究<br>數位研習印</div>
                    </div>
                    <div class="cert-meta-box">
                      <p>發證日期：<span id="cert-display-date">2026年8月14日</span></p>
                      <p>認證平台：基隆 1884 西仔反 歷史情境數位學習平台</p>
                    </div>
                  </footer>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    this.loadSavedReflections();
  }

  bindEvents() {
    // 頁籤切換
    const tabsBar = document.querySelector('.assessment-tabs-bar');
    if (tabsBar) {
      tabsBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-assess-tab');
        if (btn) {
          document.querySelectorAll('.btn-assess-tab').forEach(b => b.classList.remove('assess-tab-active'));
          btn.classList.add('assess-tab-active');
          const targetTabId = btn.getAttribute('data-tab');
          document.querySelectorAll('.assess-tab-pane').forEach(p => p.classList.remove('pane-active'));
          const targetPane = document.getElementById(targetTabId);
          if (targetPane) targetPane.classList.add('pane-active');
          eventBus.emit('audio:playSfx', 'click');
          this.updateCertificatePreview();
        }
      });
    }

    // 測驗選項點擊
    const qList = document.getElementById('quiz-questions-list');
    if (qList) {
      qList.addEventListener('change', (e) => {
        if (e.target.type === 'radio') {
          const qid = e.target.name.replace('q_', '');
          this.selectedAnswers[qid] = parseInt(e.target.value, 10);
          eventBus.emit('audio:playSfx', 'click');
        }
      });
    }

    // 提交測驗按鈕
    const btnSubmit = document.getElementById('btn-submit-quiz');
    if (btnSubmit) {
      btnSubmit.addEventListener('click', () => this.evaluateQuiz());
    }

    // 儲存反思按鈕
    const reflPane = document.getElementById('tab-reflection');
    if (reflPane) {
      reflPane.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-save-ref');
        if (btn) {
          const refId = btn.getAttribute('data-ref-id');
          const textarea = document.getElementById(`input_ref_${refId}`);
          const msg = document.getElementById(`msg_ref_${refId}`);
          if (textarea && textarea.value.trim()) {
            store.saveReflection(refId, textarea.value.trim());
            msg.textContent = '✅ 已成功儲存並同步至研習報告！';
            msg.style.color = '#27ae60';
            eventBus.emit('audio:playSfx', 'success');
            setTimeout(() => { msg.textContent = ''; }, 3000);
          } else {
            msg.textContent = '⚠️ 請先輸入心得文字再行儲存。';
            msg.style.color = '#d9534f';
          }
        }
      });
    }

    // 學員姓名與學校輸入同步
    const nameInput = document.getElementById('input-student-name');
    const schoolInput = document.getElementById('input-student-school');
    if (nameInput) {
      nameInput.addEventListener('input', () => this.updateCertificatePreview());
    }
    if (schoolInput) {
      schoolInput.addEventListener('input', () => this.updateCertificatePreview());
    }

    // 列印證書按鈕
    const btnPrint = document.getElementById('btn-print-certificate');
    if (btnPrint) {
      btnPrint.addEventListener('click', () => {
        const state = store.getState();
        const hasStory = (state.completedFactions?.length || 0) > 0;
        const hasQuiz = (state.assessment.quizResults?.length || 0) === quizData.questions.length;
        if (!hasStory || !hasQuiz) {
          const readiness = document.getElementById('certificate-readiness');
          if (readiness) readiness.textContent = `完成至少 1 個角色視角與 ${quizData.questions.length} 題測驗後，才會產生完整研習報告。`;
          return;
        }
        store.setStudentInfo(nameInput?.value, schoolInput?.value);
        window.print();
      });
    }
  }

  evaluateQuiz() {
    let correctCount = 0;
    const total = quizData.questions.length;
    const results = [];

    const unanswered = quizData.questions.filter(q => this.selectedAnswers[q.id] === undefined);
    if (unanswered.length > 0) {
      const banner = document.getElementById('quiz-score-banner');
      if (banner) {
        banner.style.display = 'block';
        banner.innerHTML = `<div class="score-result-card score-incomplete"><h3>還有 ${unanswered.length} 題尚未回答</h3><p>先完成每一題，再查看完整史實解析；這樣你的學習紀錄才會反映真正的判斷。</p></div>`;
      }
      document.querySelector(`[data-qid="${unanswered[0].id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    quizData.questions.forEach(q => {
      const selected = this.selectedAnswers[q.id];
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) correctCount++;

      results.push({
        questionId: q.id,
        selectedIndex: selected,
        isCorrect,
        score: isCorrect ? 15 : 0
      });

      // 顯示解析並標示選項正確與否
      const expBox = document.getElementById(`exp_${q.id}`);
      if (expBox) expBox.style.display = 'block';

      document.querySelectorAll(`[data-qid="${q.id}"].q-option-label`).forEach(lbl => {
        const optIdx = parseInt(lbl.getAttribute('data-opt-index'), 10);
        if (optIdx === q.correctIndex) {
          lbl.classList.add('opt-correct');
        } else if (optIdx === selected) {
          lbl.classList.add('opt-wrong');
        }
      });
    });

    const finalScore = Math.round((correctCount / total) * 100);
    store.recordQuizScore(results, finalScore, 100);

    const banner = document.getElementById('quiz-score-banner');
    banner.style.display = 'block';
    banner.innerHTML = `
      <div class="score-result-card">
        <h3>🎉 測驗完成！你的成績：${finalScore} 分 (答對 ${correctCount} / ${total} 題)</h3>
        <p>${finalScore >= 80 ? '太棒了！你對清法戰爭基隆戰役的戰略、地理與多重視角有極為深刻的掌握！' : '很不錯！可參考每題的詳細史實解析，進一步加深對歷史情境的理解。'}</p>
      </div>
    `;

    eventBus.emit('audio:playSfx', finalScore >= 80 ? 'success' : 'war_drum');
    this.updateCertificatePreview();
  }

  loadSavedReflections() {
    const reflections = store.getState().assessment.reflections;
    if (reflections) {
      for (const [k, v] of Object.entries(reflections)) {
        const area = document.getElementById(`input_ref_${k}`);
        if (area && v) area.value = v;
      }
    }
  }

  updateCertificatePreview() {
    const nameInput = document.getElementById('input-student-name');
    const schoolInput = document.getElementById('input-student-school');
    const sName = nameInput ? nameInput.value.trim() : '歷史探究學員';
    const sSchool = schoolInput ? schoolInput.value.trim() : '台灣歷史探索班';

    document.getElementById('cert-display-name').textContent = sName || '歷史探究學員';
    document.getElementById('cert-display-school').textContent = sSchool || '台灣歷史探索班';

    const state = store.getState();
    const hasQuiz = (state.assessment.quizResults?.length || 0) === quizData.questions.length;
    const quizScore = state.assessment.quizScore;
    document.getElementById('cert-val-quiz').textContent = hasQuiz ? `${quizScore} / 100 分` : '尚未完成';

    const fidelity = state.activeFaction ? state.stats.historyFidelity : null;
    document.getElementById('cert-val-fidelity').textContent = fidelity === null
      ? '尚未開始'
      : `${fidelity} 分 (${fidelity >= 85 ? '優等' : fidelity >= 60 ? '良好' : '待補強'})`;

    const completedFactions = state.completedFactions || [];
    const empathy = Math.round((completedFactions.length / 3) * 100);
    const strategy = Math.min(100, (state.decisionHistory?.length || 0) * 12 + (state.fieldActions?.bombardments || 0) * 2);
    document.getElementById('cert-val-empathy').textContent = `${empathy} 分 (${completedFactions.length >= 3 ? '卓越' : completedFactions.length >= 2 ? '良好' : '待拓展'})`;
    document.getElementById('cert-val-strategy').textContent = `${strategy} 分 (${strategy >= 70 ? '優等' : '持續累積'})`;
    document.getElementById('cert-factions-completed').textContent = completedFactions.length
      ? completedFactions.map(key => ({ qing: '清軍棟軍篇', france: '法軍水兵篇', basay: '在地巴賽族篇' }[key] || key)).join('、')
      : '尚未完成角色視角';

    const description = document.getElementById('cert-description');
    if (description) {
      description.textContent = completedFactions.length === 3
        ? '你已完成清軍、法軍與在地巴賽族三重視角，並留下沙盤探索與素養評量紀錄。這份報告整理你的歷史判斷與反思。'
        : `目前完成 ${completedFactions.length} 個角色視角；繼續探索其他立場與沙盤行動，讓成果報告呈現更完整的歷史對照。`;
    }

    const milestones = document.getElementById('cert-milestones');
    if (milestones) {
      milestones.textContent = state.decisionHistory?.length
        ? `已留下 ${state.decisionHistory.length} 次劇情決策與 ${state.fieldActions?.bombardments || 0} 次沙盤試射紀錄。`
        : '完成角色視角後，這裡會列出你留下的決策痕跡。';
    }

    const readiness = document.getElementById('certificate-readiness');
    if (readiness) {
      readiness.textContent = hasQuiz && completedFactions.length
        ? `已具備匯出條件：完成 ${completedFactions.length} 個視角與測驗。`
        : `匯出前需要完成至少 1 個角色視角與 ${quizData.questions.length} 題測驗。`;
    }

    // 取得反思字句
    const reflections = state.assessment.reflections;
    const refValues = Object.values(reflections).filter(Boolean);
    if (refValues.length > 0) {
      document.getElementById('cert-display-reflection').textContent = `「${refValues[0]}」`;
    } else {
      document.getElementById('cert-display-reflection').textContent = '尚未填寫反思札記。';
    }

    document.getElementById('cert-display-date').textContent = new Date().toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}

export const assessmentModule = new AssessmentModule();
