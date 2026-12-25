// The things you can change and watch. Each lab draws itself into `el` and calls done() when there is something to notice.
const Labs = (() => {
  const icon = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
  const ICON = {
    wheat: icon(`<path d="M12 22V8M12 8c-2-2-2-4 0-6 2 2 2 4 0 6M12 13c-3 0-4-2-4-4 3 0 4 2 4 4M12 13c3 0 4-2 4-4-3 0-4 2-4 4M12 18c-3 0-4-2-4-4 3 0 4 2 4 4M12 18c3 0 4-2 4-4-3 0-4 2-4 4"/>`),
    cotton: icon(`<path d="M12 22v-8M12 18c-3 0-4-1-5-3M8 13a3.4 3.4 0 0 1-1-6.500A5 5 0 0 1 17 6.500 3.400 3.400 0 0 1 16 13Z"/>`),
    loaf: icon(`<path d="M4 19V11C1 9 3 5 7 5h10c4 0 6 4 3 6v8ZM9 9v3M13 9v3"/>`),
    shirt: icon(`<path d="M8 4 2 8l2 4 3-1v9h10v-9l3 1 2-4-6-4c-1 3-7 3-8 0Z"/>`),
    person: icon(`<circle cx="12" cy="7" r="4"/><path d="M4 22c0-10 16-10 16 0"/>`),
    cup: icon(`<path d="M4 8h12v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 5V3M12 5V3"/>`),
    flat: icon(`<path d="M3 11 12 3l9 8M5 9.500V21h14V9.500M10 21v-6h4v6"/>`),
    can: icon(`<path d="M9 3h6v3l3 4v11H6V10l3-4ZM6 13h12"/>`),
    ticket: icon(`<path d="M2 7h20v3a2 2 0 0 0 0 4v3H2v-3a2 2 0 0 0 0-4ZM15 7v10"/>`),
    apple: icon(`<path d="M12 8c-3-2-8-1-8 5 0 5 4 9 8 7 4 2 8-2 8-7 0-6-5-7-8-5ZM12 8c0-3 1-5 3-6"/>`),
    bike: icon(`<circle cx="5.500" cy="16" r="4"/><circle cx="18.500" cy="16" r="4"/><path d="M5.500 16 9 8h7l2.500 8M9 8l3 8h-6.500M12 16l4-8M7 8h3M16 8V5h3"/>`),
    egg: icon(`<path d="M12 3c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11Z"/>`),
    bag: icon(`<path d="M9 7 7 3h10l-2 4M9 7h6c4 3 6 7 6 11 0 2-1 3-3 3H6c-2 0-3-1-3-3 0-4 2-8 6-11Z"/>`),
    taxi: icon(`<path d="M3 17v-5l3-1 2-4h8l2 4 3 1v5ZM10 7V4h4v3M6 11h12"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>`)
  };
  const row = (what, count, on, cls = "") => Array.from({ length: count }, (_, i) => `<i class="${i < on ? "on" : ""} ${cls}">${ICON[what]}</i>`).join("");

  const stepper = (less, more) => `<div class="price"><button data-by="-1" aria-label="${less}">−</button><output aria-live="polite"></output><button data-by="1" aria-label="${more}">+</button></div>`;
  const limits = (el, lowest, highest) => { el.querySelector("[data-by='-1']").disabled = lowest; el.querySelector("[data-by='1']").disabled = highest; };

  // ---- Six fields, two uses ----
  // It starts with bread for everyone, so that every further shirt costs somebody a loaf.
  const FIELDS = { fields: 6, cotton: 2, each: 10, people: 40 };
  function village(grows) {
    const cotton = grows.filter(Boolean).length;
    return { bread: (grows.length - cotton) * FIELDS.each, shirts: cotton * FIELDS.each };
  }
  function fields(el, done) {
    const grows = Array.from({ length: FIELDS.fields }, (_, i) => i >= FIELDS.fields - FIELDS.cotton);
    let taps = 0, note = "";
    el.innerHTML = `<div class="fields">${grows.map((_, i) => `<button data-field="${i}"></button>`).join("")}</div>
      <dl class="tally"><div><dt>bread</dt><dd class="icons" data-row="loaf"></dd><dd data-n="bread"></dd></div><div><dt>shirts</dt><dd class="icons" data-row="shirt"></dd><dd data-n="shirts"></dd></div></dl>
      <p class="live" aria-live="polite"></p>`;
    const draw = () => {
      const { bread, shirts } = village(grows), groups = FIELDS.people / FIELDS.each;
      el.querySelectorAll("[data-field]").forEach((b, i) => {
        b.innerHTML = ICON[grows[i] ? "cotton" : "wheat"];
        b.classList.toggle("cotton", grows[i]);
        b.setAttribute("aria-label", `Field ${i + 1}: ${grows[i] ? "cotton" : "wheat"}`);
      });
      el.querySelector("[data-row=loaf]").innerHTML = row("loaf", groups, bread / FIELDS.each);
      el.querySelector("[data-row=shirt]").innerHTML = row("shirt", groups, shirts / FIELDS.each);
      el.querySelector("[data-n=bread]").textContent = `${Math.min(bread, FIELDS.people)} of ${FIELDS.people}`;
      el.querySelector("[data-n=shirts]").textContent = `${Math.min(shirts, FIELDS.people)} of ${FIELDS.people}`;
      el.querySelector(".live").textContent = note;
    };
    el.querySelectorAll("[data-field]").forEach((b, i) => b.onclick = () => {
      const before = village(grows);
      grows[i] = !grows[i];
      const now = village(grows), gained = now.shirts > before.shirts ? "shirts" : "bread", lost = gained === "bread" ? "shirts" : "bread";
      // Beyond 40 of either, the extra helps nobody, and going back from there costs nothing.
      const more = Math.min(now[gained], FIELDS.people) - Math.min(before[gained], FIELDS.people), fewer = Math.min(before[lost], FIELDS.people) - Math.min(now[lost], FIELDS.people);
            note = `${more ? `${gained} for ${more} more people` : `more ${gained} than anyone needs`}, ${fewer ? `${lost} for ${fewer} fewer people` : `and nobody misses the ${lost}`}`;
      draw();
      if (++taps >= 5) done();
    });
    draw();
  }

  // ---- Four fields, not equally good ----
  // Every field gives the same shirts, so the cheapest ones are those that give the least bread.
  const SOILS = { bread: [9, 3, 12, 6], shirts: 10, need: 20 };
  function soil(grows) {
    const cotton = grows.filter(Boolean).length;
    return { bread: sum(SOILS.bread.filter((_, i) => !grows[i])), shirts: cotton * SOILS.shirts };
  }
  const mostBread = Math.max(...Array.from({ length: 16 }, (_, mix) => soil(SOILS.bread.map((_, i) => !!(mix >> i & 1)))).filter(r => r.shirts >= SOILS.need).map(r => r.bread));
  function soils(el, done) {
    const grows = SOILS.bread.map(() => false);
    el.innerHTML = `<div class="fields four">${grows.map((_, i) => `<button data-field="${i}"></button>`).join("")}</div><p class="live" aria-live="polite"></p>`;
    const draw = () => {
      const r = soil(grows);
      el.querySelectorAll("[data-field]").forEach((b, i) => {
        const gives = grows[i] ? `${SOILS.shirts} shirts` : `${SOILS.bread[i]} loaves`;
        b.innerHTML = `${ICON[grows[i] ? "cotton" : "wheat"]}<span>${gives}</span>`;
        b.classList.toggle("cotton", grows[i]);
        b.setAttribute("aria-label", `Field ${i + 1}: ${grows[i] ? "cotton" : "wheat"}, ${gives}`);
      });
      el.querySelector(".live").textContent = `${r.bread} loaves, ${r.shirts} shirts${r.shirts < SOILS.need ? "" : r.bread < mostBread ? ". Can you keep more bread?" : ". That's the most bread you can keep."}`;
      if (r.shirts >= SOILS.need && r.bread === mostBread) done();
    };
    el.querySelectorAll("[data-field]").forEach((b, i) => b.onclick = () => { grows[i] = !grows[i]; draw(); });
    draw();
  }

  // ---- A price you can move, the people who want one, and how many there are ----
  // want and have say how many of the ten want one, and how many there are, at each price. `goal` is the price worth stopping at.
  // `left` is what one of them, and more of them, are called when nobody takes them. Prices are in euros.
  // `owners`, when there are any, say what the rent has to bring in before each lets their flat, and what becomes of it otherwise.
  const OWNERS = [{ from: 4 }, { from: 4 }, { from: 4 }, { from: 6, or: "office" }, { from: 8, or: "sold" }];
  const MARKETS = {
    coffee: { thing: "cup", one: "cup", many: "cups", left: ["cup", "cups"], from: 3, min: 2, max: 12, goal: 8, show: p => `€${p}`, want: p => Math.min(10, 13 - p), have: () => 5, slots: 5 },
    rent: { thing: "flat", one: "flat to let", many: "flats to let", left: ["flat", "flats"], from: 8, min: 4, max: 9, goal: 5, show: p => `€${p * 100}`, want: p => Math.min(10, 13 - p), have: p => OWNERS.filter(o => p >= o.from).length, slots: 5, owners: OWNERS },
    milk: { thing: "can", one: "can for sale", many: "cans for sale", left: ["can", "cans"], from: 5, min: 2, max: 9, goal: 8, show: p => `€${p}`, want: p => 10 - p, have: p => p, slots: 9 },
    // No price to stop at: `tries` is how many different ones to look at first.
    bread: { thing: "loaf", one: "loaf", many: "loaves", left: ["loaf", "loaves"], from: 4, min: 2, max: 10, tries: 4, show: p => `€${p}`, want: p => 12 - p, have: p => Math.min(6, 2 + Math.floor(p / 2)), slots: 6 },
    // For the quizzes
    tickets: { thing: "ticket", one: "ticket", many: "tickets", left: ["ticket", "tickets"], from: 3, min: 2, max: 10, goal: 8, show: p => `€${p}`, want: p => Math.min(10, 12 - p), have: () => 4, slots: 4 },
    apples: { thing: "apple", one: "basket of apples", many: "baskets of apples", left: ["basket", "baskets"], from: 3, min: 2, max: 9, tries: 4, show: p => `€${p}`, want: p => 11 - p, have: p => p - 1, slots: 8 },
    bikes: { thing: "bike", one: "bike for hire", many: "bikes for hire", left: ["bike", "bikes"], from: 6, min: 3, max: 8, goal: 4, show: p => `€${p}`, want: p => 11 - p, have: p => p - 1, slots: 7 },
    eggs: { thing: "egg", one: "box of eggs for sale", many: "boxes of eggs for sale", left: ["box", "boxes"], from: 4, min: 2, max: 7, goal: 7, show: p => `€${p}`, want: p => 10 - p, have: p => p + 2, slots: 9 },
    sandbags: { thing: "bag", one: "load of sandbags", many: "loads of sandbags", left: ["load", "loads"], from: 3, min: 3, max: 8, goal: 7, show: p => `€${p}`, want: p => Math.min(10, 14 - p), have: p => p, slots: 8 },
    harvest: { thing: "loaf", one: "loaf", many: "loaves", left: ["loaf", "loaves"], from: 8, min: 2, max: 10, goal: 4, show: p => `€${p}`, want: p => 12 - p, have: () => 8, slots: 8 },
    rides: { thing: "taxi", one: "ride", many: "rides", left: ["ride", "rides"], from: 4, min: 4, max: 9, goal: 8, show: p => `€${p}`, want: p => Math.min(10, 14 - p), have: p => p - 2, slots: 7 }
  };
  MARKETS.eggsFree = { ...MARKETS.eggs, from: 7, goal: 4 };
  function result(m, p) {
    const want = m.want(p), have = m.have(p), served = Math.min(want, have);
    return { want, have, served, without: want - served, over: have - served };
  }
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  function market(m) {
    return (el, done) => {
      let p = m.from;
      const seen = new Set([p]);
      el.innerHTML = `${stepper("Lower the price", "Raise the price")}
        <p class="caption" data-cap="want"></p><div class="crowd"></div><p class="caption" data-cap="have"></p><div class="stock${m.owners ? " owned" : ""}"></div><p class="live" aria-live="polite"></p>`;
      const draw = () => {
        const r = result(m, p);
        el.querySelector("output").textContent = m.show(p);
        // Purely by turn: those who get one first, then those still looking, then those who chose something else.
        el.querySelector(".crowd").innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="${i < r.served ? "on" : i < r.want ? "looking" : ""}">${ICON.person}</i>`).join("");
        el.querySelector(".stock").innerHTML = Array.from({ length: m.slots }, (_, i) => `<i class="${i < r.served ? "on" : i < r.have ? "looking" : ""}">${ICON[m.thing]}${m.owners ? `<span>${i < r.have ? "" : m.owners[i].or}</span>` : ""}</i>`).join("");
        el.querySelector("[data-cap=want]").textContent = `${r.want} of 10 people want one at this price`;
        el.querySelector("[data-cap=have]").textContent = `${r.have} ${r.have === 1 ? m.one : m.many}`;
        el.querySelector(".live").textContent = r.without ? `${count(r.without, "person", "people")} still looking` : r.over ? `${count(r.over, ...m.left)} left over` : "they go round";
        limits(el, p === m.min, p === m.max);
      };
      el.querySelectorAll("[data-by]").forEach(b => b.onclick = () => { p += Number(b.dataset.by); draw(); seen.add(p); if (m.tries ? seen.size >= m.tries : p === m.goal) done(); });
      draw();
    };
  }

  // ---- What one has to cost, by how many share a cost that stays the same ----
  // `daily` is that cost, `loaf` what each one costs by itself; done at the last of `sales`. `scale` is how many rem tall a share of 1 is.
  const SHOP = { loaf: 1, daily: 100, sales: [25, 50, 100, 200], from: 1, scale: 2.1, less: "Fewer customers", more: "More customers", caption: "loaves sold a day", share: "rent and wages", each: "to the bakery", one: "a loaf" };
  const PRESS = { loaf: 1, daily: 1000, sales: [100, 200, 500, 1000], from: 0, scale: .8, less: "Fewer copies", more: "More copies", caption: "copies printed", share: "for setting up", each: "for paper and ink", one: "a copy" };
  const FERRY = { loaf: 2, daily: 300, sales: [10, 25, 50, 100], from: 0, scale: .27, less: "Fewer passengers", more: "More passengers", caption: "passengers on a trip", share: "for the trip", each: "for each passenger", one: "a ticket" };
  const costOf = (s, sold) => s.loaf + s.daily / sold;
  const loafCost = sold => costOf(SHOP, sold);
  const money = n => n.toFixed(2).replace(".00", "");
  const spread = s => (el, done) => {
    let at = s.from;
    el.innerHTML = `${stepper(s.less, s.more)}<p class="caption">${s.caption}</p>
      <div class="stack"><i class="rent"></i><i class="loaf"></i></div><p class="live" aria-live="polite"></p>`;
    const draw = () => {
      const sold = s.sales[at], share = s.daily / sold;
      el.querySelector("output").textContent = sold.toLocaleString("en");
      el.querySelector(".rent").style.height = `${share * s.scale}rem`;
      el.querySelector(".rent").textContent = `€${money(share)} ${s.share}`;
      el.querySelector(".loaf").textContent = `€${s.loaf} ${s.each}`;
      el.querySelector(".live").textContent = `${s.one} has to cost €${money(costOf(s, sold))}`;
      limits(el, at === 0, at === s.sales.length - 1);
    };
    el.querySelectorAll("[data-by]").forEach(b => b.onclick = () => { at += Number(b.dataset.by); draw(); if (at === s.sales.length - 1) done(); });
    draw();
  };

  // ---- So many millions, hours or buckets, and two ways to use them ----
  // What the first, second and every next one adds, in each use. It all starts on the first use.
  const LIVES = { millions: 8, uses: ["roads", "ambulances"], roads: [10, 8, 6, 4, 2, 1, 0, 0], ambulances: [9, 7, 5, 3, 1, 0, 0, 0],
    caption: "lives saved", each: "lives per €1 million on", hint: "each square is €1 million, and the lives it saves", worth: n => count(n, "life", "lives"), says: (n, use, got) => `€${n} million on ${use}: ${got} lives` };
  const STUDY = { millions: 6, uses: ["maths", "history"], maths: [12, 9, 6, 4, 2, 1], history: [5, 3, 2, 1, 0, 0],
    caption: "points", each: "points from each hour of", hint: "each square is an hour, and the points it adds", worth: n => count(n, "point", "points"), says: (n, use, got) => `${n} ${n === 1 ? "hour" : "hours"} of ${use}: ${got} points` };
  const GARDEN = { millions: 6, uses: ["tomatoes", "roses"], tomatoes: [8, 6, 4, 3, 1, 0], roses: [7, 5, 2, 0, 0, 0],
    caption: "earned in all", each: "earned by each bucket on", hint: "each square is a bucket, and what it earns", worth: n => `€${n}`, show: n => `€${n}`, says: (n, use, got) => `${n} ${n === 1 ? "bucket" : "buckets"} on ${use}: earns €${got}` };
  function sum(list) { return list.reduce((a, b) => a + b, 0); }
  const splitOf = (s, moved) => { const [a, b] = s.uses; return { [a]: sum(s[a].slice(0, s.millions - moved)), [b]: sum(s[b].slice(0, moved)) }; };
  const totalOf = (s, moved) => sum(Object.values(splitOf(s, moved)));
  const saved = moved => splitOf(LIVES, moved);
  const bestOf = s => Array.from({ length: s.millions + 1 }, (_, i) => i).reduce((best, i) => totalOf(s, i) > totalOf(s, best) ? i : best, 0);
  // How a number is written where only the number fits; the caption says what it counts.
  const shown = (s, n) => s.show ? s.show(n) : n;
  // The squares by themselves, for a question that needs them in sight.
  const table = name => {
    const s = { lives: LIVES, study: STUDY, garden: GARDEN }[name];
    return s.uses.map(use => `<p class="caption">${s.each} ${use}</p><div class="millions" style="--n:${s.millions}">${s[use].map(v => `<i class="on"><span>${shown(s, v)}</span></i>`).join("")}</div>`).join("");
  };
  const split = s => (el, done) => {
    let moved = 0;
    const seen = new Set([0]), best = bestOf(s), [a, b] = s.uses;
    const bars = (use, n) => s[use].map((v, i) => `<i class="${i < n ? "on" : ""}"><span>${shown(s, v)}</span></i>`).join("");
    el.innerHTML = `<div class="price"><button data-by="-1">to ${a}</button><output aria-live="polite"></output><button data-by="1">to ${b}</button></div><p class="caption">${s.caption}</p>
      ${s.uses.map(use => `<p class="caption" data-cap="${use}"></p><div class="millions" style="--n:${s.millions}" data-row="${use}"></div>`).join("")}<p class="live" aria-live="polite"></p>`;
    const draw = change => {
      const got = splitOf(s, moved), n = { [a]: s.millions - moved, [b]: moved };
      el.querySelector("output").textContent = shown(s, totalOf(s, moved));
      for (const use of s.uses) {
        el.querySelector(`[data-row=${use}]`).innerHTML = bars(use, n[use]);
        el.querySelector(`[data-cap=${use}]`).textContent = s.says(n[use], use, got[use]);
      }
      el.querySelector(".live").textContent = change === undefined ? s.hint : change ? `that move: ${change > 0 ? "+" : "−"}${s.worth(Math.abs(change))}` : "that move changed nothing";
      limits(el, moved === 0, moved === s.millions);
    };
    // You've found the top once you've been there and seen both sides of it.
    el.querySelectorAll("[data-by]").forEach(x => x.onclick = () => {
      const before = totalOf(s, moved);
      moved += Number(x.dataset.by);
      seen.add(moved);
      draw(totalOf(s, moved) - before);
      if ([best - 1, best, best + 1].every(i => seen.has(i))) done();
    });
    draw();
  };

  const markets = Object.fromEntries(Object.entries(MARKETS).map(([name, m]) => [name, market(m)]));
  return { ...markets, fields, soils, shop: spread(SHOP), press: spread(PRESS), ferry: spread(FERRY), lives: split(LIVES), study: split(STUDY), garden: split(GARDEN),
    table, MARKETS, FIELDS, SOILS, village, soil, mostBread, result, SHOP, PRESS, FERRY, costOf, loafCost, LIVES, STUDY, GARDEN, splitOf, totalOf, bestOf, saved };
})();
if (typeof module !== "undefined") module.exports = Labs;
