import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const expected = {
  'AI Agents': 21,
  'Prompt Engineering': 12,
  'Data 360 Fundamentals': 12,
  'Testing, Deployment, and Maintenance': 6,
  'Governance and Observability': 6,
  'Multi-Agent Orchestration': 3,
};

function validateQuestion(question, location) {
  const required = ['id', 'module', 'question', 'options', 'correctAnswers', 'explanation'];
  for (const field of required) {
    if (question[field] === undefined || question[field] === null || question[field] === '') {
      throw new Error(`${location}: missing ${field}`);
    }
  }
  if (!Array.isArray(question.options) || question.options.length < 2) {
    throw new Error(`${location}: invalid options`);
  }
  if (!Array.isArray(question.correctAnswers) || question.correctAnswers.length === 0) {
    throw new Error(`${location}: no correct answer`);
  }
  for (const answer of question.correctAnswers) {
    if (!Number.isInteger(answer) || answer < 0 || answer >= question.options.length) {
      throw new Error(`${location}: correct answer index ${answer} is out of range`);
    }
  }
}

const bank = JSON.parse(fs.readFileSync(path.join(root, 'questions.json'), 'utf8'));
const verifiedSources = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'verified-sources.json'), 'utf8'));
const ids = new Set();
const questionTexts = new Set();
bank.forEach((question, index) => {
  validateQuestion(question, `questions.json[${index}]`);
  if (ids.has(question.id)) throw new Error(`questions.json: duplicate id ${question.id}`);
  const normalizedText = question.question.trim().toLowerCase().replace(/\s+/g, ' ');
  if (questionTexts.has(normalizedText)) {
    throw new Error(`questions.json: duplicate question text at id ${question.id}`);
  }
  if ('source' in question) throw new Error(`questions.json: id ${question.id} embeds a source URL`);
  ids.add(question.id);
  questionTexts.add(normalizedText);
});

for (const [id, value] of Object.entries(verifiedSources)) {
  if (!ids.has(Number(id))) throw new Error(`verified-sources.json: unknown id ${id}`);
  const source = new URL(value);
  if (!['help.salesforce.com', 'developer.salesforce.com'].includes(source.hostname)) {
    throw new Error(`verified-sources.json: id ${id} has a non-official source`);
  }
}

const EXAM_COUNT = 7;

for (let examNumber = 1; examNumber <= EXAM_COUNT; examNumber += 1) {
  const file = path.join(root, 'Official-Exams', `${examNumber}.json`);
  const exam = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (exam.length !== 60) throw new Error(`${file}: expected 60 questions, found ${exam.length}`);
  const examIds = new Set();
  const counts = Object.fromEntries(Object.keys(expected).map(module => [module, 0]));
  exam.forEach((question, index) => {
    validateQuestion(question, `${file}[${index}]`);
    if (examIds.has(question.id)) throw new Error(`${file}: duplicate id ${question.id}`);
    if (!ids.has(question.id)) throw new Error(`${file}: unknown id ${question.id}`);
    examIds.add(question.id);
    counts[question.module] = (counts[question.module] ?? 0) + 1;
  });
  for (const [module, count] of Object.entries(expected)) {
    if (counts[module] !== count) {
      throw new Error(`${file}: ${module} expected ${count}, found ${counts[module]}`);
    }
  }
}

console.log(`Validated ${bank.length} bank questions and ${EXAM_COUNT} aligned practice exams.`);
