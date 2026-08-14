// js/engine/NarrativeEngine.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { storyTreeData } from '../data/storyTreeData.js';
import { charactersData } from '../data/charactersData.js';

export const phaseMeta = {
  phase_1: { label: '砲火初臨', goal: '守住第一個據點，先判斷敵人的火力與地形。' },
  phase_2: { label: '焦土與撤退', goal: '在軍事需要與民生代價之間做出取捨。' },
  phase_3: { label: '雨季消耗', goal: '管理有限資源，讓隊伍或社群撐過長期壓力。' },
  phase_4: { label: '月眉山決戰', goal: '決定要冒險爭取轉機，還是保全能帶走的人。' },
  phase_5: { label: '戰後回聲', goal: '回看你的選擇保住了什麼，又把代價留給誰。' }
};

const outcomeProfiles = [
  {
    id: 'fractured_survival',
    label: '破碎的生還',
    tone: 'danger',
    description: '你守住了最後一口氣，但士氣或信任已經留下難以抹去的裂痕。這不是單純的失敗，而是提醒：戰爭的代價會落在具體的人身上。'
  },
  {
    id: 'costly_survival',
    label: '付出代價的生還',
    tone: 'warning',
    description: '你帶著重要的人與記憶走到終局，但物資、關係或體力幾乎耗盡。這是一場以代價換來的生存。'
  },
  {
    id: 'historical_mastery',
    label: '守住脈絡的決策者',
    tone: 'success',
    description: '你不只完成了主線，也讓選擇與史實脈絡互相照見；仍然有犧牲，但你能清楚說出每個取捨如何影響局勢與不同群體。'
  },
  {
    id: 'hard_won_survival',
    label: '艱難守成',
    tone: 'neutral',
    description: '你在不完美的條件下完成任務。這條路沒有標準答案，只有你留下的決策痕跡與需要繼續追問的歷史問題。'
  }
];

export class NarrativeEngine {
  constructor() {
    this.currentNode = null;
    this.isTyping = false;
    this.typewriterTimer = null;
  }

  init() {
    eventBus.on('node:start', (nodeId) => this.loadNode(nodeId));
    eventBus.on('story:makeChoice', (choiceIndex) => this.selectChoice(choiceIndex));
  }

  loadNode(nodeId) {
    const node = storyTreeData[nodeId];
    if (!node) {
      console.warn(`[NarrativeEngine] Node ${nodeId} not found in storyTreeData.`);
      return;
    }

    this.currentNode = node;
    store.setCurrentNode(nodeId, node.phase);

    if (node.mapPointId) {
      store.discoverMapPoint(node.mapPointId);
    }

    let outcome = store.getState().outcome;
    if (nodeId === 'story_completed') {
      outcome = this.evaluateOutcome();
      store.setOutcome(outcome);
      store.markFactionCompleted(store.getState().activeFaction);
    }

    // 觸發音效與背景氛圍音
    if (node.ambientAudio) {
      eventBus.emit('audio:setAmbient', node.ambientAudio);
    }
    if (node.sfxTrigger) {
      eventBus.emit('audio:playSfx', node.sfxTrigger);
    }

    eventBus.emit('narrative:render', {
      node,
      character: store.getState().character,
      stats: store.getState().stats,
      outcome,
      phaseMeta: phaseMeta[node.phase] || phaseMeta.phase_1
    });
  }

  getChoiceAvailability(choice, stats = store.getState().stats) {
    const requirements = choice?.requires || {};
    const missing = Object.entries(requirements)
      .filter(([key, minimum]) => (stats[key] ?? 0) < minimum)
      .map(([key, minimum]) => ({ key, minimum, actual: stats[key] ?? 0 }));
    return { available: missing.length === 0, missing };
  }

  evaluateOutcome() {
    const { stats } = store.getState();
    if (stats.morale <= 20 || stats.trust <= 20) return outcomeProfiles[0];
    if (stats.resources < 25) return outcomeProfiles[1];
    if (stats.historyFidelity >= 80 && stats.trust >= 65) return outcomeProfiles[2];
    return outcomeProfiles[3];
  }

  selectChoice(choiceIndex) {
    if (!this.currentNode || !this.currentNode.choices) return;
    const choice = this.currentNode.choices[choiceIndex];
    if (!choice) return;

    const availability = this.getChoiceAvailability(choice);
    if (!availability.available) {
      eventBus.emit('narrative:choiceBlocked', {
        choice,
        missing: availability.missing
      });
      return;
    }

    // 播放選擇音效
    eventBus.emit('audio:playSfx', 'click');

    // 記錄決策
    store.recordDecision({
      nodeId: this.currentNode.id,
      choiceIndex,
      choiceText: choice.text,
      statChanges: choice.statEffects,
      requires: choice.requires || null,
      historicalFeedback: choice.historicalFeedback,
      reflectionPrompt: choice.reflectionPrompt
    });

    // 更新數值
    if (choice.statEffects) {
      store.updateStats(choice.statEffects);
    }

    // 顯示歷史真相反饋彈窗
    eventBus.emit('narrative:showFeedback', {
      choice,
      onContinue: () => {
        if (choice.targetAction) {
          if (choice.targetAction.startsWith('navigate:')) {
            const targetRoute = choice.targetAction.split(':')[1];
            eventBus.emit('router:navigate', targetRoute);
          }
        } else if (choice.targetNodeId) {
          this.loadNode(choice.targetNodeId);
        }
      }
    });
  }
}

export const narrativeEngine = new NarrativeEngine();
