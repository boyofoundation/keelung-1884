// test/verify.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { charactersData } from '../js/data/charactersData.js';
import { storyTreeData } from '../js/data/storyTreeData.js';
import { mapPointsData, mapPhasesData } from '../js/data/mapPointsData.js';
import { archivesData } from '../js/data/archivesData.js';
import { quizData } from '../js/data/quizData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('--- Starting 1884 Keelung Campaign Data & 3D Visual Assets Integrity Test ---');

let errors = 0;

// 1. Verify Characters and Portrait Images
for (const [key, char] of Object.entries(charactersData)) {
  if (!char.startNodeId || !storyTreeData[char.startNodeId]) {
    console.error(`❌ Character ${key} has invalid startNodeId: ${char.startNodeId}`);
    errors++;
  } else {
    console.log(`✅ Character ${char.name} (${key}) verified. Start node: ${char.startNodeId}`);
  }

  if (char.imagePath) {
    const fullPath = path.join(rootDir, char.imagePath);
    if (!fs.existsSync(fullPath)) {
      console.error(`❌ Character ${key} image not found at: ${char.imagePath}`);
      errors++;
    } else {
      console.log(`  🖼️ Portrait verified: ${char.imagePath} (${fs.statSync(fullPath).size} bytes)`);
    }
  }
}

// 2. Verify Story Nodes and Target Links
for (const [nodeId, node] of Object.entries(storyTreeData)) {
  if (node.mapPointId && !mapPointsData[node.mapPointId]) {
    console.error(`❌ Node ${nodeId} has invalid mapPointId: ${node.mapPointId}`);
    errors++;
  }
  if (node.choices) {
    node.choices.forEach((choice, idx) => {
      if (choice.targetNodeId && !storyTreeData[choice.targetNodeId]) {
        console.error(`❌ Node ${nodeId} choice #${idx} points to non-existent targetNodeId: ${choice.targetNodeId}`);
        errors++;
      }
    });
  }
}
console.log(`✅ Story tree verified. Total nodes: ${Object.keys(storyTreeData).length}`);

// 3. Verify Map Points and Scene Images
for (const [ptId, pt] of Object.entries(mapPointsData)) {
  if (pt.imagePath) {
    const fullPath = path.join(rootDir, pt.imagePath);
    if (!fs.existsSync(fullPath)) {
      console.error(`❌ Map point ${ptId} image not found at: ${pt.imagePath}`);
      errors++;
    }
  }
}
for (const phase of mapPhasesData) {
  const allPoints = [...phase.qingControl, ...phase.frenchControl, ...phase.contested];
  for (const ptId of allPoints) {
    if (!mapPointsData[ptId]) {
      console.error(`❌ Phase ${phase.id} references missing mapPoint: ${ptId}`);
      errors++;
    }
  }
}
console.log(`✅ Map points and phases verified. Total points: ${Object.keys(mapPointsData).length}`);

// 4. Verify Archives and Document Visuals
for (const item of archivesData) {
  if (item.imagePath) {
    const fullPath = path.join(rootDir, item.imagePath);
    if (!fs.existsSync(fullPath)) {
      console.error(`❌ Archive ${item.id} image not found at: ${item.imagePath}`);
      errors++;
    }
  }
}
console.log(`✅ Archives data verified. Total items: ${archivesData.length}`);

// 5. Verify Quiz Questions
quizData.questions.forEach((q, idx) => {
  if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
    console.error(`❌ Question #${idx + 1} (${q.id}) has invalid correctIndex: ${q.correctIndex}`);
    errors++;
  }
});
console.log(`✅ Quiz data verified. Total questions: ${quizData.questions.length}`);

// 6. Verify 3D WebGL Engine & Standalone Libs
const requiredLibs = [
  'js/libs/three.module.js',
  'js/libs/OrbitControls.js',
  'js/engine/Sandtable3DEngine.js'
];

for (const libPath of requiredLibs) {
  const fullPath = path.join(rootDir, libPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ 3D Module missing at: ${libPath}`);
    errors++;
  } else {
    console.log(`✅ 3D Module verified: ${libPath} (${fs.statSync(fullPath).size} bytes)`);
  }
}

if (errors === 0) {
  console.log('\n🎉 ALL INTEGRITY, 3D ENGINE AND ASSET CHECKS PASSED PERFECTLY WITH ZERO ERRORS!');
  process.exit(0);
} else {
  console.error(`\n⚠️ FAILED WITH ${errors} ERRORS.`);
  process.exit(1);
}
