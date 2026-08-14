import assert from 'node:assert/strict';
import { charactersData } from '../js/data/charactersData.js';
import { storyTreeData } from '../js/data/storyTreeData.js';
import { store } from '../js/core/Store.js';
import { NarrativeEngine } from '../js/engine/NarrativeEngine.js';

const engine = new NarrativeEngine();

const gatedChoices = Object.values(storyTreeData)
  .flatMap(node => node.choices || [])
  .filter(choice => choice.requires);

assert.ok(gatedChoices.length >= 3, 'At least three strategic choices should have requirements.');
for (const choice of gatedChoices) {
  for (const [stat, minimum] of Object.entries(choice.requires)) {
    assert.ok(['morale', 'resources', 'trust', 'historyFidelity'].includes(stat), `Unknown requirement stat: ${stat}`);
    assert.ok(Number.isInteger(minimum) && minimum >= 0 && minimum <= 100, `Invalid requirement value: ${minimum}`);
  }
}

store.resetProgress();
store.selectFaction('qing', charactersData.qing);
store.getState().stats.resources = 20;
store.getState().stats.morale = 60;

const gated = storyTreeData.qing_act3_shiqioling.choices[0];
assert.equal(engine.getChoiceAvailability(gated).available, false, 'Low resources must lock the night raid.');
assert.match(
  engine.getChoiceAvailability(gated).missing.map(item => item.key).join(','),
  /resources/
);

store.getState().stats.resources = 70;
assert.equal(engine.getChoiceAvailability(gated).available, true, 'Adequate resources must unlock the night raid.');

store.getState().stats = { morale: 90, resources: 18, trust: 80, historyFidelity: 90 };
assert.equal(engine.evaluateOutcome().id, 'costly_survival', 'Low resources should produce a costly survival outcome.');

store.getState().stats = { morale: 90, resources: 70, trust: 80, historyFidelity: 90 };
assert.equal(engine.evaluateOutcome().id, 'historical_mastery', 'Strong balanced stats should produce the mastery outcome.');

store.selectFaction('qing', charactersData.qing);
store.setCurrentNode('qing_act1_intro', 'phase_1');
store.selectFaction('france', charactersData.france);
store.selectFaction('qing', charactersData.qing);
assert.equal(store.getState().currentNodeId, 'qing_act1_intro', 'Switching factions must preserve the previous timeline.');

console.log('✅ Gameplay rules, gates, outcomes, and faction timeline persistence verified.');
