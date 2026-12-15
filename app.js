// Renders window.CONTENT (content.js) into the page. No framework, no build step.
(function () {
  const C = window.CONTENT;
  const $ = (sel) => document.querySelector(sel);
  const root = document.documentElement;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Wraps text; anything still marked TODO gets a visible dashed outline.
  const t = (s) => (String(s).startsWith("TODO") ? `<span class="todo">${esc(s)}</span>` : esc(s));
  const external = (href) => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
  // Photo slots hold either a real photo ({ src, alt, pos? } or a "/path.jpg" string) or a
  // "TODO photo: …" label. Slots without a real photo are not rendered at all.
  const realPhoto = (p) => (p && typeof p === "object" ? (p.src ? p : null) : typeof p === "string" && p.startsWith("/") ? { src: p, alt: "" } : null);
  const photo = (p, cls = "") => {
    const ph = realPhoto(p);
    return ph ? `<figure class="ph has-img${ph.logo ? " logo" : ""} ${cls}"${ph.bg ? ` style="background:${esc(ph.bg)}"` : ""}><img src="${esc(ph.src)}" alt="${esc(ph.alt || "")}" loading="lazy"${ph.pos ? ` style="object-position:${esc(ph.pos)}"` : ""}></figure>` : "";
  };

  // Lens: an opaque key in the path (/k7q2) picks the version; ?lens=<name> overrides for testing.
  const key = location.pathname.split("/").filter(Boolean)[0];
  const asked = new URLSearchParams(location.search).get("lens");
  const lensName = (asked && C.lenses[asked]) ? asked : (C.lensKeys[key] || "default");
  const lens = C.lenses[lensName];
  root.dataset.lens = lensName;

  const bioLine = (parts) => `<span class="bio-line">${parts.map((p) => typeof p === "string" ? esc(p)
    : `<button type="button" class="tip">${esc(p.w)}<span class="tip-card" role="tooltip">${esc(p.tip)}</span></button>`).join("")}</span>`;

  // Intro
  const [first, ...rest] = C.name.split(" ");
  $("#intro").innerHTML = `
    <p class="eyebrow">${esc(lens.eyebrow)}</p>
    <h1>${esc(first)}<span>${esc(rest.join(" "))}</span></h1>
    <div class="intro-grid">
      <div>
        <p class="bio">${bioLine(C.bio.line1)}${bioLine(C.bio.line2)}${bioLine(lens.line2)}${bioLine(C.bio.line3)}</p>
        <div class="cta">
          <a class="btn primary" href="#journey">See the journey ↓</a>
          ${C.voice ? `<button type="button" class="btn" data-voice-open><span class="voice-dot" aria-hidden="true">●</span>${esc(C.voice.hero)}</button>` : ""}
        </div>
      </div>
      <img class="photo" src="${esc(C.photo)}" alt="Portrait of ${esc(C.name)}" width="260" height="325">
    </div>`;
  // Highlighted phrases: hover/focus on desktop, tap toggles on touch.
  document.addEventListener("click", (e) => {
    const tip = e.target.closest(".tip");
    document.querySelectorAll(".tip.open").forEach((o) => o !== tip && o.classList.remove("open"));
    if (tip) tip.classList.toggle("open");
  });

  // Photo strip (doubled so the loop is seamless)
  // Repeat short sets so one copy is wider than the screen, then double it for the loop.
  const stripPhotos = C.strip.filter(realPhoto);
  if (stripPhotos.length) {
    let set = stripPhotos;
    while (set.length < 8) set = set.concat(stripPhotos);
    const strip = set.map((s) => photo(s)).join("");
    $(".strip").innerHTML = strip + strip;
  } else {
    $(".strip-wrap").hidden = true;
  }

  // Journey: one screen per stop; "Open the story" lists that stop's results.
  const companyById = Object.fromEntries(C.companies.map((c) => [c.id, c]));
  const resultLine = (r) => `
    <li class="result">
      <b>${t(r.metric)}</b>
      <div><p>${t(r.headline)}</p><ul>${r.bullets.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
      ${r.link ? `<a href="${esc(r.link)}">See the project →</a>` : ""}</div>
    </li>`;
  $(".journey").innerHTML = C.journey.map((s) => {
    const own = s.story
      ? s.story.map((id) => C.results.find((r) => r.id === id)).filter(Boolean)
      : C.results.filter((r) => s.companies.includes(r.company));
    const photos = [].concat(s.photo || []).filter(realPhoto);
    const focus = lens.focus && s.companies[0] === lens.focus;
    return `
      <article class="stop reveal${focus ? " focus" : ""}${s.metric ? "" : " small"}${photos.length ? "" : " no-photo"}" id="stop-${s.companies[0]}">
        <div class="stop-meta"><span class="stop-years">${esc(s.years)}</span><span>${esc(s.place)}</span></div>
        <div class="stop-body">
          <p class="stop-org">${esc(s.org)}${s.role ? ` <span>· ${esc(s.role)}</span>` : ""}</p>
          ${s.metric ? `<p class="stop-metric">${t(s.metric)}</p><p class="stop-label">${t(s.label)}</p>` : ""}
          ${[].concat(s.line).map((l) => `<p class="stop-line">${t(l)}</p>`).join("")}
          ${own.length ? `<details class="stop-more"${focus ? " open" : ""}><summary>Open the story <span>(${own.length})</span></summary><ul class="results">${own.map(resultLine).join("")}</ul></details>` : ""}
        </div>
        ${photos.length > 1 ? `<div class="stop-photos">${photos.map((p) => photo(p, "stop-photo")).join("")}</div>` : photos.map((p) => photo(p, "stop-photo")).join("")}
      </article>`;
  }).join("");

  // Projects
  $(".projects").innerHTML = C.projects.map((p) => p.chat ? `
    <article class="project">
      <div class="phone" aria-label="Example chat with ${esc(p.name)}">
        <div class="phone-top">${esc(p.name)}<small>bot</small></div>
        ${p.chat.map((m) => `<p class="msg${m.me ? " me" : ""}">${esc(m.text)}</p>`).join("")}
      </div>
      <div class="project-body">
        <p class="kicker">${t(p.kicker)}</p>
        <h3>${t(p.name)}</h3>
        <p class="brief">${t(p.brief)}</p>
        <div class="pstats">${p.stats.map((s) => `<div><b>${t(s.value)}</b><span>${t(s.label)}</span></div>`).join("")}</div>
        <p class="sub-label">${esc(p.approach.title)}</p>
        <ol class="steps">${p.approach.steps.map((s, i) => `<li><span class="step-n">0${i + 1}</span><b>${esc(s.label)}</b><p>${t(s.text)}</p></li>`).join("")}</ol>
        <details class="features"><summary>Under the hood</summary><div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></details>
        <div class="links">${p.links.map(linkBtn).join("")}</div>
      </div>
    </article>` : `
    <article class="project mini">
      <div><p class="kicker">${t(p.kicker)}</p><h3>${t(p.name)}</h3></div>
      <p class="brief">${t(p.brief)}</p>
      <div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      <div class="links">${p.links.map(linkBtn).join("")}</div>
    </article>`).join("");
  function linkBtn(l) {
    return l.href
      ? `<a class="btn" href="${esc(l.href)}"${external(l.href)}>${esc(l.label)} ↗${l.note ? ` <small>${esc(l.note)}</small>` : ""}</a>`
      : `<span class="btn disabled">${esc(l.label)}</span>`;
  }

  // Off the clock
  $(".off-grid").innerHTML = C.offClock.map((o) => `<div class="off-card reveal${realPhoto(o.photo) ? "" : " no-photo"}">${photo(o.photo)}<p>${t(o.caption)}</p></div>`).join("");

  // Random facts: a shuffled deck, dealt one at a time.
  const order = C.facts.map((_, i) => i).sort(() => Math.random() - 0.5);
  let dealt = 0;
  const deckCard = $(".deck-card");
  function deal() {
    const i = dealt % order.length;
    $(".deck-text").innerHTML = t(C.facts[order[i]]);
    $(".deck-count").textContent = `${i + 1} of ${order.length}`;
    deckCard.classList.add("flipped");
    deckCard.classList.remove("deal"); void deckCard.offsetWidth; deckCard.classList.add("deal");
    dealt++;
  }
  deckCard.addEventListener("click", deal);
  $(".deck-deal").addEventListener("click", deal);

  // Random-fact pop-up (top right): a "roulette" of facts that slows down and lands on one.
  // Shows a few seconds after load; dismissing hides it for the rest of the visit.
  (function factPopup() {
    let seen = false;
    try { seen = sessionStorage.getItem("fact-popup") === "closed"; } catch (e) {}
    if (seen || !C.facts || !C.facts.length) return;
    const box = document.createElement("div");
    box.className = "fact-pop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Random fact about Santiago");
    box.hidden = true;
    box.innerHTML = `
      <button type="button" class="fact-pop-close" aria-label="Dismiss">✕</button>
      <p class="fact-pop-q">Want a random fact about Santiago?</p>
      <p class="fact-pop-text" aria-live="polite" hidden></p>
      <button type="button" class="fact-pop-spin">Spin</button>`;
    document.body.append(box);
    const text = box.querySelector(".fact-pop-text");
    const spinBtn = box.querySelector(".fact-pop-spin");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = -1, spinning = false;
    const pick = () => { let i; do { i = Math.floor(Math.random() * C.facts.length); } while (C.facts.length > 1 && i === last); return i; };
    function spin() {
      if (spinning) return;
      spinning = true; spinBtn.disabled = true;
      box.querySelector(".fact-pop-q").hidden = true;
      text.hidden = false; text.classList.add("rolling");
      const final = pick();
      const steps = reduce ? 0 : 18;
      let n = 0;
      (function tick() {
        if (n < steps) {
          text.textContent = C.facts[pick()];
          n++;
          setTimeout(tick, 45 + n * n * 1.4); // starts fast, slows down like a wheel
        } else {
          last = final;
          text.textContent = C.facts[final];
          text.classList.remove("rolling"); text.classList.remove("landed"); void text.offsetWidth; text.classList.add("landed");
          spinning = false; spinBtn.disabled = false; spinBtn.textContent = "Spin again";
        }
      })();
    }
    spinBtn.addEventListener("click", spin);
    box.querySelector(".fact-pop-close").addEventListener("click", () => {
      box.hidden = true;
      try { sessionStorage.setItem("fact-popup", "closed"); } catch (e) {}
    });
    setTimeout(() => { box.hidden = false; }, 3500);
  })();

  // Contact
  const a = C.about;
  $("#contact").innerHTML = `
    <p class="eyebrow">Next stop</p>
    <h2 id="contact-title">Let's talk</h2>
    <p class="contact-line">Strategy, operations, or something you'd like built: the fastest way to reach me is email.</p>
    <div class="links">
      ${a.links.map((l) => l.href.startsWith("mailto:")
        ? `<button type="button" class="btn primary email-copy" data-email="${esc(l.href.slice(7))}" title="Click to copy">${esc(l.href.slice(7))}</button>`
        : `<a class="btn" href="${esc(l.href)}"${external(l.href)}>${esc(l.label)}</a>`).join("")}
      ${C.voice ? `<button type="button" class="btn" data-voice-open><span class="voice-dot" aria-hidden="true">●</span>${esc(C.voice.hero)}</button>` : ""}
    </div>
    <div class="edu">${a.education.map((e) => `<div><b>${t(e.school)}</b><span>${t(e.degree)} · ${t(e.period)}</span></div>`).join("")}</div>`;

  // Email shows the address itself; clicking copies it instead of opening a mail app.
  document.querySelectorAll(".email-copy").forEach((b) => b.addEventListener("click", async () => {
    const addr = b.dataset.email;
    try { await navigator.clipboard.writeText(addr); b.textContent = "Copied ✓"; }
    catch (_) { const r = document.createRange(); r.selectNodeContents(b); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); return; }
    setTimeout(() => { b.textContent = addr; }, 1500);
  }));

  $(".footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(C.name)}</span><span>v${esc(C.version)} · hand-built, no framework</span>`;

  // Theme: dark by default; light only when the viewer picks it (remembered per viewer).
  const toggle = $(".theme-toggle");
  const setTheme = (th) => {
    root.dataset.theme = th;
    toggle.setAttribute("aria-label", th === "dark" ? "Switch to light mode" : "Switch to dark mode");
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (_) {}
  setTheme(saved === "light" ? "light" : "dark");
  toggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
  });

  // Reveal on scroll
  const reveal = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  // Reading progress bar across the top
  const bar = $(".progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view
  const links = document.querySelectorAll(".nav nav a");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));
})();
