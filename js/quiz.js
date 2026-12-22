// Plays one quiz, and lists them. Picks, chains and labs are drawn and played by lesson.js. A wrong tap gets a question back,
// and that question returns at the end, until every one has been answered right on the first tap.
const Quiz = (() => {
  // The first of a set opens when its lessons are done, the others when the one before is beaten.
  function locked({ set, step }) {
    const done = Store.finished(), waits = set.lessons.filter(n => !done[n]);
    if (waits.length) return `after lesson ${waits.at(-1)}`;
    return step > 1 && !Store.beaten()[Quizzes.idOf(set, step - 1)] ? `beat ${step - 1} first` : "";
  }
  const steps = set => set.steps.map((_, i) => ({ id: Quizzes.idOf(set, i + 1), set, step: i + 1 }));
  // The next quiz to take in a set, if one is open.
  const nextIn = set => steps(set).find(q => !Store.beaten()[q.id] && !locked(q));

  // What to try next, for the front page: the lesson you finished last, then any test that's open, then what you skipped.
  function suggest() {
    const last = Math.max(0, ...Object.keys(Store.finished()).map(Number));
    const { list } = Quizzes, rank = s => s.key === `lesson-${last}` ? 0 : s.kind === "lesson" ? 2 : 1;
    return [...list].sort((a, b) => rank(a) - rank(b)).map(nextIn).find(Boolean);
  }

  // How a quiz looks in the list, as in Bora and Fika: locked, open, done with some missed on the way, or all right at once.
  const STATES = { locked: "locked", open: "open, not done", some: "done, some missed", all: "100% right" };
  function stateOf(q) {
    if (Store.perfect()[q.id]) return "all";
    if (Store.beaten()[q.id]) return "some";
    return locked(q) ? "locked" : "open";
  }

  const INFO = `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><path d="M10 9v5M10 6v.1" stroke-width="1.4"/></svg>`;

  // Behind the information icon: how the quizzes work, so the list itself can stay bare.
  function info(app) {
    const terms = rows => `<dl class="terms">${rows.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>`;
    app.innerHTML = `<header class="top"><span>about the quizzes</span><a href="#quizzes">close</a></header>
      <p class="section">three steps, each harder than the last</p>
      ${terms([["1 · look", "Notice what's going on in a small scene."], ["2 · try", "Change something, and work out what follows."], ["3 · explain", "Say it in your own words, or use it somewhere new."]])}
      <p class="section">three kinds</p>
      ${terms([["lesson quiz", "4 questions on one lesson."], ["test", "6 questions on all the lessons so far. After lessons 3 and 6."], ["final test", "8 questions on the whole level."]])}
      <p class="section">what opens when</p>
      <p class="small-print">Finish the lessons, and step 1 opens. Answer every question right, and the next step opens. One you miss comes back at the end. You can take any quiz again.</p>
      <p class="section">colours</p>
      <ul class="key">${Object.entries(STATES).map(([state, label]) => `<li class="${state}"><i aria-hidden="true">${state === "locked" ? 1 : ""}</i>${label}</li>`).join("")}</ul>`;
  }

  // The list: one line per set with its three quizzes, folded by three lessons, and the final test at the end.
  // A fold you change stays that way until you close the app.
  const folds = {};
  function menu(app) {
    const beaten = Store.beaten();
    const mark = q => {
      const state = stateOf(q), label = `aria-label="${q.set.name}, ${Quizzes.STEPS[q.step - 1]}: ${state === "locked" ? locked(q) : STATES[state]}"`;
      return state === "locked" ? `<span role="img" ${label}><i>${q.step}</i></span>` : `<a class="${state}" href="#quiz-${q.id}" ${label}><i>${q.step}</i></a>`;
    };
    const row = set => {
      const all = steps(set), wait = !all.some(q => beaten[q.id]) && locked(all[0]);
      const name = set.kind === "lesson" ? Lessons.list[set.n - 1].title : set.name;
      return `<li class="${wait ? "" : "now"}"><span class="n">${set.kind === "lesson" ? set.n : ""}</span><span>${name}</span>${wait ? `<span class="n">${wait}</span>` : `<span class="steps">${all.map(mark).join("")}</span>`}</li>`;
    };
    const count = sets => { const all = sets.flatMap(steps); return `${all.filter(q => beaten[q.id]).length} of ${all.length}`; };
    const { units, list } = Quizzes, now = units.find(u => u.some(nextIn)) || units[0];
    const unit = (sets, i) => {
      const lessons = sets.filter(s => s.kind === "lesson").map(s => s.n), first = lessons[0], last = lessons.at(-1);
      return `<details class="unit" data-fold="${i}" ${folds[i] ?? sets === now ? "open" : ""}><summary><span>${first === last ? `lesson ${first}` : `lessons ${first} to ${last}`}</span><span class="n">${count(sets)}</span></summary>
        <ul class="sets">${sets.map(row).join("")}</ul></details>`;
    };
    app.innerHTML = `<header class="top"><span class="with-info">quiz<a href="#quiz-info" aria-label="About the quizzes">${INFO}</a></span><a href="#home">close</a></header>
      <section class="level"><h2><span>level 1 · prices</span><small>${count(list)}</small></h2>${units.map(unit).join("")}
        <ul class="sets final">${list.filter(s => s.kind === "final").map(row).join("")}</ul></section>`;
    app.querySelectorAll(".unit").forEach(d => d.ontoggle = () => { folds[d.dataset.fold] = d.open; });
  }

  const WORDS = ["", "", "", "", "All four", "", "All six", "", "All eight"];
  function open(app, { id, set, step: part, questions }) {
    const $ = q => app.querySelector(q), title = `${set.name} · ${Quizzes.STEPS[part - 1]}`;
    const top = `<header class="top"><a href="#quizzes">agora</a><span>${title}</span></header>`;
    let place = Store.quizPlace(id) || Quizzes.start(questions), missed = false;
    const onward = () => { place = Quizzes.answer(place, !missed); Store.quizLeftAt(id, place); place.left.length ? show() : result(); };

    function show() {
      const at = place.left[0], q = questions[at], done = questions.length - place.left.length;
      missed = false;
      const again = place.again.includes(at) ? "This one again." : "";
      const frame = (kind, inside) => {
        app.innerHTML = `${top}<div class="ticks" role="img" aria-label="${done} of ${questions.length} answered">${questions.map((_, i) => `<i class="${i < done ? "on" : ""}"></i>`).join("")}</div>
          <div class="stage at-${kind}"><p class="once">${again}</p>${inside}</div>
          <nav class="bottom"><button class="back" hidden>look again</button><span></span><button id="next">next</button></nav>`;
        scrollTo(0, 0);
      };
      const hide = () => { $("#next").style.visibility = "hidden"; };
      const ready = (text, act) => { const next = $("#next"); next.textContent = text; next.onclick = act; next.style.visibility = "visible"; };
      const play = q => {
        frame(q.kind, Lesson.body(q));
        hide();
        Lesson.wire(app, q, { ready: () => ready("next", onward), miss: () => { missed = true; } });
      };

      if (q.kind === "explore") {
        // The experiment first, then the question about it, with a way back to look once more.
        const experiment = () => {
          frame("lab", Lesson.body({ kind: "lab", ask: q.ask }));
          hide();
          Lesson.wire(app, { kind: "lab", lab: q.lab, text: "" }, { ready: () => ready("I've seen it", ask) });
        };
        const ask = () => { play(q.then); $(".back").hidden = false; $(".back").onclick = experiment; };
        return experiment();
      }
      if (q.kind !== "explain") return play(q);

      frame("explain", `<p class="ask">${q.ask}</p><p class="say">Say it aloud first.</p><div class="judge" aria-live="polite"></div>`);
      ready("I've said it", () => {
        hide();
        $(".stage > .say").remove();
        $(".judge").innerHTML = `<p class="say">${q.text}</p><div class="choices"><button id="yes">that's what I said</button><button id="no">not quite</button></div>`;
        $("#yes").onclick = onward;
        $("#no").onclick = () => { missed = true; $(".judge").innerHTML = `<p class="say">${q.again}</p>`; ready("next", onward); };
      });
    }

    function result() {
      Store.beat(id, place.clean);
      Store.quizDone();
      const last = part === set.steps.length;
      const text = !last ? `Next, ${Quizzes.STEPS[part]}: ${["", "change something, and work out what follows", "something new, and you say why"][part]}.`
        : set.kind === "final" ? "That was the last quiz of the level. Nobody had explained these situations to you. Level 2, businesses, is still to be written."
        : set.kind === "test" ? "That's all three. These lessons hold together now." : "That's all three. This lesson is yours.";
      app.innerHTML = `${top}<div class="stage"><p class="sound">${WORDS[questions.length] || "All of them"}.</p><p class="say">${text}</p></div>
        <nav class="bottom"><button class="back">all quizzes</button><button id="next">${last ? "done" : `next: ${Quizzes.STEPS[part]}`}</button></nav>`;
      $(".back").onclick = () => { location.hash = "#quizzes"; };
      $("#next").onclick = () => { location.hash = last ? "#home" : `#quiz-${Quizzes.idOf(set, part + 1)}`; };
    }
    show();
  }

  return { menu, info, open, locked, suggest, stateOf };
})();
if (typeof module !== "undefined") module.exports = Quiz;
