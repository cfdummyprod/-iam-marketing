/* =========================================================
   I am Marketing — interaction & motion
   GSAP 3.13 (ScrollTrigger, SplitText, CustomEase) + Lenis.
   Rule: everything works without animation. Motion only enhances,
   and is switched off for prefers-reduced-motion.
   ========================================================= */
(() => {
  "use strict";

  const M = { ease: "iam", out: "expo.out", reveal: 1.1, stagger: 0.08, transition: 0.8, lenisLerp: 0.12 };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const body = document.body;
  const C = window.IAM_CONFIG || {};
  const P = window.IAM_PROJECTS || [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = matchMedia("(max-width: 900px)");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };

  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("iam", "0.76,0,0.24,1");

  /* =======================================================
     1. Content from config + content.js (runs first)
     ======================================================= */
  const ICONS = {
    instagram: ["Instagram", "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.5-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"],
    facebook: ["Facebook", "M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2c-.4-.1-1.6-.2-3-.2-3 0-4.6 1.7-4.6 4.6v1.9H6.5V12h2.9v10H13V12h3.2l.5-3.5H14Z"],
    x: ["X", "M17.8 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"],
    linkedin: ["LinkedIn", "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.1c.5-1 1.8-1.8 3.6-1.8 3.9 0 4.5 2.4 4.5 5.6v5.7h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5.1h-4.3v-11Z"],
    youtube: ["YouTube", "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-4.8.5-4.8s0-3.2-.5-4.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z"]
  };
  // A real profile URL has a path after the domain: platform home pages are never linked.
  const isProfile = u => /^https:\/\/[^/]+\/[^?#\s]+/.test(u || "");
  const waNumber = String(C.whatsapp || "").replace(/\D/g, "");
  const waURL = waNumber.length >= 10 ? `https://wa.me/${waNumber}?text=${encodeURIComponent(C.whatsappMessage || "")}` : "";

  function hydrate() {
    const email = C.email || "contact@iammarketing.in";
    $$(".js-mail").forEach(a => { a.href = "mailto:" + email; if (a.textContent.includes("@")) a.textContent = email; });
    $$(".js-copy").forEach(b => (b.dataset.copy = email));

    $$(".js-socials").forEach(box => {
      box.innerHTML = Object.entries(C.socials || {}).filter(([k, u]) => ICONS[k] && isProfile(u)).map(([k, u]) =>
        `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${ICONS[k][0]} (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${ICONS[k][1]}"/></svg></a>`).join("");
      if (!box.children.length) box.closest(".f-col, .menu__foot")?.querySelector(".f-head")?.remove();
    });

    $$(".js-wa").forEach(a => {
      if (!waURL) return a.remove();
      a.href = waURL; a.target = "_blank"; a.rel = "noopener"; a.hidden = false;
    });
    const mbWa = $(".js-mbar-wa");
    if (mbWa && waURL) {
      mbWa.href = waURL; mbWa.target = "_blank"; mbWa.rel = "noopener";
      mbWa.innerHTML = `<svg class="ico" aria-hidden="true"><use href="#i-wa"/></svg><span>WhatsApp</span>`;
    } else if (mbWa) mbWa.href = "mailto:" + email;

    // Showreel: only exists when a video URL is configured
    const reel = $(".showreel");
    if (reel) {
      if (!C.showreel || !C.showreel.video) reel.remove();
      else { reel.hidden = false; if (C.showreel.poster) $(".js-reel-poster").src = C.showreel.poster; }
    }
  }

  function renderWork() {
    const wrap = $(".js-work");
    if (!wrap) return;
    wrap.innerHTML = P.map(p => {
      const [n, l] = p.results[0];
      return `<a class="card" href="project.html#${esc(p.slug)}" data-title="${esc(p.name)}">
        <div class="card__media"><img src="${esc(p.cover)}" width="1600" height="1200" alt="" loading="lazy" decoding="async"><span class="card__view" aria-hidden="true">↗</span></div>
        <div class="card__meta label"><span>${esc(p.category)}</span><span>${esc(p.period || "")}</span></div>
        <h3 class="card__title">${esc(p.name)}</h3>
        <p class="card__result"><strong>${esc(n)}</strong>${esc(l)}</p>
        <span class="card__more label">View case study <span aria-hidden="true">→</span></span>
      </a>`;
    }).join("");
  }

  function renderProject() {
    if (body.dataset.page !== "project" || !P.length) return;
    const slug = location.hash.slice(1);
    const i = Math.max(0, P.findIndex(p => p.slug === slug));
    const p = P[i], next = P[(i + 1) % P.length];
    document.title = `${p.name} — Case study — I am Marketing`;
    $(".js-cs-cat").textContent = [p.category, p.period].filter(Boolean).join(" · ");
    $(".js-cs-title").textContent = p.name;
    $(".js-cs-summary").textContent = p.summary;
    $(".js-cs-meta").innerHTML = [["Client", p.name], ["Market", p.place], ["Period", p.period], ["Channels", (p.services || []).join(", ")]]
      .filter(([, v]) => v).map(([k, v]) => `<div><dt class="label">${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    const cover = $(".js-cs-cover");
    cover.src = p.cover; cover.alt = `${p.name}: case study cover`;
    $(".js-cs-brief-label").textContent = `(01) ${p.briefLabel || "The brief"}`;
    $(".js-cs-brief").textContent = p.brief;
    $(".js-cs-work").textContent = p.work;
    const steps = $(".js-cs-steps");
    steps.style.setProperty("--cols", (p.steps || []).length === 4 ? 2 : Math.max(1, (p.steps || []).length));
    steps.innerHTML = (p.steps || []).map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("");
    // Gallery: images in a row share one height (flex-grow = aspect ratio), nothing is cropped
    $(".js-cs-images").innerHTML = (p.gallery || []).map(row => `<div class="cs-row">${row.map(([src, w, h, cap]) =>
      `<figure style="--ar:${(w / h).toFixed(4)}"${w / h > 1.3 ? ' class="is-wide"' : ""}><img src="${esc(src)}" width="${w}" height="${h}" alt="${esc(p.name)}: ${esc(cap)}" loading="lazy" decoding="async"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>`).join("");
    const res = $(".js-cs-results");
    const n = p.results.length;
    res.style.setProperty("--n", n === 1 ? 1 : n % 3 === 0 ? 3 : Math.min(4, n));
    res.innerHTML = p.results.map(([n, l]) => `<div class="stat"><span class="display stat__n">${esc(n)}</span><span class="stat__l">${esc(l)}</span></div>`).join("");
    $(".js-cs-outcome").textContent = p.outcome || "";
    $(".js-cs-note").textContent = p.note || "";
    const nx = $(".js-cs-next");
    nx.href = `project.html#${next.slug}`;
    nx.dataset.title = next.name;
    $(".js-cs-next-name").textContent = next.name;
  }

  hydrate();
  renderWork();
  renderProject();

  /* =======================================================
     2. Core UI (works with or without motion)
     ======================================================= */
  const tick = () => {
    const t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
    $$(".js-time").forEach(el => (el.textContent = t + " IST"));
  };
  tick(); setInterval(tick, 30000);

  // Smooth scroll
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: M.lenisLerp });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const headerH = () => $(".header")?.offsetHeight || 0;
  const scrollTo = (target, immediate) => {
    const el = typeof target === "string" ? $(target) : null;
    if (typeof target === "string" && !el) return;
    if (lenis) return lenis.scrollTo(el || target, { offset: el ? -headerH() : 0, immediate, duration: 1.2, easing: t => 1 - Math.pow(1 - t, 4) });
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - headerH(), behavior: immediate || reduce ? "auto" : "smooth" });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  // Footer curtain (desktop only; static when it would not fit)
  const page = $(".page"), footer = $(".footer");
  const sizeCurtain = () => {
    if (!page || !footer) return;
    footer.classList.toggle("is-static", footer.offsetHeight > innerHeight * 0.9);
    page.style.marginBottom = getComputedStyle(footer).position === "fixed" ? footer.offsetHeight + "px" : "0px";
  };
  if (page && footer) new ResizeObserver(() => { sizeCurtain(); ScrollTrigger.refresh(); }).observe(footer);

  // Header: always visible; transparent only at the very top
  const header = $(".header"), progress = $(".progress");
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate(self) {
      gsap.set(progress, { scaleX: self.progress });
      header.classList.toggle("is-top", self.scroll() < 24);
    }
  });

  // Section colour follows what is under the header (not motion: always on)
  function themeFlip() {
    $$("main > section[data-theme], main > div[data-theme]").forEach(sec => {
      ScrollTrigger.create({
        trigger: sec, start: () => `top ${headerH() / 2}px`, end: () => `bottom ${headerH() / 2}px`,
        onToggle: s => s.isActive && body.setAttribute("data-theme", sec.dataset.theme)
      });
    });
    // Nav highlight
    $$(".nav-link").forEach(a => {
      const id = a.getAttribute("href").split("#")[1], sec = id && document.getElementById(id);
      if (!sec || body.dataset.page === "project") return;
      ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: s => a.classList.toggle("is-active", s.isActive) });
    });
    // Mobile bar steps aside while the contact form is on screen
    const mbar = $(".mbar"), contact = $("#contact");
    if (mbar && contact) ScrollTrigger.create({ trigger: contact, start: "top 85%", end: "bottom top", onToggle: s => mbar.classList.toggle("is-hidden", s.isActive) });
  }

  // Mobile menu
  let menuOpen = false;
  const menu = $(".menu"), burger = $(".header__burger");
  const menuTl = reduce ? null : gsap.timeline({ paused: true, onReverseComplete: () => (menu.hidden = true) })
    .fromTo(menu, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: M.ease })
    .from($$(".menu__links span"), { yPercent: 110, duration: 0.7, stagger: 0.05, ease: M.out }, "-=0.35")
    .from(".menu__foot", { opacity: 0, y: 16, duration: 0.5 }, "-=0.5");
  const toggleMenu = open => {
    if (open === menuOpen || !menu) return;
    menuOpen = open;
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    html.classList.toggle("menu-open", open);
    if (open) {
      menu.hidden = false;
      menuTl ? menuTl.timeScale(1).play() : null;
      lenis?.stop();
      $("a", menu)?.focus({ preventScroll: true });
    } else {
      menuTl ? menuTl.timeScale(1.8).reverse() : (menu.hidden = true);
      lenis?.start();
    }
  };
  burger?.addEventListener("click", () => toggleMenu(!menuOpen));
  addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) { toggleMenu(false); burger.focus(); } });
  mobile.addEventListener("change", e => { if (!e.matches) toggleMenu(false); });

  // In-page anchors
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    if (href.length < 2 || !$(href)) return;
    e.preventDefault();
    if (menuOpen) toggleMenu(false);
    scrollTo(href);
    if (href !== "#main") history.replaceState(null, "", href);
  });
  $$(".js-top").forEach(b => b.addEventListener("click", () => scrollTo(0)));

  // Copy email + toast
  const toast = $(".toast");
  const showToast = msg => { toast.textContent = msg; toast.classList.add("is-on"); clearTimeout(showToast.t); showToast.t = setTimeout(() => toast.classList.remove("is-on"), 2200); };
  $$(".js-copy").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); showToast("Email copied ✓"); }
    catch (e) { location.href = "mailto:" + b.dataset.copy; }
  }));

  /* ---------- Services: all four visible on desktop, accordion on mobile ---------- */
  function services() {
    const items = $$(".service");
    if (!items.length) return;
    const set = () => items.forEach((d, i) => {
      d.open = mobile.matches ? i === 0 : true;
      $("summary", d).tabIndex = mobile.matches ? 0 : -1;
    });
    items.forEach(d => $("summary", d).addEventListener("click", e => { if (!mobile.matches) e.preventDefault(); }));
    items.forEach(d => d.addEventListener("toggle", () => ScrollTrigger.refresh()));
    mobile.addEventListener("change", set);
    set();
    // Desktop: horizontal scroll with arrows and a progress bar
    const vp = $(".js-svc"), prev = $(".js-svc-prev"), next = $(".js-svc-next"), bar = $(".js-svc-bar");
    if (!vp || !prev) return;
    const step = () => items[1].offsetLeft - items[0].offsetLeft;
    const update = () => {
      const max = vp.scrollWidth - vp.clientWidth;
      prev.disabled = vp.scrollLeft <= 2;
      next.disabled = vp.scrollLeft >= max - 2;
      const w = vp.clientWidth / vp.scrollWidth;
      bar.style.setProperty("--w", `${w * 100}%`);
      bar.style.setProperty("--x", `${max > 0 ? (vp.scrollLeft / max) * (1 / w - 1) * 100 : 0}%`);
    };
    prev.addEventListener("click", () => vp.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
    next.addEventListener("click", () => vp.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
    vp.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  /* ---------- Testimonials: swipe (native), arrows, dots, keyboard ---------- */
  function testimonials() {
    const vp = $(".js-t-viewport");
    if (!vp) return;
    const cards = $$(".t-card", vp), dots = $(".js-t-dots"), prev = $(".js-t-prev"), next = $(".js-t-next");
    cards.forEach((c, i) => { c.setAttribute("role", "group"); c.setAttribute("aria-roledescription", "slide"); c.setAttribute("aria-label", `${i + 1} of ${cards.length}`); });
    dots.innerHTML = cards.map((_, i) => `<button class="t-dot" type="button" aria-label="Show testimonial ${i + 1}"></button>`).join("");
    const dotEls = $$(".t-dot", dots);
    const pad = () => cards[0].offsetLeft;
    let index = 0;
    const go = i => {
      index = Math.max(0, Math.min(cards.length - 1, i));
      vp.scrollTo({ left: cards[index].offsetLeft - pad(), behavior: reduce ? "auto" : "smooth" });
    };
    const sync = () => {
      const x = vp.scrollLeft, max = vp.scrollWidth - vp.clientWidth;
      let i = cards.reduce((best, c, k) => Math.abs(c.offsetLeft - pad() - x) < Math.abs(cards[best].offsetLeft - pad() - x) ? k : best, 0);
      if (x >= max - 4) i = cards.length - 1;
      index = i;
      dotEls.forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
      prev.disabled = x <= 4;
      next.disabled = x >= max - 4;
    };
    prev.addEventListener("click", () => go(index - 1));
    next.addEventListener("click", () => go(index + 1));
    dotEls.forEach((d, k) => d.addEventListener("click", () => go(k)));
    vp.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
    });
    let raf;
    vp.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
    addEventListener("resize", sync);
    sync();
  }

  /* ---------- Showreel modal ---------- */
  function showreel() {
    const btn = $(".js-reel-open"), dlg = $(".js-modal");
    if (!btn || !dlg || !C.showreel?.video) return;
    const frame = $(".js-modal-frame");
    const url = C.showreel.video;
    const embed = () => {
      const yt = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
      const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (yt) return `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0" title="Showreel" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      if (vm) return `<iframe src="https://player.vimeo.com/video/${vm[1]}?autoplay=1" title="Showreel" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
      return `<video src="${esc(url)}" controls autoplay playsinline></video>`;
    };
    btn.addEventListener("click", () => { frame.innerHTML = embed(); dlg.showModal(); lenis?.stop(); });
    $(".js-modal-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { frame.innerHTML = ""; lenis?.start(); btn.focus(); });
  }

  /* ---------- Contact form: validation + success ---------- */
  function contactForm() {
    const form = $(".js-form");
    if (!form) return;
    const done = $(".js-form-done"), status = $(".js-form-status"), submit = $(".form__submit", form), submitText = $(".js-submit-text", form);
    const email = C.email || "contact@iammarketing.in";
    const rules = {
      name: v => v.trim().length >= 2 || "Please tell us your name.",
      contact: v => {
        const t = v.trim(), digits = t.replace(/\D/g, "");
        if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) return true;
        if (/^\+?[\d\s()-]+$/.test(t) && digits.length >= 10 && digits.length <= 13) return true;
        return t ? "That doesn’t look like an email or a 10-digit phone number." : "Add an email or phone number so we can reply.";
      },
      budget: v => !!v || "Choose a budget range (or “Not sure yet”).",
      goal: v => v.trim().length >= 10 || "A sentence or two about your goal, please."
    };
    let tried = false;
    const check = el => {
      const rule = rules[el.name];
      if (!rule) return true;
      const r = rule(el.value), msg = r === true ? "" : r;
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      el.closest(".field").classList.toggle("is-error", !!msg);
      $("#" + el.name + "-err").textContent = msg;
      return !msg;
    };
    form.addEventListener("input", e => { if (tried || e.target.getAttribute("aria-invalid") === "true") check(e.target); });
    form.addEventListener("focusout", e => { if (e.target.value) check(e.target); });

    const finish = (name, viaMail) => {
      $(".js-done-title").textContent = `Thank you, ${name.split(" ")[0]}.`;
      $(".js-done-text").innerHTML = viaMail
        ? `Your email app should now be open with your message filled in. Just press send. Nothing opened? Write to <a href="mailto:${esc(email)}"><u>${esc(email)}</u></a>.`
        : "Your enquiry is with us. We reply within one working day.";
      form.hidden = true; done.hidden = false; done.focus();
      ScrollTrigger.refresh();
    };

    form.addEventListener("submit", async e => {
      e.preventDefault();
      tried = true; status.textContent = "";
      const fields = [...form.elements].filter(el => rules[el.name]);
      const bad = fields.filter(el => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      if (data.website) return; // bot trap
      delete data.website;

      if (C.formEndpoint) {
        submit.disabled = true; submitText.textContent = "Sending…";
        try {
          const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error(r.status);
          finish(data.name, false);
        } catch (err) {
          status.innerHTML = `Sorry, that didn’t send. Please email <a href="mailto:${esc(email)}"><u>${esc(email)}</u></a>.`;
        } finally { submit.disabled = false; submitText.textContent = "Send enquiry"; }
      } else {
        const lines = [`Name: ${data.name}`, `Company: ${data.company || "-"}`, `Email / phone: ${data.contact}`, `Monthly budget: ${data.budget}`, "", "Goal:", data.goal];
        location.href = `mailto:${email}?subject=${encodeURIComponent("New project enquiry from " + data.name)}&body=${encodeURIComponent(lines.join("\n"))}`;
        finish(data.name, true);
      }
    });
    $(".js-form-again").addEventListener("click", () => {
      form.reset(); tried = false;
      $$("[aria-invalid]", form).forEach(el => el.setAttribute("aria-invalid", "false"));
      $$(".field__err", form).forEach(el => (el.textContent = ""));
      $$(".is-error", form).forEach(el => el.classList.remove("is-error"));
      done.hidden = true; form.hidden = false; $("input", form).focus();
    });
  }

  /* =======================================================
     3. Page transitions + preloader
     ======================================================= */
  const panel = $(".transition"), panelTitle = $(".transition__title");
  const isInternalPage = a => a && a.href && a.origin === location.origin && a.target !== "_blank" && !a.hasAttribute("download")
    && /\.html/.test(a.getAttribute("href")) && !(a.pathname === location.pathname && a.hash && body.dataset.page !== "project");

  document.addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!isInternalPage(a) || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (menuOpen) toggleMenu(false);
    store.set("iam-enter", "wipe");
    if (reduce) { location.href = a.href; return; }
    panelTitle.textContent = a.dataset.title || "";
    lenis?.stop();
    gsap.timeline({ onComplete: () => (location.href = a.href) })
      .fromTo(panel, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: M.transition, ease: M.ease })
      .fromTo(panelTitle, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: M.out }, "-=0.3");
  });
  addEventListener("hashchange", () => { if (body.dataset.page === "project") location.reload(); });
  addEventListener("pageshow", e => { if (e.persisted) { gsap.set(panel, { clipPath: "inset(100% 0% 0% 0%)" }); html.classList.remove("is-entering"); lenis?.start(); } });

  function preloader() {
    return new Promise(resolve => {
      const pl = $(".preloader");
      if (!pl || html.classList.contains("no-preload")) { pl?.classList.add("is-done"); return resolve(); }
      store.set("iam-loaded", "1");
      lenis?.stop();
      const count = { v: 0 }, countEl = $(".js-count");
      gsap.timeline({ onComplete: () => { pl.classList.add("is-done"); lenis?.start(); } })
        .to(count, { v: 100, duration: 1.3, ease: "power2.inOut", onUpdate: () => (countEl.textContent = String(Math.round(count.v)).padStart(3, "0")) }, 0)
        .from(".pl-i", { y: -200, opacity: 0, duration: 0.7, ease: "bounce.out" }, 0.05)
        .from(".pl-a", { scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(1.7)" }, 0.3)
        .from(".pl-m", { x: 200, opacity: 0, duration: 0.7, ease: M.out }, 0.45)
        .from(".pl-mk", { opacity: 0, y: 16, duration: 0.5, ease: M.out }, 0.8)
        .to(pl, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: M.ease }, 1.45)
        .call(resolve, null, 1.6);
    });
  }

  function enter() {
    const mode = store.get("iam-enter");
    store.del("iam-enter");
    html.classList.remove("is-entering");
    if (mode && !reduce) {
      gsap.set(panel, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.to(panel, { clipPath: "inset(0% 0% 100% 0%)", duration: M.transition, ease: M.ease, delay: 0.05 });
    } else gsap.set(panel, { clipPath: "inset(100% 0% 0% 0%)" });
  }

  /* =======================================================
     4. Motion (skipped entirely for reduced motion)
     ======================================================= */
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const vel = { v: 0 };
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: self => (vel.v = self.getVelocity()) });

  function heroIntro() {
    gsap.set(".hero, .cs-hero", { visibility: "visible" });
    const title = $(".hero__title, .js-cs-title");
    const mark = $(".hero__title .serif");
    if (reduce) {
      // Gentle fades only: nothing moves
      // Resolve everything to elements first (a mixed element/selector array leaves some stuck at 0)
      const els = [title, ...$$(".hero__lede, .hero__ctas, .hero__sun, .js-cs-cat, .js-cs-summary, .cs-cover")].filter(Boolean);
      gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.08, clearProps: "opacity" });
      return;
    }
    const tl = gsap.timeline();
    if (title) {
      const split = SplitText.create(title, { type: "lines", mask: "lines" });
      tl.from(split.lines, { yPercent: 110, duration: M.reveal, stagger: M.stagger, ease: M.out }, 0);
    }
    if (mark) tl.fromTo(mark, { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: 0.9, ease: M.ease }, 0.75);
    tl.from(".js-cs-cat, .cs-back", { opacity: 0, y: 14, duration: 0.7 }, 0.15)
      .from(".hero__lede, .js-cs-summary", { opacity: 0, y: 18, duration: 0.8 }, 0.4)
      .from(".hero__ctas .btn, .js-cs-meta > div", { opacity: 0, y: 18, duration: 0.8, stagger: 0.07 }, 0.5)
      .from(".cs-cover", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: M.out }, 0.4)
      .from(".hero__sun-disc", { scale: 0, rotation: -120, duration: 1.3, ease: "back.out(1.3)" }, 0.35)
      .from(".hero__sun-mark", { scale: 0.4, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 0.9);
    const sun = $(".hero__sun");
    if (sun) {
      gsap.to(".hero__sun-disc", { y: -12, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(sun, { yPercent: 22, rotation: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      if (fine) {
        const sx = gsap.quickTo(sun, "x", { duration: 1.2, ease: "power3" });
        $(".hero").addEventListener("pointermove", e => sx((e.clientX / innerWidth - 0.5) * -36));
      }
    }
  }

  function scrollAnimations() {
    // Reduced motion: fades only. Otherwise: fades + movement.
    const Y = reduce ? 0 : 36;
    $$(".js-split").forEach(h => {
      if (reduce) return gsap.from(h, { opacity: 0, duration: 0.8, scrollTrigger: { trigger: h, start: "top 88%" } });
      const s = SplitText.create(h, { type: "lines", mask: "lines" });
      gsap.from(s.lines, { yPercent: 110, duration: M.reveal, stagger: M.stagger, ease: M.out, scrollTrigger: { trigger: h, start: "top 88%" } });
    });
    $$(".section-head__aside, .band, .about__copy, .contact__panel, .contact__lede, .contact__direct, .cs-block, .section-head .label, .section-head .link-arrow").forEach(el =>
      gsap.from(el, { opacity: 0, y: Y * 0.7, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } }));
    const batch = (sel, opts = {}) => ScrollTrigger.batch(sel, {
      start: "top 92%", once: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, y: Y }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: M.out, overwrite: "auto", ...opts })
    });
    batch(".card"); batch(".service"); batch(".step"); batch(".clients__grid li", { duration: 0.6, stagger: 0.04 }); batch(".stat"); batch(".t-card", { stagger: 0.07 });

    // Counters (real values stay in the HTML; this replays them once visible)
    $$(".js-counter").forEach(el => {
      const to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0;
      ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => {
        const o = { v: 0 };
        gsap.to(o, { v: to, duration: 1.8, ease: "power2.out", onUpdate: () => (el.textContent = o.v.toFixed(dec)), onComplete: () => (el.textContent = to.toFixed(dec)) });
      } });
    });
    if (reduce) return;

    // Yellow accent bars on the stats draw in
    $$(".stat").forEach((st, i) => gsap.fromTo(st, { "--bar-w": "0px" }, { "--bar-w": "48px", duration: 0.9, delay: (i % 4) * 0.1, ease: M.ease, scrollTrigger: { trigger: st, start: "top 90%" } }));

    // Image covers: wipe up and settle
    $$(".card__media, .cs-images img").forEach(m => {
      // clearProps hands the image back to CSS afterwards so the hover zoom works
      gsap.fromTo(m, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: M.out, clearProps: "clipPath", scrollTrigger: { trigger: m, start: "top 90%" } });
      const img = m.tagName === "IMG" ? null : $("img", m);
      if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: M.out, clearProps: "transform", scrollTrigger: { trigger: m, start: "top 90%" } });
    });

    // Step numbers rise, contact headline grows as it arrives
    $$(".step__n").forEach(n => gsap.from(n, { yPercent: 60, opacity: 0, duration: 1, ease: M.out, scrollTrigger: { trigger: n, start: "top 90%" } }));
    const ct = $(".contact__title");
    if (ct) gsap.fromTo(ct, { scale: 0.9, transformOrigin: "0% 50%" }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".contact", start: "top 90%", end: "top 30%", scrub: true } });

    // Footer curtain parallax
    if (footer && getComputedStyle(footer).position === "fixed") {
      gsap.fromTo(".footer__inner", { yPercent: -20 }, { yPercent: 0, ease: "none", scrollTrigger: { start: () => ScrollTrigger.maxScroll(window) - footer.offsetHeight, end: "max", scrub: true, invalidateOnRefresh: true } });
    }
  }

  // Marquee speeds up and leans with scroll velocity
  function marquee() {
    $$(".js-marquee").forEach(row => {
      const track = $(".marquee__track", row);
      const copies = Math.max(2, Math.ceil((innerWidth * 2) / track.offsetWidth));
      for (let i = 1; i < copies; i++) row.appendChild(track.cloneNode(true));
      if (reduce) return;
      const tw = gsap.to(row, { xPercent: -100 / copies, duration: 24, ease: "none", repeat: -1 });
      const skew = gsap.quickTo(row, "skewX", { duration: 0.5, ease: "power3" });
      gsap.ticker.add(() => {
        const v = vel.v; vel.v *= 0.9;
        tw.timeScale(gsap.utils.interpolate(tw.timeScale(), (v < 0 ? -1 : 1) * (1 + Math.min(Math.abs(v) / 250, 6)), 0.08));
        skew(gsap.utils.clamp(-6, 6, v / -350));
      });
    });
  }

  // Work cards: slight 3D tilt that follows the mouse
  function cardTilt() {
    if (reduce || !fine) return;
    $$(".card").forEach(card => {
      const media = $(".card__media", card);
      gsap.set(media, { transformPerspective: 900 });
      const rx = gsap.quickTo(media, "rotationX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(media, "rotationY", { duration: 0.6, ease: "power3" });
      card.addEventListener("pointermove", e => {
        const r = media.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx(((e.clientY - r.top) / r.height - 0.5) * -6);
      });
      card.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });
  }

  // Magnetic buttons (mouse only; the label moves with its button so nothing is covered)
  function magnetic() {
    if (reduce || !fine) return;
    $$(".btn--solid, .t-arrow, .socials a").forEach(el => {
      const k = el.classList.contains("t-arrow") || el.closest(".socials") ? 0.35 : 0.2;
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }), yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * k); yTo((e.clientY - r.top - r.height / 2) * k); });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" }));
    });
  }

  /* =======================================================
     Boot
     ======================================================= */
  services();
  testimonials();
  magnetic();
  cardTilt();
  showreel();
  contactForm();
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => {
    marquee();
    sizeCurtain();
    themeFlip();
    scrollAnimations();
    return preloader();
  }).then(() => {
    enter();
    heroIntro();
    ScrollTrigger.refresh();
    if (location.hash.length > 1 && body.dataset.page !== "project" && $(location.hash)) {
      requestAnimationFrame(() => scrollTo(location.hash, true));
    }
  });
})();
