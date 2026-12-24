// Home, the list of lessons, the notebook, settings, sync and versions. Lessons are played in lesson.js, quizzes in quiz.js.
(() => {
  const app = document.getElementById("app"), written = Lessons.list.length;
  const VERSION = "0.6.0";
  // GitHub's template link for a token named Agora: gists read and write only, never expires.
  const TOKEN_URL = "https://github.com/settings/personal-access-tokens/new?name=Agora&description=Keeps+your+Agora+progress+in+a+private+gist&expires_in=none&gists=write";
  const $ = q => app.querySelector(q);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const close = to => `<a href="${to}">close</a>`;
  const when = date => new Date(date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const top = title => `<header class="top"><span>${title}</span><a href="#home">close</a></header>`;
  const upNext = () => { const f = Store.finished(); return Lessons.list.findIndex((_, i) => !f[i + 1]) + 1; };

  const SUN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M19.2 12.0L21.6 12.0M17.1 17.1L18.8 18.8M12.0 19.2L12.0 21.6M6.9 17.1L5.2 18.8M4.8 12.0L2.4 12.0M6.9 6.9L5.2 5.2M12.0 4.8L12.0 2.4M17.1 6.9L18.8 5.2"/></svg>`;
  function home() {
    const n = upNext(), started = n && Store.stepIn(n) > 0, quiz = Quiz.suggest();
    app.innerHTML = `<header class="top"><button id="mode" role="switch" aria-checked="${AgoraTheme.dark()}" aria-label="dark mode">${SUN}</button></header>
      <div class="stage home"><h1>agora <small>marketplace</small></h1><p class="note">learn how an economy works, five minutes at a time</p>
      ${n ? `<a class="start" href="#lesson-${n}"><small>level 1 · prices</small><b>lesson ${n}</b><span>${started ? "carry on where you left off" : Lessons.list[n - 1].about}</span></a>`
        : `<a class="start" href="#quizzes"><small>level 1 · prices</small><b>out in the world</b><span>The lessons are done. Now try situations they never showed you.</span></a>`}
      ${quiz ? `<a class="quiet" href="#quiz-${quiz.id}">${quiz.set.kind === "lesson" ? "quiz on " : ""}${quiz.set.name}: ${Quizzes.STEPS[quiz.step - 1]}</a>` : ""}<a class="quiet" href="#lessons">all ${written} lessons</a></div>
      <nav class="bottom quietly"><span><a href="#notebook">notebook</a><a href="#quizzes">quiz</a></span><a href="#settings">settings</a></nav>`;
    $("#mode").onclick = AgoraTheme.toggle;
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
        ${(l.sources || []).map(([name, url]) => `<p class="note"><a href="${url}" target="_blank" rel="noopener">${name}</a></p>`).join("")}</details>`).join("")
      : `<p class="lead">Nothing here yet. Ideas gather here, in plain words, as you finish each lesson.</p>`);
  }

  // What went wrong, in plain words.
  function why(e) {
    if (e.status === 401) return "GitHub didn't accept that token. Check that you copied all of it, and that it hasn't expired.";
    if (e.status === 403 || e.status === 404) return `The token works, but it can't ${e.method === "GET" ? "read" : "write"} your gist. Make a new one with the link: it sets Gists to read and write.`;
    if (e.status === 0) return "Couldn't reach GitHub. Check that you're online and try again.";
    return `That didn't work (${e.message}).`;
  }

  // Settings, laid out as in every app: theme, sync and launchpad; what only Agora has; version and sources. The look is /settings.css, on the launchpad's site.
  const row = (to, text, note = "") => `<a class="s-row" href="${to}"><span>${text}</span><span class="s-note">${note} &nbsp;→</span></a>`;
  // Theme: the launchpad's, or one of Agora's own (js/theme.js). Hidden where the themes can't be loaded.
  const THEME_NOTES = { autumn: "maple in light, bonfire in dark", ocean: "shore in light, deep in dark", slate: "pebble in light, blackboard in dark", simple: "plain paper, in light or dark" };
  const FACE_NOTES = { lora: "a soft serif", space: "a crisp sans" };
  function themeRows() {
    if (!AgoraTheme.available) return "";
    const choice = (id, name, note) => `<button class="s-row s-${id}" role="radio" aria-checked="${(id || null) === AgoraTheme.own()}" data-theme-pick="${id}"><span><b>${name}</b> <em>in use</em><small>${note}</small></span>${id ? `<i aria-hidden="true"></i>` : ""}</button>`;
    const face = (id, name, note) => `<button class="s-row s-${id}" role="radio" aria-checked="${(id || null) === AgoraTheme.ownFont()}" data-font-pick="${id}"><span><b>${name}</b> <em>in use</em><small>${note}</small></span></button>`;
    return `<p class="s-label">theme</p>
      <div role="radiogroup" aria-label="theme">${choice("", "same as launchpad", "follows the theme you pick there")}${AgoraTheme.THEMES.map(x => choice(x, x, THEME_NOTES[x])).join("")}</div>
      <p class="s-label">typeface</p>
      <div role="radiogroup" aria-label="typeface">${face("", "same as launchpad", "follows the typeface you pick there")}${AgoraTheme.FONTS.map(x => face(x, x, FACE_NOTES[x])).join("")}</div>`;
  }
  function settings() {
    app.innerHTML = `<div class="settings">${top("settings")}
      ${themeRows()}
      <div class="s-group">${row("#sync", "github sync", Store.hasToken() ? "connected" : "not connected")}${row("/", "launchpad", "your other apps")}</div>
      <div class="s-group">${row("#versions", `agora ${VERSION}`, "release notes")}${row("#sources", "sources")}</div></div>`;
    app.querySelectorAll("[data-theme-pick], [data-font-pick]").forEach(b => b.onclick = () => {
      const y = scrollY, kind = "themePick" in b.dataset ? "theme" : "font", id = b.dataset[kind + "Pick"];
      if (kind === "theme") AgoraTheme.pick(id || null); else AgoraTheme.pickFont(id || null);
      settings();
      scrollTo(0, y);
      $(`[data-${kind}-pick="${id}"]`).focus({ preventScroll: true });
    });
  }
  function sources() {
    app.innerHTML = `<div class="settings"><header class="top"><span>sources</span>${close("#settings")}</header>
      <p class="s-print">The course follows the order of Basic Economics by Thomas Sowell, in Agora's own words. It isn't connected with the author or the publisher. </p>
      <p class="s-print">The headlines and the numbers in the experiments are made up, to show which way things move. Where a lesson speaks of a real study, the notebook links to it.</p>
      <p class="s-print">The <a href="https://github.com/ivaturi/agora" target="_blank" rel="noopener">code</a> is MIT licensed. The typefaces are <a href="/fonts/Lora-OFL.txt">Lora</a>, <a href="/fonts/SpaceGrotesk-OFL.txt">Space Grotesk</a> and <a href="fonts/Inter-OFL.txt">Inter</a> (SIL Open Font License).</p>
      <p class="s-print">Nothing you do here is counted, or sent anywhere except to your own gist.</p></div>`;
  }

  function syncScreen(message = "") {
    const on = Store.hasToken(), last = Store.lastSync();
    app.innerHTML = `<header class="top"><span>sync</span>${close("#settings")}</header>
      <form id="connect" class="page" action="#" method="post" autocomplete="on">
        <h2 class="title">${on ? "Synced with your gist" : "Save in a private gist"}</h2>
        <div class="body">${on ? `<p>Your lessons, quizzes and notebook are saved in a private gist on your GitHub account. Agora syncs when you open it, and after every lesson or quiz you finish.</p>
            <p>${last ? `Last synced ${new Date(last).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.` : "Not synced yet."}</p>`
          : `<p>Your progress is only on this device. To keep it when you change phones, connect a GitHub token here, once on each device. One you made for Bora, Fika or Fairbairn works too.</p>
            <p><a href="${TOKEN_URL}" target="_blank" rel="noopener">Create a token on GitHub</a></p>
            <input class="vh" type="text" name="username" autocomplete="username" value="Agora" readonly tabindex="-1" aria-hidden="true">
            <input id="token" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" aria-label="GitHub token">`}
          <p class="message" role="status">${esc(message)}</p></div>
        <nav class="bottom">${on ? `<button type="button" id="off" class="back">disconnect</button><button type="button" id="now">sync now</button>` : `<span></span><button type="submit">save &nbsp;→</button>`}</nav></form>`;
    const busy = text => { app.querySelectorAll(".bottom button").forEach(b => b.disabled = true); $(".message").textContent = text; };
    const stay = text => { if (location.hash === "#sync") syncScreen(text); };
    $("#connect").onsubmit = e => {
      e.preventDefault();
      if (on) return;
      const token = $("#token").value.trim();
      if (!token) return $("#token").focus();
      busy("Connecting…");
      const connect = () => Store.connect(token).then(() => stay("Done. Your progress is now in your gist."));
      // connect.js comes from the launchpad's site. Without it (running locally, or on dev), the two are added together.
      const check = typeof Connect === "undefined" ? Promise.resolve() : Connect.check("agora", token);
      check.then(plan => plan ? location.hash === "#sync" && keepScreen(plan, connect, stay) : connect()).catch(e => stay(why(e)));
    };
    if (!on) return;
    $("#now").onclick = () => { busy("Syncing…"); Store.sync().then(() => stay("Synced."), e => stay(why(e) + " Everything is still on this device.")); };
    $("#off").onclick = () => { Store.disconnect(); syncScreen("Disconnected. Everything is still on this device."); };
  }

  // This device has something the gist doesn't: one of them stays.
  function keepScreen(plan, connect, stay) {
    const row = (which, text, note) => `<li><button type="button" data-keep="${which}"><span>${text}<small>${note}</small></span><span class="right-note">→</span></button></li>`;
    app.innerHTML = `<header class="top"><span>sync</span>${close("#settings")}</header><div class="page"><h2 class="title">There's progress on this device</h2>
        <div class="body"><p>Some of it isn't in your gist. Which do you want to keep?</p></div>
        <ul class="rows keep">${row("here", "keep what's here", "replaces what's saved in your gist")}${row("saved", "keep what's saved", "replaces what's on this device")}</ul>
        <p class="message" role="status"></p></div>`;
    app.querySelectorAll("[data-keep]").forEach(b => b.onclick = () => {
      app.querySelectorAll("[data-keep]").forEach(b => b.disabled = true);
      $(".message").textContent = "Connecting…";
      plan.keep(b.dataset.keep).then(connect).catch(e => stay(why(e)));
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
    const head = `<header class="top"><span>versions</span>${close("#settings")}</header>`;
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
    ({ lessons, notebook, quizzes: () => Quiz.menu(app), settings, sync: () => syncScreen(), versions, sources }[name] || home)();
  }
  addEventListener("hashchange", route);
  route();
  // Another device may have moved on: pull quietly, and redraw only a screen that shows progress.
  const refresh = () => Store.sync().then(() => { if (/^#?(home|lessons|notebook|quizzes)?$/.test(location.hash)) route(); }).catch(() => {});
  if (Store.hasToken()) refresh();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Store.hasToken()) refresh(); });
})();
