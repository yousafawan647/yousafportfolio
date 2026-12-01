/* =========================================================
   Muhammad Yousaf — Portfolio
   Vanilla JavaScript · no dependencies

   ★ EDIT THIS BLOCK to add your real contact details
     and certificate information. Nothing else needs changing.
   ========================================================= */
const CONFIG = {
  // Your public email address, e.g. "name@example.com".
  // Leave as "" to show a placeholder (the main contact button falls back to GitHub).
  email: "",

  // Your full LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-profile".
  // Leave as "" to show a placeholder.
  linkedin: "",

  github: "https://github.com/yousafawan647",

  // Optional certificate details. Only fill in what you actually have.
  //   issuer    — name of the issuing organisation  (shown as text)
  //   date      — completion date, e.g. "March 2025" (shown as text)
  //   image     — path/URL of the certificate image (adds a "View" button)
  //   verifyUrl — official verification link        (adds a "Verify" button)
  // Anything left as "" is simply not displayed.
  certificates: {
    "mern-full-stack":    { issuer: "", date: "", image: "", verifyUrl: "" },
    "cpp-essentials":     { issuer: "", date: "", image: "", verifyUrl: "" },
    "freelancing":        { issuer: "", date: "", image: "", verifyUrl: "" },
    "modern-ai":          { issuer: "", date: "", image: "", verifyUrl: "" },
    "prompt-engineering": { issuer: "", date: "", image: "", verifyUrl: "" },
    "hardware-basics":    { issuer: "", date: "", image: "", verifyUrl: "" },
    "digital-awareness":  { issuer: "", date: "", image: "", verifyUrl: "" },
    "packet-tracer":      { issuer: "", date: "", image: "", verifyUrl: "" },
    "intro-networks":     { issuer: "", date: "", image: "", verifyUrl: "" },
    "intro-cybersecurity":{ issuer: "", date: "", image: "", verifyUrl: "" }
  }
};

(function () {
  "use strict";

  // Enables the scroll-reveal styles only when JavaScript is running,
  // so content is never hidden for visitors without JS.
  document.documentElement.classList.add("js");

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const header = $("#siteHeader");
  const nav = $("#primaryNav");
  const menuBtn = $("#menuBtn");

  /* ---------------------------------------------------------
     1. Footer year
     --------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     2. Contact details from CONFIG
     --------------------------------------------------------- */
  function markPending(el) {
    el.classList.add("is-pending");
    el.removeAttribute("href");
    el.removeAttribute("target");
    el.removeAttribute("rel");
    el.setAttribute("aria-disabled", "true");
    el.setAttribute("tabindex", "-1");
  }

  function applyContact() {
    const email = (CONFIG.email || "").trim();
    const linkedin = (CONFIG.linkedin || "").trim();
    const github = (CONFIG.github || "").trim();

    // Email
    $$('[data-contact="email"]').forEach((el) => {
      if (email) {
        el.href = "mailto:" + email;
      } else {
        markPending(el);
      }
    });
    $$('[data-contact-value="email"]').forEach((el) => {
      if (email) el.textContent = email;
    });

    // LinkedIn
    $$('[data-contact="linkedin"]').forEach((el) => {
      if (linkedin) {
        el.href = linkedin;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        markPending(el);
      }
    });
    $$('[data-contact-value="linkedin"]').forEach((el) => {
      if (linkedin) el.textContent = linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    });

    // GitHub
    $$('[data-contact="github"]').forEach((el) => {
      el.href = github;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    // Primary call-to-action: email if available, otherwise GitHub
    const primary = $("#primaryContact");
    const primaryLabel = $("#primaryContactLabel");
    const copyBtn = $("#copyEmail");
    if (primary && primaryLabel) {
      if (email) {
        primary.href = "mailto:" + email;
        primary.removeAttribute("target");
        primary.removeAttribute("rel");
        primaryLabel.textContent = "Email me";
        if (copyBtn) copyBtn.hidden = false;
      } else {
        primary.href = github;
        primary.target = "_blank";
        primary.rel = "noopener noreferrer";
        primaryLabel.textContent = "Message me on GitHub";
      }
    }
  }

  function initCopyEmail() {
    const btn = $("#copyEmail");
    const label = $("#copyEmailLabel");
    const status = $("#copyStatus");
    const email = (CONFIG.email || "").trim();
    if (!btn || !email) return;

    let timer;
    btn.addEventListener("click", async () => {
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          ok = true;
        }
      } catch (err) { /* fall through to legacy copy */ }

      if (!ok) {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
        ta.remove();
      }

      label.textContent = ok ? "Copied!" : "Copy failed";
      if (status) status.textContent = ok ? "Email address copied to clipboard." : "Could not copy the email address.";
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = "Copy email"; }, 2200);
    });
  }

  /* ---------------------------------------------------------
     3. Certificates (optional details from CONFIG)
     --------------------------------------------------------- */
  const certDialog = $("#certDialog");
  const certImg = $("#certDialogImg");
  const certTitle = $("#certDialogTitle");
  const certError = $("#certDialogError");

  function initCertificates() {
    $$(".cert-card[data-cert]").forEach((card) => {
      const info = CONFIG.certificates[card.dataset.cert];
      if (!info) return;

      const title = $("h4", card).textContent.trim();
      const meta = $(".cert-meta", card);
      const actions = $(".cert-actions", card);

      const bits = [info.issuer, info.date].map((v) => (v || "").trim()).filter(Boolean);
      if (bits.length && meta) meta.textContent = bits.join(" · ");

      if (info.image && info.image.trim() && actions) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cert-btn";
        btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-eye"/></svg>';
        btn.append("View certificate");
        btn.setAttribute("aria-label", "View certificate: " + title);
        btn.addEventListener("click", () => openCertificate(info.image.trim(), title));
        actions.appendChild(btn);
      }

      if (info.verifyUrl && info.verifyUrl.trim() && actions) {
        const a = document.createElement("a");
        a.className = "cert-btn";
        a.href = info.verifyUrl.trim();
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-external"/></svg>';
        a.append("Verify");
        a.setAttribute("aria-label", "Verify certificate: " + title + " (opens in a new tab)");
        actions.appendChild(a);
      }
    });
  }

  function openCertificate(src, title) {
    if (!certDialog) return;
    certTitle.textContent = title;
    certError.hidden = true;
    certImg.hidden = false;
    certImg.alt = "Certificate: " + title;
    certImg.onerror = () => { certImg.hidden = true; certError.hidden = false; };
    certImg.src = src;
    if (typeof certDialog.showModal === "function") certDialog.showModal();
    else certDialog.setAttribute("open", "");
  }

  function initCertDialog() {
    if (!certDialog) return;
    const close = () => {
      if (typeof certDialog.close === "function") certDialog.close();
      else certDialog.removeAttribute("open");
    };
    $("#certClose").addEventListener("click", close);
    // Click on the backdrop (outside the inner box) closes the dialog
    certDialog.addEventListener("click", (e) => { if (e.target === certDialog) close(); });
  }

  /* ---------------------------------------------------------
     4. Mobile menu
     --------------------------------------------------------- */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  const menuIsOpen = () => nav.classList.contains("is-open");
  const isMobileNav = () => window.matchMedia("(max-width: 960px)").matches;

  function initMenu() {
    menuBtn.addEventListener("click", () => setMenu(!menuIsOpen()));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuIsOpen()) {
        setMenu(false);
        menuBtn.focus();
      }
      // Keep keyboard focus inside the open mobile menu
      if (e.key === "Tab" && menuIsOpen() && isMobileNav()) {
        const focusable = $$("a[href], button:not([disabled])", header).filter((el) => el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    window.addEventListener("resize", () => { if (!isMobileNav() && menuIsOpen()) setMenu(false); });
  }

  /* ---------------------------------------------------------
     5. Smooth in-page navigation (with focus management)
     --------------------------------------------------------- */
  function goTo(hash) {
    const target = hash === "#" || hash === "#home" ? $("#home") : $(hash);
    if (!target) return false;
    target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", hash);
    // Move focus so keyboard / screen-reader users land in the right place
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    return true;
  }

  function initAnchors() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#" || link.classList.contains("is-pending")) {
        if (link.classList.contains("is-pending")) e.preventDefault();
        return;
      }
      if (!$(href)) return;
      e.preventDefault();
      if (menuIsOpen()) setMenu(false);
      goTo(href);
    });

    // Remove outline flash on programmatic focus of sections
    $$("section[id]").forEach((s) => s.addEventListener("blur", () => s.removeAttribute("tabindex")));
  }

  /* ---------------------------------------------------------
     6. Header state + back-to-top
     --------------------------------------------------------- */
  function initScrollUI() {
    const toTop = $("#backToTop");
    const footerTop = $("#footerTop");
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 12);
      toTop.classList.toggle("is-visible", y > 700);
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    const scrollTop = () => {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
      // Return focus to the top of the page for keyboard users
      const skip = $(".skip-link");
      if (skip) skip.focus({ preventScroll: true });
      if (skip) skip.blur();
    };
    toTop.addEventListener("click", scrollTop);
    footerTop.addEventListener("click", scrollTop);
  }

  /* ---------------------------------------------------------
     7. Active section highlighting (scroll-spy)
     --------------------------------------------------------- */
  function initScrollSpy() {
    const links = $$(".nav-link[data-spy]");
    const sections = $$("section[data-section]");
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const setActive = (key) => {
      links.forEach((l) => {
        const on = l.dataset.spy === key;
        l.classList.toggle("is-active", on);
        if (on) l.setAttribute("aria-current", "location");
        else l.removeAttribute("aria-current");
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.dataset.section);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    sections.forEach((s) => observer.observe(s));
    setActive("home");
  }

  /* ---------------------------------------------------------
     8. Reveal on scroll
     --------------------------------------------------------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    // Stagger siblings inside lists slightly
    $$(".services-list .service, .skill-group, .cert-group").forEach((el, i) => {
      el.style.transitionDelay = (i % 5) * 60 + "ms";
    });

    items.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------------
     9. Project mockup tilt (fine pointers only)
     --------------------------------------------------------- */
  function initTilt() {
    if (!finePointer.matches || reduceMotion.matches) return;
    $$(".project-link-cover").forEach((cover) => {
      const card = $(".tilt", cover);
      if (!card) return;
      const max = 5; // degrees

      cover.addEventListener("pointermove", (e) => {
        const r = cover.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (px * max * 2).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-py * max * 2).toFixed(2) + "deg");
      });
      cover.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  function init() {
    applyContact();
    initCopyEmail();
    initCertificates();
    initCertDialog();
    initMenu();
    initAnchors();
    initScrollUI();
    initScrollSpy();
    initReveal();
    initTilt();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
