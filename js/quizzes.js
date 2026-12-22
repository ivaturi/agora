// Puts the quizzes together. Every lesson has a set of three, so has every third lesson (on everything so far) and the
// end of the level: look, try, explain. Finishing the lessons opens the first; beating one opens the next.
// A quiz is known by its set and step, such as "lesson-3.2", "test-1.1" or "final-1.3", and progress is saved under that name: never renumber.
const Quizzes = (() => {
  const STEPS = ["look", "try", "explain"];

  // after: the lessons that have to be finished first are 1 to `after`, or only that one for a lesson's own set
  const list = LessonQuizzes.flatMap((steps, i) => {
    const n = i + 1, test = TestQuizzes.upTo[n];
    return [{ key: `lesson-${n}`, kind: "lesson", n, lessons: [n], steps, name: `lesson ${n}` },
      test && { key: `test-${n / 3}`, kind: "test", n: n / 3, lessons: Array.from({ length: n }, (_, k) => k + 1), steps: test, name: `lessons 1 to ${n}` }];
  }).filter(Boolean);
  TestQuizzes.finals.forEach((steps, i) => list.push({ key: `final-${i + 1}`, kind: "final", n: i + 1, lessons: Array.from({ length: LessonQuizzes.length }, (_, k) => k + 1), steps, name: `all of level ${i + 1}` }));

  const idOf = (set, step) => `${set.key}.${step}`;
  // "test-1.2" -> the set, the step (1 to 3) and its questions; nothing if there's no such quiz
  function get(id) {
    const [key, step] = String(id).split("."), set = list.find(s => s.key === key);
    return set && set.steps[step - 1] && { id: `${key}.${Number(step)}`, set, step: Number(step), questions: set.steps[step - 1] };
  }

  // Taking a quiz: `left` holds the questions still to answer, `again` those that were missed. An answer that was right on
  // the first tap is done; a missed one goes to the back and returns, so a quiz ends only when every question has been answered right.
  const start = questions => ({ left: questions.map((_, i) => i), again: [] });
  function answer({ left, again }, right) {
    const [now, ...rest] = left;
    return right ? { left: rest, again: again.filter(i => i !== now) } : { left: [...rest, now], again: [...new Set([...again, now])] };
  }
  return { STEPS, list, idOf, get, start, answer };
})();
if (typeof module !== "undefined") module.exports = Quizzes;
