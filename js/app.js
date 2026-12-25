// Home, the list of lessons, the notebook, settings, sync and versions. Lessons are played in lesson.js, quizzes in quiz.js.
(() => {
  const app = document.getElementById("app"), written = Lessons.list.length;
  const VERSION = "0.10.0";
  const $ = q => app.querySelector(q);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const BACK = `<header class="top"><a href="#settings">‹ settings</a></header>`;   // on the pages that settings opens
  const when = date => new Date(date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const top = title => `<header class="top"></header><h1 class="heading">${title}</h1>`;
  const upNext = () => { const f = Store.finished(); return Lessons.list.findIndex((_, i) => !f[i + 1]) + 1; };

  function home() {
    const n = upNext(), started = n && Store.stepIn(n) > 0, quiz = Quiz.suggest();
    app.innerHTML = `<header class="top"></header>
      <div class="stage home"><h1>agora <small>marketplace</small></h1><p class="note">learn how an economy works, five minutes at a time</p>
      ${n ? `<a class="start" href="#lesson-${n}"><small>level 1 · prices</small><b>lesson ${n}</b><span>${started ? "carry on where you left off" : Lessons.list[n - 1].about}</span></a>`
        : `<a class="start" href="#quizzes"><small>level 1 · prices</small><b>out in the world</b><span>The lessons are done. Now try situations they never showed you.</span></a>`}
      ${quiz ? `<a class="quiet" href="#quiz-${quiz.id}">${quiz.set.kind === "lesson" ? "quiz on " : ""}${quiz.set.name}: ${Quizzes.STEPS[quiz.step - 1]}</a>` : ""}<a class="quiet" href="#lessons">all ${written} lessons</a></div>
      <nav class="bottom quietly"><span><a href="#notebook">notebook</a><a href="#quizzes">quiz</a></span></nav>`;
  }

  function lessons() {
    const f = Store.finished(), next = upNext();
    const row = (title, i) => {
      const n = i + 1, text = `<span class="n">${n}</span><span>${title}</span><span class="n">${f[n] ? when(f[n]) : n === next ? "next" : ""}</span>`;
      return `<li><a href="#lesson-${n}">${text}</a></li>`;
    };
    app.innerHTML = `${top("lessons")}
      <section class="level"><h2><span>level 1 · prices</span><small>Prices and markets</small></h2><ol class="lessons">${Lessons.list.map(l => l.title).map(row).join("")}</ol></section>
      ${Lessons.later.map(([name, part], i) => `<section class="level ahead"><h2><span>level ${i + 2} · ${name}</span><small>${part}</small></h2></section>`).join("")}
      <p class="note">On the right, the part of Basic Economics each level follows. Only level 1 is written.</p>`;
  }

  function notebook() {
    const f = Store.finished(), done = Lessons.list.map((l, i) => ({ ...l, n: i + 1 })).filter(l => f[l.n]).reverse();
    // One line per lesson, with its ideas folded underneath, as in Bora. The newest starts open.
    app.innerHTML = top("notebook") + (done.length ? done.map((l, i) => `<details class="entry" ${i ? "" : "open"}><summary><span class="n">${l.n}</span><span>${l.ideas.map(x => x[0]).join(", ") || l.title}</span></summary>
        <dl>${l.ideas.map(([word, text]) => `<dt>${word}</dt><dd>${text}</dd>`).join("")}</dl>
        <p class="can">You can explain: <i>${l.paper}</i></p><p class="note">In the book: ${l.book} · finished ${when(f[l.n])}</p>
        ${Lesson.links(l)}</details>`).join("")
      : `<p class="lead">Nothing here yet. Ideas gather here, in plain words, as you finish each lesson.</p>`);
  }

  // What went wrong, in plain words.
  function why(e) {
    if (e.status === 401) return "GitHub didn't accept that token. Check that you copied all of it, and that it hasn't expired.";
    if (e.open) return "Your learning repo is public, so anyone could read your progress. Make it private on GitHub first, then connect.";
    if (e.status === 403 || e.status === 404) return "That token can't save in a private repo called learning. Check that you have one, and that the token has access to it, with Contents: read and write.";
    if (e.status === 0) return "Couldn't reach GitHub. Check that you're online and try again.";
    return `That didn't work (${e.message}).`;
  }

  // Settings, laid out as in every app: customize, sync and launchpad; what only Agora has; version and sources. The look is /settings.css, on the launchpad's site.
  const row = (to, text, note = "") => `<a class="s-row" href="${to}"><span>${text}</span><span class="s-note">${note} &nbsp;→</span></a>`;
  // The theme, the texture and the typeface have a page of their own, filled by /looks.js. The row is hidden where the themes can't be loaded.
  function customize() {
    if (!AgoraTheme.available) return settings();
    app.innerHTML = `<div class="settings">${BACK}<h1 class="heading">customize</h1><div id="looks"></div></div>`;
    Looks.show($("#looks"), AgoraTheme);
  }
  function settings() {
    app.innerHTML = `<div class="settings">${top("settings")}
      ${AgoraTheme.available ? `<div class="s-group">${row("#customize", "customize", Looks.name(AgoraTheme))}</div>` : ""}
      <div class="s-group">${row("#sync", "github sync", { repo: "connected", gist: "ready to move", "": "not connected" }[Store.savesTo()])}${row("/", "launchpad", "your other apps")}</div>
      <div class="s-group">${row("#versions", `agora ${VERSION}`, "release notes")}${row("#sources", "sources")}</div></div>`;
  }
  function sources() {
    app.innerHTML = `<div class="settings">${BACK}<h1 class="heading">sources</h1>
      <p class="s-print">The course follows the order of Basic Economics by Thomas Sowell, in Agora's own words. It isn't connected with the author or the publisher. </p>
      <p class="s-print">The headlines and the numbers in the experiments are made up, to show which way things move. Where a lesson speaks of a real study, there's a link at its end and in the notebook.</p>
      <p class="s-print">The <a href="https://github.com/ivaturi/agora" target="_blank" rel="noopener">code</a> is MIT licensed. The typefaces are <a href="/fonts/Lora-OFL.txt">Lora</a>, <a href="/fonts/SpaceGrotesk-OFL.txt">Space Grotesk</a> and <a href="fonts/Inter-OFL.txt">Inter</a> (SIL Open Font License).</p>
      <p class="s-print">Nothing you do here is counted, or sent anywhere except to your own GitHub.</p></div>`;
  }

  function syncScreen(message = "", paste = false) {
    const to = Store.savesTo(), on = to === "repo", last = Store.lastSync();
    const reuse = !on && !paste && Store.canReuse();   // another learning app here has a token for the same repository
    app.innerHTML = `${BACK}
      <form id="connect" class="page" action="#" method="post" autocomplete="on">
        <h2 class="title">${on ? "Saved in your learning repo" : "Save in your learning repo"}</h2>
        <div class="body">${on ? `<p>Your lessons, quizzes and notebook are saved in the economics folder of <a href="${Store.url()}" target="_blank" rel="noopener">learning</a>, your private repo on GitHub. Agora syncs when you open it, and after every lesson or quiz you finish.</p>
            <p>${last ? `Last synced ${new Date(last).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.` : "Not synced yet."}</p>`
          : `<p>${to === "gist" ? "Agora still saves in your gist. Connect the learning repo and everything moves along." : "Your progress is only on this device. To keep it safe and see it on your other devices, connect your learning repo."}</p>
            ${reuse ? `<p>Another app on this device already has a token for it, so there's nothing to paste.</p>` : `<ol class="how"><li>If you don't have it yet, <a href="${Store.newRepoUrl}" target="_blank" rel="noopener">create a private repo called learning</a>.</li><li><a href="${Store.tokenUrl}" target="_blank" rel="noopener">Create a token on GitHub</a>, or use the one you made for another learning app.</li><li>For a new token: under “Repository access”, pick “Only select repositories”, then learning.</li><li>Copy it and paste it here, once on each device.</li></ol>
            <input class="vh" type="text" name="username" autocomplete="username" value="Agora" readonly tabindex="-1" aria-hidden="true">
            <input id="token" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" aria-label="GitHub token">`}`}
          <p class="message" role="status">${esc(message)}</p></div>
        <nav class="bottom">${to ? `<button type="button" id="off" class="back">disconnect</button>` : "<span></span>"}${on ? `<button type="button" id="now">sync now</button>` : `<button type="submit">connect &nbsp;→</button>`}</nav></form>`;
    const busy = text => { app.querySelectorAll(".bottom button").forEach(b => b.disabled = true); $(".message").textContent = text; };
    const stay = (text, paste) => { if (location.hash === "#sync") syncScreen(text, paste); };
    const done = text => stay(Store.foundOld() ? text : "Connected, but no earlier progress was found. If you had some in a gist, connect Fairbairn to your gists in the launchpad, then come back and tap sync now.");
    $("#connect").onsubmit = e => {
      e.preventDefault();
      if (on) return;
      const token = reuse ? "" : $("#token").value.trim();
      if (!reuse && !token) return $("#token").focus();
      busy("Connecting…");
      const connected = () => done("Done. Your progress is in your learning repo.");
      // If the other app's token doesn't work after all, there is a box to paste one.
      const failed = e => stay(why(e), reuse && e.status !== 0);
      Store.connect(token).then(plan => plan ? location.hash === "#sync" && keepScreen(plan, connected, failed) : connected()).catch(failed);
    };
    if (to) $("#off").onclick = () => { Store.disconnect(); syncScreen("Disconnected. Everything is still on this device."); };
    if (!on) return;
    $("#now").onclick = () => { busy("Syncing…"); Store.syncNow().then(() => done("Synced."), e => stay(why(e) + " Everything is still on this device.")); };
  }

  // This device has something that isn't saved on GitHub: one of them stays.
  function keepScreen(plan, connected, failed) {
    const row = (which, text, note) => `<li><button type="button" data-keep="${which}"><span>${text}<small>${note}</small></span><span class="right-note">→</span></button></li>`;
    app.innerHTML = `${BACK}<div class="page"><h2 class="title">There's progress on this device</h2>
        <div class="body"><p>Some of it isn't saved on GitHub. Which do you want to keep?</p></div>
        <ul class="rows keep">${row("here", "keep what's here", "replaces what's saved on GitHub")}${row("saved", "keep what's saved", "replaces what's on this device")}</ul>
        <p class="message" role="status"></p></div>`;
    app.querySelectorAll("[data-keep]").forEach(b => b.onclick = () => {
      app.querySelectorAll("[data-keep]").forEach(b => b.disabled = true);
      $(".message").textContent = "Connecting…";
      plan.keep(b.dataset.keep).then(connected).catch(failed);
    });
  }

  // The versions are read straight from CHANGELOG.md, so the history is written once.
  function parseLog(md) {
    return md.split(/^## /m).slice(1).map(part => {
      const [, number, name, date] = part.match(/^(\S+) · (.+?)(?: \((\d{4}-\d\d-\d\d)\))?\s*\n/) || [];
      const news = (part.split(/^\*\*.+\*\*\s*$/m)[1] || "").split("\n").filter(l => l.startsWith("- ")).map(l => l.slice(2));
      return { number, name, date, news };
    });
  }
  function versions() {
    const head = `${BACK}<h1 class="heading">versions</h1>`;
    app.innerHTML = head;
    fetch(`CHANGELOG.md?v=${VERSION}`).then(r => r.ok ? r.text() : Promise.reject()).then(md =>
      head + `<div class="versions">${parseLog(md).map(v => `<section class="version"><h2><span class="v-number">${esc(v.number)}</span><span>${esc(v.name)}</span><span class="v-date">${v.date ? when(v.date) : ""}</span></h2>
        <ul>${v.news.map(n => `<li>${esc(n)}</li>`).join("")}</ul></section>`).join("")}</div>`,
      () => head + `<p class="lead">Couldn't load it. Check that you're online and try again.</p>`
    ).then(html => { if (location.hash === "#versions") app.innerHTML = html; });
  }

  function route() {
    const name = location.hash.slice(1), [, kind, number] = name.match(/^(lesson)-(\d+)$/) || name.match(/^(quiz)-(.+)$/) || [], n = Number(number), quiz = kind === "quiz" && Quizzes.get(number);
    scrollTo(0, 0);
    if (name === "quiz-info") return Quiz.info(app);
    if (kind === "lesson" && Lessons.list[n - 1]) return Lesson.open(app, n);
    if (quiz && (Store.beaten()[quiz.id] || !Quiz.locked(quiz))) return Quiz.open(app, quiz);
    if (kind === "quiz") return location.replace("#quizzes");
    ({ lessons, notebook, quizzes: () => Quiz.menu(app), settings, customize, sync: () => syncScreen(), versions, sources }[name] || home)();
  }
  addEventListener("hashchange", route);
  route();
  // Another device may have moved on: pull quietly, and redraw only a screen that shows progress.
  const refresh = () => Store.sync().then(() => { if (/^#?(home|lessons|notebook|quizzes)?$/.test(location.hash)) route(); }).catch(() => {});
  if (Store.hasToken()) refresh();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Store.hasToken()) refresh(); });
})();
