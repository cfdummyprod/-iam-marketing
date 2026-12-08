/* =========================================================
   I am Marketing — motion & interaction
   GSAP 3.13 (ScrollTrigger, SplitText, Flip, CustomEase, Draggable, Inertia) + Lenis
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Motion config: tweak timings here ---------- */
  const M = {
    ease: "iam",            // CustomEase "0.76,0,0.24,1"
    out: "expo.out",
    reveal: 1.2,            // heading reveal duration
    stagger: 0.08,
    transition: 0.9,        // page transition in / out
    lenisLerp: 0.1
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const body = document.body;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };

  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, Draggable, InertiaPlugin);
  CustomEase.create("iam", "0.76,0,0.24,1");

  /* ---------- Page-specific rendering (runs before animation) ---------- */
  const P = window.IAM_PROJECTS || [];
  const artHTML = (p, i) =>
    `<div class="w-art"><div class="w-art__inner ${p.art}" style="--h:${p.hue}"><span>${String(i + 1).padStart(2, "0")}</span></div></div>`;

  function renderWork() {
    const wrap = $(".js-work");
    if (!wrap) return;
    wrap.innerHTML = P.map((p, i) => `
      <a class="work__item" href="project.html#${p.slug}" data-title="${p.name}" data-cursor="View" data-i="${i}">
        ${artHTML(p, i)}
        <div class="work__row">
          <span class="work__num label">${String(i + 1).padStart(2, "0")}</span>
          <span class="work__name">${p.name}</span>
          <span class="work__cat label">${p.category}</span>
          <span class="work__year label">${p.year}</span>
        </div>
        <i class="work__line" aria-hidden="true"></i>
      </a>`).join("");
  }

  function renderProject() {
    if (body.dataset.page !== "project") return;
    const slug = location.hash.slice(1) || new URLSearchParams(location.search).get("p");
    let i = Math.max(0, P.findIndex(p => p.slug === slug));
    const p = P[i], next = P[(i + 1) % P.length];
    document.title = `${p.name} — I am Marketing`;
    $(".js-cs-cat").textContent = `(${p.category}) — ${p.year}`;
    $(".js-cs-title").innerHTML = p.name;
    $(".js-cs-summary").textContent = p.summary;
    $(".js-cs-meta").innerHTML = [["Client", p.name], ["Year", p.year], ["Services", p.services.join(", ")], ["Category", p.category]]
      .map(([k, v]) => `<div><p class="label muted">${k}</p><p>${v}</p></div>`).join("");
    const cover = $(".js-cs-cover");
    cover.className = `cs-cover w-art js-cs-cover`;
    cover.innerHTML = `<div class="w-art__inner ${p.art}" style="--h:${p.hue}"><span>${String(i + 1).padStart(2, "0")}</span></div>`;
    $(".js-cs-challenge").textContent = p.challenge;
    $(".js-cs-approach").textContent = p.approach;
    $(".js-cs-results").innerHTML = p.results.map(([n, l]) =>
      `<div class="stat"><span class="display stat__n">${n}</span><span class="label">${l}</span></div>`).join("");
    $(".js-cs-images").innerHTML = [0, 1, 2].map(() =>
      `<div class="w-art"><div class="w-art__inner ${p.art}" style="--h:${p.hue}"></div></div>`).join("");
    const nx = $(".js-cs-next");
    nx.href = `project.html#${next.slug}`;
    nx.dataset.title = next.name;
    $(".js-cs-next-name").textContent = next.name;
  }

  renderWork();
  renderProject();

  /* ---------- Text roll (hover) ---------- */
  $$(".roll").forEach(el => {
    const t = el.textContent.trim();
    el.innerHTML = `<span class="roll__a">${t}</span><span class="roll__b" aria-hidden="true">${t}</span>`;
  });
  const setRoll = (el, t) => $$("span", el).forEach(s => (s.textContent = t));

  /* ---------- Clock ---------- */
  const tick = () => {
    const t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
    $$(".js-time").forEach(el => (el.textContent = t));
  };
  tick(); setInterval(tick, 30000);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: M.lenisLerp });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = target => {
    if (lenis) return lenis.scrollTo(target, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) });
    if (typeof target === "number") window.scrollTo({ top: target });
    else $(target)?.scrollIntoView();
  };

  /* ---------- Footer curtain ---------- */
  const page = $(".page"), footer = $(".footer");
  const sizeCurtain = () => {
    // Pin the footer behind the page only when it fits on screen.
    footer.classList.toggle("is-static", footer.offsetHeight > innerHeight * 0.9);
    const fixed = getComputedStyle(footer).position === "fixed";
    page.style.marginBottom = fixed ? footer.offsetHeight + "px" : "0px";
    ScrollTrigger.refresh();
  };
  if (page && footer) { new ResizeObserver(sizeCurtain).observe(footer); }

  /* ---------- Cursor ---------- */
  const cursor = $(".cursor");
  if (fine && !reduce && cursor) {
    html.classList.add("has-cursor");
    const dot = $(".cursor__dot"), ring = $(".cursor__ring"), label = $(".cursor__label");
    const dx = gsap.quickTo(dot, "x", { duration: 0.1 }), dy = gsap.quickTo(dot, "y", { duration: 0.1 });
    const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" }), ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
    gsap.set([dot, ring], { x: innerWidth / 2, y: innerHeight / 2 });
    addEventListener("pointermove", e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener("pointerover", e => {
      const zone = e.target.closest("[data-cursor-theme], [data-theme]");
      if (zone) cursor.dataset.on = zone.dataset.cursorTheme || zone.dataset.theme;
      const lab = e.target.closest("[data-cursor]");
      const link = e.target.closest("a, button, input, label");
      cursor.classList.toggle("is-label", !!lab);
      cursor.classList.toggle("is-link", !lab && !!link);
      if (lab) label.textContent = lab.dataset.cursor;
    });
    document.addEventListener("pointerleave", () => gsap.to(cursor, { opacity: 0 }));
    document.addEventListener("pointerenter", () => gsap.to(cursor, { opacity: 1 }));
  }

  /* ---------- Magnetic ---------- */
  if (fine && !reduce) {
    $$(".magnetic").forEach(el => {
      const inner = el.querySelector(".cta__btn-text, .roll");
      const strength = el.classList.contains("cta__btn") ? 0.45 : 0.3;
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        gsap.to(el, { x: x * strength, y: y * strength, duration: 0.6, ease: "power3.out" });
        if (inner) gsap.to(inner, { x: x * strength * 0.5, y: y * strength * 0.5, duration: 0.6, ease: "power3.out" });
      });
      el.addEventListener("pointerleave", () => {
        gsap.to([el, inner].filter(Boolean), { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ---------- Header: hide on scroll down, progress bar ---------- */
  const header = $(".header");
  const progress = $(".progress");
  const vel = { v: 0, dir: 1 };
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate(self) {
      vel.v = self.getVelocity(); vel.dir = self.direction;
      gsap.set(progress, { scaleX: self.progress });
      header.classList.toggle("is-top", self.scroll() < 40);
      if (!menuOpen) gsap.to(header, { yPercent: self.direction === 1 && self.scroll() > 200 ? -110 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    }
  });

  /* ---------- Mobile menu ---------- */
  let menuOpen = false;
  const menu = $(".menu"), menuBtn = $(".header__menu");
  const menuTl = gsap.timeline({ paused: true })
    .set(menu, { visibility: "visible" })
    .fromTo(menu, { clipPath: "inset(0% 0% 100% 0% round 0px 0px 120px 0px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 0.9, ease: M.ease })
    .from($$(".menu__links span"), { yPercent: 110, duration: 0.9, stagger: 0.07, ease: M.out }, "-=0.45")
    .from(".menu__foot", { opacity: 0, y: 20, duration: 0.6 }, "-=0.6");
  const toggleMenu = open => {
    menuOpen = open;
    menuBtn?.setAttribute("aria-expanded", open);
    menu?.setAttribute("aria-hidden", !open);
    setRoll($(".roll", menuBtn), open ? "Close" : "Menu");
    open ? (menuTl.timeScale(1).play(), lenis?.stop()) : (menuTl.timeScale(1.6).reverse(), lenis?.start());
  };
  menuBtn?.addEventListener("click", () => toggleMenu(!menuOpen));
  addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) toggleMenu(false); });

  /* ---------- Anchor links ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    e.preventDefault();
    if (menuOpen) toggleMenu(false);
    scrollTo(a.getAttribute("href"));
  });
  $$(".js-top").forEach(b => b.addEventListener("click", () => scrollTo(0)));

  /* ---------- Copy email + toast ---------- */
  const toast = $(".toast");
  const showToast = msg => { toast.textContent = msg; toast.classList.add("is-on"); clearTimeout(showToast.t); showToast.t = setTimeout(() => toast.classList.remove("is-on"), 2000); };
  $$(".js-copy").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); showToast("Email copied ✓"); }
    catch (e) { location.href = "mailto:" + b.dataset.copy; }
  }));

  /* ---------- Page transitions ---------- */
  const panel = $(".transition"), panelTitle = $(".transition__title");
  const COVER = "inset(0% 0% 0% 0% round 0px 0px 0px 0px)";
  const BELOW = "inset(100% 0% 0% 0% round 120px 120px 0px 0px)";
  const ABOVE = "inset(0% 0% 100% 0% round 0px 0px 0px 120px)";
  const isInternal = a => a && a.href && a.origin === location.origin && !a.getAttribute("href").startsWith("#") && a.target !== "_blank" && /\.html/.test(a.getAttribute("href")) && !a.hasAttribute("download");

  function leave(url, title) {
    store.set("iam-enter", "wipe");
    panelTitle.textContent = title || "";
    if (reduce) { location.href = url; return; }
    lenis?.stop();
    gsap.timeline({ onComplete: () => (location.href = url) })
      .fromTo(panel, { clipPath: BELOW }, { clipPath: COVER, duration: M.transition, ease: M.ease })
      .fromTo(panelTitle, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: M.out }, "-=0.35");
  }

  function leaveWithArt(item, url) {
    const art = $(".w-art", item);
    const r = art.getBoundingClientRect();
    const clone = art.cloneNode(true);
    Object.assign(clone.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", zIndex: 810, margin: 0 });
    body.appendChild(clone);
    store.set("iam-enter", "art");
    lenis?.stop();
    gsap.to(clone, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 1, ease: M.ease, onComplete: () => (location.href = url) });
  }

  document.addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!isInternal(a) || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (menuOpen) toggleMenu(false);
    const inGrid = a.classList.contains("work__item") && a.closest(".is-grid");
    if (inGrid && !reduce) leaveWithArt(a, a.href);
    else leave(a.href, a.dataset.title || a.textContent.trim());
  });

  addEventListener("hashchange", () => { if (body.dataset.page === "project") location.reload(); });
  addEventListener("pageshow", e => { if (e.persisted) { gsap.set(panel, { clipPath: BELOW }); lenis?.start(); } });

  /* ---------- Preloader ---------- */
  function preloader() {
    return new Promise(resolve => {
      const pl = $(".preloader");
      if (!pl) return resolve();
      if (reduce || store.get("iam-loaded") || store.get("iam-enter")) { pl.classList.add("is-done"); return resolve(); }
      store.set("iam-loaded", "1");
      lenis?.stop();
      const count = { v: 0 }, countEl = $(".js-count");
      const tl = gsap.timeline({ onComplete: () => { pl.classList.add("is-done"); lenis?.start(); } });
      tl.set(pl, { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)" })
        .to(count, { v: 100, duration: 2.1, ease: "power2.inOut", onUpdate: () => (countEl.textContent = String(Math.round(count.v)).padStart(3, "0")) }, 0)
        .from(".pl-i", { y: -260, rotation: -12, opacity: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "bounce.out" }, 0.15)
        .from(".pl-a", { scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 0.9, ease: "back.out(1.7)" }, 0.55)
        .from(".pl-m", { x: 260, opacity: 0, duration: 0.9, ease: M.out }, 0.8)
        .from(".pl-mk", { opacity: 0, y: 24, duration: 0.7, ease: M.out }, 1.35)
        .to(pl, { clipPath: "inset(0% 0% 100% 0% round 0px 0px 0px 160px)", duration: 1, ease: M.ease }, 2.35)
        .call(resolve, null, 2.55);
    });
  }

  /* ---------- Entry (after preloader / transition) ---------- */
  function enter() {
    const mode = store.get("iam-enter");
    store.del("iam-enter");
    if (mode === "wipe" && !reduce) {
      gsap.set(panel, { clipPath: COVER });
      gsap.to(panel, { clipPath: ABOVE, duration: M.transition, ease: M.ease, delay: 0.1 });
    }
    if (mode === "art" && !reduce) {
      const cover = $(".js-cs-cover");
      if (cover) {
        const r = cover.getBoundingClientRect();
        const ghost = cover.cloneNode(true);
        ghost.style.clipPath = "none";
        ScrollTrigger.getAll().forEach(st => st.trigger === cover && st.kill());
        gsap.set(cover, { clipPath: "none" });
        Object.assign(ghost.style, { position: "fixed", left: 0, top: 0, width: innerWidth + "px", height: innerHeight + "px", zIndex: 810, margin: 0, borderRadius: 0 });
        body.appendChild(ghost);
        gsap.set(cover, { opacity: 0 });
        gsap.to(ghost, { left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: getComputedStyle(cover).borderRadius, duration: 1.1, ease: M.ease, delay: 0.15,
          onComplete: () => { gsap.set(cover, { opacity: 1 }); ghost.remove(); } });
      }
    }
  }

  /* ---------- Scroll-based animation ---------- */
  function heroIntro() {
    const title = $(".hero__title, .js-cs-title");
    if (!title) return;
    gsap.set(".hero, .cs-hero", { visibility: "visible" });
    if (reduce) return;
    const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "line-mask-inner" });
    const tl = gsap.timeline();
    tl.from(split.lines, { yPercent: 110, duration: M.reveal, stagger: M.stagger, ease: M.out })
      .from(".hero__eyebrow, .js-cs-cat", { opacity: 0, y: 16, duration: 0.8 }, 0.2)
      .from(".hero__services li, .js-cs-summary", { opacity: 0, y: 16, duration: 0.8, stagger: 0.06 }, 0.45)
      .from(".hero__media, .js-cs-meta > div", { y: 80, opacity: 0, duration: 1.2, stagger: 0.06, ease: M.out }, 0.3)
      .from(".scroll-hint", { opacity: 0, duration: 1 }, 0.8)
      .from(".hero__sun-disc", { scale: 0, rotation: -120, duration: 1.4, ease: "back.out(1.4)" }, 0.1)
      .from(".hero__sun-play", { scale: 0, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 0.8);
    heroSun();
  }

  /* Hero sun: slow float, mouse follow, scroll parallax */
  function heroSun() {
    const sun = $(".hero__sun");
    if (!sun || reduce) return;
    gsap.to(".hero__sun-disc", { y: -14, rotation: 6, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(sun, { yPercent: 28, rotation: 25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    if (fine) {
      const sx = gsap.quickTo(sun, "x", { duration: 1.2, ease: "power3" });
      $(".hero").addEventListener("pointermove", e => sx((e.clientX / innerWidth - 0.5) * -40));
    }
  }

  function scrollAnimations() {
    if (reduce) { gsap.set(".manifesto__text", { clearProps: "all" }); return; }

    // Section colour flip
    $$("main > section[data-theme]").forEach(sec => {
      ScrollTrigger.create({
        trigger: sec, start: "top 40px", end: "bottom 40px",
        onToggle: s => s.isActive && body.setAttribute("data-theme", sec.dataset.theme)
      });
    });

    // Heading reveals
    $$(".js-split").forEach(h => {
      const s = SplitText.create(h, { type: "lines", mask: "lines" });
      gsap.from(s.lines, { yPercent: 110, duration: M.reveal, stagger: M.stagger, ease: M.out, scrollTrigger: { trigger: h, start: "top 85%" } });
    });

    // Small fade-ups
    $$(".section-head .label, .col-label, .services__intro, .services__aside > .label, .manifesto__cta, .cs-block, .cta__inner > .label").forEach(el =>
      gsap.from(el, { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

    // Hero media grows to full-bleed
    const media = $(".hero__media");
    if (media) {
      gsap.fromTo(media,
        { scale: 0.8, borderRadius: "14px 120px 14px 14px" },
        { scale: 1, borderRadius: "0px 0px 0px 0px", ease: "none", scrollTrigger: { trigger: ".hero__media-wrap", start: "top 90%", end: "top top", scrub: true } });
      gsap.to(".reel", { yPercent: 15, ease: "none", scrollTrigger: { trigger: media, start: "top top", end: "bottom top", scrub: true } });
    }

    // Manifesto word fill
    const fill = $(".js-fill");
    if (fill) {
      const s = SplitText.create(fill, { type: "words", wordsClass: "word" });
      gsap.to(s.words, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: fill, start: "top 80%", end: "bottom 50%", scrub: true } });
    }

    // Work list rows + lines
    $$(".work__item").forEach(item => {
      gsap.to($(".work__line", item), { scaleX: 1, duration: 1.2, ease: M.ease, scrollTrigger: { trigger: item, start: "top 92%" } });
      gsap.from($(".work__row", item), { yPercent: 40, opacity: 0, duration: 1, ease: M.out, scrollTrigger: { trigger: item, start: "top 92%" } });
    });

    // Image parallax (grid cards & case study)
    $$(".w-art").forEach(art => {
      const inner = $(".w-art__inner", art);
      if (inner) gsap.fromTo(inner, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: art, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$(".cs-images .w-art, .js-cs-cover").forEach(art =>
      gsap.fromTo(art, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: M.out, scrollTrigger: { trigger: art, start: "top 88%" } }));

    // Services stacking cards
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const cards = $$(".service");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, { scale: 0.92, filter: "brightness(0.7)", ease: "none", scrollTrigger: { trigger: next, start: "top 70%", end: "top 160px", scrub: true } });
      });
    });

    // Counters
    $$(".js-counter").forEach(el => {
      const to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0, o = { v: 0 };
      gsap.to(o, { v: to, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => (el.textContent = o.v.toFixed(dec)) });
    });
    $$(".stat").forEach((s, i) => gsap.from(s, { opacity: 0, y: 40, duration: 1, delay: i * 0.08, ease: M.out, scrollTrigger: { trigger: s, start: "top 90%" } }));

    // Clients
    gsap.from(".clients__grid li", { opacity: 0, y: 30, duration: 0.8, stagger: 0.05, ease: M.out, scrollTrigger: { trigger: ".clients__grid", start: "top 85%" } });

    // CTA headline
    const cta = $(".cta__title");
    if (cta) gsap.fromTo(cta, { scale: 0.82, letterSpacing: "0.02em", transformOrigin: "0% 50%" }, { scale: 1, letterSpacing: "-0.035em", ease: "none", scrollTrigger: { trigger: ".cta", start: "top 90%", end: "center center", scrub: true } });

    // Case-study "next" bar
    const nb = $(".cs-next__bar i");
    if (nb) gsap.to(nb, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".cs-next", start: "top 80%", end: "bottom bottom", scrub: true } });

    // Footer reveal (curtain)
    if (footer && getComputedStyle(footer).position === "fixed") {
      const fStart = () => ScrollTrigger.maxScroll(window) - footer.offsetHeight;
      gsap.fromTo(".footer__inner", { yPercent: -25 }, { yPercent: 0, ease: "none", scrollTrigger: { start: fStart, end: "max", scrub: true, invalidateOnRefresh: true } });
      gsap.from(".f-col", { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: M.out, scrollTrigger: { start: () => fStart() + footer.offsetHeight * 0.3, invalidateOnRefresh: true } });
    } else if (footer) {
      gsap.from(".f-col", { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: M.out, scrollTrigger: { trigger: ".footer", start: "top 90%" } });
    }
  }

  /* ---------- Marquee (scroll-velocity driven) ---------- */
  function marquee() {
    const rows = $$(".js-marquee");
    if (!rows.length) return;
    const tweens = rows.map(row => {
      const track = $(".marquee__track", row);
      const copies = Math.max(1, Math.ceil(innerWidth / track.offsetWidth));
      for (let i = 0; i < copies * 2 - 1; i++) row.appendChild(track.cloneNode(true));
      $$(".marquee__track", row).slice(1).forEach(t => t.setAttribute("aria-hidden", "true"));
      const dir = +row.dataset.dir;
      if (reduce) return null;
      return gsap.fromTo(row, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: 28, ease: "none", repeat: -1 });
    }).filter(Boolean);
    if (reduce) return;
    const skew = gsap.quickTo(rows, "skewX", { duration: 0.6, ease: "power3" });
    gsap.ticker.add(() => {
      vel.v *= 0.92;
      const ts = vel.dir * (1 + Math.min(Math.abs(vel.v) / 220, 8));
      tweens.forEach(t => t.timeScale(gsap.utils.interpolate(t.timeScale(), ts, 0.1)));
      skew(gsap.utils.clamp(-4, 4, vel.v / -400));
    });
  }

  /* ---------- Work: list/grid toggle + cursor preview ---------- */
  function work() {
    const wrap = $(".js-work");
    if (!wrap) return;

    $$(".work__toggle button").forEach(btn => btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      if (wrap.classList.contains("is-" + view)) return;
      $$(".work__toggle button").forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", b === btn); });
      const state = Flip.getState($$(".work__item, .work__name, .w-art", wrap));
      wrap.classList.toggle("is-list", view === "list");
      wrap.classList.toggle("is-grid", view === "grid");
      if (fine && !reduce) hidePreview();
      if (reduce) return ScrollTrigger.refresh();
      Flip.from(state, {
        duration: 1, ease: M.ease, nested: true, stagger: 0.03, absolute: false,
        onEnter: els => gsap.fromTo(els, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1, stagger: 0.05, ease: M.out }),
        onComplete: () => ScrollTrigger.refresh()
      });
    }));

    // Floating preview (list view, desktop only)
    const preview = $(".work__preview"), pin = $(".work__preview-inner");
    if (!preview || !fine || reduce) return;
    const px = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
    const py = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
    const pr = gsap.quickTo(preview, "rotation", { duration: 0.8, ease: "power3" });
    let lastX = 0, current = -1, shown = false;
    function hidePreview() { shown = false; current = -1; gsap.to(preview, { clipPath: "inset(50% 50% 50% 50%)", duration: 0.5, ease: M.ease }); }

    wrap.addEventListener("pointermove", e => {
      if (!wrap.classList.contains("is-list")) return;
      const w = preview.offsetWidth, h = preview.offsetHeight;
      px(e.clientX + 40); py(e.clientY - h / 2);
      pr(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.5));
      lastX = e.clientX;
      const item = e.target.closest(".work__item");
      if (!item) return;
      const i = +item.dataset.i;
      if (i === current) return;
      current = i;
      const art = $(".w-art", item).cloneNode(true);
      pin.appendChild(art);
      gsap.fromTo(art, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: M.ease,
        onComplete: () => { while (pin.children.length > 1) pin.firstElementChild.remove(); } });
      gsap.fromTo($(".w-art__inner", art), { scale: 1.3 }, { scale: 1, duration: 1, ease: M.out });
      if (!shown) {
        shown = true;
        gsap.set(preview, { x: e.clientX + 40, y: e.clientY - h / 2 });
        gsap.to(preview, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: M.ease });
      }
    });
    wrap.addEventListener("pointerleave", hidePreview);
  }

  /* ---------- Testimonials: draggable with inertia ---------- */
  function testimonials() {
    const vp = $(".t-viewport"), track = $(".t-track");
    if (!vp || !track) return;
    const bar = $(".t-progress i"), idx = $(".js-t-index");
    const n = track.children.length;
    const bounds = () => {
      const pad = parseFloat(getComputedStyle(vp).paddingLeft);
      return { minX: Math.min(0, vp.clientWidth - pad * 2 - track.scrollWidth), maxX: 0 };
    };
    const update = function () {
      const b = bounds(), p = b.minX ? gsap.getProperty(track, "x") / b.minX : 0;
      gsap.set(bar, { scaleX: 0.2 + 0.8 * p });
      idx.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, "0");
    };
    const [d] = Draggable.create(track, {
      type: "x", bounds: bounds(), inertia: true, edgeResistance: 0.85, dragResistance: 0.05,
      snap: v => { const step = track.children[0].offsetWidth + 24; return Math.round(v / step) * step; },
      onDrag: update, onThrowUpdate: update, onPress() { gsap.to(track.children, { scale: 0.97, duration: 0.4 }); },
      onRelease() { gsap.to(track.children, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" }); }
    });
    addEventListener("resize", () => { d.applyBounds(bounds()); update(); sizeCurtain(); });
    if (!reduce) gsap.from(track.children, { x: 120, opacity: 0, duration: 1.2, stagger: 0.08, ease: M.out, scrollTrigger: { trigger: vp, start: "top 85%" } });
  }

  /* ---------- Boot ---------- */
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => {
    marquee();
    work();
    testimonials();
    scrollAnimations();
    sizeCurtain();
    return preloader();
  }).then(() => {
    enter();
    heroIntro();
    ScrollTrigger.refresh();
  });
})();
