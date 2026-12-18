import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const questions = JSON.parse(fs.readFileSync(path.join(root, 'questions.json'), 'utf8'));

// Spring '26 blueprint: 60 scored questions.
const blueprint = {
  'AI Agents': 21,
  'Prompt Engineering': 12,
  'Data 360 Fundamentals': 12,
  'Testing, Deployment, and Maintenance': 6,
  'Governance and Observability': 6,
  'Multi-Agent Orchestration': 3,
};

function mulberry32(seed) {
  return () => {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function shuffled(items, seed) {
  const result = [...items];
  const random = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const pools = {};
const cursors = {};
Object.keys(blueprint).forEach((module, index) => {
  pools[module] = shuffled(questions.filter(q => q.module === module), 20261112 + index);
  cursors[module] = 0;
  if (pools[module].length < blueprint[module]) {
    throw new Error(`${module} only has ${pools[module].length} questions; ${blueprint[module]} required`);
  }
});

function takeFromPool(module, count) {
  const pool = pools[module];
  const selected = [];
  while (selected.length < count) {
    const candidate = pool[cursors[module] % pool.length];
    cursors[module] += 1;
    if (!selected.some(q => q.id === candidate.id)) selected.push(candidate);
  }
  return selected;
}

// 7 exams: every module fits its pool without repeating questions, except
// Governance and Observability (20 questions for 42 slots).
const EXAM_COUNT = 7;

for (let examNumber = 1; examNumber <= EXAM_COUNT; examNumber += 1) {
  const selected = Object.entries(blueprint)
    .flatMap(([module, count]) => takeFromPool(module, count));
  const exam = shuffled(selected, 20270000 + examNumber);
  fs.writeFileSync(
    path.join(root, 'Official-Exams', `${examNumber}.json`),
    `${JSON.stringify(exam, null, 2)}\n`,
  );
}

console.log(`Generated ${EXAM_COUNT} Spring ’26-aligned practice exams.`);
