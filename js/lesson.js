// Plays one lesson, one screen per step.
const Lesson = (() => {
  const paper = text => `<h2 class="paper">${text}</h2>`;
  // What you need to know stands above the question, on the same screen, so nobody has to go back for it.
  const ask = s => `${s.facts ? `<p class="say facts">${s.facts}</p>` : ""}${s.table ? `<div class="lab table">${Labs.table(s.table)}</div>` : ""}<p class="ask">${s.ask}</p>`;
  const found = `<p class="say found" aria-live="polite"></p>`;
  const buttons = (items, cls) => `<div class="${cls}">${items.map(t => `<button data-pick="${t}">${t}</button>`).join("")}</div>`;
  // Where to read more: the studies a lesson mentions. At the end of the lesson and in the notebook.
  const links = l => (l.sources || []).map(([name, url]) => `<p class="note"><a href="${url}" target="_blank" rel="noopener">${name}</a></p>`).join("");
  const readings = l => `<div class="readings"><p class="note">In the book: ${l.book}</p>${links(l)}</div>`;
  function shuffle(a) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function body(s) {
    switch (s.kind) {
      case "say": return `<p class="sound">${s.title}</p><p class="say">${s.text}</p>`;
      case "headline": return paper(s.paper) + `<p class="say">${s.text}</p>`;
      case "guess": return ask(s) + buttons(s.options, "choices") + found;
      case "lab": return ask(s) + `<div class="lab"></div>` + found;
      case "name": return `<p class="say">${s.saw}</p><p class="named">${s.word}</p><p class="say">${s.text}</p>`;
      case "pick": return ask(s) + buttons(shuffle([s.right, ...s.others.map(o => o[0])]), "choices") + found;
      case "every": return ask(s) + buttons(s.items, "choices") + found;
      case "chain": return ask(s) + `<ol class="built" aria-live="polite"></ol>` + buttons(shuffle([...s.links, ...s.others].map(l => l[0])), "tray") + found;
      case "front": return ask(s) + `<ul class="front">${s.items.map(([t], i) => `<li><button data-open="${i}">${t}</button></li>`).join("")}</ul>` + found;
      case "explain": return paper(s.paper) + `<p class="say">${s.ask}</p><p class="say later hide" aria-hidden="true">${s.text}</p>`;
      case "end": return `<p class="sound">${s.title}</p><p class="say">${s.text}</p>` + (s.paper ? paper(s.paper) : "");
    }
  }

  let guessed = "";  // what you thought before the lab, to read back to you after it
  // Makes one step work. ready() is called when it's solved; miss() each time a tap doesn't fit, which only quizzes count.
  function wire(app, s, { ready, miss = () => {}, before = "" }) {
    const $ = q => app.querySelector(q), all = q => [...app.querySelectorAll(q)];
    const tell = text => { $(".found").textContent = text; };
    const solved = text => { tell(text); ready(); };
    const picks = all("[data-pick]");
    if (s.kind === "guess") picks.forEach(b => b.onclick = () => {
      picks.forEach(x => { x.classList.toggle("right", x === b); x.classList.toggle("out", x !== b); });
      guessed = b.dataset.pick;
      solved("Keep that in mind, and try it.");
    });
    if (s.kind === "lab") {
      Labs[s.lab]($(".lab"), () => solved(before ? `${s.text}\nYou guessed: ${before}.` : s.text));
    }
    if (s.kind === "pick") picks.forEach(b => b.onclick = () => {
      const other = s.others.find(o => o[0] === b.dataset.pick);
      if (other) { b.classList.add("out"); miss(); return tell(other[1]); }
      picks.forEach(x => { x.disabled = true; x.classList.remove("right", "out"); x.classList.add(x === b ? "right" : "out"); });
      solved(s.text);
    });
    if (s.kind === "every") picks.forEach(b => b.onclick = () => {
      b.classList.add("right");
      if (picks.every(x => x.classList.contains("right"))) solved(s.text);
    });
    if (s.kind === "front") {
      const items = all("[data-open]");
      let closed = false;
      items.forEach((b, i) => b.onclick = () => {
        items.forEach(x => x.classList.toggle("now", x === b));
        b.classList.add("read");
        tell(s.items[i][1]);
        // The last one keeps its explanation; the closing line joins it.
        if (items.every(x => x.classList.contains("read")) && !closed) { closed = true; solved(`${s.items[i][1]}\n${s.text}`); }
      });
    }
    if (s.kind === "chain") {
      let count = 0;
      picks.forEach(b => b.onclick = () => {
        const other = s.others.find(o => o[0] === b.dataset.pick);
        if (other) { miss(); return tell(other[1]); }
        if (b.dataset.pick !== s.links[count][0]) { miss(); return tell(s.links[count][1]); }
        count++;
        b.remove();
        tell("");
        $(".built").innerHTML = s.links.slice(0, count).map(l => `<li>${l[0]}</li>`).join("");
        if (count === s.links.length) { $(".tray").remove(); solved(s.text); }
      });
    }
  }

  function show(app, lesson, at) {
    const steps = Lessons.list[lesson - 1].steps, s = steps[at];
    Store.leftAt(lesson, at);
    app.innerHTML = `<header class="top"><a href="#home">agora</a><span>level 1 · lesson ${lesson}</span></header>
      <div class="ticks" role="img" aria-label="Step ${at + 1} of ${steps.length}">${steps.map((_, i) => `<i class="${i <= at ? "on" : ""}"></i>`).join("")}</div>
      <div class="stage at-${s.kind}">${body(s)}${s.kind === "end" ? readings(Lessons.list[lesson - 1]) : ""}</div>
      <nav class="bottom"><button class="back">back</button><button id="next">${s.kind === "end" ? "done" : s.kind === "explain" ? "I've said it" : "next"}</button></nav>`;
    const $ = q => app.querySelector(q), next = $("#next");
    const ready = () => { next.style.visibility = "visible"; };
    if (["guess", "lab", "pick", "every", "chain", "front"].includes(s.kind)) next.style.visibility = "hidden";
    scrollTo(0, 0);

    let compared = s.kind !== "explain";
    $(".back").onclick = () => at ? show(app, lesson, at - 1) : location.hash = "#home";
    next.onclick = () => {
      if (!compared) {
        compared = true;
        $(".later").classList.remove("hide");
        $(".later").removeAttribute("aria-hidden");
        next.textContent = "next";
      } else if (at < steps.length - 1) show(app, lesson, at + 1);
      else { Store.finish(lesson); location.hash = "#home"; }
    };
    wire(app, s, { ready, before: at > 0 && steps[at - 1].kind === "guess" && guessed });
  }

  return { body, wire, links, open: (app, lesson) => { guessed = ""; show(app, lesson, Math.min(Store.stepIn(lesson), Lessons.list[lesson - 1].steps.length - 1)); } };
})();
