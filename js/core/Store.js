// js/core/Store.js
import { eventBus } from './EventBus.js';

const STORAGE_KEY = 'keelung_1884_game_state_v1';

const defaultState = {
  activeFaction: null, // 'qing', 'france', 'basay'
  character: null,     // { id, name, title, avatar, description }
  stats: {
    morale: 80,          // 士氣 (0-100)
    resources: 70,       // 物資與彈藥 (0-100)
    trust: 75,           // 信任度 / 民心 (0-100)
    historyFidelity: 85  // 歷史契合度 (0-100)
  },
  currentPhase: 'phase_1', // 'phase_1' to 'phase_5'
  currentNodeId: null,
  completedNodes: [],
  decisionHistory: [], // Array of { phase, nodeId, choiceIndex, text, statChanges, timestamp }
  inventory: [],       // Array of items acquired
  unlockedArchives: ['doc_overview_1884'],
  unlockedMapPoints: ['er_sha_wan', 'da_sha_wan', 'she_liao_dao'],
  activeMapPoint: 'er_sha_wan',
  assessment: {
    quizResults: [],   // { questionId, selectedIndex, isCorrect, score }
    quizScore: 0,
    totalQuizMax: 0,
    reflections: {
      qing: '',
      france: '',
      basay: '',
      overall: ''
    },
    studentName: '歷史探究學者',
    studentSchool: '台灣歷史探索學院',
    completedAt: null
  },
  soundEnabled: true,
  musicVolume: 0.7,
  sfxVolume: 0.8
};

class Store {
  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultState, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('[Store] LocalStorage load failed, using default state.', e);
    }
    return JSON.parse(JSON.stringify(defaultState));
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      eventBus.emit('state:saved', this.state);
    } catch (e) {
      console.warn('[Store] LocalStorage save failed.', e);
    }
  }

  resetProgress() {
    this.state = JSON.parse(JSON.stringify(defaultState));
    this.saveState();
    eventBus.emit('state:reset', this.state);
  }

  getState() {
    return this.state;
  }

  selectFaction(factionKey, characterData) {
    this.state.activeFaction = factionKey;
    this.state.character = characterData;
    this.state.stats = { ...characterData.initialStats };
    this.state.currentPhase = 'phase_1';
    this.state.currentNodeId = characterData.startNodeId;
    this.state.completedNodes = [];
    this.state.decisionHistory = [];
    this.state.inventory = [...(characterData.initialInventory || [])];
    
    this.saveState();
    eventBus.emit('faction:changed', { factionKey, characterData });
    eventBus.emit('stats:updated', this.state.stats);
  }

  updateStats(statChanges) {
    if (!statChanges) return;
    for (const [key, value] of Object.entries(statChanges)) {
      if (this.state.stats[key] !== undefined) {
        this.state.stats[key] = Math.max(0, Math.min(100, this.state.stats[key] + value));
      }
    }
    this.saveState();
    eventBus.emit('stats:updated', { stats: this.state.stats, changes: statChanges });
  }

  setCurrentNode(nodeId, phaseId = null) {
    this.state.currentNodeId = nodeId;
    if (phaseId) this.state.currentPhase = phaseId;
    if (!this.state.completedNodes.includes(nodeId)) {
      this.state.completedNodes.push(nodeId);
    }
    this.saveState();
    eventBus.emit('node:changed', { nodeId, phaseId: this.state.currentPhase });
  }

  recordDecision(decision) {
    this.state.decisionHistory.push({
      ...decision,
      timestamp: new Date().toLocaleTimeString('zh-TW')
    });
    this.saveState();
    eventBus.emit('decision:recorded', decision);
  }

  addItem(item) {
    if (!this.state.inventory.find(i => i.id === item.id)) {
      this.state.inventory.push(item);
      this.saveState();
      eventBus.emit('inventory:itemAdded', item);
    }
  }

  unlockArchive(archiveId) {
    if (!this.state.unlockedArchives.includes(archiveId)) {
      this.state.unlockedArchives.push(archiveId);
      this.saveState();
      eventBus.emit('archive:unlocked', archiveId);
    }
  }

  unlockMapPoint(pointId) {
    if (!this.state.unlockedMapPoints.includes(pointId)) {
      this.state.unlockedMapPoints.push(pointId);
      this.saveState();
      eventBus.emit('mappoint:unlocked', pointId);
    }
  }

  setActiveMapPoint(pointId) {
    this.state.activeMapPoint = pointId;
    this.saveState();
    eventBus.emit('mappoint:selected', pointId);
  }

  recordQuizScore(results, totalScore, maxScore) {
    this.state.assessment.quizResults = results;
    this.state.assessment.quizScore = totalScore;
    this.state.assessment.totalQuizMax = maxScore;
    this.saveState();
    eventBus.emit('assessment:quizRecorded', { totalScore, maxScore });
  }

  saveReflection(key, text) {
    this.state.assessment.reflections[key] = text;
    this.saveState();
    eventBus.emit('assessment:reflectionSaved', { key, text });
  }

  setStudentInfo(name, school) {
    this.state.assessment.studentName = name || '歷史探究學員';
    this.state.assessment.studentSchool = school || '基隆歷史文化研究班';
    this.state.assessment.completedAt = new Date().toLocaleDateString('zh-TW');
    this.saveState();
  }
}

export const store = new Store();
