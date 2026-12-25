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
    if (s.kind === "guess") assert.ok(s.facts && s.ask.endsWith("?"), `${at}: the facts stand with the question`);
    if (s.kind === "guess") assert.notEqual(steps[n - 1].kind, "say", `${at}: facts are left on the screen before`);
    if (s.kind === "lab") assert.equal(typeof Labs[s.lab], "function", at);
    if (s.kind === "lab") assert.equal(steps[n - 1].kind, "guess", `${at}: guess before you try`);
    if (s.kind === "pick") assert.ok(s.others.length && s.others.every(o => o[0] !== s.right && o[1]), at);
    if (s.kind === "chain") assert.equal(new Set([...s.links, ...s.others].map(l => l[0])).size, s.links.length + s.others.length, at);
    assert.ok(!/"/.test([s.right, ...(s.options || []), ...(s.items || [])].join("")), `${at}: a quote mark breaks the button`);
  });
  assert.deepEqual(words.sort(), ideas.map(x => x[0]).sort(), `lesson ${i + 1}: the notebook lists what was named`);
  assert.ok(steps.some(s => s.kind === "headline" && s.paper === paper) && steps.some(s => s.kind === "explain" && s.paper === paper), `lesson ${i + 1}: the puzzle comes back`);
  assert.equal(steps.at(-1).kind, "end");
  assert.ok(list[i].sources.length && list[i].sources.every(([name, url]) => name && url.startsWith("https://")), `lesson ${i + 1}: something to read after it`);
  assert.equal(steps.at(-1).paper, list[i + 1] && list[i + 1].paper, `lesson ${i + 1}: looks forward to the next`);
});

// Quizzes: three for each lesson, each third lesson and the level; only words the lessons before them have named
globalThis.Questions = require("../js/questions.js");
globalThis.LessonQuizzes = require("../js/lesson-quizzes.js");
globalThis.TestQuizzes = require("../js/test-quizzes.js");
const Quizzes = require("../js/quizzes.js");
assert.deepEqual(Quizzes.list.map(s => s.key), ["lesson-1", "lesson-2", "lesson-3", "test-1", "lesson-4", "lesson-5", "lesson-6", "test-2", "lesson-7", "final-1"]);
assert.equal(LessonQuizzes.length, list.length);
const asked = new Set();
Quizzes.list.forEach(set => {
  const known = new Set(list.slice(0, set.lessons.at(-1)).flatMap(l => l.ideas.map(x => x[0])));
  assert.equal(set.steps.length, 3, set.key);
  set.steps.forEach((questions, k) => {
    assert.equal(questions.length, { lesson: 4, test: 6, final: 8 }[set.kind], `${set.key}.${k + 1}`);
    assert.equal(questions.some(q => q.kind === "explore"), k === 1, `${set.key}.${k + 1}: experiments belong in try`);
    assert.equal(questions.some(q => q.kind === "explain"), k === 2, `${set.key}.${k + 1}: explaining belongs in explain`);
    questions.forEach((q, n) => {
      const at = `${set.key}.${k + 1}, question ${n + 1} (${q.kind})`, p = q.kind === "explore" ? q.then : q;
      assert.ok(!asked.has(q.ask), `${at}: asked before`);
      asked.add(q.ask);
      for (const t of TERMS) if (!known.has(t)) assert.ok(!JSON.stringify(q).toLowerCase().includes(t), `${at}: uses "${t}" before it is named`);
      if (q.kind === "explore") assert.equal(typeof Labs[q.lab], "function", at);
      if (p.kind === "pick") assert.ok(p.text && p.others.length && p.others.every(o => o.length === 2 && o[0] !== p.right && o[1]), at);
      if (p.kind === "chain") assert.equal(new Set([...p.links, ...p.others].map(l => l[0])).size, p.links.length + p.others.length, at);
      if (p.kind === "explain") assert.ok(p.text && p.again, at);
      assert.ok(!/"/.test([p.right, ...(p.others || []).map(o => o[0]), ...(p.links || []).map(l => l[0])].join("")), at);
    });
  });
});
// A missed question comes back until it's right; nothing else ends a quiz
let place = Quizzes.start([0, 0, 0]);
place = Quizzes.answer(place, true);
place = Quizzes.answer(place, false);
assert.deepEqual(place, { left: [2, 1], again: [1], clean: false });
place = Quizzes.answer(Quizzes.answer(place, true), false);
assert.deepEqual(place, { left: [1], again: [1], clean: false });
assert.deepEqual(Quizzes.answer(place, true), { left: [], again: [], clean: false });
assert.equal([0, 0].reduce(p => Quizzes.answer(p, true), Quizzes.start([0, 0])).clean, true);
// The list: what is folded together, and what each colour means. Beaten before misses were kept is amber
assert.deepEqual(Quizzes.units.map(u => u.map(s => s.key)), [["lesson-1", "lesson-2", "lesson-3", "test-1"], ["lesson-4", "lesson-5", "lesson-6", "test-2"], ["lesson-7"]]);
globalThis.Quizzes = Quizzes;
globalThis.Store = { finished: () => ({ 1: "d", 2: "d" }), beaten: () => ({ "lesson-1.1": "d", "lesson-1.2": "d" }), perfect: () => ({ "lesson-1.2": "d" }) };
const { stateOf } = require("../js/quiz.js");
assert.deepEqual(["lesson-1.1", "lesson-1.2", "lesson-1.3", "lesson-2.2", "test-1.1"].map(id => stateOf(Quizzes.get(id))), ["some", "all", "open", "locked", "locked"]);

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
assert.deepEqual([4, 5, 6, 7, 8, 9].map(p => rent.owners.filter(o => p < o.from).map(o => o.or).join()), ["office,sold", "office,sold", "sold", "sold", "", ""]);
assert.ok(rent.owners.every((o, i) => !i || o.from >= rent.owners[i - 1].from), "flats leave from the end of the row");
assert.deepEqual(Labs.result(rent, 5), { want: 8, have: 3, served: 3, without: 5, over: 0 });
assert.deepEqual(Labs.result(milk, 5), { want: 5, have: 5, served: 5, without: 0, over: 0 });
assert.deepEqual(Labs.result(milk, 8), { want: 2, have: 8, served: 2, without: 0, over: 6 });
for (let p = bread.min; p <= bread.max; p++) assert.ok(Labs.result(bread, p).served < 10, "no price of bread serves all ten");
assert.deepEqual([50, 200].map(Labs.loafCost), [3, 1.5]);
const total = n => Labs.saved(n).roads + Labs.saved(n).ambulances;
assert.deepEqual([total(0), total(4)], [31, 52]);
for (let n = 0; n <= 8; n++) if (n !== 4) assert.ok(total(n) < 52, "half and half saves the most");
for (const [name, m] of Object.entries(Labs.MARKETS)) for (let p = m.min; p <= m.max; p++) assert.ok(m.have(p) >= 0 && m.have(p) <= m.slots && m.want(p) >= 0 && m.want(p) <= 10, `${name} at ${p}`);

// ... and so do those of the quizzes
const M = Labs.MARKETS, at = (m, p) => { const { want, have } = Labs.result(M[m], p); return [want, have]; };
for (const m of ["tickets", "eggsFree", "sandbags", "harvest", "rides"]) for (let p = M[m].min; p <= M[m].max; p++) assert.equal(at(m, p)[0] === at(m, p)[1], p === M[m].goal, `${m}: goes round only at the goal`);
for (let p = M.apples.min; p < M.apples.max; p++) assert.ok(at("apples", p + 1)[0] < at("apples", p)[0] && at("apples", p + 1)[1] > at("apples", p)[1]);
assert.deepEqual([at("bikes", 6), at("bikes", 4)], [[5, 5], [7, 3]]);
assert.ok(at("bikes", 7)[1] > at("bikes", 7)[0], "above 6, bikes stand idle");
assert.deepEqual([at("eggs", 4), at("eggs", 7)], [[6, 6], [3, 9]]);
assert.deepEqual([at("sandbags", 3), at("sandbags", 7)], [[10, 3], [7, 7]]);
assert.deepEqual([at("harvest", 4), at("bread", 7)], [[8, 8], [5, 5]]);
assert.deepEqual([at("rides", 4), at("rides", 8)], [[10, 2], [6, 6]]);
assert.deepEqual(Labs.PRESS.sales.map(n => Labs.costOf(Labs.PRESS, n)), [11, 6, 3, 2]);
assert.deepEqual([50, 100].map(n => Labs.costOf(Labs.FERRY, n)), [8, 5]);
assert.equal(Labs.mostBread, 21);
assert.deepEqual([[true, false, true, false], [false, true, false, true]].map(g => 30 - Labs.soil(g).bread), [21, 9]);
const { STUDY, GARDEN, totalOf, bestOf } = Labs;
assert.deepEqual([bestOf(STUDY), totalOf(STUDY, 2) - totalOf(STUDY, 3), STUDY.history[2], STUDY.maths[3], STUDY.history[0]], [2, 2, 2, 4, 5]);
assert.deepEqual([bestOf(GARDEN), bestOf({ ...GARDEN, roses: GARDEN.roses.map(v => v * 2) }), GARDEN.roses[2] * 2, GARDEN.tomatoes[3], GARDEN.tomatoes[0], GARDEN.roses[5]], [2, 3, 4, 3, 8, 0]);
for (const s of [STUDY, GARDEN]) for (let n = 0; n <= 6; n++) if (n !== bestOf(s)) assert.ok(totalOf(s, n) < totalOf(s, bestOf(s)), "one best");

// Every number says what it counts: a price has its euro sign, anything else its unit ("20 loaves", "9, 3 and 6 loaves", "90%")
const NO_UNIT = new Set("a an and as at each for from how if in is it of on or per so than that the to was what when why with".split(" "));
function bare(text) {
  // A list or a range takes the unit of its last number.
  for (const m of text.matchAll(/(€|\blesson |\blevel |\bin )?(?<![\d.,])(\d[\d,]*(?:\.\d+)?(?<!,)(?:(?:, | and | or | to )\d[\d,]*(?<!,))*)( million)?(%| [a-z/]+)?/gi)) {
    const [, before = "", numbers, , unit = ""] = m;
    if (before === "€" || /lesson|level/i.test(before) || (/in /i.test(before) && /^(19|20)\d\d$/.test(numbers))) continue;
    if (!unit || NO_UNIT.has(unit.trim().toLowerCase())) return m[0];
  }
  return "";
}
for (const [text, wrong] of [["Milk costs 5 a can", true], ["It costs 5.", true], ["At 8, six do", true], ["9, 3, 12 and 6 loaves", false], ["€1.50 at noon", false], ["90% of it", false], ["In 1975, frost", false]]) assert.equal(!!bare(text), wrong, text);
const everyText = (x, at) => typeof x === "string" ? x.startsWith("http") || assert.equal(bare(x), "", `${at}: a number without its unit in "${x}"`) : x && typeof x === "object" && Object.values(x).forEach(y => everyText(y, at));
list.forEach((l, i) => everyText([l.about, l.ideas, l.steps], `lesson ${i + 1}`));
Quizzes.list.forEach(set => everyText(set.steps, set.key));

// One version everywhere, so a phone never mixes old files with new
const { readFileSync } = await import("node:fs"), file = name => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const version = file("js/app.js").match(/VERSION = "(.+?)"/)[1], used = [...file("index.html").matchAll(/(?:\.js|\.css)(?:\?v=([\d.]+))?"/g)].map(m => m[1]);
assert.ok(used.length && used.every(v => v === version), "index.html asks for this version's files");
assert.equal(file("CHANGELOG.md").match(/^## (\S+)/m)[1], version);

console.log(`${list.length} lessons, ${list.reduce((n, l) => n + l.steps.length, 0)} steps, ${Quizzes.list.length * 3} quizzes, ${asked.size} questions, all good`);
