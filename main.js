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

  // Original games
  const originals = PROJECTS.filter((p) => p.kind === "original");
  $("originals").innerHTML = originals
    .map(
      (p) => `
    <article class="feature">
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
    </article>`
    )
    .join("");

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
