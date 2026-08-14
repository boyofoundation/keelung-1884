// js/core/Store.js
import { eventBus } from './EventBus.js';

const STORAGE_KEY = 'keelung_1884_game_state_v1';

const factionKeys = ['qing', 'france', 'basay'];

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
  factionProgress: {
    qing: null,
    france: null,
    basay: null
  },
  completedFactions: [],
  outcome: null,
  unlockedArchives: ['doc_overview_1884'],
  unlockedMapPoints: ['er_sha_wan', 'da_sha_wan', 'she_liao_dao'],
  exploredMapPoints: ['er_sha_wan', 'da_sha_wan', 'she_liao_dao'],
  activeMapPoint: 'er_sha_wan',
  fieldActions: {
    bombardments: 0,
    rainObservations: 0
  },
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

const clone = (value) => JSON.parse(JSON.stringify(value));

const mergeState = (base, saved) => {
  if (Array.isArray(base)) return Array.isArray(saved) ? clone(saved) : clone(base);
  if (base && typeof base === 'object') {
    const source = saved && typeof saved === 'object' ? saved : {};
    return Object.fromEntries(Object.entries(base).map(([key, value]) => [
      key,
      value && typeof value === 'object' && !Array.isArray(value)
        ? mergeState(value, source[key])
        : source[key] === undefined ? clone(value) : source[key]
    ]));
  }
  return saved === undefined ? base : saved;
};

class Store {
  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    try {
      const storage = globalThis.localStorage;
      if (!storage) return clone(defaultState);
      const saved = storage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeState(defaultState, JSON.parse(saved));
      }
    } catch (e) {
      console.warn('[Store] LocalStorage load failed, using default state.', e);
    }
    return JSON.parse(JSON.stringify(defaultState));
  }

  saveState() {
    try {
      const storage = globalThis.localStorage;
      if (!storage) return;
      storage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      eventBus.emit('state:saved', this.state);
    } catch (e) {
      console.warn('[Store] LocalStorage save failed.', e);
    }
  }

  resetProgress() {
    this.state = clone(defaultState);
    this.saveState();
    eventBus.emit('state:reset', this.state);
  }

  getState() {
    return this.state;
  }

  selectFaction(factionKey, characterData) {
    if (!factionKeys.includes(factionKey) || !characterData) return;

    if (this.state.activeFaction && this.state.currentNodeId) {
      this.saveFactionProgress(this.state.activeFaction);
    }

    const savedProgress = this.state.factionProgress?.[factionKey];
    this.state.activeFaction = factionKey;
    this.state.character = characterData;
    if (savedProgress) {
      this.state.stats = { ...savedProgress.stats };
      this.state.currentPhase = savedProgress.currentPhase || 'phase_1';
      this.state.currentNodeId = savedProgress.currentNodeId || characterData.startNodeId;
      this.state.completedNodes = [...(savedProgress.completedNodes || [])];
      this.state.decisionHistory = [...(savedProgress.decisionHistory || [])];
      this.state.inventory = [...(savedProgress.inventory || characterData.initialInventory || [])];
      this.state.activeMapPoint = savedProgress.activeMapPoint || this.state.activeMapPoint;
      this.state.outcome = savedProgress.outcome || null;
    } else {
      this.state.stats = { ...characterData.initialStats };
      this.state.currentPhase = 'phase_1';
      this.state.currentNodeId = characterData.startNodeId;
      this.state.completedNodes = [];
      this.state.decisionHistory = [];
      this.state.inventory = [...(characterData.initialInventory || [])];
      this.state.outcome = null;
    }
    
    this.saveState();
    eventBus.emit('faction:changed', { factionKey, characterData, resumed: Boolean(savedProgress) });
    eventBus.emit('stats:updated', this.state.stats);
  }

  saveFactionProgress(factionKey = this.state.activeFaction) {
    if (!factionKey || !factionKeys.includes(factionKey) || !this.state.currentNodeId) return;
    this.state.factionProgress[factionKey] = clone({
      stats: this.state.stats,
      currentPhase: this.state.currentPhase,
      currentNodeId: this.state.currentNodeId,
      completedNodes: this.state.completedNodes,
      decisionHistory: this.state.decisionHistory,
      inventory: this.state.inventory,
      activeMapPoint: this.state.activeMapPoint,
      outcome: this.state.outcome
    });
  }

  markFactionCompleted(factionKey = this.state.activeFaction) {
    if (!factionKey || !factionKeys.includes(factionKey)) return;
    if (!this.state.completedFactions.includes(factionKey)) {
      this.state.completedFactions.push(factionKey);
    }
    this.saveFactionProgress(factionKey);
    this.saveState();
    eventBus.emit('faction:completed', {
      factionKey,
      completedFactions: [...this.state.completedFactions]
    });
  }

  setOutcome(outcome) {
    this.state.outcome = outcome || null;
    this.saveFactionProgress();
    this.saveState();
    eventBus.emit('outcome:updated', this.state.outcome);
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

  discoverMapPoint(pointId) {
    if (!pointId) return;
    if (!this.state.exploredMapPoints.includes(pointId)) {
      this.state.exploredMapPoints.push(pointId);
      this.saveState();
      eventBus.emit('mappoint:discovered', pointId);
    }
    this.unlockMapPoint(pointId);
  }

  setActiveMapPoint(pointId) {
    this.state.activeMapPoint = pointId;
    this.discoverMapPoint(pointId);
    this.saveState();
    eventBus.emit('mappoint:selected', pointId);
  }

  recordFieldAction(actionKey, effects = {}) {
    if (!actionKey) return false;
    if (this.state.fieldActions[actionKey] !== undefined) {
      this.state.fieldActions[actionKey] += 1;
    }
    this.updateStats(effects);
    this.saveState();
    eventBus.emit('field:action', { actionKey, effects });
    return true;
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
