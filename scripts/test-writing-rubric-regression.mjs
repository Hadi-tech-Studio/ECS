import assert from 'node:assert/strict';

// Pure regression suite for the 6-criterion rubric math & CEFR guardrails
const TASK_MAX_MARKS = { part1: 10, part2: 10, part3: 15, part4A: 6, part4B: 9, general: 100 };
const WEIGHTS = [
  { key: 'taskAchievement', weight: 0.25 },
  { key: 'grammar', weight: 0.25 },
  { key: 'vocabulary', weight: 0.15 },
  { key: 'cohesion', weight: 0.15 },
  { key: 'mechanics', weight: 0.10 },
  { key: 'toneFormat', weight: 0.10 }
];

function scoreToCefrGrade(score) {
  if (score < 10) return 'A0';
  if (score < 30) return 'A1';
  if (score < 52) return 'A2';
  if (score < 72) return 'B1';
  if (score < 88) return 'B2';
  return 'C1';
}

function computeRubric(taskType, scores, stage1Max = 100) {
  const taskMax = TASK_MAX_MARKS[taskType];
  const items = WEIGHTS.map((w) => {
    const rawPct = Math.max(0, Math.min(100, Math.round(scores[w.key])));
    const effectivePct = stage1Max <= 15 ? Math.min(rawPct, stage1Max) : rawPct;
    const maxMarks = Number((taskMax * w.weight).toFixed(2));
    const awardedMarks = Number(((effectivePct / 100) * maxMarks).toFixed(2));
    return { ...w, maxMarks, awardedMarks };
  });
  let sumAwarded = Number(items.reduce((a, b) => a + b.awardedMarks, 0).toFixed(2));
  let pct = Math.round((sumAwarded / taskMax) * 100);
  if (scores.taskAchievement < 30) pct = Math.min(pct, 22);
  if (scores.grammar < 55 || scores.mechanics < 50) pct = Math.min(pct, 64);
  if (scores.grammar < 40 || scores.mechanics < 35) pct = Math.min(pct, 48);
  pct = Math.max(0, Math.min(pct, stage1Max));
  const targetTotal = Number(((pct / 100) * taskMax).toFixed(2));
  if (sumAwarded > targetTotal && sumAwarded > 0) {
    const scale = targetTotal / sumAwarded;
    items.forEach((i) => (i.awardedMarks = Number((i.awardedMarks * scale).toFixed(2))));
    sumAwarded = Number(items.reduce((a, b) => a + b.awardedMarks, 0).toFixed(2));
  }
  return { pct, sumAwarded, taskMax, cefr: scoreToCefrGrade(pct), items };
}

// 1. Sum of criterion maxMarks must equal taskMaxMarks for every task type
for (const [taskType, expectedMax] of Object.entries(TASK_MAX_MARKS)) {
  const res = computeRubric(taskType, { taskAchievement: 100, grammar: 100, vocabulary: 100, cohesion: 100, mechanics: 100, toneFormat: 100 });
  const sumMax = Number(res.items.reduce((a, b) => a + b.maxMarks, 0).toFixed(2));
  assert.equal(sumMax, expectedMax, `Max marks sum mismatch for ${taskType}`);
  assert.equal(res.sumAwarded, expectedMax, `100% awarded marks mismatch for ${taskType}`);
  assert.equal(res.cefr, 'C1');
}

// 2. Frequent basic grammar/mechanics errors (e.g. 10-15 mistakes) cannot get B2/C1
const manyErrors = computeRubric('part4B', { taskAchievement: 85, grammar: 42, vocabulary: 75, cohesion: 75, mechanics: 40, toneFormat: 80 });
assert.ok(manyErrors.pct <= 64, `Expected <= 64 for frequent errors, got ${manyErrors.pct}`);
assert.ok(['A2', 'B1'].includes(manyErrors.cefr), `Expected A2/B1, got ${manyErrors.cefr}`);

// 3. Off-topic response cannot get high marks
const offTopic = computeRubric('part4B', { taskAchievement: 15, grammar: 90, vocabulary: 88, cohesion: 85, mechanics: 90, toneFormat: 85 });
assert.ok(offTopic.pct <= 22, `Expected <= 22 for off-topic, got ${offTopic.pct}`);
assert.ok(['A0', 'A1'].includes(offTopic.cefr), `Expected A0/A1, got ${offTopic.cefr}`);

// 4. Severe grammar/spelling breakdown capped <= 48 (A2 max)
const severe = computeRubric('part4A', { taskAchievement: 70, grammar: 30, vocabulary: 40, cohesion: 45, mechanics: 25, toneFormat: 50 });
assert.ok(severe.pct <= 48, `Expected <= 48 for severe breakdown, got ${severe.pct}`);
assert.ok(['A0', 'A1', 'A2'].includes(severe.cefr));

console.log('ALL WRITING RUBRIC & CEFR REGRESSION TESTS PASSED');
