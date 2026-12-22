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
    can: icon(`<path d="M9 3h6v3l3 4v11H6V10l3-4ZM6 13h12"/>`)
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
      const says = { bread: n => `bread for ${n}`, shirts: n => `shirts for ${n}` };
      note = `${more ? `${says[gained](more)} more` : `more ${gained} than anyone needs`}, ${fewer ? `${says[lost](fewer)} fewer` : `and nobody misses the ${lost}`}`;
      draw();
      if (++taps >= 5) done();
    });
    draw();
  }

  // ---- A price you can move, the people who want one, and how many there are ----
  // want and have say how many of the ten want one, and how many there are, at each price. `goal` is the price worth stopping at.
  const MARKETS = {
    coffee: { thing: "cup", one: "cup", many: "cups", from: 3, min: 2, max: 12, goal: 8, show: p => `${p}`, want: p => Math.min(10, 13 - p), have: () => 5, slots: 5 },
    rent: { thing: "flat", one: "flat to let", many: "flats to let", from: 8, min: 4, max: 11, goal: 5, show: p => `${p * 100}`, want: p => Math.min(10, 13 - p), have: p => Math.floor((p + 2) / 2), slots: 6 },
    milk: { thing: "can", one: "can for sale", many: "cans for sale", from: 5, min: 2, max: 9, goal: 8, show: p => `${p}`, want: p => 10 - p, have: p => p, slots: 9 },
    // No price to stop at: `tries` is how many different ones to look at first.
    bread: { thing: "loaf", one: "loaf", many: "loaves", from: 4, min: 2, max: 10, tries: 4, show: p => `${p}`, want: p => 12 - p, have: p => Math.min(6, 2 + Math.floor(p / 2)), slots: 6 }
  };
  function result(m, p) {
    const want = m.want(p), have = m.have(p), served = Math.min(want, have);
    return { want, have, served, without: want - served, over: have - served };
  }
  function market(m) {
    return (el, done) => {
      let p = m.from;
      const seen = new Set([p]);
      el.innerHTML = `${stepper("Lower the price", "Raise the price")}
        <p class="caption" data-cap="want"></p><div class="crowd"></div><p class="caption" data-cap="have"></p><div class="stock"></div><p class="live" aria-live="polite"></p>`;
      const draw = () => {
        const r = result(m, p);
        el.querySelector("output").textContent = m.show(p);
        // Purely by turn: those who get one first, then those still looking, then those who chose something else.
        el.querySelector(".crowd").innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="${i < r.served ? "on" : i < r.want ? "looking" : ""}">${ICON.person}</i>`).join("");
        el.querySelector(".stock").innerHTML = Array.from({ length: m.slots }, (_, i) => `<i class="${i < r.served ? "on" : i < r.have ? "looking" : ""}">${ICON[m.thing]}</i>`).join("");
        el.querySelector("[data-cap=want]").textContent = `${r.want} of 10 want one at this price`;
        el.querySelector("[data-cap=have]").textContent = `${r.have} ${r.have === 1 ? m.one : m.many}`;
        el.querySelector(".live").textContent = r.without ? `${r.without} still looking` : r.over ? `${r.over} left over` : "they go round";
        limits(el, p === m.min, p === m.max);
      };
      el.querySelectorAll("[data-by]").forEach(b => b.onclick = () => { p += Number(b.dataset.by); draw(); seen.add(p); if (m.tries ? seen.size >= m.tries : p === m.goal) done(); });
      draw();
    };
  }

  // ---- What a loaf has to cost, by how many share the rent ----
  const SHOP = { loaf: 1, daily: 100, sales: [25, 50, 100, 200] };
  const loafCost = sold => SHOP.loaf + SHOP.daily / sold;
  const money = n => n.toFixed(2).replace(".00", "");
  function shop(el, done) {
    let at = 1;
    el.innerHTML = `${stepper("Fewer customers", "More customers")}<p class="caption">loaves sold a day</p>
      <div class="stack"><i class="rent"></i><i class="loaf"></i></div><p class="live" aria-live="polite"></p>`;
    const draw = () => {
      const sold = SHOP.sales[at], share = SHOP.daily / sold;
      el.querySelector("output").textContent = sold;
      el.querySelector(".rent").style.height = `${share * 2.1}rem`;
      el.querySelector(".rent").textContent = `${money(share)} rent and wages`;
      el.querySelector(".loaf").textContent = `${SHOP.loaf} to the bakery`;
      el.querySelector(".live").textContent = `a loaf has to cost ${money(loafCost(sold))}`;
      limits(el, at === 0, at === SHOP.sales.length - 1);
    };
    el.querySelectorAll("[data-by]").forEach(b => b.onclick = () => { at += Number(b.dataset.by); draw(); if (SHOP.sales[at] === 200) done(); });
    draw();
  }

  // ---- Eight million, two ways to save lives ----
  const LIVES = { millions: 8, roads: [10, 8, 6, 4, 2, 1, 0, 0], ambulances: [9, 7, 5, 3, 1, 0, 0, 0] };
  const sum = list => list.reduce((a, b) => a + b, 0);
  const saved = toAmbulances => ({ roads: sum(LIVES.roads.slice(0, LIVES.millions - toAmbulances)), ambulances: sum(LIVES.ambulances.slice(0, toAmbulances)) });
  function lives(el, done) {
    let moved = 0;
    const seen = new Set([0]);
    const bars = (kind, n) => LIVES[kind].map((v, i) => `<i class="${i < n ? "on" : ""}"><span>${v}</span></i>`).join("");
    el.innerHTML = `<div class="price"><button data-by="-1">to roads</button><output aria-live="polite"></output><button data-by="1">to ambulances</button></div><p class="caption">lives saved</p>
      ${["roads", "ambulances"].map(k => `<p class="caption" data-cap="${k}"></p><div class="millions" data-row="${k}"></div>`).join("")}<p class="live" aria-live="polite"></p>`;
    const draw = change => {
      const s = saved(moved), n = { roads: LIVES.millions - moved, ambulances: moved };
      el.querySelector("output").textContent = s.roads + s.ambulances;
      for (const k of ["roads", "ambulances"]) {
        el.querySelector(`[data-row=${k}]`).innerHTML = bars(k, n[k]);
        el.querySelector(`[data-cap=${k}]`).textContent = `${n[k]} million on ${k}: ${s[k]} lives`;
      }
      el.querySelector(".live").textContent = change === undefined ? "each square is a million, and the lives it saves" : change ? `that move: ${change > 0 ? "+" : "−"}${Math.abs(change)}` : "that move changed nothing";
      limits(el, moved === 0, moved === LIVES.millions);
    };
    // You've found the top once you've been there and seen both sides of it.
    el.querySelectorAll("[data-by]").forEach(b => b.onclick = () => {
      const total = () => { const s = saved(moved); return s.roads + s.ambulances; }, before = total();
      moved += Number(b.dataset.by);
      seen.add(moved);
      draw(total() - before);
      if ([3, 4, 5].every(x => seen.has(x))) done();
    });
    draw();
  }

  return { fields, coffee: market(MARKETS.coffee), rent: market(MARKETS.rent), milk: market(MARKETS.milk), bread: market(MARKETS.bread), shop, lives,
    MARKETS, FIELDS, village, result, SHOP, loafCost, LIVES, saved };
})();
if (typeof module !== "undefined") module.exports = Labs;
