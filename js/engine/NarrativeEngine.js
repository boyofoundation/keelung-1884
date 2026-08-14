// js/engine/NarrativeEngine.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';
import { storyTreeData } from '../data/storyTreeData.js';
import { charactersData } from '../data/charactersData.js';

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
      stats: store.getState().stats
    });
  }

  selectChoice(choiceIndex) {
    if (!this.currentNode || !this.currentNode.choices) return;
    const choice = this.currentNode.choices[choiceIndex];
    if (!choice) return;

    // 播放選擇音效
    eventBus.emit('audio:playSfx', 'click');

    // 記錄決策
    store.recordDecision({
      nodeId: this.currentNode.id,
      choiceIndex,
      choiceText: choice.text,
      statChanges: choice.statEffects,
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
