// Checks the lessons and the labs. Run: node tools/test.mjs
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const { list } = require("../js/lessons.js"), Labs = require("../js/labs.js");

const named = new Set();
// Words a lesson may use only after it has named them, or an earlier lesson has.
const TERMS = ["scarcity", "incentive", "shortage", "price ceiling", "opportunity cost", "supply", "demand", "surplus", "price floor", "fixed cost", "competition", "the margin", "trade-off"];
list.forEach(({ steps, ideas, paper, book, about, title }, i) => {
  assert.ok(title && about && book && paper && ideas, `lesson ${i + 1} is missing something`);
  const words = [];
  steps.forEach((s, n) => {
    const at = `lesson ${i + 1}, step ${n + 1} (${s.kind})`;
    if (s.kind === "name") { named.add(s.word); words.push(s.word); assert.ok(!s.saw.includes(s.word), `${at}: gives the name away`); }
    for (const t of TERMS) if (!named.has(t)) assert.ok(!JSON.stringify(s).toLowerCase().includes(t), `${at}: uses "${t}" before it is named`);
    if (s.kind === "lab") assert.equal(typeof Labs[s.lab], "function", at);
    if (s.kind === "lab") assert.equal(steps[n - 1].kind, "guess", `${at}: guess before you try`);
    if (s.kind === "pick") assert.ok(s.others.length && s.others.every(o => o[0] !== s.right && o[1]), at);
    if (s.kind === "chain") assert.equal(new Set([...s.links, ...s.others].map(l => l[0])).size, s.links.length + s.others.length, at);
    assert.ok(!/"/.test([s.right, ...(s.options || []), ...(s.items || [])].join("")), `${at}: a quote mark breaks the button`);
  });
  assert.deepEqual(words.sort(), ideas.map(x => x[0]).sort(), `lesson ${i + 1}: the notebook lists what was named`);
  assert.ok(steps.some(s => s.kind === "headline" && s.paper === paper) && steps.some(s => s.kind === "explain" && s.paper === paper), `lesson ${i + 1}: the puzzle comes back`);
  assert.equal(steps.at(-1).kind, "end");
  assert.equal(steps.at(-1).paper, list[i + 1] && list[i + 1].paper, `lesson ${i + 1}: looks forward to the next`);
});

// Quizzes: only words the lessons before them have named, and nudges for every other answer
const Quizzes = require("../js/quizzes.js");
Quizzes.list.forEach(({ questions, after, about }, i) => {
  assert.ok(about && questions.length === 10 && Quizzes.needed(i + 1) === 8, `quiz ${i + 1}`);
  const known = new Set(list.slice(0, after).flatMap(l => l.ideas.map(x => x[0])));
  questions.forEach((q, n) => {
    const at = `quiz ${i + 1}, question ${n + 1} (${q.kind})`;
    for (const t of TERMS) if (!known.has(t)) assert.ok(!JSON.stringify(q).toLowerCase().includes(t), `${at}: uses "${t}" before it is named`);
    if (q.kind === "pick") assert.ok(q.others.length && q.others.every(o => o[0] !== q.right && o[1]), at);
    if (q.kind === "chain") assert.equal(new Set([...q.links, ...q.others].map(l => l[0])).size, q.links.length + q.others.length, at);
    if (q.kind === "explain") assert.ok(q.text && q.again, at);
    assert.ok(!/"/.test([q.right, ...(q.others || []).map(o => o[0]), ...(q.links || []).map(l => l[0])].join("")), at);
  });
});

// Labs do what the lessons say about them
assert.deepEqual(Labs.village([false, false, false, false, true, true]), { bread: 40, shirts: 20 });
for (let cotton = 0; cotton <= 6; cotton++) {
  const { bread, shirts } = Labs.village(Array.from({ length: 6 }, (_, i) => i < cotton));
  assert.ok(bread < 40 || shirts < 40, "no mix serves everyone");
}
const { coffee, rent, milk, bread } = Labs.MARKETS;
assert.deepEqual(Labs.result(coffee, 3), { want: 10, have: 5, served: 5, without: 5, over: 0 });
assert.deepEqual(Labs.result(coffee, 8), { want: 5, have: 5, served: 5, without: 0, over: 0 });
for (let p = coffee.min; p <= coffee.max; p++) if (p !== 8) { const r = Labs.result(coffee, p); assert.ok(r.without || r.over, "only 8 goes round"); }
assert.deepEqual(Labs.result(rent, 8), { want: 5, have: 5, served: 5, without: 0, over: 0 });
assert.deepEqual(Labs.result(rent, 5), { want: 8, have: 3, served: 3, without: 5, over: 0 });
assert.deepEqual(Labs.result(milk, 5), { want: 5, have: 5, served: 5, without: 0, over: 0 });
assert.deepEqual(Labs.result(milk, 8), { want: 2, have: 8, served: 2, without: 0, over: 6 });
for (let p = bread.min; p <= bread.max; p++) assert.ok(Labs.result(bread, p).served < 10, "no price of bread serves all ten");
assert.deepEqual([50, 200].map(Labs.loafCost), [3, 1.5]);
const total = n => Labs.saved(n).roads + Labs.saved(n).ambulances;
assert.deepEqual([total(0), total(4)], [31, 52]);
for (let n = 0; n <= 8; n++) if (n !== 4) assert.ok(total(n) < 52, "half and half saves the most");
for (const m of [coffee, rent, milk, bread]) for (let p = m.min; p <= m.max; p++) assert.ok(m.have(p) <= m.slots);
console.log(`${list.length} lessons, ${list.reduce((n, l) => n + l.steps.length, 0)} steps, ${Quizzes.list.length} quizzes, all good`);
