// Progress: this browser always, plus your private repository "learning" when a token for it is set (/learning.js, on the launchpad's site), or, on a device
// that hasn't been moved there yet, a private GitHub gist.
// Stored shape: { finished: { "1": "YYYY-MM-DD" }, beaten: { "lesson-3.2": "YYYY-MM-DD" }, perfect, changedAt }, the date each lesson was first finished
// and each quiz first beaten, and first got right without a miss (since 0.2.1) (quizzes.js explains the names; plain numbers are the three quizzes of 0.1). The notebook follows from it. changedAt is when you last finished a lesson or a quiz, an ISO time (since 0.2.5); the launchpad shows it. Where you left off, in a lesson or a quiz, stays on this device only.
const Store = (() => {
  const NS = "agora.";
  const KEY = NS + "progress.v1", PLACE = NS + "place.v1", QUIZ = NS + "quiz.v1", TOKEN = NS + "gist.token", GIST = NS + "gist.id", SYNCED = NS + "synced";
  const FILE = "agora-progress.json";

  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const KINDS = ["finished", "beaten", "perfect"];
  const normal = p => ({ ...Object.fromEntries(KINDS.map(kind => [kind, { ...(p && p[kind]) }])), changedAt: (p && p.changedAt) || "" });
  const load = () => normal(read(KEY, null));
  const now = () => new Date().toISOString();
  const today = () => new Date().toLocaleDateString("sv-SE");  // YYYY-MM-DD, local

  // Both devices' lessons and quizzes, each with its earliest date, so neither can wipe the other. The latest changedAt counts.
  function merge(a, b) {
    const all = normal(a), more = normal(b);
    if (more.changedAt > all.changedAt) all.changedAt = more.changedAt;
    for (const kind of KINDS)
      for (const [n, date] of Object.entries(more[kind])) if (!all[kind][n] || date < all[kind][n]) all[kind][n] = date;
    return all;
  }
  const text = p => JSON.stringify(KINDS.map(kind => Object.entries(p[kind]).sort((x, y) => x[0] < y[0] ? -1 : 1)).concat(p.changedAt));

  // ---- Gist ----
  const token = () => localStorage.getItem(TOKEN);
  async function gh(path, method = "GET", body) {
    const fail = (status, message) => Object.assign(new Error(message), { status, method });
    let res;
    try {
      res = await fetch("https://api.github.com" + path, { method, cache: "no-store", body: body && JSON.stringify(body),
        headers: { Authorization: "Bearer " + token(), Accept: "application/vnd.github+json" } });
    } catch (e) { throw fail(0, "offline"); }
    if (!res.ok) throw fail(res.status, "GitHub " + res.status);
    return res.json();
  }
  const files = p => ({ [FILE]: { content: JSON.stringify(p, null, 2) } });

  async function findGist() {
    for (let page = 1; page <= 10; page++) {
      const list = await gh(`/gists?per_page=100&page=${page}`);
      const hit = list.find(g => g.files[FILE]);
      if (hit) return hit.id;
      if (list.length < 100) return null;
    }
    return null;
  }

  async function pullMergePush() {
    let id = localStorage.getItem(GIST) || await findGist();
    if (!id) id = (await gh("/gists", "POST", { description: "Agora progress", public: false, files: files(load()) })).id;
    let gist;
    try { gist = await gh("/gists/" + id); }
    catch (e) { if (e.status === 404) localStorage.removeItem(GIST); throw e; }  // deleted: look again next time
    localStorage.setItem(GIST, id);
    const file = gist.files[FILE];
    const remote = normal(file ? JSON.parse(file.content || "{}") : null);
    const merged = merge(load(), remote);  // read again here: a lesson may have been finished while waiting
    write(KEY, merged);
    if (!file || text(merged) !== text(remote)) await gh("/gists/" + id, "PATCH", { files: files(merged) });
    localStorage.setItem(SYNCED, new Date().toISOString());
  }

  // ---- The learning repository ----
  // Without /learning.js (it couldn't be loaded, or this runs locally) everything stays on this device, and is saved another time.
  const alone = () => {
    const has = name => !!localStorage.getItem(NS + name), offline = async () => { throw Object.assign(new Error("offline"), { status: 0 }); };
    return { sync: async () => {}, later() {}, connect: offline, syncNow: offline, url: () => "https://github.com", newRepoUrl: "https://github.com/new", tokenUrl: "https://github.com/settings/personal-access-tokens",
      savesTo: () => has("repo.token") ? "repo" : has("gist.token") ? "gist" : "", canReuse: () => false, lastSync: () => localStorage.getItem(SYNCED), foundOld: () => true,
      disconnect() { ["repo.token", "repo.name", "repo.moved", "gist.token", "gist.id", "synced"].forEach(name => localStorage.removeItem(NS + name)); } };
  };
  const repo = (typeof Learning === "undefined" ? alone : Learning)({
    app: "agora", name: "Agora", ns: NS, folder: "math/economics/", key: KEY, places: [PLACE, QUIZ], gistFile: FILE,
    load, save: p => write(KEY, p), merge, text, syncGist: pullMergePush,
    notebook: p => Lessons.list.map((l, i) => ({ ...l, n: i + 1 })).filter(l => p.finished[l.n]).reverse().map(l =>
      `## ${l.n}. ${l.title}\n\n*${p.finished[l.n]}*\n\n${l.ideas.map(([word, means]) => `- **${word}**: ${means}`).join("\n")}${l.ideas.length ? "\n\n" : ""}I can explain: *${l.paper}*`)
  }), sync = repo.sync;

  return {
    merge,
    hasToken: () => !!repo.savesTo(),
    finished: () => load().finished,
    stepIn(n) { const p = read(PLACE, {}); return p.lesson === n ? p.step : 0; },
    leftAt(n, step) { write(PLACE, { lesson: n, step }); },
    finish(n) {
      write(KEY, merge(load(), { finished: { [n]: today() }, changedAt: now() }));
      write(PLACE, {});
      sync().catch(() => {});
    },
    beaten: () => load().beaten,
    // left: the questions still to answer, in order; again: those of them that come back after a wrong tap
    quizPlace(id) { const p = read(QUIZ, {}); return p.quiz === id && Array.isArray(p.left) ? { left: p.left, again: p.again, clean: p.clean } : null; },
    quizLeftAt(id, place) { write(QUIZ, { quiz: id, ...place }); },
    quizDone() { write(QUIZ, {}); },
    perfect: () => load().perfect,
    beat(id, clean) {
      const day = { [id]: today() };
      write(KEY, merge(load(), { beaten: day, perfect: clean ? day : {}, changedAt: now() }));
      sync().catch(() => {});
    },
    ...repo
  };
})();
