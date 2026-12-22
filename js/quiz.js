// Plays one quiz, and lists them. The questions are drawn and played by lesson.js; only the first try counts,
// and a wrong tap gets a question back, so guessing is a way to learn.
const Quiz = (() => {
  // Each quiz opens when its lessons are done and the one before it is beaten.
  function locked(n) {
    const done = Store.finished(), { after } = Quizzes.list[n - 1];
    if (Lessons.list.slice(0, after).some((_, i) => !done[i + 1])) return `after lesson ${after}`;
    return n > 1 && !Store.beaten()[n - 1] ? `beat ${Quizzes.name(n - 1)} first` : "";
  }

  function menu(app, when) {
    const beaten = Store.beaten();
    const row = ({ about, covers, final }, i) => {
      const n = i + 1, wait = locked(n);
      const text = `<span class="n">${final ? "" : n}</span><span>${about}<small>${covers}</small></span><span class="n">${beaten[n] ? when(beaten[n]) : wait || (Store.quizPlace(n).step ? "carry on" : "open")}</span>`;
      return `<li>${wait ? `<div>${text}</div>` : `<a href="#quiz-${n}">${text}</a>`}</li>`;
    };
    app.innerHTML = `<header class="top"><span>quiz</span><a href="#home">close</a></header>
      <section class="level"><h2><span>level 1 · prices</span><small>${Quizzes.list.filter((_, i) => beaten[i + 1]).length} of ${Quizzes.list.length}</small></h2><ol class="lessons quizzes">${Quizzes.list.map(row).join("")}</ol></section>
      <p class="note">Situations you haven't met, so there's nothing to look up. Get 8 of 10 right on the first try to open the next one.</p>`;
  }

  function open(app, n) {
    const { questions, final } = Quizzes.list[n - 1], $ = q => app.querySelector(q);
    const top = `<header class="top"><a href="#quizzes">agora</a><span>level 1 · ${Quizzes.name(n)}</span></header>`;
    let { step, missed } = Store.quizPlace(n);
    const miss = () => { if (!missed.includes(step)) missed.push(step); Store.quizLeftAt(n, step, missed); };
    const go = to => { step = to; Store.quizLeftAt(n, step, missed); step < questions.length ? show() : result(); };

    function show() {
      const q = questions[step];
      app.innerHTML = `${top}<div class="ticks" role="img" aria-label="Question ${step + 1} of ${questions.length}">${questions.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
        <div class="stage at-${q.kind}">${q.kind === "explain" ? `<p class="ask">${q.ask}</p><p class="say">Say it aloud first.</p><div class="judge" aria-live="polite"></div>` : Lesson.body(q)}</div>
        <nav class="bottom"><span></span><button id="next">${q.kind === "explain" ? "I've said it" : "next"}</button></nav>`;
      const next = $("#next");
      const hide = () => { next.style.visibility = "hidden"; };
      const onward = () => { next.textContent = "next"; next.onclick = () => go(step + 1); next.style.visibility = "visible"; };
      scrollTo(0, 0);
      if (q.kind !== "explain") {
        onward();
        hide();
        return Lesson.wire(app, q, { ready: onward, miss });
      }
      next.onclick = () => {
        hide();
        $(".judge").innerHTML = `<p class="say">${q.text}</p><div class="choices"><button id="yes">that's what I said</button><button id="no">not quite</button></div>`;
        $("#yes").onclick = () => go(step + 1);
        $("#no").onclick = () => { miss(); $(".judge").innerHTML = `<p class="say">${q.again}</p>`; onward(); };
      };
    }

    function result() {
      const right = questions.length - missed.length, need = Quizzes.needed(n), won = right >= need;
      if (won) Store.beat(n);
      Store.quizLeftAt(n, 0, []);
      const wait = won && !final && locked(n + 1);
      const text = !won ? `It takes ${need} to ${final ? "pass" : "open the next one"}. The ones you missed told you something, so go again while it's fresh.`
        : final ? "You passed the final exam, on situations nobody had explained to you. Level 2, businesses, is still to be written."
        : wait ? `You beat it. ${Quizzes.list[n].final ? "The final exam" : "The next one"} opens ${wait}.` : `You beat it, and ${Quizzes.list[n].final ? "the final exam" : Quizzes.name(n + 1)} is open.`;
      const onward = won && !final && !wait;
      app.innerHTML = `${top}<div class="stage"><p class="sound">${right} of ${questions.length} on the first try.</p><p class="say">${text}</p></div>
        <nav class="bottom"><button class="back">all quizzes</button><button id="next">${onward ? "next quiz" : won ? "done" : "try again"}</button></nav>`;
      $(".back").onclick = () => { location.hash = "#quizzes"; };
      $("#next").onclick = () => { if (!won) { step = 0; missed = []; show(); } else location.hash = onward ? `#quiz-${n + 1}` : "#home"; };
    }
    show();
  }

  return { menu, open, locked };
})();
