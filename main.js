// Renders the page from data.js. You shouldn't need to edit this file.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Placeholder art: a colour derived from the slug, with the title's initials.
  function hue(slug) {
    let h = 0;
    for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) % 360;
    return h;
  }
  function initials(t) {
    const w = t.split(/\s+/).filter((x) => x && !/^(of|the|a|an|and|&|—|-)$/i.test(x));
    return w.slice(0, 2).map((x) => x[0]).join("").toUpperCase();
  }
  function placeholder(p) {
    const h = hue(p.slug);
    return `<div class="ph" style="--h:${h}"><span>${esc(initials(p.title))}</span></div>`;
  }
  // Use the GIF if it exists, else the cover, else the placeholder.
  function media(p) {
    if (p.kind === "client" && !SITE.showClientMedia) return placeholder(p);
    const m = p.media || {};
    const srcs = [m.gif, m.cover].filter(Boolean);
    if (!srcs.length) return placeholder(p);
    const attrs = srcs.map((s, i) => `data-src${i}="${esc(s)}"`).join(" ");
    const fit = m.fit === "contain" || p.kind === "client" ? " contain" : "";
    return `<div class="media-wrap">${placeholder(p)}<img class="${fit.trim()}" alt="${esc(p.title)} gameplay" loading="lazy" ${attrs} data-i="0" src="${esc(srcs[0])}"></div>`;
  }
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img.tagName !== "IMG" || !img.dataset) return;
      const next = Number(img.dataset.i) + 1;
      const src = img.dataset["src" + next];
      if (src) { img.dataset.i = next; img.src = src; } else img.remove();
    },
    true
  );

  const btn = (href, label, cls = "") =>
    href ? `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>` : "";

  // Header
  $("name").textContent = SITE.name;
  $("role").textContent = SITE.role;
  $("intro").textContent = SITE.intro;
  const L = SITE.links;
  const linkRow =
    btn(L.resume, "Résumé (PDF)", "primary") + btn(L.itch, "itch.io") + btn(L.github, "GitHub") +
    btn(L.linkedin, "LinkedIn") + (L.email ? `<a class="btn" href="mailto:${esc(L.email)}">Email</a>` : "");
  $("cta").innerHTML = linkRow;
  $("footer-links").innerHTML = linkRow;
  $("year").textContent = new Date().getFullYear();

  // Before/after slider. Only the chosen pair of pictures is loaded.
  function compare(p) {
    const c = p.compare;
    if (!c || !c.shots || !c.shots.length) return "";
    const [name, label] = c.shots[0];
    const img = (cls, when) =>
      `<img class="${cls}" alt="${esc(p.title)}, ${esc(label)}: ${esc(c[when])}" loading="lazy" draggable="false" src="${esc(c.folder + name)}_${when}.webp">`;
    return `
      <div class="compare" data-slug="${esc(p.slug)}" hidden>
        ${c.note ? `<p class="note">${esc(c.note)}</p>` : ""}
        <div class="shots" role="group" aria-label="Choose a screen">${c.shots
          .map(([n, l], i) => `<button type="button" data-shot="${esc(n)}" aria-pressed="${i === 0}">${esc(l)}</button>`)
          .join("")}</div>
        <div class="ba">
          ${img("ba-after", "after")}${img("ba-before", "before")}
          <span class="ba-tag">${esc(c.before)}</span><span class="ba-tag right">${esc(c.after)}</span>
          <i class="ba-line"></i>
          <input type="range" min="0" max="100" value="50" step="0.1" aria-label="Slide between ${esc(c.before)} and ${esc(c.after)}">
        </div>
        ${c.page ? `<a class="ba-all" href="${esc(c.page)}" target="_blank" rel="noopener">See all ${c.shots.length} screens on one page</a>` : ""}
      </div>`;
  }
  // A project with a slider has two pages in its card: the game, and the slider.
  function pages(p) {
    if (!p.compare) return "";
    return `<div class="pages" role="group" aria-label="${esc(p.title)}: choose a page">
        <button type="button" data-page="game" aria-pressed="true">The game</button>
        <button type="button" data-page="compare" aria-pressed="false">${esc(p.compare.title)}</button>
      </div>`;
  }
  function wirePages(bar) {
    const card = bar.parentNode;
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-page]");
      if (!b) return;
      bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const second = b.dataset.page === "compare";
      card.querySelector(".compare").hidden = !second;
      card.querySelector(".feature-media").hidden = card.querySelector(".feature-body").hidden = second;
    });
  }
  function wireCompare(el) {
    const p = PROJECTS.find((x) => x.slug === el.dataset.slug);
    const c = p.compare, ba = el.querySelector(".ba"), range = ba.querySelector("input");
    const set = (v) => {
      v = Math.max(0, Math.min(100, v));
      range.value = v;
      ba.style.setProperty("--x", v + "%");
    };
    const at = (e) => {
      const r = ba.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    range.addEventListener("input", () => set(+range.value));
    range.addEventListener("pointerdown", (e) => { range.setPointerCapture(e.pointerId); at(e); });
    range.addEventListener("pointermove", (e) => { if (e.buttons) at(e); });
    el.querySelectorAll("[data-shot]").forEach((b) =>
      b.addEventListener("click", () => {
        el.querySelectorAll("[data-shot]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        for (const when of ["before", "after"]) {
          const im = ba.querySelector(".ba-" + when);
          im.src = `${c.folder}${b.dataset.shot}_${when}.webp`;
          im.alt = `${p.title}, ${b.textContent}: ${c[when]}`;
        }
        set(50);
      })
    );
  }

  // Original games
  const originals = PROJECTS.filter((p) => p.kind === "original");
  $("originals").innerHTML = originals
    .map(
      (p) => `
    <article class="feature">
      ${pages(p)}
      <div class="feature-media">${media(p)}</div>
      <div class="feature-body">
        <div class="meta">${esc(p.tech)} · ${esc(p.year)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        ${p.credits ? `<p class="credits">${esc(p.credits)}</p>` : ""}
        ${p.systems && p.systems.length ? `<ul class="systems">${p.systems.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
        ${p.story ? `<div class="story"><p><b>Problem.</b> ${esc(p.story.problem)}</p><p><b>Solution.</b> ${esc(p.story.solution)}</p></div>` : ""}
        <div class="actions">${btn(p.play, "Play in browser ▸", "primary")}${btn(p.repo, "Source")}</div>
      </div>
      ${compare(p)}
    </article>`
    )
    .join("");

  document.querySelectorAll(".compare").forEach(wireCompare);
  document.querySelectorAll(".pages").forEach(wirePages);

  // Featured client systems
  const fc = PROJECTS.filter((p) => p.kind === "client" && p.featured);
  $("featured-client").innerHTML = fc
    .map(
      (p) => `
    <article class="card">
      <div class="card-media">${media(p)}</div>
      <div class="card-body">
        <div class="meta">${esc(p.client)} · ${esc(p.year)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        <ul class="systems">${(p.systems || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        ${p.story ? `<div class="story"><p><b>Problem.</b> ${esc(p.story.problem)}</p><p><b>Solution.</b> ${esc(p.story.solution)}</p></div>` : ""}
        <p class="credits">${esc(p.credits)} · ${esc(p.tech)}</p>
      </div>
    </article>`
    )
    .join("");

  // Catalogue, grouped by client
  const cat = PROJECTS.filter((p) => p.kind === "client" && !p.featured);
  const inFeatured = fc.reduce((n, p) => n + (p.builds || 1), 0);
  const total = inFeatured + cat.length;
  $("catalogue-title").textContent = `${total} playables shipped: ${inFeatured} above, and these ${cat.length}`;
  const groups = {};
  cat.forEach((p) => (groups[p.client] = groups[p.client] || []).push(p));
  $("catalogue-list").innerHTML = Object.entries(groups)
    .map(
      ([client, items]) => `
    <div class="group">
      <h4>${esc(client)} <span>${items.length}</span></h4>
      <ul>${items.map((p) => `<li>${esc(p.title)}</li>`).join("")}</ul>
    </div>`
    )
    .join("");
})();
