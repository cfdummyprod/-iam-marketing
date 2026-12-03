/* =========================================================
   I am Marketing — Coming soon page
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Settings: edit these ---------- */
  const CONFIG = {
    // Launch date for the countdown, e.g. "2027-01-15T10:00:00+05:30".
    // Leave empty ("") to hide the countdown.
    launch: "",
    // Where the notify form sends emails. Paste a form endpoint from a
    // service such as Formspree, Getform or Basin. Leave empty to only show
    // the thank-you message (no email is stored).
    formEndpoint: ""
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Clock (Mumbai) ---------- */
  const tick = () => {
    const t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
    $$(".js-time").forEach(el => (el.textContent = t));
  };
  tick(); setInterval(tick, 30000);

  /* ---------- Countdown ---------- */
  const count = $(".count");
  const launch = CONFIG.launch ? new Date(CONFIG.launch) : null;
  if (count && launch && !isNaN(launch)) {
    count.hidden = false;
    const pad = n => String(n).padStart(2, "0");
    const draw = () => {
      let s = Math.max(0, Math.floor((launch - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400;
      const h = Math.floor(s / 3600); s %= 3600;
      const m = Math.floor(s / 60); s %= 60;
      $(".js-d").textContent = pad(d); $(".js-h").textContent = pad(h);
      $(".js-m").textContent = pad(m); $(".js-s").textContent = pad(s);
    };
    draw(); setInterval(draw, 1000);
  }

  /* ---------- Notify form ---------- */
  const form = $(".notify");
  if (form) {
    const msg = $(".notify__msg", form);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const email = $("input", form).value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.textContent = "Please enter a valid email address.";
        msg.classList.add("is-error");
        return;
      }
      msg.classList.remove("is-error");
      if (CONFIG.formEndpoint) {
        try {
          const res = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
          if (!res.ok) throw new Error(res.status);
        } catch (err) {
          msg.textContent = "That didn't go through. Please try again, or email us directly.";
          msg.classList.add("is-error");
          return;
        }
      }
      form.classList.add("is-sent");
      msg.textContent = "You're on the list. We'll email you on launch day.";
    });
  }

  /* ---------- Copy email ---------- */
  const toast = $(".toast");
  $$(".js-copy").forEach(b => b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      toast.textContent = "Email copied ✓"; toast.classList.add("is-on");
      setTimeout(() => toast.classList.remove("is-on"), 1800);
    } catch (e) { location.href = "mailto:" + b.dataset.copy; }
  }));

  /* ---------- Marquee: fill the row, then loop ---------- */
  const row = $(".marquee__row");
  if (row) {
    const track = $(".marquee__track", row);
    const copies = Math.max(1, Math.ceil(innerWidth / track.offsetWidth));
    for (let i = 0; i < copies * 2 - 1; i++) {
      const c = track.cloneNode(true); c.setAttribute("aria-hidden", "true"); row.appendChild(c);
    }
  }

  if (reduce || !window.gsap) return;

  /* ---------- Motion ---------- */
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".lg-i", { y: -220, rotation: -12, opacity: 0, transformOrigin: "50% 100%", duration: 1, ease: "bounce.out" }, 0.1)
    .from(".lg-a", { scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 0.9, ease: "back.out(1.7)" }, 0.35)
    .from(".lg-m", { x: 200, opacity: 0, duration: 0.9 }, 0.5)
    .from(".lg-mk", { opacity: 0, y: 20, duration: 0.6 }, 0.85)
    .from(".bar__right > *", { opacity: 0, y: -16, duration: 0.8, stagger: 0.08 }, 0.3)
    .from(".sun__disc", { scale: 0, rotation: -140, duration: 1.5, ease: "back.out(1.3)" }, 0.2)
    .from(".sun__play", { scale: 0, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 0.9)
    .from(".eyebrow", { y: 20, opacity: 0, duration: 0.8 }, 0.5)
    .from(".title .w > span", { yPercent: 115, duration: 1.2, stagger: 0.07 }, 0.55)
    .from(".lede, .notify, .count:not([hidden]), .chip", { y: 24, opacity: 0, duration: 0.9, stagger: 0.07 }, 1.0)
    .from(".bottom", { yPercent: 100, duration: 1, ease: "power4.out" }, 0.8);

  // Sun: slow float, ring spin, gentle mouse follow
  gsap.to(".sun__disc", { y: -16, rotation: 5, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(".sun__ring", { rotation: 360, duration: 60, ease: "none", repeat: -1 });
  if (fine) {
    const sx = gsap.quickTo(".sun", "x", { duration: 1.2, ease: "power3" });
    const sy = gsap.quickTo(".sun", "y", { duration: 1.2, ease: "power3" });
    addEventListener("pointermove", e => { sx((e.clientX / innerWidth - 0.5) * -50); sy((e.clientY / innerHeight - 0.5) * -30); });

    // Magnetic buttons
    $$(".magnetic").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.5, ease: "power3.out" });
      });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.4)" }));
    });
  }

  // Marquee loop
  if (row) gsap.to(row, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
})();
