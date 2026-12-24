// The kinds of quiz question. pick and chain are those of lessons.js; a wrong tap gets a question back.
const Questions = (() => {
  // One answer fits. Each other answer comes with the question that leads away from it.
  const pick = (ask, right, text, ...others) => ({ kind: "pick", ask, right, text, others });
  // Put causes in order. links: [cause, the question to ask when it's due]; others: [doesn't belong, why]
  const chain = (ask, links, text, ...others) => ({ kind: "chain", ask, links, text, others });
  // Play with a lab from labs.js first. When there's something to notice, `then` asks about it.
  const explore = (lab, ask, then, right, text, ...others) => ({ kind: "explore", lab, ask, then: pick(then, right, text, ...others) });
  // The question after an experiment, with the squares of that lab in sight.
  const drawn = q => ({ ...q, then: { ...q.then, table: q.lab } });
  // Say it aloud, then compare with `text`; `again` is another way in when it wasn't quite that.
  const explain = (ask, text, again) => ({ kind: "explain", ask, text, again });
  return { pick, chain, explore, drawn, explain };
})();
if (typeof module !== "undefined") module.exports = Questions;
