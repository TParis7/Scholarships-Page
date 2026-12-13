(function() {
  /* ══════════════════════════════════════════════════════════════
     sch-combined.js v1.0.2 — Scholarships page injection.
     ----
     v1.0.1 (2026-04-24): Hero "Watch Winner Stories" button —
       added click handler that smooth-scrolls to #winners with an
       80px offset (fixed nav height). Native href="#winners" was
       landing the section top under the nav, making the click
       appear broken.
     v1.0.2 (2026-04-24): Fix v1.0.1 — the handler used
       getElementById('winners') which collided with a Webflow
       native "#winners" element left over at the top of the DOM
       (offsetTop 0), so the scroll went nowhere. Now scopes the
       target lookup to `#sch-root #winners` and uses
       getBoundingClientRect + pageYOffset for absolute Y.
     ----
     Mirrors Donate / Pulse Summit / Mentorship Guide pattern: hide
     Webflow native chrome (this page ships its own nav + footer
     inside #sch-root, then re-parents them to body-level), inject the
     full Scholarships HTML/CSS/JS into a scoped #sch-root.
     Source:   /Website Folder/Scholarship Page/scholarships-concept.html
     Target:   Webflow /scholarships page, id 69b02f65f0068e9fb16f0af0
     Form:     Preview stub — shows "Thank you!" banner on validated submit.
               Real Retool wiring TBD (Google Forms bridge or direct webhook).
     ══════════════════════════════════════════════════════════════ */

  if (document.getElementById('sch-root')) return;

  function cancelBodyAnimations() {
    if (document.body && document.body.getAnimations) {
      document.body.getAnimations().forEach(function(a) { a.cancel(); });
    }
    if (document.body) document.body.style.setProperty('opacity', '1', 'important');
  }
  cancelBodyAnimations();
  document.addEventListener('DOMContentLoaded', cancelBodyAnimations);
  window.addEventListener('load', cancelBodyAnimations);
  setTimeout(cancelBodyAnimations, 100);
  setTimeout(cancelBodyAnimations, 500);
  setTimeout(cancelBodyAnimations, 1500);

  (function ensureFonts() {
    if (document.querySelector('link[data-sch-fonts]')) return;
    var pc1 = document.createElement('link');
    pc1.rel = 'preconnect'; pc1.href = 'https://fonts.googleapis.com';
    pc1.setAttribute('data-sch-fonts', '1');
    document.head.appendChild(pc1);
    var pc2 = document.createElement('link');
    pc2.rel = 'preconnect'; pc2.href = 'https://fonts.gstatic.com';
    pc2.crossOrigin = 'anonymous';
    pc2.setAttribute('data-sch-fonts', '1');
    document.head.appendChild(pc2);
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap';
    l.setAttribute('data-sch-fonts', '1');
    document.head.appendChild(l);
  })();

  var style = document.createElement('style');
  style.setAttribute('data-sch-css', '1');
  style.textContent = "/* ─── Hide Webflow native chrome while Scholarships page is sch-active ─── */\nbody.sch-active { background: #fff; margin: 0; padding: 0; opacity: 1 !important; overflow-x: hidden; }\nbody.sch-active > .header-wrapper,\nbody.sch-active > .page-wrapper { display: none !important; }\nhtml.sch-active { scroll-behavior: smooth; }\n\n\n/* ======================================================================\n   Pulse of Perseverance — Scholarship Page (Concept)\n   Design language mirrors Homepage, For Students, For Mentors, Partner,\n   and Pulse Summit pages. All styles scoped under #sch-root so this file\n   can be dropped into Webflow via the same loader pattern used for\n   mg-combined.js / ps-combined.js.\n   ====================================================================== */\n:root { color-scheme: light; }\n\n#sch-root {\n  --sch-c: #D93A3A;            /* Brand crimson */\n  --sch-c-dark: #b82e2e;\n  --sch-c-deep: #801f1f;\n  --sch-maroon-1: #3a0c18;\n  --sch-maroon-2: #4a1020;\n  --sch-maroon-3: #2a0e16;\n  --sch-ink: #1a1a1a;\n  --sch-text: #2b2b2b;\n  --sch-mid: #555;\n  --sch-muted: #777;\n  --sch-light: #999;\n  --sch-line: #ececec;\n  --sch-line-soft: #f2f2f2;\n  --sch-bg: #fff;\n  --sch-bg-cream: #fbf7f4;\n  --sch-bg-soft: #faf7f6;\n  --sch-shadow-sm: 0 2px 8px rgba(20, 10, 15, 0.05);\n  --sch-shadow-md: 0 10px 28px rgba(20, 10, 15, 0.08);\n  --sch-shadow-lg: 0 22px 52px rgba(20, 10, 15, 0.14);\n  --sch-radius-sm: 10px;\n  --sch-radius-md: 14px;\n  --sch-radius-lg: 20px;\n  --sch-radius-pill: 100px;\n  --sch-header-h: 587px;        /* Apr 23 R7f: Bumped 550→587 to match FS's RENDERED hero height\n                                   (FS uses min-height: 550 but content naturally pushes it to 587\n                                   on /for-students). 587 locks concept to the same visual proportion\n                                   even though our hero copy is shorter than FS's. */\n  --sch-header-h-tab: 500px;\n  --sch-header-h-mob: 440px;\n  --sch-nav-h: 82px;\n  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n  color: #1a1a1a;                /* Matches FS #fm-root base color */\n  line-height: 1.6;              /* Matches FS base line-height */\n  background: var(--sch-bg);\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\n/* Reset-ish for concept file (when injected into Webflow the body inherits its own reset) */\n#sch-root, #sch-root * {\n  box-sizing: border-box;\n}\n#sch-root a { color: inherit; text-decoration: none; }\n#sch-root img { max-width: 100%; display: block; }\n#sch-root button { font-family: inherit; }\n#sch-root h1, #sch-root h2, #sch-root h3, #sch-root h4 {\n  font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif;\n  color: var(--sch-ink);\n  margin: 0;\n  line-height: 1.15;\n  letter-spacing: -0.01em;\n}\n#sch-root p { margin: 0; line-height: 1.65; }\n\nbody { margin: 0; background: var(--sch-bg); }\n\n/* R8b (Apr 24, 2026): Webflow's base stylesheet applies `strong { color: #0e0e0e }` and\n   `label { text-transform: uppercase }` site-wide. On /scholarships these bleed into our\n   injected content — hero lede `<strong>` renders near-black on the dark maroon bg, and\n   the `.app-check` <label> (plus its <span> child) renders ALL CAPS. Forcing inherit on\n   strong and text-transform:none on the form check label blocks the bleed-through. */\n#sch-root strong { color: inherit; }\n#sch-root .app-check, #sch-root .app-check span { text-transform: none !important; letter-spacing: normal !important; }\n\n/* ============ NAV + MOBILE MENU + OVERLAY ============\n   Apr 23, 2026 (R7e): transplanted VERBATIM from JS Files - Live Pages/fs-combined.js\n   (lines 218-242, 267-270). Every selector, every token, every value matches what ships\n   on the live /for-students page. Scoped with #sch-root on rules that would otherwise\n   lose specificity to page-global resets (`#sch-root a { color: inherit }`,\n   `#sch-root img { max-width: 100% }`, etc.). Element class names updated to match FS\n   exactly: .pp-mob-menu (was .p3-hamburger), .pp-mob-overlay (was .p3-mobile-overlay),\n   .pp-mob-overlay-link / .pp-mob-overlay-cta on overlay children, #hamburger + #pp-mob-overlay\n   IDs so the FS JS selector pattern works. DO NOT refactor these rules toward a \"prettier\"\n   shape — any drift reintroduces the nav/overlay parity bugs R7b/R7c/R7d were chasing. */\n/* LIVE-PAGE OVERRIDES (not in fs-combined.js source, but applied at runtime on the live\n   FS page by Webflow's base stylesheet + other injected scripts; without these the\n   concept drifts 32px on desktop link x, 8px on CTA height, etc.):\n     - gap: 32px on .p3-nav               → links sit at x=841 (else x=873, flush to CTA)\n     - line-height: 30px on nav links+CTA → CTA h=50 (else h=42, inherited 1.6 too tight)\n     - line-height: 30px on nav links     → matches FS rendered 30px line-height\n   The body-inherited `line-height: 1.6` from the concept's #sch-root base is what forces\n   these explicit line-heights; FS's Webflow base uses 1.333 which happens to render 30px\n   on the nav at its size stack. */\n.p3-nav { position: fixed; top: 0; left: 0; right: 0; height: auto; padding: 16px 40px; display: flex; align-items: center; justify-content: space-between; gap: 32px; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; z-index: 1000; }\n.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }\n.p3-nav-logo { text-decoration: none; z-index: 10; display: flex; align-items: center; }\n.p3-nav-logo-img { height: 36px; max-height: 36px; display: block; }\n.p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }\n.p3-nav-links a { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; line-height: 30px; color: rgba(255,255,255,0.85); text-decoration: none; transition: color 0.2s; }\n/* Active page link: NOT bold, matches other links exactly */\n.p3-nav-links a.w--current, .p3-nav-links a.p3-nav-link.w--current { color: rgba(255,255,255,0.85) !important; font-weight: 500 !important; }\n.p3-nav.scrolled .p3-nav-links a.w--current { color: rgba(255,255,255,0.85) !important; font-weight: 500 !important; }\n.pp-home-desktop-hide { display: none; }\n.p3-nav-cta { background: #D93A3A; color: #fff !important; padding: 10px 24px; border-radius: 50px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 600; line-height: 30px; text-decoration: none; transition: background 0.2s, transform 0.2s; margin-left: 0; display: inline-flex; align-items: center; }\n.p3-nav-cta:hover { background: #b52f2f; transform: translateY(-1px); }\n\n/* ═══ MOBILE MENU ═══\n   LIVE-PAGE OVERRIDES: FS live hamb measures 40×34 (probe Apr 23), but fs-combined.js CSS\n   has no explicit width/height — the box gets size from Webflow container padding at runtime.\n   Here we size the box explicitly (width/height + justify/align center) to force the same\n   40×34 rendered footprint; without this the concept hamb measured 24×18 (just the bars). */\n.pp-mob-menu { display: none; flex-direction: column; justify-content: center; align-items: center; gap: 5px; cursor: pointer; width: 40px; height: 34px; z-index: 1001; }\n.pp-mob-menu span { width: 24px; height: 2.5px; background: #fff; border-radius: 2px; transition: all 0.3s; }\n.pp-mob-menu.open span:nth-child(1) { transform: rotate(45deg) translate(8px, 8px); }\n.pp-mob-menu.open span:nth-child(2) { opacity: 0; }\n.pp-mob-menu.open span:nth-child(3) { transform: rotate(-45deg) translate(7px, -7px); }\n.pp-mob-overlay { position: fixed; inset: 0; background-color: rgba(26, 10, 16, 0.97); z-index: 999; display: none; flex-direction: column; justify-content: center; align-items: center; gap: 28px; opacity: 0; transform: translateY(-100%); transition: opacity 0.3s, transform 0.3s; overflow-y: auto; }\n.pp-mob-overlay.open { display: flex !important; opacity: 1; transform: translateY(0); }\n/* LIVE-PAGE OVERRIDE: line-height 26.672px. FS live renders links at h=27 (lh 26.672)\n   because the Webflow base inherits ~1.333 line-height. The concept inherits 1.6 from\n   #sch-root's body reset, which would push lh to 32 and the whole overlay stack 30px\n   taller. Explicit 26.672 matches FS pixel-for-pixel. */\n.pp-mob-overlay-link, .pp-mob-overlay-cta { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.25rem; font-weight: 500; line-height: 26.672px; color: #fff; opacity: 0.85; text-decoration: none; transition: color 0.2s; }\n.pp-mob-overlay-link.w--current { opacity: 0.85 !important; font-weight: 500 !important; }\n.pp-mob-overlay-cta { opacity: 1; background: #D93A3A; color: #fff; padding: 12px 32px; border-radius: 100px; display: inline-block; text-align: center; margin-top: 8px; font-size: 1rem; font-weight: 600; }\n\n@media (max-width: 991px) {\n  .pp-mob-menu { display: flex; }\n  .p3-nav-links, .p3-nav-cta { display: none !important; }\n  .p3-nav { padding: 16px !important; height: 64px !important; gap: 0 !important; }\n  /* R8 (Apr 24): FS mobile logo renders img=116×36 (natural size) inside an anchor wrapper\n     that's only 30px tall — the image INTENTIONALLY overflows the anchor by 6px. My earlier\n     R7f fix wrongly constrained the img to 30px which made it visibly smaller than FS.\n     Correct: img stays 36px (its natural height), anchor gets height:30px so the nav box\n     height math still works. */\n  .p3-nav .p3-nav-logo-img { height: 36px !important; max-height: 36px !important; }\n  /* R8: display:block (not flex) on anchor so the 36px img sits at the anchor's top edge and\n     overflows DOWN 6px (matching FS where img y=17 + h=36 extends past the 30px anchor).\n     Previous flex+align-center centered the img vertically → img y=14 (3px too high). */\n  /* the shared nav block sets the anchor height; the old 30px !important override lived here */\n}\n\n/* ============================= HERO ============================= */\n.sch-hero {\n  position: relative;\n  min-height: var(--sch-header-h);\n  /* Matches FS exactly: .fm-hero { padding: 100px 0 40px; min-height:550px }.\n     Horizontal padding lives on .sch-hero-inner (like FS's .fm-container) so the\n     content sits where FS content sits at every viewport width. */\n  padding: 100px 0 40px;\n  background: linear-gradient(135deg, var(--sch-maroon-1) 0%, var(--sch-maroon-2) 40%, var(--sch-maroon-3) 100%);\n  color: #fff;\n  overflow: hidden;\n  display: flex;\n  align-items: flex-start;\n}\n.sch-hero::after {\n  /* Red radial glow over photo side — matches FS aesthetic; compensating for darker image */\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: radial-gradient(ellipse at 72% 50%, rgba(217,58,58,0.22) 0%, rgba(217,58,58,0.08) 35%, transparent 65%);\n  pointer-events: none;\n  z-index: 1;\n}\n.sch-hero-watermark {\n  /* FS geometry (right -5%, 55% wide, masked) — opacity bumped to 0.48 because the graduation\n     photo is significantly darker than the FS portrait; brightness filter lifts the highlights\n     so the image reads through the maroon gradient the way it does on FS. */\n  position: absolute;\n  right: -5%;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 55%;\n  height: 110%;\n  object-fit: cover;\n  opacity: 0.48;\n  -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%);\n  mask-image: linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%);\n  filter: grayscale(25%) brightness(1.1) contrast(1.02);\n  pointer-events: none;\n  z-index: 0;\n}\n.sch-hero-inner {\n  /* Matches FS .fm-container { max-width: 1180px; margin: 0 auto; padding: 0 24px }\n     — horizontal padding lives here, not on .sch-hero, so content sits exactly\n     where FS content sits at every viewport. */\n  position: relative;\n  z-index: 2;\n  max-width: 1180px;\n  margin: 0 auto;\n  width: 100%;\n  padding: 0 24px;\n}\n/* Matches FS .fm-hero-content { max-width: 560px } */\n.sch-hero-copy { max-width: 560px; }\n\n.section-tag {\n  /* Matches FS .fm-section-label: padding 4/12, bg rgba(.08), Satoshi→Inter fallback, 0.65rem / 600 / 0.08em / upper */\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 12px;\n  border-radius: var(--sch-radius-pill);\n  background: rgba(217, 58, 58, 0.08);\n  border: 1px solid rgba(217, 58, 58, 0.16);\n  color: var(--sch-c);\n  font-family: 'Plus Jakarta Sans', sans-serif;\n  font-size: 0.72rem;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  margin-bottom: 12px;\n}\n.section-tag.tag-light { /* retained for backwards compat — same pill as default now */ }\n\n#sch-root .sch-hero h1 {\n  /* Matches FS .fm-hero h1 AS RENDERED on the live page (fs-combined.js source says\n     1.15 but Webflow base rounds up to 1.2 → 50×1.2 = 60px line-height). Using 1.2\n     matches the live visual exactly (probe Apr 23). */\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-weight: 700;\n  font-size: clamp(2.1rem, 4.4vw, 3.125rem); /* 50px max */\n  color: #fff;\n  line-height: 1.2;\n  letter-spacing: -0.02em;\n  margin-bottom: 16px;\n  text-shadow: 0 2px 16px rgba(10,6,10,0.45);\n}\n#sch-root .sch-hero h1 .accent { color: var(--sch-c); }\n/* Responsive line-break helpers — mirror FS .fm-h1-br-dt / .fm-h1-br-mob.\n   Desktop breaks into 4 lines; mobile flattens dt-breaks into spaces and\n   inserts a single break before the second sentence. */\n.sch-h1-br-dt { display: inline; }\n.sch-h1-br-mob { display: none; }\n@media (max-width: 768px) {\n  .sch-h1-br-dt { display: none; }\n  .sch-h1-br-mob { display: inline; }\n}\n#sch-root .sch-hero .lede {\n  /* Matches FS .fm-hero p: 1rem / rgba(.65) / line-height 1.7 / mb 28px.\n     Must be prefixed with #sch-root to beat the #sch-root p { margin: 0 } reset (1,0,1 vs 0,2,0). */\n  font-size: 1rem;\n  color: rgba(255,255,255,0.65);\n  line-height: 1.7;\n  margin-bottom: 28px;\n  max-width: 560px;\n}\n.sch-hero-buttons {\n  /* Matches FS .fm-hero-buttons exactly: no margin-bottom.\n     The 32px gap between buttons and stats comes from .sch-hero-stats margin-top: 32px,\n     not from margin-bottom here — mirroring FS spacing model exactly. */\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 14px 28px;\n  border-radius: var(--sch-radius-pill);\n  font-family: 'Plus Jakarta Sans', sans-serif;\n  font-weight: 600;\n  font-size: 14px;\n  line-height: 1;\n  text-transform: none !important;\n  cursor: pointer;\n  transition: all .24s ease;\n  border: 2px solid transparent;\n  white-space: nowrap;\n}\n.btn-primary {\n  background: var(--sch-c);\n  color: #fff;\n  border-color: var(--sch-c);\n  box-shadow: 0 6px 18px rgba(217, 58, 58, 0.30);\n}\n.btn-primary:hover { background: var(--sch-c-dark); border-color: var(--sch-c-dark); transform: translateY(-1px); box-shadow: 0 10px 26px rgba(217, 58, 58, 0.38); }\n.btn-outline-white {\n  background: transparent;\n  color: #fff;\n  border: 2px solid rgba(255,255,255,0.32);\n}\n.btn-outline-white:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.6); }\n.btn-ghost {\n  background: transparent;\n  color: var(--sch-c);\n  border: 2px solid rgba(217,58,58,0.28);\n}\n.btn-ghost:hover { background: rgba(217,58,58,0.06); border-color: var(--sch-c); }\n.btn .arrow { transition: transform .24s; }\n.btn:hover .arrow { transform: translateX(3px); }\n\n.sch-hero-stats {\n  /* Matches FS .fm-hero-stats: gap 32, margin-top 32, padding-top 24, border-top rgba(.12) */\n  display: flex;\n  gap: 32px;\n  margin-top: 32px;\n  padding-top: 24px;\n  border-top: 1px solid rgba(255,255,255,0.12);\n  max-width: 560px;\n  flex-wrap: wrap;\n}\n/* Hero stat num/label — Apr 23, 2026 (R7f): transplanted VERBATIM from fs-combined.js\n   (lines 72-73). No line-height override on num (inherits 1.6 from body so stats block\n   is ~36px tall per row, matching FS's 35.84 rendered). No letter-spacing, no uppercase,\n   no font-weight on label (inherits 400 — FS labels render at weight 400 \"Registered Users\"\n   not 500 \"REGISTERED USERS\"). The prior concept overrides were adding ~14px of tightness\n   to the stats section which made the hero 37px shorter than FS. */\n.sch-hero-stat-num { font-family: 'Bricolage Grotesque', sans-serif; font-size: 1.4rem; font-weight: 700; color: #fff; }\n.sch-hero-stat-label { font-size: 0.72rem; color: rgba(255,255,255,0.5); margin-top: 2px; }\n\n@media (max-width: 960px) {\n  /* Matches FS middle-breakpoint treatment */\n  #sch-root .sch-hero-watermark { width: 70%; opacity: 0.4; }\n  #sch-root .sch-hero h1 { font-size: 2.4rem; }\n}\n@media (max-width: 768px) {\n  /* Apr 24 R8d: REVERTED R7f's forced 690px min-height back to `auto` (matches FS\n     exactly). Forcing 690 rendered the hero ~100px too tall on phones wider than 390\n     (Pixel 7, modern Androids, iPhone Pro Max) because FS lets the hero size to\n     content on mobile. At 412px width FS hero = 591 (content-driven), but forced\n     690 over-shoots by 99px. Let the content drive. */\n  .sch-hero { padding: 120px 0 48px; min-height: auto; }\n  .sch-hero-inner { padding: 0 28px; }\n  /* #sch-root prefix needed — otherwise #sch-root img { display: block } (1,0,1) beats us */\n  #sch-root .sch-hero-watermark { display: none !important; }\n  #sch-root .sch-hero h1 { font-size: 1.75rem; }\n  .sch-hero .lede { font-size: 1rem; max-width: 100%; }\n  .sch-hero-stats { gap: 20px; justify-content: center; margin-top: 28px; }\n  .sch-hero-copy { text-align: center; margin: 0 auto; max-width: 100%; }\n  /* Matches FS mobile stacked buttons */\n  .sch-hero-buttons { flex-direction: column; gap: 12px; justify-content: center; }\n  .sch-hero-buttons .btn { width: 100%; justify-content: center; padding: 14px 32px; font-size: 14px; }\n  .sch-hero-stat-num { font-size: 1.6rem; }\n}\n@media (max-width: 440px) {\n  #sch-root .sch-hero h1 { font-size: 1.75rem; }\n  .sch-hero-stat-num { font-size: 1.4rem; }\n}\n\n/* ========================= GENERIC SECTION SHELL ========================= */\n/* FS uses .fm-section { padding: 48px 0 }; matched here with horizontal padding preserved. */\n.sch-section {\n  padding: 48px 40px;\n}\n.sch-section.tight { padding: 36px 40px; }\n.sch-section.soft { background: var(--sch-bg-cream); }\n.sch-section.dark {\n  background: linear-gradient(135deg, var(--sch-maroon-1) 0%, var(--sch-maroon-2) 40%, var(--sch-maroon-3) 100%);\n  color: #fff;\n}\n.sch-container { max-width: 1180px; margin: 0 auto; }\n.sch-section-head {\n  text-align: center;\n  max-width: 760px;\n  margin: 0 auto 32px;\n}\n#sch-root .sch-section-head h2 {\n  /* FS .fm-section-heading: 2.4rem / 700 / mb 16px.\n     IMPORTANT: `#sch-root` prefix is required — otherwise the global reset\n     `#sch-root h2 { margin: 0 }` (1,0,1) beats `.sch-section-head h2` (0,2,1)\n     and the 16px gap between heading and subheader disappears. */\n  font-size: clamp(1.8rem, 3vw, 2.4rem);\n  font-weight: 600;\n  margin-bottom: 16px;\n  line-height: 1.15;\n}\n#sch-root .sch-section-head h2 .accent { color: var(--sch-c); }\n.sch-section-head .eyebrow { margin: 0 auto 12px; } /* FS label mb: 12px */\n#sch-root .sch-section-head p {\n  /* FS .fm-section-sub: 1.05rem / #555 / max-width 640 / line-height 1.7 / centered */\n  color: #555;\n  font-size: 1.05rem;\n  line-height: 1.7;\n  max-width: 640px;\n  margin-left: auto !important;\n  margin-right: auto !important;\n  text-align: center !important;\n}\n#sch-root .sch-section-head h2,\n#sch-root .sch-section-head .eyebrow { text-align: center; }\n#sch-root .sch-section.dark .sch-section-head h2 { color: #fff; }\n#sch-root .sch-section.dark .sch-section-head p { color: rgba(255,255,255,0.7); }\n#sch-root .sch-section.dark .section-tag { background: rgba(255,255,255,0.10); color: rgba(255,255,255,0.82); border-color: rgba(255,255,255,0.14); }\n\n@media (max-width: 768px) {\n  .sch-section { padding: 36px 20px; }\n  .sch-section.tight { padding: 28px 20px; }\n  .sch-section-head { margin-bottom: 24px; }\n  .sch-section-head h2 { font-size: clamp(1.5rem, 5.2vw, 1.9rem); }\n  #sch-root .sch-section-head p { font-size: 0.95rem; line-height: 1.6; }\n}\n@media (max-width: 480px) {\n  .sch-section { padding: 32px 16px; }\n  .sch-section.tight { padding: 24px 16px; }\n}\n\n/* ========================= HOW IT WORKS (3 steps) ========================= */\n.hiw-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n  position: relative;\n}\n.hiw-card {\n  background: #fff;\n  border: 1px solid var(--sch-line);\n  border-radius: var(--sch-radius-lg);\n  padding: 32px 28px 28px;\n  position: relative;\n  transition: border-color .25s, transform .25s, box-shadow .25s;\n  overflow: hidden;\n}\n.hiw-card:hover {\n  border-color: rgba(217,58,58,0.25);\n  transform: translateY(-4px);\n  box-shadow: var(--sch-shadow-md);\n}\n.hiw-step {\n  position: absolute;\n  top: 22px; right: 26px;\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 3.2rem;\n  font-weight: 700;\n  color: rgba(217, 58, 58, 0.08);\n  line-height: 1;\n}\n.hiw-icon {\n  width: 54px; height: 54px;\n  border-radius: 14px;\n  background: linear-gradient(135deg, rgba(217,58,58,0.12), rgba(217,58,58,0.04));\n  display: flex; align-items: center; justify-content: center;\n  color: var(--sch-c);\n  margin-bottom: 22px;\n}\n.hiw-icon svg { width: 26px; height: 26px; }\n.hiw-card h3 {\n  /* Harmonized with FS card heading tokens (Bricolage Grotesque, 700) */\n  font-size: 1.2rem;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.hiw-card p {\n  /* Harmonized with FS .fm-feature-text p (0.9rem / #555 / 1.6) */\n  color: #555;\n  font-size: 0.92rem;\n  line-height: 1.65;\n}\n@media (max-width: 900px) { .hiw-grid { grid-template-columns: 1fr; } }\n/* Mobile: center icon + text inside each How It Works card */\n@media (max-width: 768px) {\n  .hiw-card { text-align: center; padding: 28px 24px 24px; }\n  .hiw-icon { margin-left: auto; margin-right: auto; }\n  .hiw-step { top: 16px; right: 18px; font-size: 2.6rem; }\n}\n\n/* ========================= WHO CAN APPLY ========================= */\n.wca-wrap {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 40px;\n  align-items: start;\n}\n.wca-audience {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.wca-aud-card {\n  padding: 24px 22px;\n  border-radius: var(--sch-radius-md);\n  background: #fff;\n  border: 1px solid var(--sch-line);\n}\n.wca-aud-card h4 {\n  font-size: 1.04rem;\n  font-weight: 600;\n  margin-bottom: 8px;\n}\n.wca-aud-card p { font-size: 0.9rem; color: var(--sch-mid); }\n\n.wca-criteria {\n  background: #fff;\n  border: 1px solid var(--sch-line);\n  border-radius: var(--sch-radius-lg);\n  padding: 36px 36px 32px;\n}\n.wca-criteria h3 {\n  font-size: 1.18rem;\n  font-weight: 600;\n  margin-bottom: 6px;\n}\n.wca-criteria .sub {\n  font-size: 0.88rem;\n  color: var(--sch-muted);\n  margin-bottom: 20px;\n}\n.wca-crit-list { list-style: none; margin: 0; padding: 0; }\n.wca-crit-list li {\n  position: relative;\n  padding: 12px 0 12px 36px;\n  border-bottom: 1px solid var(--sch-line-soft);\n  font-size: 0.94rem;\n  color: var(--sch-text);\n  line-height: 1.55;\n}\n.wca-crit-list li:last-child { border-bottom: none; padding-bottom: 2px; }\n.wca-crit-list li::before {\n  content: counter(wca-c);\n  counter-increment: wca-c;\n  position: absolute;\n  left: 0; top: 10px;\n  width: 24px; height: 24px;\n  border-radius: 50%;\n  background: rgba(217,58,58,0.10);\n  color: var(--sch-c);\n  font-weight: 700;\n  font-size: 0.78rem;\n  font-family: 'Bricolage Grotesque', sans-serif;\n  display: flex; align-items: center; justify-content: center;\n}\n.wca-crit-list { counter-reset: wca-c; }\n.wca-crit-list li a { color: var(--sch-c); font-weight: 500; }\n.wca-crit-list li a:hover { text-decoration: underline; }\n.wca-deadline {\n  margin-top: 20px;\n  padding: 14px 18px;\n  background: linear-gradient(135deg, rgba(217,58,58,0.08), rgba(217,58,58,0.03));\n  border-left: 3px solid var(--sch-c);\n  border-radius: 0 10px 10px 0;\n  font-size: 0.92rem;\n  color: var(--sch-ink);\n}\n.wca-deadline strong { color: var(--sch-c); font-weight: 700; }\n\n@media (max-width: 900px) {\n  .wca-wrap { grid-template-columns: 1fr; gap: 28px; }\n  .wca-audience { grid-template-columns: 1fr 1fr; gap: 12px; }\n  .wca-aud-card { padding: 18px 16px; }\n  .wca-aud-card h4 { font-size: 0.98rem; }\n  .wca-aud-card p { font-size: 0.82rem; }\n  .wca-criteria { padding: 24px 22px 22px; }\n  .wca-criteria h3 { font-size: 1.08rem; }\n  .wca-crit-list li { padding: 10px 0 10px 32px; font-size: 0.88rem; }\n}\n@media (max-width: 480px) {\n  .wca-audience { grid-template-columns: 1fr; }\n}\n\n/* ========================= WINNER SPOTLIGHT (YouTube grid) ========================= */\n.spot-filters {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  justify-content: center;\n  margin-bottom: 36px;\n}\n.spot-chip {\n  padding: 8px 16px;\n  border-radius: var(--sch-radius-pill);\n  background: #fff;\n  border: 1px solid var(--sch-line);\n  color: var(--sch-mid);\n  font-size: 0.82rem;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  cursor: pointer;\n  transition: all .2s;\n  font-family: 'Plus Jakarta Sans', sans-serif;\n}\n.spot-chip:hover { border-color: var(--sch-c); color: var(--sch-c); }\n.spot-chip.active {\n  background: var(--sch-c);\n  border-color: var(--sch-c);\n  color: #fff;\n}\n\n.spot-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n.spot-card {\n  background: #fff;\n  border-radius: var(--sch-radius-md);\n  overflow: hidden;\n  border: 1px solid var(--sch-line);\n  transition: transform .25s, box-shadow .25s, border-color .25s;\n  display: flex;\n  flex-direction: column;\n}\n.spot-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--sch-shadow-md);\n  border-color: rgba(217,58,58,0.2);\n}\n.spot-thumb {\n  position: relative;\n  aspect-ratio: 16 / 9;\n  background: #1a0a12;\n  cursor: pointer;\n  overflow: hidden;\n}\n.spot-thumb img {\n  width: 100%; height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform .4s ease;\n}\n.spot-card:hover .spot-thumb img { transform: scale(1.05); }\n.spot-play {\n  position: absolute;\n  top: 50%; left: 50%;\n  transform: translate(-50%, -50%);\n  width: 56px; height: 56px;\n  border-radius: 50%;\n  background: rgba(217, 58, 58, 0.94);\n  color: #fff;\n  display: flex; align-items: center; justify-content: center;\n  box-shadow: 0 6px 22px rgba(0,0,0,0.4);\n  transition: transform .2s, background .2s;\n}\n.spot-card:hover .spot-play { transform: translate(-50%, -50%) scale(1.08); background: var(--sch-c); }\n.spot-play svg { width: 22px; height: 22px; margin-left: 3px; }\n.spot-meta {\n  padding: 16px 20px 18px;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.spot-date {\n  font-size: 0.72rem;\n  font-weight: 600;\n  color: var(--sch-c);\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n.spot-name {\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 1.08rem;\n  font-weight: 600;\n  color: var(--sch-ink);\n  letter-spacing: -0.005em;\n}\n.spot-school {\n  font-size: 0.84rem;\n  color: var(--sch-muted);\n  margin-top: auto;\n  padding-top: 6px;\n  line-height: 1.5;\n}\n.spot-embed-wrap {\n  position: absolute;\n  inset: 0;\n  background: #000;\n}\n.spot-embed-wrap iframe {\n  width: 100%; height: 100%;\n  border: 0;\n}\n\n/* Lightbox */\n.spot-lightbox {\n  position: fixed;\n  inset: 0;\n  z-index: 2000;\n  background: rgba(10, 5, 8, 0.92);\n  backdrop-filter: blur(8px);\n  display: none;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 20px;\n}\n.spot-lightbox.open { display: flex; }\n.spot-lightbox-inner {\n  width: 100%;\n  max-width: 1040px;\n  aspect-ratio: 16 / 9;\n  background: #000;\n  border-radius: 12px;\n  overflow: hidden;\n  position: relative;\n}\n.spot-lightbox-inner iframe { width: 100%; height: 100%; border: 0; }\n.spot-lightbox-close {\n  position: absolute;\n  top: -48px; right: 0;\n  background: none; border: none;\n  color: #fff;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 600;\n  display: flex; align-items: center; gap: 6px;\n  letter-spacing: 0.02em;\n  font-family: 'Plus Jakarta Sans', sans-serif;\n  opacity: 0.85;\n}\n.spot-lightbox-close:hover { opacity: 1; }\n\n@media (max-width: 900px) { .spot-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; } }\n/* Mobile \"All years\": hide the 9th card so we stay on a clean 2x4 (=8) grid */\n@media (max-width: 768px) {\n  .spot-grid.all-years .spot-card:nth-child(n+9) { display: none; }\n}\n@media (max-width: 600px) {\n  /* 2x2 on mobile so thumbnails stay readable without scrolling a tall single column */\n  .spot-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }\n  .spot-meta { padding: 12px 14px 14px; }\n  .spot-name { font-size: 0.98rem; }\n  .spot-school { font-size: 0.76rem; }\n  .spot-date { font-size: 0.66rem; }\n  .spot-play { width: 42px; height: 42px; }\n  .spot-play svg { width: 16px; height: 16px; margin-left: 2px; }\n}\n@media (max-width: 380px) {\n  .spot-grid { gap: 10px; }\n  .spot-meta { padding: 10px 12px 12px; }\n  .spot-name { font-size: 0.9rem; }\n}\n\n/* ========================= ALL PAST WINNERS ========================= */\n/* Soft watermark sits behind the content; section must clip + relative */\n.sch-section.soft#all-winners {\n  position: relative;\n  overflow: hidden;\n}\n.sch-section.soft#all-winners .sch-container { position: relative; z-index: 2; }\n.pastw-watermark {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  opacity: 0.18;\n  filter: saturate(0.85) contrast(1.04);\n  pointer-events: none;\n  z-index: 0;\n  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0.65) 100%);\n  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0.65) 100%);\n}\n\n.pastw-wrap {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  gap: 32px;\n  align-items: stretch; /* sidebar matches list height */\n}\n.pastw-side {\n  padding: 22px;\n  background: rgba(255,255,255,0.55);\n  border: 1px solid rgba(255,255,255,0.4);\n  border-radius: var(--sch-radius-md);\n  backdrop-filter: blur(10px) saturate(1.1);\n  -webkit-backdrop-filter: blur(10px) saturate(1.1);\n  display: flex;\n  flex-direction: column;\n  overflow-y: auto;\n  max-height: 100%;\n}\n.pastw-side .label {\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--sch-muted);\n  margin-bottom: 10px;\n}\n.pastw-year-btn {\n  display: block;\n  width: 100%;\n  text-align: left;\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: none;\n  border: none;\n  color: var(--sch-mid);\n  font-size: 0.95rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all .18s;\n  font-family: 'Plus Jakarta Sans', sans-serif;\n}\n.pastw-year-btn:hover { background: rgba(217,58,58,0.05); color: var(--sch-c); }\n.pastw-year-btn.active {\n  background: rgba(217,58,58,0.1);\n  color: var(--sch-c);\n  font-weight: 700;\n}\n.pastw-year-btn .count {\n  float: right;\n  font-size: 0.78rem;\n  color: var(--sch-light);\n  font-weight: 500;\n}\n.pastw-year-btn.active .count { color: var(--sch-c); }\n\n.pastw-list {\n  background: rgba(255,255,255,0.55);\n  border: 1px solid rgba(255,255,255,0.4);\n  border-radius: var(--sch-radius-md);\n  backdrop-filter: blur(10px) saturate(1.1);\n  -webkit-backdrop-filter: blur(10px) saturate(1.1);\n  overflow: hidden;\n}\n.pastw-row {\n  display: grid;\n  grid-template-columns: 116px 1fr auto;\n  gap: 20px;\n  align-items: center;\n  padding: 11px 22px;\n  border-bottom: 1px solid var(--sch-line-soft);\n  transition: background .18s;\n}\n.pastw-row:last-child { border-bottom: none; }\n.pastw-row:hover { background: rgba(255, 255, 255, 0.35); }\n.pastw-row .when {\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 0.86rem;\n  font-weight: 600;\n  color: var(--sch-muted);\n  letter-spacing: 0.01em;\n}\n.pastw-row .who h4 {\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 0.98rem;\n  font-weight: 600;\n  color: var(--sch-ink);\n  margin-bottom: 0;\n}\n\n/* Pagination for past winners */\n.pastw-pager {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 16px 22px;\n  border-top: 1px solid rgba(0,0,0,0.06);\n  background: rgba(250,247,246,0.7);\n  flex-wrap: wrap;\n}\n.pastw-pager-info {\n  font-size: 0.82rem;\n  color: var(--sch-muted);\n}\n.pastw-pager-info strong { color: var(--sch-ink); font-weight: 600; }\n.pastw-pager-ctrls {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.pastw-pg-btn {\n  min-width: 32px;\n  height: 32px;\n  padding: 0 10px;\n  border-radius: 8px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--sch-text);\n  font-family: 'Plus Jakarta Sans', sans-serif;\n  font-size: 0.85rem;\n  font-weight: 500;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: background .18s, border-color .18s, color .18s;\n}\n.pastw-pg-btn:hover:not([disabled]) {\n  background: rgba(217, 58, 58, 0.08);\n  color: var(--sch-c);\n}\n.pastw-pg-btn.active {\n  background: var(--sch-c);\n  color: #fff;\n  border-color: var(--sch-c);\n}\n.pastw-pg-btn[disabled] {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.pastw-pg-ellipsis {\n  padding: 0 6px;\n  color: var(--sch-light);\n  font-size: 0.85rem;\n}\n.pastw-row a.watch {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--sch-c);\n  font-size: 0.82rem;\n  font-weight: 600;\n  padding: 6px 12px;\n  border-radius: var(--sch-radius-pill);\n  border: 1px solid rgba(217,58,58,0.22);\n  transition: all .2s;\n  white-space: nowrap;\n}\n.pastw-row a.watch:hover {\n  background: var(--sch-c);\n  color: #fff;\n  border-color: var(--sch-c);\n}\n.pastw-row .no-video {\n  font-size: 0.76rem;\n  color: var(--sch-light);\n  font-style: italic;\n}\n.pastw-empty {\n  padding: 48px;\n  text-align: center;\n  color: var(--sch-muted);\n}\n\n@media (max-width: 900px) {\n  .pastw-wrap { grid-template-columns: 1fr; gap: 16px; }\n  /* Sidebar becomes a clean bubble-button row — styled like .spot-chip on Recent Winners above.\n     No card background (transparent), label hidden, chips center-justified. */\n  .pastw-side {\n    position: static;\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 8px;\n    padding: 0;\n    background: transparent;\n    border: none;\n    backdrop-filter: none;\n    -webkit-backdrop-filter: none;\n    box-shadow: none;\n  }\n  .pastw-side .label { display: none; }\n  .pastw-year-btn {\n    /* Mirror .spot-chip exactly */\n    width: auto;\n    padding: 8px 16px;\n    border-radius: var(--sch-radius-pill);\n    background: #fff;\n    border: 1px solid var(--sch-line);\n    color: var(--sch-mid);\n    font-size: 0.82rem;\n    font-weight: 600;\n    letter-spacing: 0.02em;\n    font-family: 'Plus Jakarta Sans', sans-serif;\n    transition: all .2s;\n  }\n  .pastw-year-btn:hover { border-color: var(--sch-c); color: var(--sch-c); background: #fff; }\n  .pastw-year-btn.active {\n    background: var(--sch-c);\n    border-color: var(--sch-c);\n    color: #fff;\n  }\n  .pastw-year-btn .count { float: none; margin-left: 6px; color: inherit; opacity: 0.75; }\n  .pastw-year-btn.active .count { color: #fff; opacity: 0.9; }\n  .pastw-row {\n    grid-template-columns: 1fr auto;\n    grid-template-areas: \"when watch\" \"who watch\";\n    gap: 4px 12px;\n    padding: 14px 16px;\n    align-items: center;\n  }\n  .pastw-row .when { grid-area: when; }\n  .pastw-row .who { grid-area: who; }\n  .pastw-row a.watch, .pastw-row .no-video {\n    grid-area: watch;\n    align-self: center;\n  }\n  .pastw-row .when { font-size: 0.72rem; }\n  .pastw-row .who h4 { font-size: 0.94rem; line-height: 1.3; }\n  .pastw-row a.watch { padding: 7px 12px; font-size: 0.72rem; }\n  .pastw-pager { padding: 12px 16px; flex-wrap: wrap; gap: 8px; }\n  .pastw-pager-info { font-size: 0.76rem; }\n  .pastw-pager-ctrls { margin-left: auto; gap: 4px; }\n  .pastw-pg-btn { min-width: 28px; height: 28px; padding: 0 8px; font-size: 0.78rem; }\n}\n@media (max-width: 768px) {\n  /* Mobile: remove the year filter entirely per R7 feedback. List shows all years. */\n  #sch-root .pastw-side { display: none !important; }\n  #sch-root .pastw-wrap { grid-template-columns: 1fr !important; }\n}\n@media (max-width: 480px) {\n  .pastw-side { padding: 0; gap: 6px; }\n  .pastw-year-btn { padding: 7px 13px; font-size: 0.78rem; }\n  .pastw-list { border-radius: 12px; }\n  .pastw-row { padding: 12px 14px; }\n  .pastw-row .who h4 { font-size: 0.88rem; }\n  .pastw-row a.watch { padding: 6px 10px; font-size: 0.68rem; }\n  .pastw-pager { padding: 10px 14px; }\n  .pastw-pager-info { font-size: 0.72rem; flex-basis: 100%; text-align: center; margin-bottom: 4px; }\n  .pastw-pager-ctrls { margin: 0 auto; }\n  .pastw-pg-btn { min-width: 26px; height: 26px; }\n  /* Hide ellipsis on smallest widths to save space */\n  .pastw-pg-ellipsis { display: none; }\n}\n\n/* ========================= APPLY NOW (inline form) ========================= */\n/* Matches FS \"Pathway Milestones\" — .fm-milestones maroon gradient */\n.sch-section.apply {\n  background: linear-gradient(135deg, #3a0c18 0%, #4a1020 40%, #2a0e16 100%);\n  color: #fff;\n}\n/* ID-prefix these so they beat the #sch-root h2 default-color rule */\n#sch-root .sch-section.apply .sch-section-head h2 { color: #fff; }\n#sch-root .sch-section.apply .sch-section-head h2 .accent { color: #D93A3A; }\n#sch-root .sch-section.apply .sch-section-head p { color: rgba(255,255,255,0.7); }\n#sch-root .sch-section.apply .sch-section-head p em { color: rgba(255,255,255,0.88); }\n#sch-root .sch-section.apply .section-tag {\n  background: rgba(255,255,255,0.1);\n  border-color: rgba(255,255,255,0.16);\n  color: #D93A3A;\n}\n\n/* Eligibility mini-strip above the form — dark-on-dark treatment */\n.app-eligibility {\n  max-width: 920px;\n  margin: 0 auto 32px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n}\n.app-elig-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 10px;\n  background: rgba(255,255,255,0.05);\n  border: 1px solid rgba(255,255,255,0.12);\n  border-radius: var(--sch-radius-md);\n  padding: 22px 18px;\n  backdrop-filter: blur(6px);\n  -webkit-backdrop-filter: blur(6px);\n}\n.app-elig-icon {\n  flex: 0 0 44px;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: rgba(217, 58, 58, 0.18);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 4px;\n}\n.app-elig-icon svg { width: 20px; height: 20px; }\n.app-elig-item > div:last-child { display: flex; flex-direction: column; gap: 3px; align-items: center; }\n.app-elig-item strong {\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 0.98rem;\n  font-weight: 600;\n  color: #fff;\n  line-height: 1.2;\n}\n.app-elig-item span {\n  font-size: 0.85rem;\n  color: rgba(255,255,255,0.65);\n  line-height: 1.5;\n  max-width: 220px;\n}\n@media (max-width: 860px) {\n  /* Keep 3-up on tablet; just tighten padding + gap so they don't look chunky */\n  .app-eligibility { grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 24px; }\n  .app-elig-item { padding: 16px 12px; gap: 8px; }\n  .app-elig-icon { flex: 0 0 36px; width: 36px; height: 36px; border-radius: 10px; margin-bottom: 0; }\n  .app-elig-icon svg { width: 16px; height: 16px; }\n  .app-elig-item strong { font-size: 0.88rem; }\n  .app-elig-item span { font-size: 0.76rem; line-height: 1.4; }\n}\n@media (max-width: 560px) {\n  /* Thin horizontal rows on phones — less vertical real estate than stacked columns */\n  .app-eligibility { grid-template-columns: 1fr; gap: 8px; margin-bottom: 20px; }\n  .app-elig-item {\n    flex-direction: row;\n    align-items: center;\n    text-align: left;\n    padding: 12px 14px;\n    gap: 12px;\n  }\n  .app-elig-icon { flex: 0 0 32px; width: 32px; height: 32px; margin-bottom: 0; }\n  .app-elig-item > div:last-child { align-items: flex-start; text-align: left; gap: 1px; }\n  .app-elig-item span { max-width: none; font-size: 0.78rem; }\n}\n\n.app-wrap { max-width: 920px; margin: 0 auto; }\n.app-card {\n  background: #fff;\n  border: 1px solid var(--sch-line);\n  border-radius: var(--sch-radius-lg);\n  padding: 48px 52px;\n  box-shadow: var(--sch-shadow-sm);\n}\n.app-section-title {\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 1.15rem;\n  font-weight: 700;\n  letter-spacing: -0.01em;\n  text-transform: none;\n  color: var(--sch-ink);\n  margin: 0 0 6px;\n  line-height: 1.2;\n  display: flex; align-items: center; gap: 14px;\n}\n.app-section-title::before {\n  /* Small crimson accent bar to the left of each title */\n  content: '';\n  flex: 0 0 4px;\n  align-self: stretch;\n  border-radius: 3px;\n  background: var(--sch-c);\n}\n.app-section-sub {\n  font-size: 0.92rem;\n  color: var(--sch-muted);\n  margin: 0 0 22px 18px;\n  line-height: 1.55;\n}\n@media (max-width: 600px) {\n  .app-section-title { font-size: 1.05rem; }\n}\n.app-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 14px 18px;\n  margin-bottom: 28px;\n}\n.app-field { display: flex; flex-direction: column; }\n.app-field.full { grid-column: 1 / -1; }\n.app-label {\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--sch-ink);\n  letter-spacing: 0.02em;\n  margin-bottom: 7px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.app-label .req { color: var(--sch-c); font-weight: 700; }\n.app-helper {\n  font-size: 0.74rem;\n  color: var(--sch-muted);\n  margin-top: 5px;\n  line-height: 1.5;\n}\n.app-input, .app-textarea {\n  width: 100%;\n  font-family: 'Plus Jakarta Sans', sans-serif;\n  font-size: 0.94rem;\n  color: var(--sch-ink);\n  background: #fdfbfa;\n  border: 1px solid var(--sch-line);\n  border-radius: 10px;\n  padding: 12px 14px;\n  transition: all .18s;\n  line-height: 1.5;\n}\n.app-textarea { min-height: 140px; resize: vertical; }\n.app-input::placeholder, .app-textarea::placeholder { color: #b8aeab; }\n.app-input:focus, .app-textarea:focus {\n  outline: none;\n  border-color: var(--sch-c);\n  background: #fff;\n  box-shadow: 0 0 0 3px rgba(217, 58, 58, 0.12);\n}\n\n.app-check-row {\n  /* Stacked vertically + centered UNDER the submit button */\n  margin-top: 20px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  text-align: center;\n}\n.app-check {\n  display: inline-flex;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 10px;\n  font-size: 0.9rem;\n  color: var(--sch-mid);\n  cursor: pointer;\n  line-height: 1.55;\n  max-width: 520px;\n  text-align: left;\n}\n@media (max-width: 600px) {\n  .app-check-row { gap: 12px; }\n}\n.app-check input[type=checkbox] {\n  margin-top: 3px;\n  flex-shrink: 0;\n  width: 16px; height: 16px;\n  accent-color: var(--sch-c);\n}\n.app-check a { color: var(--sch-c); text-decoration: underline; }\n.app-submit-row {\n  /* Submit button row now stands alone — checkboxes stacked below via .app-check-row.\n     Adds a top border + padding to replace the one previously on .app-check-row. */\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  margin-top: 24px;\n  padding-top: 24px;\n  border-top: 1px solid var(--sch-line-soft);\n  text-align: center;\n}\n.app-submit {\n  background: var(--sch-c);\n  color: #fff;\n  border: none;\n  cursor: pointer;\n  padding: 14px 34px;\n  border-radius: var(--sch-radius-pill);\n  font-family: 'Plus Jakarta Sans', sans-serif;\n  font-weight: 600;\n  font-size: 14px;\n  letter-spacing: 0.01em;\n  transition: all .2s;\n  box-shadow: 0 8px 22px rgba(217, 58, 58, 0.30);\n  display: inline-flex; align-items: center; gap: 8px;\n}\n.app-submit:hover { background: var(--sch-c-dark); transform: translateY(-1px); box-shadow: 0 12px 30px rgba(217, 58, 58, 0.38); }\n/* Strengthen form card shadow against the dark maroon surround */\n.sch-section.apply .app-card {\n  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.35);\n  border-color: rgba(255, 255, 255, 0.08);\n}\n\n.app-success, .app-error { display: none; padding: 18px 22px; border-radius: 12px; margin-bottom: 20px; font-size: 0.94rem; }\n.app-success.show, .app-error.show { display: block; }\n.app-success { background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.3); color: #166534; }\n.app-error { background: rgba(217, 58, 58, 0.08); border: 1px solid rgba(217, 58, 58, 0.28); color: #7b1a1a; }\n\n@media (max-width: 700px) {\n  .app-card { padding: 32px 22px; }\n  .app-grid { grid-template-columns: 1fr; gap: 14px; }\n}\n\n/* ========================= FAQ ========================= */\n/* Dark bg matching footer (#0a0a0a) per round-3 */\n.sch-section.faq-section {\n  background: #0a0a0a;\n  color: #fff;\n}\n#sch-root .sch-section.faq-section .sch-section-head h2 { color: #fff; }\n#sch-root .sch-section.faq-section .sch-section-head h2 .accent { color: #D93A3A; }\n#sch-root .sch-section.faq-section .sch-section-head p { color: rgba(255,255,255,0.7); }\n#sch-root .sch-section.faq-section .sch-section-head p a { color: #D93A3A; }\n#sch-root .sch-section.faq-section .section-tag {\n  background: rgba(255,255,255,0.08);\n  border-color: rgba(255,255,255,0.14);\n  color: #D93A3A;\n}\n\n.faq-list { max-width: 860px; margin: 0 auto; border-top: 1px solid rgba(255,255,255,0.08); }\n.faq-item {\n  border-bottom: 1px solid rgba(255,255,255,0.08);\n}\n.faq-q {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  width: 100%;\n  padding: 22px 4px;\n  background: none;\n  border: none;\n  text-align: left;\n  cursor: pointer;\n  font-family: 'Bricolage Grotesque', sans-serif;\n  font-size: 1.02rem;\n  font-weight: 600;\n  color: #fff;\n  transition: color .2s;\n}\n.faq-q:hover { color: #D93A3A; }\n.faq-chev {\n  flex-shrink: 0;\n  width: 32px; height: 32px;\n  border-radius: 50%;\n  background: rgba(217, 58, 58, 0.18);\n  color: #D93A3A;\n  display: flex; align-items: center; justify-content: center;\n  transition: transform .3s ease, background .2s, color .2s;\n}\n.faq-item.open .faq-chev { transform: rotate(180deg); background: var(--sch-c); color: #fff; }\n.faq-chev svg { width: 14px; height: 14px; }\n.faq-a {\n  max-height: 0;\n  overflow: hidden;\n  transition: max-height .35s ease;\n  color: rgba(255,255,255,0.72);\n  font-size: 0.96rem;\n  line-height: 1.7;\n}\n.faq-item.open .faq-a { max-height: 700px; }\n.faq-a-inner { padding: 0 4px 24px; }\n.faq-a-inner strong { color: #fff; }\n.faq-a-inner a { color: #D93A3A; font-weight: 500; }\n.faq-a-inner a:hover { color: #fff; text-decoration: underline; }\n@media (max-width: 600px) {\n  .faq-q { padding: 16px 2px; font-size: 0.96rem; gap: 12px; }\n  .faq-chev { width: 28px; height: 28px; }\n  .faq-a { font-size: 0.9rem; line-height: 1.65; }\n  .faq-a-inner { padding: 0 2px 18px; }\n}\n\n/* ========================= FOOTER =========================\n   Apr 23, 2026 (R7e): transplanted VERBATIM from JS Files - Live Pages/fs-combined.js\n   (lines 245-255, 322-324). Every token matches the live footer that ships on\n   www.pulseofp3.org/for-students. #sch-root prefixing is required only where page\n   resets (`#sch-root p { margin: 0 }`, `#sch-root a { color: inherit; text-decoration: none }`)\n   would otherwise win specificity; everything else matches FS selectors 1:1. The\n   `.p3-footer-bottom` inline-style block comes from FS's footer.innerHTML template\n   (fs-combined.js line 432) so we keep those on the element too. */\n.p3-footer { background: #0a0a0a; padding: 64px 40px 32px; color: #fff; }\n.p3-footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; max-width: 1180px; margin: 0 auto; }\n/* LIVE-PAGE OVERRIDE: FS brand column renders as display:flex with flex-direction:column\n   (probe Apr 23). This is what stacks the logo/tagline/location vertically with proper\n   baselines. Concept was using default block display which subtly affected spacing. */\n.p3-footer-brand { display: flex; flex-direction: column; }\n.p3-footer-brand p { color: rgba(255,255,255,0.5); font-size: 0.85rem; line-height: 1.6; margin-top: 12px; }\n/* LIVE-PAGE OVERRIDE: FS live renders the footer logo with `brightness(0) invert(1)` and\n   opacity 0.8 (probe Apr 23) — that's what turns the mark white on the #0a0a0a footer.\n   The fs-combined.js CSS source doesn't specify it, so it must be applied by a Webflow\n   base rule or another injected stylesheet. Replicating here so the concept matches. */\n/* Explicit width:116 + align-self:flex-start — prevents `display:flex` brand column from\n   stretching the logo img to 424 (full column) via align-items:stretch default. FS uses\n   Webflow's inline-block img default so this isn't an issue there; our `#sch-root img\n   { display:block }` reset reintroduces the stretch behavior. */\n.p3-footer-logo { height: 36px; width: 116px; align-self: flex-start; margin-bottom: 8px; filter: brightness(0) invert(1); opacity: 0.8; }\n/* LIVE-PAGE OVERRIDE: FS live tagline + location each get `margin-bottom: 16px` from a\n   Webflow p-element default (probe Apr 23: FS tag.mb=16, loc.mb=16). Concept's\n   `#sch-root p { margin: 0 }` reset was stripping that default — restore it explicitly\n   so the brand stack spaces out the same way it does on live. */\n.p3-footer-tagline { color: rgba(255,255,255,0.5); font-size: 13px; line-height: 1.6; margin-top: 12px; margin-bottom: 16px; max-width: 280px; }\n.p3-footer-location { color: rgba(255,255,255,0.5); font-size: 13px; margin-top: 12px; margin-bottom: 16px; }\n.p3-footer-col-title { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.8); margin-bottom: 16px; }\n.p3-footer-col { display: flex; flex-direction: column; gap: 10px; }\n/* LIVE-PAGE OVERRIDE: FS link line-height renders at 30.006px live (probe Apr 23), even\n   though fs-combined.js doesn't specify it. Concept was inheriting 1.6 from body (20.8px)\n   which made the link stack 35% tighter. Explicit `line-height: 30px` matches FS live. */\n.p3-footer-link { color: rgba(255,255,255,0.6); font-size: 13px; line-height: 30px; text-decoration: none; transition: color 0.2s; }\n.p3-footer-link:hover { color: #fff; }\n/* LIVE-PAGE OVERRIDE: bottom bar renders at 1200px max-width centered on FS (probe x=120 w=1200\n   on 1440 viewport, 40px footer padding → content 1360, bottom narrower by 80px each side,\n   centered). fs-combined.js doesn't specify this; must come from Webflow base. */\n.p3-footer-bottom { margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.08); max-width: 1200px; margin-left: auto; margin-right: auto; }\n\n@media (max-width: 768px) {\n  /* LIVE-PAGE OVERRIDE: FS live mobile grid renders cols=127px 127px (probe x=40 w=310,\n     cols 127+16+127 = 270, centered in 310 with 20px slack each side). fs-combined.js says\n     1fr 1fr which would give 147px each. Explicit padding:0 20px shrinks the content to 270\n     and `127px 127px` locks the cols so our rendering matches FS exactly. */\n  .p3-footer-grid { display: grid !important; grid-template-columns: 127px 127px !important; justify-content: center; gap: 24px 16px !important; padding: 0 20px; }\n  .p3-footer-brand { grid-column: 1 / -1; }\n  .p3-footer-bottom { flex-wrap: wrap; justify-content: center; text-align: center; }\n}\n\n/* Utility */\n.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }\n\n/* Smooth scroll offsets for in-page anchors so the fixed nav doesn't cover section headers */\nsection[id] { scroll-margin-top: 92px; }\n\n/* Chrome family (Sep 2026 parity pass). Family only: the nav, overlay and footer are body-level siblings that inherit Webflow's body line-height (30.006px), the value every nav measurement depends on, so line-height is never set here. Element selectors as well as the containers, because Webflow's compiled stylesheet sets Inter directly on .p3-nav-cta, .p3-footer-col-title, .p3-footer-tagline and .pp-mob-overlay-link, and a direct rule beats inheritance. */\n.p3-nav, .pp-mob-overlay, .p3-footer, .p3-nav .p3-nav-links a, .p3-nav .p3-nav-link, .p3-nav .p3-nav-cta, .pp-mob-overlay a, .pp-mob-overlay .pp-mob-overlay-link, .pp-mob-overlay .pp-mob-overlay-cta, .p3-footer h4, .p3-footer p, .p3-footer a, .p3-footer .p3-footer-col-title, .p3-footer .p3-footer-tagline, .p3-footer .p3-footer-location, .p3-footer .p3-footer-link { font-family: 'Plus Jakarta Sans', sans-serif; }\n\n/* \u2550\u2550\u2550 Public-site nav v2 (Sep 2026). Shared by the nine public pages; source of truth is Website Folder/site-chrome/apply-nav.py, re-run it rather than editing this block by hand. Selectors carry three classes on purpose: pages own rules like .pp-mob-overlay a:last-child (0,2,1) and .dl-page a (0,1,1) that would otherwise win. \u2550\u2550\u2550 */\n.p3-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; display: flex; align-items: center; justify-content: space-between; gap: 0; height: auto; padding: 16px 40px; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; }\n.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }\n/* height on the anchor: the compiled Webflow stylesheet sets .p3-nav-logo { height: 30px } below 768px at (0,1,0). The 36px logo then overflows a 30px box and flex-centering lands it 3px low, which was the phone-width difference against the Enterprise bar. This selector is (0,2,0) and wins. */\n.p3-nav .p3-nav-logo { display: block; height: 36px; flex: none; margin: 0; padding: 0; text-decoration: none; z-index: 10; }\n.p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { height: 36px; max-height: 36px; width: auto; display: block; }\n.p3-nav .p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }\n.p3-nav .p3-nav-links a, .p3-nav .p3-nav-links .p3-nav-link { margin: 0; padding: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; white-space: nowrap; opacity: 1; transition: color 0.2s; }\n.p3-nav .p3-nav-links a:hover, .p3-nav .p3-nav-links a[aria-current='page'] { color: #fff; }\n.p3-nav .p3-nav-links .pp-home-desktop-hide { display: none !important; } /* the legacy homepage script (p3hpshared) still injects a Home link; keep it hidden until that script is unregistered */\n.p3-nav .p3-nav-actions { display: flex; align-items: center; gap: 10px; margin-left: 32px; flex: none; }\n.p3-nav .p3-nav-actions .p3-nav-btn, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; margin: 0; padding: 0 18px; border-radius: 999px; border: 1px solid transparent; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13.5px; font-weight: 600; line-height: 1; letter-spacing: 0.01em; text-decoration: none; white-space: nowrap; opacity: 1; cursor: pointer; transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease; }\n.p3-nav .p3-nav-actions .p3-nav-btn:focus-visible, .pp-mob-overlay .p3-menu .p3-nav-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }\n.p3-nav .p3-nav-actions .p3-nav-btn-enterprise, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise { background: #FAF8F6; border-color: #FAF8F6; color: #4A1020; }\n.p3-nav .p3-nav-actions .p3-nav-btn-enterprise:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise:hover { background: #fff; border-color: #fff; color: #2E0614; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(0,0,0,0.5); }\n.p3-nav .p3-nav-actions .p3-nav-btn-login, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login { background: #D93A3A; border-color: #D93A3A; color: #fff; }\n.p3-nav .p3-nav-actions .p3-nav-btn-login:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login:hover { background: #C33232; border-color: #C33232; color: #fff; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(217,58,58,0.7); }\n.p3-nav .p3-nav-actions .p3-nav-btn:active, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn:active { transform: translateY(0); box-shadow: none; }\n.p3-nav .pp-mob-menu { display: none; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 44px; height: 44px; margin: -4px -12px -4px 0; padding: 0; background: none; border: 0; color: #fff; cursor: pointer; z-index: 1001; }\n.p3-nav .pp-mob-menu span { display: block; width: 18px; height: 2px; margin: 0; border-radius: 2px; background: currentColor; transition: transform 0.25s ease, opacity 0.2s ease; }\n.p3-nav .pp-mob-menu.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }\n.p3-nav .pp-mob-menu.open span:nth-child(2) { opacity: 0; }\n.p3-nav .pp-mob-menu.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }\n/* !important on the drawer layout: the still-registered legacy homepage script (p3hpshared) injects its own .pp-mob-overlay rules AFTER this file, centered and at z-index 99, which is how the drawer came out centered and under the bar there. */\n.pp-mob-overlay { position: fixed !important; inset: 0 !important; z-index: 1002 !important; display: none; flex-direction: row !important; justify-content: flex-end !important; align-items: stretch !important; gap: 0 !important; padding: 0 !important; background: rgba(12, 4, 8, 0.62) !important; opacity: 1 !important; transform: none !important; transition: none !important; }\n.pp-mob-overlay.open { display: flex !important; }\n.pp-mob-overlay .p3-menu-scrim, .pp-mob-overlay a.p3-menu-scrim:last-child { position: absolute; inset: 0; display: block; margin: 0; padding: 0; background: none; }\n.pp-mob-overlay .p3-menu { position: relative; width: min(88vw, 340px); height: 100%; display: flex; flex-direction: column; gap: 22px; padding: 20px 20px 28px; overflow-y: auto; color: #fff; background: linear-gradient(178deg, #3a0c18 0%, #4a1020 42%, #220810 100%); box-shadow: -12px 0 40px rgba(0,0,0,0.35); animation: p3-menu-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }\n@keyframes p3-menu-in { from { transform: translateX(24px); opacity: 0; } to { transform: none; opacity: 1; } }\n.pp-mob-overlay .p3-menu .p3-menu-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }\n.pp-mob-overlay .p3-menu .p3-menu-logo { height: 36px; width: auto; display: block; }\n.pp-mob-overlay .p3-menu .p3-menu-top .p3-menu-close { display: inline-flex; align-items: center; min-height: 40px; margin: 0; padding: 0 16px; border: 1px solid rgba(255,255,255,0.24); border-radius: 999px; background: none; color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; text-decoration: none; opacity: 1; }\n.pp-mob-overlay .p3-menu .p3-menu-nav { display: flex; flex-direction: column; }\n.pp-mob-overlay .p3-menu .p3-menu-nav a { display: flex; align-items: center; min-height: 52px; margin: 0; padding: 0; border: 0; border-bottom: 1px solid rgba(255,255,255,0.12); border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 500; color: rgba(255,255,255,0.9); text-decoration: none; opacity: 1; }\n.pp-mob-overlay .p3-menu .p3-menu-nav a:hover, .pp-mob-overlay .p3-menu .p3-menu-nav a[aria-current='page'] { color: #fff; }\n.pp-mob-overlay .p3-menu .p3-menu-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { height: 44px; font-size: 14px; }\n.pp-mob-overlay .p3-menu .p3-menu-download { margin: auto 0 0; display: grid; grid-template-columns: 56px 1fr; column-gap: 14px; align-items: center; padding: 16px 18px; border: 1px solid rgba(255,255,255,0.16); border-radius: 14px; background: rgba(255,255,255,0.07); color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; line-height: 1.4; text-decoration: none; opacity: 1; }\n/* the app icon, App Store style, so people know what to look for in the store (Pulse Launch, Oct 2026). A grid rather than a float: the title can wrap, and the text column has to stay beside the icon when it does. */\n.pp-mob-overlay .p3-menu .p3-menu-download-icon { grid-row: 1 / span 2; display: block; width: 56px; height: 56px; max-width: none; margin: 0; border-radius: 13px; box-shadow: 0 6px 16px -4px rgba(0,0,0,0.5); }\n.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow, .pp-mob-overlay .p3-menu .p3-menu-download-title, .pp-mob-overlay .p3-menu .p3-menu-download-cta { grid-column: 2; min-width: 0; }\n.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow { display: block; margin-bottom: 6px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); }\n.pp-mob-overlay .p3-menu .p3-menu-download-title { display: block; margin-bottom: 4px; font-family: 'Bricolage Grotesque', sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -0.005em; color: #fff; }\n.pp-mob-overlay .p3-menu .p3-menu-download-cta { display: inline-block; justify-self: start; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; color: #ff8a8a; }\n/* About menu (Dec 13 2026). The panel is centred (not the card) so its 18px padding bridge spans the whole card width. Desktop: CSS hover with a grace period (visibility waits 0.22s before hiding, so the\n   pointer can cross the gap); focus-within opens it for keyboards. Selectors carry .p3-nav .p3-nav-links (0,2,x) plus\n   one more class so the bar link rules above (.p3-nav .p3-nav-links a) do not restyle the menu items. */\n.p3-nav .p3-nav-links .p3-nav-dd { position: relative; display: flex; align-items: center; }\n.p3-nav .p3-nav-links .p3-dd-trigger { display: inline-flex; align-items: center; gap: 6px; }\n.p3-nav .p3-nav-links .p3-dd-chev { width: 10px; height: 10px; flex: none; opacity: 0.75; transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s; }\n.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-trigger, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-trigger { color: #fff; }\n.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-chev, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-chev { transform: rotate(180deg); opacity: 1; }\n.p3-nav .p3-nav-links .p3-dd-panel { position: absolute; top: 100%; left: 50%; z-index: 20; padding-top: 18px; transform: translateX(-50%); visibility: hidden; pointer-events: none; transition: visibility 0s linear 0.22s; }\n.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-panel, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-panel { visibility: visible; pointer-events: auto; transition-delay: 0.06s; }\n.p3-nav .p3-nav-links .p3-dd-card { width: 344px; padding: 8px; border-radius: 16px; background: rgba(40, 6, 18, 0.9); -webkit-backdrop-filter: blur(22px) saturate(140%); backdrop-filter: blur(22px) saturate(140%); border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 30px 60px -20px rgba(0,0,0,0.7); text-align: left; opacity: 0; transform: translateY(8px) scale(0.97); transform-origin: 50% 0; transition: opacity 0.2s ease 0.02s, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) 0.02s; }\n.p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-card, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-card { opacity: 1; transform: none; transition-delay: 0.06s; }\n.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 14px; margin: 0; padding: 11px 12px; border-radius: 10px; background: none; color: #fff; text-decoration: none; white-space: normal; opacity: 1; transition: background-color 0.2s; }\n.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:hover, .p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:focus-visible { background: rgba(255,255,255,0.08); }\n.p3-nav .p3-nav-links .p3-dd-card .p3-dd-ico { width: 36px; height: 36px; display: grid; place-items: center; flex: none; border-radius: 10px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.78); transition: background-color 0.25s, border-color 0.25s, color 0.25s; }\n.p3-nav .p3-nav-links .p3-dd-card .p3-dd-ico svg { width: 18px; height: 18px; display: block; }\n.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:hover .p3-dd-ico, .p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:focus-visible .p3-dd-ico { background: rgba(217,58,58,0.18); border-color: rgba(217,58,58,0.35); color: #fff; }\n.p3-nav .p3-nav-links .p3-dd-card .p3-dd-text { display: block; min-width: 0; }\n.p3-nav .p3-nav-links .p3-dd-card .p3-dd-t { display: block; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; line-height: 1.35; color: rgba(255,255,255,0.85); transition: color 0.2s; }\n.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:hover .p3-dd-t, .p3-nav .p3-nav-links .p3-dd-card a.p3-dd-item:focus-visible .p3-dd-t { color: #fff; }\n.p3-nav .p3-nav-links .p3-dd-card .p3-dd-d { display: block; margin-top: 2px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12.5px; font-weight: 400; line-height: 1.4; color: rgba(255,255,255,0.62); }\n.p3-nav .p3-nav-links .p3-dd-card .p3-dd-arrow { width: 16px; height: 16px; display: block; color: rgba(255,255,255,0.7); opacity: 0; transform: translateX(-6px); transition: opacity 0.2s, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }\n.p3-nav .p3-nav-links .p3-dd-card a:hover .p3-dd-arrow, .p3-nav .p3-nav-links .p3-dd-card a:focus-visible .p3-dd-arrow, .p3-nav .p3-nav-links .p3-dd-card .p3-dd-foot .p3-dd-arrow { opacity: 1; transform: none; }\n.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 4px 4px 0; padding: 12px 8px 6px; border-top: 1px solid rgba(255,255,255,0.12); border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; white-space: nowrap; opacity: 1; }\n.p3-nav .p3-nav-links .p3-dd-card a.p3-dd-foot:hover { color: #fff; }\n.p3-nav .p3-nav-links .p3-dd-card a:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }\n/* Drawer: About as a chevron row. ::details-content animates the height where supported; elsewhere it opens at once. */\n.pp-mob-overlay .p3-menu { interpolate-size: allow-keywords; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc { margin: 0; padding: 0; border: 0; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc summary { display: flex; align-items: center; justify-content: space-between; min-height: 52px; margin: 0; padding: 0; list-style: none; cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.12); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 17px; font-weight: 500; color: rgba(255,255,255,0.9); }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc summary::-webkit-details-marker { display: none; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc summary:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc .p3-dd-chev { width: 12px; height: 12px; flex: none; transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-dd-chev { transform: rotate(180deg); }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc::details-content { block-size: 0; overflow: hidden; transition: block-size 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), content-visibility 0.35s allow-discrete; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open]::details-content { block-size: auto; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body { display: flex; flex-direction: column; padding: 6px 0 8px; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body a { display: flex; align-items: center; gap: 12px; min-height: 48px; margin: 0; padding: 0 0 0 4px; border: 0; border-radius: 0; background: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 500; color: rgba(255,255,255,0.88); text-decoration: none; opacity: 1; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a { animation: p3-acc-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a:nth-child(2) { animation-delay: 0.04s; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a:nth-child(3) { animation-delay: 0.08s; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a:nth-child(4) { animation-delay: 0.12s; }\n@keyframes p3-acc-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body a:hover, .pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc-body a[aria-current='page'] { color: #fff; }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-acc-ico { width: 32px; height: 32px; display: grid; place-items: center; flex: none; border-radius: 9px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.78); }\n.pp-mob-overlay .p3-menu .p3-menu-nav .p3-acc-ico svg { width: 16px; height: 16px; display: block; }\n@media (prefers-reduced-motion: reduce) {\n  .p3-nav .p3-nav-links .p3-dd-card, .p3-nav .p3-nav-links .p3-nav-dd:hover .p3-dd-card, .p3-nav .p3-nav-links .p3-nav-dd:focus-within .p3-dd-card { transform: none; transition: opacity 0.01s; }\n  .pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc::details-content { transition: none; }\n  .pp-mob-overlay .p3-menu .p3-menu-nav .p3-menu-acc[open] .p3-menu-acc-body a { animation: none; }\n}\n@media (max-width: 991px) {\n  .p3-nav .pp-mob-menu { display: flex; }\n  .p3-nav .p3-nav-links, .p3-nav .p3-nav-actions { display: none !important; }\n  .p3-nav { padding: 16px !important; height: 64px !important; }\n  .p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { max-height: 36px !important; height: 36px !important; }\n}\n";
  document.head.appendChild(style);

  document.documentElement.classList.add('sch-active');
  document.body.classList.add('sch-active');

  var root = document.createElement('div');
  root.id = 'sch-root';
  root.innerHTML = "\n\n  <!-- =============== NAV ===============\n       Apr 23, 2026 (R7e): innerHTML transplanted VERBATIM from JS Files - Live Pages/\n       fs-combined.js line 355. Same element order, same classes, same image URL, same\n       href pattern as live /for-students. id=\"p3nav\" is the handle used by the scroll-\n       darken listener; id=\"hamburger\" matches the FS JS hamburger toggle selector. -->\n  <div class=\"p3-nav\" id=\"p3nav\">\n  <a href=\"https://www.pulseofp3.org/\" class=\"p3-nav-logo\" aria-label=\"Pulse of Perseverance Project\"><img src=\"https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg\" alt=\"P3 - Pulse of Perseverance\" class=\"p3-nav-logo-img\"></a>\n  <div class=\"p3-nav-links\">\n    <a href=\"https://www.pulseofp3.org/for-students\" class=\"p3-nav-link\">For Students</a>\n    <a href=\"https://www.pulseofp3.org/for-mentors\" class=\"p3-nav-link\">For Mentors</a>\n    <a href=\"https://www.pulseofp3.org/platform\" class=\"p3-nav-link\">Platform</a>\n    <div class=\"p3-nav-dd\"><a href=\"https://www.pulseofp3.org/about/about\" class=\"p3-nav-link p3-dd-trigger\">About<svg class=\"p3-dd-chev\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\"/></svg></a><div class=\"p3-dd-panel\"><div class=\"p3-dd-card\"><a class=\"p3-dd-item\" href=\"https://www.pulseofp3.org/donate\"><span class=\"p3-dd-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 20.5c-.3 0-8.5-4.6-8.5-10.6A4.6 4.6 0 0 1 12 7.3a4.6 4.6 0 0 1 8.5 2.6c0 6-8.2 10.6-8.5 10.6z\"/></svg></span><span class=\"p3-dd-text\"><span class=\"p3-dd-t\">Donate</span><span class=\"p3-dd-d\">Fund mentorship and scholarships</span></span><svg class=\"p3-dd-arrow\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"p3-dd-item\" href=\"https://www.pulseofp3.org/scholarships\"><span class=\"p3-dd-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.5 9.5 12 5l9.5 4.5L12 14z\"/><path d=\"M6.5 11.6v4.2c1.4 1.5 3.4 2.2 5.5 2.2s4.1-.7 5.5-2.2v-4.2\"/><path d=\"M21.5 9.5v5\"/></svg></span><span class=\"p3-dd-text\"><span class=\"p3-dd-t\">Scholarships</span><span class=\"p3-dd-d\">Monthly awards for P3 students</span></span><svg class=\"p3-dd-arrow\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"p3-dd-item\" href=\"https://www.pulseofp3.org/news\"><span class=\"p3-dd-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12h3.5l2.5-6 4 12 2.5-6H21\"/></svg></span><span class=\"p3-dd-text\"><span class=\"p3-dd-t\">Pulse Network</span><span class=\"p3-dd-d\">News, stories and platform updates</span></span><svg class=\"p3-dd-arrow\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"p3-dd-foot\" href=\"https://www.pulseofp3.org/about/about\"><span>About P3, our story and team</span><svg class=\"p3-dd-arrow\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a></div></div></div>\n  </div>\n  <div class=\"p3-nav-actions\">\n    <a href=\"https://enterprise.pulseofp3.org/overview\" class=\"p3-nav-btn p3-nav-btn-enterprise\">Enterprise</a>\n    <a href=\"https://platform.pulseofp3.org/\" class=\"p3-nav-btn p3-nav-btn-login\">Login</a>\n  </div>\n  <button type=\"button\" class=\"pp-mob-menu\" id=\"hamburger\" aria-label=\"Menu\" aria-expanded=\"false\"><span></span><span></span><span></span></button>\n</div>\n<div class=\"pp-mob-overlay\" id=\"pp-mob-overlay\">\n  <a class=\"p3-menu-scrim\" href=\"javascript:void(0)\" aria-hidden=\"true\" tabindex=\"-1\"></a>\n  <div class=\"p3-menu\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Menu\">\n    <div class=\"p3-menu-top\">\n      <img src=\"https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg\" alt=\"P3\" class=\"p3-menu-logo\">\n      <a class=\"p3-menu-close\" href=\"javascript:void(0)\" role=\"button\">Close</a>\n    </div>\n    <nav class=\"p3-menu-nav\" aria-label=\"Site\">\n      <a href=\"https://www.pulseofp3.org/for-students\">For Students</a>\n      <a href=\"https://www.pulseofp3.org/for-mentors\">For Mentors</a>\n      <a href=\"https://www.pulseofp3.org/platform\">Platform</a>\n      <details class=\"p3-menu-acc\"><summary>About<svg class=\"p3-dd-chev\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\"/></svg></summary><div class=\"p3-menu-acc-body\"><a href=\"https://www.pulseofp3.org/about/about\"><span class=\"p3-acc-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 6.5C10.3 5.2 7.8 4.5 4 4.5v13c3.8 0 6.3.7 8 2 1.7-1.3 4.2-2 8-2v-13c-3.8 0-6.3.7-8 2z\"/><path d=\"M12 6.5v13\"/></svg></span>Our story</a><a href=\"https://www.pulseofp3.org/donate\"><span class=\"p3-acc-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 20.5c-.3 0-8.5-4.6-8.5-10.6A4.6 4.6 0 0 1 12 7.3a4.6 4.6 0 0 1 8.5 2.6c0 6-8.2 10.6-8.5 10.6z\"/></svg></span>Donate</a><a href=\"https://www.pulseofp3.org/scholarships\"><span class=\"p3-acc-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2.5 9.5 12 5l9.5 4.5L12 14z\"/><path d=\"M6.5 11.6v4.2c1.4 1.5 3.4 2.2 5.5 2.2s4.1-.7 5.5-2.2v-4.2\"/><path d=\"M21.5 9.5v5\"/></svg></span>Scholarships</a><a href=\"https://www.pulseofp3.org/news\"><span class=\"p3-acc-ico\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12h3.5l2.5-6 4 12 2.5-6H21\"/></svg></span>Pulse Network</a></div></details>\n    </nav>\n    <div class=\"p3-menu-actions\">\n      <a href=\"https://enterprise.pulseofp3.org/overview\" class=\"p3-nav-btn p3-nav-btn-enterprise\">Enterprise</a>\n      <a href=\"https://platform.pulseofp3.org/\" class=\"p3-nav-btn p3-nav-btn-login\">Login</a>\n    </div>\n    <a class=\"p3-menu-download\" href=\"https://www.pulseofp3.org/download\">\n      <img src=\"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAcKADAAQAAAABAAAAcAAAAAD/wAARCABwAHADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9sAQwABAQEBAQECAQECAwICAgMEAwMDAwQGBAQEBAQGBwYGBgYGBgcHBwcHBwcHCAgICAgICQkJCQkLCwsLCwsLCwsL/9sAQwECAgIDAwMFAwMFCwgGCAsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsL/90ABAAH/9oADAMBAAIRAxEAPwD4KNxnvTWnrHN2Kia64zXnn7tE0JZ+ciqzXPvWZJc5qi10M1LRpFmvJc1Skufesx7oetZ8t370mjVM1nvMd6b9sH+f/wBdc3Jdc9ai+18damxomdT9sH+f/wBdH2wf5/8A11y32v3o+1+9Fh3R1P2wf5//AF0fbB/n/wDXXLfa/ej7X70WC6Op+2D/AD/+uj7YP8//AK65b7X70fa/eiwro//Q/Mr7Z71E95jpXL/bveo2vcjmvPP3ZHQyXdUXvMd6wpL0dzVCS9HrQUdDJecZzWfLdisJ73Hes+a9zzmg0N1733pv2z3rlzdkmk+1Gp5SuY6n7ZR9s965X7WaPtdHKHMdV9so+2Vyv2s0v2s0cocx1P2yj7ZXK/a6PtdHKHMf/9H8bTfkd6ia/HUGuNOoY5zX6NfsAf8ABNX45/8ABReDxjc/CDU9L0qLwbBA0zam7r9ouLoSGGFPLVsbhE252+VeOueOLlvsfuFevTo03Vqu0Vuz4NfUB69aoy39f0H+Bv8Ag2l/bZ8TeEY9d8X+KvC3hvU5U3DTJZJ7p4z/AHZJYYzGD67DIPc1+Of7Zf7Ff7R/7CPjqPwN+0Nov2D7Yjy6fqNs/n2F9HHjcYJgBkrkbkYK65GVAIJJQa1MMPmmErz9nRqpy7f5d/kfN0moe9U3vST1r9Bv2wf+CYPx8/Yw/Z78AftGfEvUtKvdK8eeSi21i8jT2M1xAbmOOXeqq+Yw2WQkBlI5GCfhT4R/DvxP8a/ip4b+DvgkRnWPFOp2ulWXnN5cXn3cixoXbnCgtljg4FLkex10cVSqU3VhJOOuvpuYP2r3pBdhuh6cV9s/tzf8E8/jL+wj8fdC/Z88f6lp2tah4ntLa602800v5MguZmtwrLIFZWWVSCDkEYIPOB+rX/BfH9gL4XfsifDT4I+MPhNYR2MVtpp8Jao8SBftc9nGJobmTH3pZCZ97Hk/L2AqvZvU5nmlD2lGEXf2l7Pporn85v2rvmj7Vzmv0u/YI/4JEftYf8FA9An+IHw9Fh4c8I28z2w1rWXkWK4mj++lvHEryS7DwzYVAeN2QQPXP20P+CFH7Zf7HXw2vPjE1xpfjnw1pUZm1GbRTKLmzhX70slvKgYxr1Zo2faOWAUEhezdrjlmuDjW+ruqufa3n27X8j8dRdUfae2a+mf2Of2If2kv27fH03gL9nnRRffYVR9Q1G6fyNPsY3ztM0xBwWwdqKGdsEhSASP2D8ef8Gy/7bPhnwfJr3g7xZ4W8SanCm86ZFJcWryEfwxSzRiMn03+WPcU1Tb2DEZrhKE1TrVUpdv8+3zP54/tPbNH2ntmrXj/AMFeNvhV411P4c/EnS7nRNe0adrW+sbtDHNBKnVWU/gQRkMCCCQQa5D7V7/5/Op5TvUk1dM//9L+fY6p6Gv7F/8Ag1OuftPhz43j0u9B/wDQLyv4zSba3H74+a/91T8o+p7/AIfnX9kf/BqHctceGvjj8qqFu9AwFGMfJefjXNTfvH6zxOv+E2r/ANu/+lI/FP8Aaw/4K1ft9fFT9pPxB470z4h674Ms9O1W5h0vR9MvXsraxgt5WREaFCBK+FHmNKrFmznjAH9CH7Rvj+f/AIKLf8G699+0X8frWEeK9B06bVIr+OIRB7/R7trZp4lwAv2mJXVlXC5cgcAVpfFf9h7/AIIFftofEnUf2o5fihpuhyajcyXWtWWn+IrbSoLi5DEytPbXKieCR2B8zy/LLHJ+8ST8E/8ABX//AIKg/s963+zbp3/BO7/gnqtqngKyW2t9U1e3XydN+yWTB47O0aQbp8yKrzTAENtwC5ZiK2u2zx+enip4anhaDhKEk23G3Klur9b/AIn1p/wX3ikvf+CVXwJ1GyhkuoF1HRSXi5AD6RNtJIB4Pav5qf8Agm3p+o3P/BQP4KR29hJn/hNNGbknIVblGY446AEn2Ff0Af8ABPH/AIKZfsQ/tWfsa2f/AATe/wCCk+pWltJp1pFplhql88lvZ3ttbEfZSLv5TbXduAqh2KqwUEMSWWvt79nn9kv/AIIj/wDBMb4iW37Qdj8SLHVPEDt5GlXes63b6k9kLn92XgitkULlWIaZ1JVCfmUZp8t2mmFHGSwOHq4KrSk53ly2V1K+zv8An/mfA/8AwcEh/wDh6D8AnEcbKLHSMl3C/wDMZftuGfyr0L/g4T+Bes/Bf9lewu9S8Y6z4y/4S74oXOuQx67ciRdLjuLGcCztPu7YI8fKvb0659p/ar+MH7AXxV/4LEeBPjN8VfH/AIQv/B3wr8ByajPdyajFPb/2x9tb7HCAjskrr54nCKGYFVOOK+xv+CsPxd/YA/aN/Y78UfBTxd8RvB19r2oaZfap4XVtVt5GGraXF58PlyRufLZ/9XgspdXZRnJFNrc4qOJqUpYKPI7RWund/puz5x/4JdfGz4G/tb/8EuNB/Yr8C/E6X4V/EDQ7H+y70aTeQ22rwslw0v2i2DnMkdyp+doyGBZlyrc1Z+NHwc/4Kq/8E8/2SfiGvw38d2n7QPhabTrmSb/hJo7j+3tItXiZZ5rbMsyXUaIS7RSPwRlVI3Kfkv8AY8k/4I7/ALfv7Bvgn9lr9oL/AIR/4ceNPB0MUbzW17babfvdRDa13bX0gImFyDuljkLEOSCvyo1fWHxQ/aZ/4J8/8EfP2JvFHwS+EXxHv/iJrniCC7Gl6dc6sNduBc3cPkqWaPEFtbR4Dso2bucBmNHTUirCUcTKnTg25Tu4Sgmnrup7pf1qfSX/AARz+Att4K/4JHeELH4I6tF4X8R+OdMuNXm15rZLx4r+8dlWVomZFkaCNUjRWbb8gyCMg6X7PP8AwTZ/a0+AvxqtPi/qX7WnirxhbfaBJqeja3Zrc2N/CT88ZR7tlhJGdjxKpQ4xkfKfw0/4I0f8FS/2bNB/Z2vf+Cdn7dupWz+Drpbi30nU9QDrbG1vCWls7o9YwJGZ4ZlOF3YJXapP3xo37G//AAQM/Y88TH9o7xh8TLDX7SzDXNlpOq+I4tYtVJGV8uxg3S3JH8CyCX1wTzTTTSIxdCvSxGIhUbvNtq1NT5k9tXqvTofCn/B0p8Ovhvonxn+GXxZ8OyWyeJdf02+stWihZTLJBYtEbWaRRz/y1kjDt1CgD7vH8rH2v/P+TX1F+298Vfg38cf2rvGvxY/Zi0VvDfg3VbwSaZpZHlSRRJGqs4iBKxrLIGlESEiPft4xXyL/AGpHLxdRgn+8nyt/gfyrGTu7n3GVUJYfCU6UndpddH3t12236H//0/5xot0siwr1chfzr+vj/g2B+M/wm+GmmfHPRfH3iLTdA8n+yL5Fv7iO3L2tqt2s82XI3KhZd5H3cj1FfyCSRywSbHBVl/OtC6tYtaP2q3C/aDy8Rx8zd2TPXPcdfSvPhUs7n7hmeXLF4eWHlKydtfRp/odHq8+ltq+reLURLvztQnFruGU+Z2feQevykYB7nnpWFpUF74w8RQWV/cNmYnfK3zFUQFmIHsoOAPpVSx1CG0SXStVjZ7eUguo4eN16Mue45BB4Iq1babqtleR6v4VnF00DCRGi/wBapH96M8/Xgj3oUjplGyLtz47l09TaeDIhplv0Ei4NzIPV5TyM+i4ArrdcXwd8PtQfSddsn8Ra5EFNy1zK8dpE7ANtVVIeUjPLFlUnoMVw95L4Q1yVmvg+hXzffAjMlqzHqQo+eP6AMPTFd7b3l/q9nDpviSy07xVDboIobiC7EF8ka8Bd5KswA6CRGx0FaJnNPT+v1PWoZ9I8H+HNL8Q+P9Q0/wAOprFuLyystJ0SO7mMDkhWaWbEak4+7vZh3xWhqnxj+EHiEW1pFrl7p5ijEW+40S0u4pGH8br5hZSe6oMelc54Y8V654P03+xtBfxTp2nklvsU1pb6paAnqVWQBRn1CjNdAvxQ8SQEtps+qW0n9+y8MWVvL+DjkH3FTKlCU4za1je3zCljK9OlVoQfuztdd+V3XR7PzPPviW9r4L1i20nxtoekazaajax3treWEUmnyyW8uQrbQF2NlTlXjP4iuG1e5n8J6VY+JfAWo3P9j6o0qLb3OC0csON8brgxuMMMMByOoBFdVrMdtqOqS+ItX0LVtbv5jue68QXywoxHQsq7WIHp5mO1ee+KLwa3dRXXjTWrO3itU8uCz01PNWFM52RqmI156kuSTyc1oZxlok/6+RBeS6X4m0S71m2tksr6wCSTpCMQzRuwTcF/gYMRkD5SDwBiue0zXlOzS9VHnWjnbzy8Wf4kPUY9OhqS41G41XTm0HwZp8kNgWDzSud0kzL0Mj8IqjqFGAD6nmsaOTTPDzi5lkS9vU5SOM7oY2Hdm6MR6Lx6ntQkKVXoMvml03UZrNmzJbyMm5TjlTjIq1eXv26xXUnAEyv5ch/vZGQ316g/nXOQR3mpO9y5+XJMkrnCgnqSfX2HNLe38HlJY2ZJijJYseC7ngnHYdgKqxm6x//U/nJS7YIIpQJEHQN2+h6ikaOzlH7tzGfRxkfmP6immE9qrSAjqK8XmP6JcDSkuNRMYW4jW8jHA3fOQPZl+YfnWU8ukF8ss1q47qQ4H57T+pqvIxQ7l4NV5L+8Ax5hYejfMP1zVxkc84G6dc1Ep5Y1KO4QdEukLf8Aoatj8DWfNOs/M2n6fP7xyeWf0cfyrn5r8nIeKNv+A4/lisma7tSDugX8GYf1NbJnNOB2Ec0cR/daXIn/AFxuyB/Wp2vZGGG0+7P+9eNj+VeYPdWO7/UH8H/+tTPtdgP+WLf99/8A1q0uczR6M0luDu/siHPrPclv/Z1qP+2LqA/6P/Z1njuirIw/EhzXngvbLqIPzc0v9oxfwQRj67j/ADNNGM2ddf6ot8QdW1Ka6C9FVTtH03EAflVOK8gz/wAS2yMh/vS5k/QAL+YNc7/alx/yz2J/uqB+uM1DLfXMw/fSMw9zWqRxznY6O7murpg2p3CqF6KTnb7BV4H6VVF3awj/AEdDIf70nT8F/wASa5/zcjI4ppk96tROZ1D/1f52TFmqNxFhcV0NxCEGayrlcCvAiz+kJqxz0qYWsqVcVuXA4xWNcHqK2icdRmHOMkmsafGMCtucgcCsO4OPlFbxRxVJmLP1wPzqod3erU3pVEuBWqicU6pPuAGaNxNQb+nrUgIHNaRicdSqTUZ7VFuxyetOUcZraMTgqVCT3NOHsKZR9a1SOOdQ/9k=\" alt=\"\" class=\"p3-menu-download-icon\">\n      \n      <span class=\"p3-menu-download-title\">Pulse Launch</span>\n      <span class=\"p3-menu-download-cta\">Download the app</span>\n    </a>\n  </div>\n</div>\n\n  <!-- =============== HERO =============== -->\n  <header class=\"sch-hero\">\n    <img class=\"sch-hero-watermark\" src=\"https://tparis7.github.io/Scholarships-Page/pexels-rdne-7713348.jpg\" alt=\"\" aria-hidden=\"true\" />\n    <div class=\"sch-hero-inner\">\n      <div class=\"sch-hero-copy\">\n        <h1>Where <span class=\"accent\">perseverance</span><br class=\"sch-h1-br-dt\"> meets <span class=\"accent\">opportunity</span>.</h1>\n        <p class=\"lede\">Every month, one student who embodies the <strong>#pulseofperseverance</strong> receives a scholarship to help pay for school, supplies, fees, or the next step. Over $100,000 awarded so far &mdash; <strong>register and apply today!</strong></p>\n        <div class=\"sch-hero-buttons\">\n          <a class=\"btn btn-primary\" href=\"#apply\">Apply Now <span class=\"arrow\">&rarr;</span></a>\n          <a class=\"btn btn-outline-white\" href=\"#winners\">Watch Winner Stories</a>\n        </div>\n        <div class=\"sch-hero-stats\">\n          <div>\n            <div class=\"sch-hero-stat-num\">$100K+</div>\n            <div class=\"sch-hero-stat-label\">Awarded</div>\n          </div>\n          <div>\n            <div class=\"sch-hero-stat-num\">+100</div>\n            <div class=\"sch-hero-stat-label\">Students Funded</div>\n          </div>\n          <div>\n            <div class=\"sch-hero-stat-num\">4.6<span style=\"opacity:.6\">&#9733;</span></div>\n            <div class=\"sch-hero-stat-label\">App Store Rating</div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </header>\n\n  <main id=\"sch-body\">\n\n    <!-- =============== HOW IT WORKS =============== -->\n    <section class=\"sch-section\" id=\"how-it-works\">\n      <div class=\"sch-container\">\n        <div class=\"sch-section-head\">\n          <span class=\"section-tag tag-light eyebrow\">How It Works</span>\n          <h2>Three steps between you<br/>and your next <span class=\"accent\">breakthrough</span>.</h2>\n          <p>The scholarship isn&rsquo;t just financial aid &mdash; it&rsquo;s your gateway to a brighter future. Here&rsquo;s what to do.</p>\n        </div>\n        <div class=\"hiw-grid\">\n          <div class=\"hiw-card\">\n            <span class=\"hiw-step\">01</span>\n            <div class=\"hiw-icon\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M12 18h.01\"/></svg>\n            </div>\n            <h3>Register as a Mentee (P3 app)</h3>\n            <p>Our app is completely free. Once you&rsquo;re connected with a mentor, stay active &mdash; ask questions, show up, engage. That&rsquo;s what gives your application the edge.</p>\n          </div>\n          <div class=\"hiw-card\">\n            <span class=\"hiw-step\">02</span>\n            <div class=\"hiw-icon\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 2v6h6\"/><path d=\"M10 13H8\"/><path d=\"M16 13h-4\"/><path d=\"M16 17H8\"/></svg>\n            </div>\n            <h3>Complete your application</h3>\n            <p>Tell us about your career goals and future ambitions in your own words. Make sure the application is <em>100%</em> you &mdash; <u>AI-generated</u> essays are automatically disqualified.</p>\n          </div>\n          <div class=\"hiw-card\">\n            <span class=\"hiw-step\">03</span>\n            <div class=\"hiw-icon\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11\"/></svg>\n            </div>\n            <h3>Accept your offer</h3>\n            <p>A new winner is named every month, so there are lots of shots at this. Winners are announced on our website and social channels.</p>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- =============== APPLY NOW (inline form) =============== -->\n    <section class=\"sch-section apply\" id=\"apply\">\n      <div class=\"sch-container\">\n        <div class=\"sch-section-head\">\n          <span class=\"section-tag tag-light eyebrow\">Apply Now</span>\n          <h2>Your <span class=\"accent\">application</span> starts here.</h2>\n          <p>Take your time. Authentic beats polished &mdash; we want to hear from <em>you</em>. Applications are due the 1st of every month.</p>\n        </div>\n\n        <!-- Quick eligibility strip -->\n        <div class=\"app-eligibility\">\n          <div class=\"app-elig-item\">\n            <div class=\"app-elig-icon\" aria-hidden=\"true\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 10v6M2 10l10-5 10 5-10 5z\"/><path d=\"M6 12v5c3 3 9 3 12 0v-5\"/></svg>\n            </div>\n            <div>\n              <strong>HS or college student</strong>\n              <span>U.S.-based, in grades 9&ndash;12 or currently enrolled in an undergraduate program.</span>\n            </div>\n          </div>\n          <div class=\"app-elig-item\">\n            <div class=\"app-elig-icon\" aria-hidden=\"true\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M12 18h.01\"/></svg>\n            </div>\n            <div>\n              <strong>Active P3 Mentee</strong>\n              <span>Download the free P3 app and stay engaged with your mentor before you apply.</span>\n            </div>\n          </div>\n          <div class=\"app-elig-item\">\n            <div class=\"app-elig-icon\" aria-hidden=\"true\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83\"/></svg>\n            </div>\n            <div>\n              <strong>Your own words</strong>\n              <span>Write and film your application yourself &mdash; <u>AI-generated</u> submissions are disqualified.</span>\n            </div>\n          </div>\n        </div>\n\n        <div class=\"app-wrap\">\n          <div class=\"app-card\">\n            <div class=\"app-success\" id=\"appSuccess\" role=\"status\">\n              <strong>Thank you!</strong> Your application has been submitted. We&rsquo;ll get back to you within 24&ndash;48 hours.\n            </div>\n            <div class=\"app-error\" id=\"appError\" role=\"alert\">\n              Oops! Something went wrong while submitting the form. Please try again.\n            </div>\n\n            <!--\n              PRODUCTION NOTE (for Webflow port):\n              When this concept ships to Webflow, swap the <form> below for the existing\n              native Webflow form element at /apply-for-scholarship with these attributes\n              preserved so the form collector keeps routing submissions into Retool:\n                id=\"wf-form-Scholarship-Application\"\n                name=\"wf-form-Scholarship-Application\"\n                data-name=\"Scholarship Application\"\n                data-wf-page-id=\"69b02f65f0068e9fb16f0af0\"\n                method=\"get\"\n              Every field below uses the SAME `name` attribute as the existing Webflow form,\n              so no downstream mapping (Zapier, Retool, email routing) will break.\n            -->\n            <!-- Apr 23 R7g: removed `novalidate` so the preview enforces the same HTML5 checks\n                 as the live /apply-for-scholarship Webflow form — type=\"email\" will block\n                 submissions missing \"@\", required fields enforce non-empty, etc. Matches\n                 Webflow's production form which has novalidate=false. -->\n            <form id=\"wf-form-Scholarship-Application\" name=\"wf-form-Scholarship-Application\"\n                  data-name=\"Scholarship Application\"\n                  data-wf-page-id=\"69b02f65f0068e9fb16f0af0\"\n                  method=\"get\">\n\n              <!-- Section: Your Details -->\n              <div class=\"app-section-title\">Your Details</div>\n              <div class=\"app-section-sub\">Tell us about yourself. Use the email you registered with on the P3 app.</div>\n              <div class=\"app-grid\">\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"First-Name-5\">First name <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"First-Name-5\" name=\"First-Name\" data-name=\"First Name\" type=\"text\" maxlength=\"256\" placeholder=\"First Name\" required />\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Last-Name-2\">Last name <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Last-Name-2\" name=\"Last-Name\" data-name=\"Last Name\" type=\"text\" maxlength=\"256\" placeholder=\"Last Name\" required />\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Age\">Age <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Age\" name=\"Age\" data-name=\"Age\" type=\"number\" maxlength=\"256\" placeholder=\"20\" required />\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Email\">Email address <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Email\" name=\"Email\" data-name=\"Email\" type=\"email\" maxlength=\"256\" placeholder=\"example@email.com\" required />\n                  <span class=\"app-helper\">Please use the email that you used to register on the P3 app.</span>\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Phone-Number\">Phone number <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Phone-Number\" name=\"Phone-Number\" data-name=\"Phone Number\" type=\"tel\" maxlength=\"256\" placeholder=\"Your Phone Number\" required />\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"ZIP-code\">ZIP code</label>\n                  <input class=\"app-input\" id=\"ZIP-code\" name=\"ZIP-code\" data-name=\"ZIP code\" type=\"number\" maxlength=\"256\" placeholder=\"90014\" />\n                </div>\n                <div class=\"app-field full\">\n                  <label class=\"app-label\" for=\"Home-Address\">Home address <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Home-Address\" name=\"Home-Address\" data-name=\"Home Address\" type=\"text\" maxlength=\"256\" placeholder=\"Your Home Address\" required />\n                </div>\n              </div>\n\n              <!-- Section: School Info -->\n              <div class=\"app-section-title\">School Info</div>\n              <div class=\"app-section-sub\">Make sure to get your transcripts ready for the supporting-files section.</div>\n              <div class=\"app-grid\">\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Current-School\">School currently attending</label>\n                  <input class=\"app-input\" id=\"Current-School\" name=\"Current-School\" data-name=\"Current School\" type=\"text\" maxlength=\"256\" placeholder=\"Your Current School\" />\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Applying-To-School\">School applying to</label>\n                  <input class=\"app-input\" id=\"Applying-To-School\" name=\"Applying-To-School\" data-name=\"Applying To School\" type=\"text\" maxlength=\"256\" placeholder=\"The School You are Applying To\" />\n                </div>\n              </div>\n\n              <!-- Section: Your Essay -->\n              <div class=\"app-section-title\">Your Essay</div>\n              <div class=\"app-section-sub\">No dream is too big. Just make sure to convey your authentic self &mdash; <u>AI-generated</u> responses will be disqualified.</div>\n              <div class=\"app-grid\">\n                <div class=\"app-field full\">\n                  <label class=\"app-label\" for=\"Essay\">Essay <span class=\"req\">*</span> <span style=\"margin-left:auto; font-weight:500; color:var(--sch-muted); font-size:0.78rem;\">250 words min</span></label>\n                  <textarea class=\"app-textarea\" id=\"Essay\" name=\"Essay\" data-name=\"Essay\" maxlength=\"5000\" placeholder=\"Tell us how you're making a difference in your community and why you carry the #pulseofperseverance...\" required></textarea>\n                </div>\n              </div>\n\n              <!-- Section: Supporting Files -->\n              <div class=\"app-section-title\">Supporting Files</div>\n              <div class=\"app-section-sub\">Upload a 60-second vertical video explaining why you possess the #pulseofperseverance and what this scholarship would mean to you.</div>\n              <div class=\"app-grid\">\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Video-Application-Link\">Video application <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Video-Application-Link\" name=\"Video-Application-Link\" data-name=\"Video Application Link\" type=\"text\" maxlength=\"256\" placeholder=\"Link to video (Dropbox, Google Drive, etc.)\" required />\n                </div>\n                <div class=\"app-field\">\n                  <label class=\"app-label\" for=\"Transcript-Link\">Transcript <span class=\"req\">*</span></label>\n                  <input class=\"app-input\" id=\"Transcript-Link\" name=\"Transcript-Link\" data-name=\"Transcript Link\" type=\"text\" maxlength=\"256\" placeholder=\"Link to transcript (Dropbox, Google Drive, etc.)\" required />\n                </div>\n              </div>\n\n              <!-- Submit first, then checkboxes stacked + centered below -->\n              <div class=\"app-submit-row\">\n                <button type=\"submit\" class=\"app-submit\">Submit application <span class=\"arrow\">&rarr;</span></button>\n              </div>\n\n              <div class=\"app-check-row\">\n                <label class=\"app-check\">\n                  <input type=\"checkbox\" id=\"checkbox-3\" name=\"checkbox-3\" data-name=\"Checkbox 3\" required />\n                  <span>I have read and agree with the P3 <a href=\"/app-terms-conditions#information-we-collect\">Privacy Policy</a>. <span class=\"req\">*</span></span>\n                </label>\n                <label class=\"app-check\">\n                  <input type=\"checkbox\" id=\"checkbox-2\" name=\"checkbox-2\" data-name=\"Checkbox 2\" />\n                  <span>I would like to receive news from P3.</span>\n                </label>\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- =============== WINNER SPOTLIGHT =============== -->\n    <section class=\"sch-section\" id=\"winners\">\n      <div class=\"sch-container\">\n        <div class=\"sch-section-head\">\n          <span class=\"section-tag eyebrow\">Recent Winners</span>\n          <h2>+100 students. <span class=\"accent\">One story</span> at a time.</h2>\n          <p>Every winner&rsquo;s journey is unique. Watch a few recent spotlights below, or scroll further to see the complete roster of everyone we&rsquo;ve funded since 2018.</p>\n        </div>\n        <div class=\"spot-filters\" id=\"spotFilters\" aria-label=\"Filter by year\">\n          <!-- populated by JS -->\n        </div>\n        <div class=\"spot-grid\" id=\"spotGrid\"><!-- populated by JS --></div>\n      </div>\n    </section>\n\n    <!-- =============== ALL PAST WINNERS =============== -->\n    <section class=\"sch-section soft\" id=\"all-winners\">\n      <img class=\"pastw-watermark\" src=\"https://tparis7.github.io/Scholarships-Page/pexels-george-pak-7973120.jpg\" alt=\"\" aria-hidden=\"true\" />\n      <div class=\"sch-container\">\n        <div class=\"sch-section-head\">\n          <span class=\"section-tag tag-light eyebrow\">All Past Winners</span>\n          <h2>National <span class=\"accent\">Awards</span> List.</h2>\n          <p>A living record of the students we&rsquo;ve funded &mdash; from the first scholarship in October 2018 to this month&rsquo;s recipient.</p>\n        </div>\n        <div class=\"pastw-wrap\">\n          <aside class=\"pastw-side\" id=\"pastwSide\" aria-label=\"Filter past winners by year\">\n            <!-- populated by JS -->\n          </aside>\n          <div class=\"pastw-list\" id=\"pastwList\"><!-- populated by JS --></div>\n        </div>\n      </div>\n    </section>\n\n    <!-- =============== FAQ =============== -->\n    <section class=\"sch-section faq-section\" id=\"faq\">\n      <div class=\"sch-container\">\n        <div class=\"sch-section-head\">\n          <span class=\"section-tag tag-light eyebrow\">FAQs</span>\n          <h2>Quick <span class=\"accent\">answers</span>.</h2>\n          <p>Still have a question? Email us at <a href=\"mailto:info@pulseofp3.org\" style=\"font-weight:500;\">info@pulseofp3.org</a>.</p>\n        </div>\n        <div class=\"faq-list\" id=\"faqList\">\n          <!-- FAQ items populated by JS (collapsed by default) -->\n        </div>\n      </div>\n    </section>\n\n  </main>\n\n  <!-- =============== FOOTER — matches live homepage exactly =============== -->\n  <!-- Structure mirrors `https://www.pulseofp3.org/` footer pulled Apr 22, 2026:\n       same PNG logo w/ srcset, same 4-col grid (2fr 1fr 1fr 1fr),\n       same column titles + link order, same relative URLs,\n       same LinkedIn/YouTube handles verbatim from live. -->\n  <!-- Footer — Apr 23, 2026 (R7e): innerHTML transplanted VERBATIM from JS Files - Live Pages/\n       fs-combined.js line 432. Same <footer class=\"p3-footer\"> wrapper, same 4-col grid,\n       same link order, same inline styles on .p3-footer-bottom (the live JS template uses\n       element-level inline styles for the bottom bar — preserved here). -->\n  <footer class=\"p3-footer\"><div class=\"p3-footer-grid\"><div class=\"p3-footer-brand\"><img src=\"https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg\" loading=\"lazy\" alt=\"P3 - Pulse of Perseverance\" class=\"p3-footer-logo\"><p class=\"p3-footer-tagline\">Unlocking life-changing opportunities for young visionaries. Free on iOS &amp; Android.</p><p class=\"p3-footer-location\">Chicago, IL &middot; Founded 2018</p><a href=\"https://www.pulseofp3.org/about/contact\" class=\"p3-footer-link p3-footer-contact\" style=\"align-self:flex-start\">Contact Us</a></div><div class=\"p3-footer-col\"><h4 class=\"p3-footer-col-title\">Platform</h4><a href=\"https://pulseofp3.org/for-students\" class=\"p3-footer-link\">For Students</a><a href=\"https://enterprise.pulseofp3.org/overview\" class=\"p3-footer-link\">For Institutions</a><a href=\"https://pulseofp3.org/for-mentors\" class=\"p3-footer-link\">For Mentors</a><a href=\"https://pulseofp3.org/scholarships\" class=\"p3-footer-link\">Scholarships</a></div><div class=\"p3-footer-col\"><h4 class=\"p3-footer-col-title\">About</h4><a href=\"https://pulseofp3.org/about/about\" class=\"p3-footer-link\">Our Story</a><a href=\"https://pulseofp3.org/about/about#team\" class=\"p3-footer-link\">Team</a><a href=\"https://drive.google.com/file/d/1Z4Ut00CNDaDnOla9-gCBinfzL8AKMzG2/view?usp=drive_link\" class=\"p3-footer-link\" target=\"_blank\" rel=\"noopener\">Annual Report</a><a href=\"/about/about#press\" class=\"p3-footer-link\">Press</a></div><div class=\"p3-footer-col\"><h4 class=\"p3-footer-col-title\">Connect</h4><a href=\"https://www.instagram.com/pulseofp3/\" class=\"p3-footer-link\">Instagram</a><a href=\"https://www.linkedin.com/company/pulseofperseverance/\" class=\"p3-footer-link\">LinkedIn</a><a href=\"https://www.youtube.com/@PulseofPerseverance\" target=\"_blank\" class=\"p3-footer-link\">YouTube</a><a href=\"https://pulseofp3.org/donate\" class=\"p3-footer-link\">Donate</a></div></div><div class=\"p3-footer-bottom\" style=\"display:flex;justify-content:center;align-items:center;gap:4px;padding-top:24px;flex-wrap:wrap;\"><p style=\"margin:0;color:rgba(255,255,255,0.4);font-size:12px;\">&copy; 2026 Pulse of Perseverance Project. All rights reserved.</p><a href=\"https://www.pulseofp3.org/app-terms-conditions\" class=\"p3-footer-link\" style=\"font-size:12px;text-decoration:underline;color:rgba(255,255,255,0.4);\">Terms &amp; Policies</a></div></footer>\n\n  <!-- Lightbox (populated dynamically) -->\n  <div class=\"spot-lightbox\" id=\"spotLightbox\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Winner video\">\n    <div class=\"spot-lightbox-inner\">\n      <button class=\"spot-lightbox-close\" id=\"spotLightboxClose\" aria-label=\"Close video\">\n        &larr; Close\n      </button>\n      <div id=\"spotLightboxFrame\"></div>\n    </div>\n  </div>\n\n</div><!-- /#sch-root -->\n\n\n\n";
  document.body.appendChild(root);

  // ═══ RE-PARENT NAV + OVERLAY + FOOTER OUT OF #sch-root ═══
  // CRITICAL for Webflow body font inheritance (Satoshi/30.006px) — see Donate R7 notes.
  (function reparent() {
    var _nav = root.querySelector('#p3nav');
    var _ovr = root.querySelector('#pp-mob-overlay');
    var _ftr = root.querySelector('.p3-footer');
    if (_nav) document.body.insertBefore(_nav, root);
    if (_ovr) document.body.insertBefore(_ovr, root);
    if (_ftr) document.body.appendChild(_ftr);
  })();

  // ═══ BEHAVIOR (verbatim from concept <script> blocks) ═══


/* =========================================================
   Pulse of Perseverance — Scholarship Page JS
   Concept file. Everything is scoped to #sch-root and this
   script block will port cleanly into a sch-combined.js
   injected via a loader (same pattern as mg/ps/fs/fm pages).
   ========================================================= */

/* -------- Scholarship winners (auto-generated from P3 Scholarship Winners.xlsx) -------- */
var SCH_WINNERS = [{"y":2018,"m":"October","n":"Caleb (last name TBD)","s":"Prairie View A&M University — Biology/Immunology","v":"LDxgONtunm0","src":"YouTube"},{"y":2018,"m":"November","n":"Alexis Lattimore","v":"qJAMuBmczCE","src":"YouTube"},{"y":2019,"m":"January","n":"Shalimar Jackson","s":"Greenville Technical College, South Carolina","v":"boAW9m6lvUI","src":"YouTube"},{"y":2019,"m":"February","n":"Tearra Samuels","s":"UCLA — Psychology & Cognitive Science","v":"7xMB2NlOiRg","src":"YouTube"},{"y":2019,"m":"May","n":"Keith Moree II","src":"LinkedIn/IG/FB"},{"y":2019,"m":"June","n":"Khristopher Fields","s":"University of Houston–Victoria","v":"ogXzIccjo-c","src":"YouTube"},{"y":2019,"m":"August","n":"Zaire Harris","s":"Illinois","v":"uXvQxZ8gJg4","src":"YouTube"},{"y":2019,"m":"November","n":"Meredith \"Mimi\" Kol Balfour","s":"Minnesota","v":"RP13qI81ZaA","src":"YouTube"},{"y":2019,"m":"December","n":"Joi Butler","s":"Oglethorpe University — Physics","v":"qhf1YXzV4RQ","src":"YouTube"},{"y":2020,"m":"January","n":"Nasir Jean Paul & Vincent Ooi","s":"Nasir: Dr. Michael M. Krop Senior HS, Miami, FL (co-winners that month)","src":"LinkedIn/IG/FB"},{"y":2020,"m":"February","n":"Camara Kelly","s":"Bladensburg, Maryland","v":"RSdqu259oSg","src":"YouTube"},{"y":2020,"m":"March","n":"Marcus Malik O'Connor Howard","s":"Dillard High School, Broward County, FL (originally Chicago)","v":"Q-4ZWc_fABs","src":"YouTube"},{"y":2020,"m":"April","n":"Jocelyn McCullough","s":"Justice High School, Falls Church, Virginia","v":"I2lI1lEUeA8","src":"YouTube"},{"y":2020,"m":"May","n":"Vanessa Mackey","s":"Detroit native — 1st gen college student at Spelman College","src":"LinkedIn/IG/FB"},{"y":2020,"m":"July","n":"[Multiple — \"Young Black Pilots\"]","s":"@pulseofp3 July 2020 recipients (group: Young Black Pilots campaign)","src":"LinkedIn/IG/FB"},{"y":2020,"m":"September","n":"Ky-mani Barnett","s":"Overcame homelessness","src":"LinkedIn/IG/FB"},{"y":2020,"m":"November","n":"Tahliek Palmer","src":"LinkedIn/IG/FB"},{"y":2021,"m":"January","n":"Kennedy Chastang","s":"Canton, Michigan → Howard University","src":"LinkedIn/IG/FB"},{"y":2021,"m":"February","n":"Ameen Muhammad","s":"Philadelphia → Howard University","src":"LinkedIn/IG/FB"},{"y":2021,"m":"March","n":"Yamini Freeman","s":"Chicago → Lake Forest College","src":"LinkedIn/IG/FB"},{"y":2021,"m":"April","n":"Armand Jacques","s":"Orange, New Jersey","src":"LinkedIn/IG/FB"},{"y":2021,"m":"May","n":"Mckenzie Washington","s":"Chicago native — National Honor Society scholar","src":"LinkedIn/IG/FB"},{"y":2021,"m":"June","n":"Jenny De La Cruz","v":"GYjp9HzdckI","src":"YouTube"},{"y":2021,"m":"July","n":"Micheala Ward","s":"Alabama State University","v":"nbp9qGsn3Jc","src":"YouTube"},{"y":2021,"m":"December","n":"Tafadzwa \"Taffy\" Mazarura","s":"University of North Carolina-Charlotte","src":"LinkedIn/IG/FB"},{"y":2022,"m":"January","n":"Isaiah Hallums","s":"Greenville Technical College, Greenville, South Carolina","v":"4RT4vqCN1Xs","src":"YouTube"},{"y":2022,"m":"March","n":"Tinaya Ware","s":"Memphis","src":"LinkedIn/IG/FB"},{"y":2022,"m":"April","n":"Jeremiah Johnson","s":"Beavercreek High School, Ohio","v":"Kh0F6Wg_KyY","src":"YouTube"},{"y":2022,"m":"May","n":"Alexis Courtney","s":"Nursing School (graduation update posted Nov 2024)","v":"6z2G9qfXlx4","src":"YouTube"},{"y":2022,"m":"June","n":"Dremere Woods","src":"LinkedIn/IG/FB"},{"y":2022,"m":"July","n":"Andre Allen","v":"ei9HQCezztw","src":"YouTube"},{"y":2022,"m":"August","n":"Dawn Isby","s":"University of Michigan College of Creative Studies","v":"XREVm-QLczs","src":"YouTube"},{"y":2022,"m":"September","n":"Devin Duncan","s":"Cincinnati, Ohio","v":"tAnkbvRqGwc","src":"YouTube"},{"y":2022,"m":"October","n":"DuWayne Portis","s":"Lindblom Math & Science Academy, Chicago, IL","v":"g0V2OZA657c","src":"YouTube"},{"y":2022,"m":"November","n":"Christian Davis","s":"Xavier University of Louisiana — Chemistry / Pre-med","v":"ZlUaVeV3tPc","src":"YouTube"},{"y":2022,"m":"December","n":"Grace Garner","v":"bE9KEF8nr6Q","src":"YouTube"},{"y":2023,"m":"January","n":"Angel Akujor","s":"Wesleyan Governors University","v":"kuVsNgnrAYA","src":"YouTube"},{"y":2023,"m":"February","n":"Sam Lankah","s":"Originally from Liberia (migrated to US)","v":"JHV6S7lwuwk","src":"YT video + social (name from social)"},{"y":2023,"m":"March","n":"Marley Thomson","s":"Originally from Harlem","v":"yhmlBuAocLM","src":"YT video + social (name from social)"},{"y":2023,"m":"April","n":"Devin Washington","s":"Houston Christian University — Kinesiology","v":"vgNMgnZ4_5g","src":"YouTube"},{"y":2023,"m":"May","n":"Chris Wyckoff","s":"Sandy Creek High School, Fayetteville, Georgia","v":"lh0Yk4bXqHE","src":"YouTube"},{"y":2023,"m":"June","n":"Ebony Crandle","s":"University of Southern California (from San Diego)","v":"K1sAqD-GAeg","src":"YouTube"},{"y":2023,"m":"July","n":"Aliyah Johnson","s":"Kennesaw State University (from Conyers, Georgia)","v":"dFc2HvtxlD4","src":"YouTube"},{"y":2023,"m":"August","n":"Edward Washington III","s":"MIT — Finance (from Chicago south side)","v":"i4ogBoSJLCk","src":"YouTube"},{"y":2023,"m":"September","n":"Tonie Washington","s":"Morris Brown College","v":"_oICCQOTPGs","src":"YouTube"},{"y":2023,"m":"October","n":"Joanna Adjei","s":"Loyola University Chicago","v":"Ox9clqiZZ4s","src":"YouTube"},{"y":2023,"m":"November","n":"Jaelon Nesbarry","s":"Xavier University of Louisiana — freshman, business management → financial analyst / upper-level tech","src":"LinkedIn/IG/FB"},{"y":2023,"m":"December","n":"Emmanuel Epongo Jr.","s":"Howard University — Business","v":"HstU2xOF-7o","src":"YouTube"},{"y":2024,"m":"January","n":"Kwabena Tyus","s":"School Without Walls, Washington, DC","v":"zVMN2_Y1Smg","src":"YouTube"},{"y":2024,"m":"March","n":"Israel \"Izzy\" Lewis","s":"Charlotte Christian School, Charlotte, NC → Wheaton College","v":"bDFKWggpihw","src":"YouTube"},{"y":2024,"m":"April","n":"Layla Williams","s":"Presented in person at P3's 1st annual fundraising gala May 2024","src":"LinkedIn/IG/FB"},{"y":2024,"m":"May","n":"Aryel Mason","src":"LinkedIn/IG/FB"},{"y":2024,"m":"June","n":"Isaac Hall","s":"Mild-mannered, observant — \"empowered\"","src":"LinkedIn/IG/FB"},{"y":2024,"m":"August","n":"Caleb Montgomery","s":"Leo High School (Chicago) → Saint Louis University — Business","v":"LsexY42_6bs","src":"YouTube"},{"y":2024,"m":"September","n":"Annie Givhan","s":"Howard University — Advertising (from Los Angeles)","v":"pU75mXpkEz8","src":"YouTube"},{"y":2024,"m":"October","n":"Brandon Henderson","s":"Long Beach, California native","src":"LinkedIn/IG/FB"},{"y":2024,"m":"November","n":"Angel Ortiz","s":"Howard University — Computer Information Systems major","src":"LinkedIn/IG/FB"},{"y":2024,"m":"December","n":"Kara Lewis","s":"McDonough, GA (originally Florida) → Ola HS — future trauma surgeon; BSU President","src":"LinkedIn/IG/FB"},{"y":2025,"m":"January","n":"Daniel Osuchukwu","s":"Towson University — Information Technology (PG County, MD)","v":"RbDnMQodVRA","src":"YouTube"},{"y":2025,"m":"February","n":"Ornella Parker","s":"Ascend Public Charter School → Vanderbilt Univ. (Brooklyn, NY)","v":"d8_lamZHoIw","src":"YouTube"},{"y":2025,"m":"March","n":"Nohman Sohail","s":"Born in Brooklyn","src":"LinkedIn/IG/FB"},{"y":2025,"m":"April","n":"Justin Harris","s":"Talented DJ","src":"LinkedIn/IG/FB"},{"y":2025,"m":"May","n":"Ian Dunn","s":"Leo Catholic High School","src":"LinkedIn/IG/FB"},{"y":2025,"m":"June","n":"Daniel Jackson","s":"Leo Catholic High School — recent graduate","src":"LinkedIn/IG/FB"},{"y":2025,"m":"July","n":"Joshua Smith","s":"Honor roll scholar; 2024 Top Teens of America Changemaker of the Year; 100+ volunteer hours","src":"LinkedIn/IG/FB"},{"y":2025,"m":"August","n":"Carlin Henry","s":"Leo Catholic HS → Eastern Illinois University — Mech. Eng.","v":"tAup5WllKpk","src":"YouTube"},{"y":2025,"m":"September","n":"Jeremy Coleman","s":"Univ. of Maryland Eastern Shore — CS/Volleyball (Central IL)","v":"qvLIPSLhLUg","src":"YouTube"},{"y":2025,"m":"October","n":"La'Darrius Devonte Irvin","s":"Southern University — biology; football coach; volunteer firefighter; aspiring cardiologist","src":"LinkedIn/IG/FB"},{"y":2025,"m":"November","n":"Kaitlin Phenix","src":"LinkedIn/IG/FB"},{"y":2025,"m":"December","n":"Akira Lawrence","s":"Frazier Mountain High School, Lebec, California","v":"ygDx7VAO9XM","src":"YouTube"},{"y":2026,"m":"January","n":"Jaland Green","s":"Raised in South Central L.A.","src":"LinkedIn/IG/FB"},{"y":2026,"m":"February","n":"Leah O'Brien","s":"Raised by a hardworking single mother in a Caribbean family","v":"piQ594-b11E","src":"YT video + social (name from social)"}];

var SCH_FAQS = [
  {
    q: 'Who can apply, and how?',
    a: 'Any U.S.-based <strong>HS student (grades 9&ndash;12)</strong> or <strong>currently enrolled undergraduate college student</strong> who is active on the P3 app and embodies the <strong>#pulseofperseverance</strong> can apply. We look closely at authenticity, ambition, and engagement with your mentor &mdash; not grades or prestige.<br/><br/>Applications are due on the <strong>1st of every month</strong>. Scroll up to the <a href="#apply">application form</a> on this page and fill in every required field &mdash; including a 250-word essay, a 60-second video, and a link to your transcript.'
  },
  {
    q: 'Do I need to read the Pulse of Perseverance book?',
    a: 'No. Reading the book was part of the scholarship when it started in 2018, and some scholarship websites still list that older process. Today you apply only with the form on this page: a 250-word essay, a 60-second video and a link to your transcript. We don&rsquo;t accept applications by email or through the old Google Form.'
  },
  {
    q: 'Do I have to be on the P3 app to apply?',
    a: 'Yes. You must be registered on the P3 <a href="/download">mobile app</a> and connected to a mentor. Engaged mentees have a higher chance of being selected.'
  },
  {
    q: 'What should my 60-second video include?',
    a: 'Record vertical video from your phone and speak directly to us about why you possess the <strong>#pulseofperseverance</strong> and what this scholarship would mean to you. Note: videos become the property of Pulse of Perseverance and may be posted on our social channels.'
  },
  {
    q: 'How much is the scholarship worth?',
    a: 'Each month&rsquo;s winner receives <strong>$1,000</strong>. HS scholarships help with school fees, supplies, uniforms, and college application fees. College scholarships help with books, fees, and advanced-degree applications. We&rsquo;ve awarded over $100,000 since 2018.'
  },
  {
    q: 'When will I know if I won, and when do I get paid?',
    a: 'Winners are announced on a rolling basis each month via our website and social media. If you apply one month and don&rsquo;t see your name, stick around &mdash; we re-review applications throughout the year.<br/><br/>All scholarship checks are sent within <strong>14 business days</strong> after the public announcement of the winner, once you&rsquo;ve submitted all required documentation to claim the award.'
  },
  {
    q: 'Can I apply more than once?',
    a: 'Yes &mdash; new winners are announced every month, so there are many opportunities to be selected. If you didn&rsquo;t win in a prior month, you can reapply in future months.'
  }
];

/* -------- Nav scroll-darken + hamburger toggle --------
   Apr 23, 2026 (R7e): wiring matches fs-combined.js (lines 438-460) verbatim.
   IDs switched to #hamburger + #pp-mob-overlay so FS selectors apply 1:1.
   Scroll threshold bumped 50→50 to match FS behavior (was 30 in prior iterations). */
(function() {
  var nav = document.querySelector('.p3-nav');
  window.addEventListener('scroll', function() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  var hamburger = document.getElementById('hamburger');
  var mobOverlay = document.getElementById('pp-mob-overlay');
  if (hamburger && mobOverlay) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('open');
      mobOverlay.classList.toggle('open');
      document.body.style.overflow = mobOverlay.classList.contains('open') ? 'hidden' : '';
    });
    mobOverlay.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        hamburger.classList.remove('open');
        mobOverlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
})();

/* -------- Utility helpers -------- */
function esc(str) {
  if (str == null) return '';
  return String(str).replace(/[&<>"']/g, function(c) {
    return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
  });
}

/* -------- Remote winners feed (Option A — R8f, Apr 24) --------
   Fetch winners.json from GitHub Pages on every page load. If it succeeds, replace
   the embedded SCH_WINNERS fallback above and fire every registered re-render so
   Recent Winners + All Past Winners pick up the new data. Thomas's monthly workflow:
   edit winners.json in the GitHub repo, commit, done — no sch-combined.js push needed
   for winner list updates. The embedded array remains as the failsafe if GitHub or
   the fetch ever errors. Cache-buster uses today's date (not Date.now) so repeated
   loads on the same day hit the CDN cache (not every load pulls fresh). */
var SCH_REFRESH_CALLBACKS = [];
function registerWinnersRefresh(fn) { SCH_REFRESH_CALLBACKS.push(fn); }
(function fetchRemoteWinners() {
  var url = 'https://tparis7.github.io/Scholarships-Page/winners.json?v=' + (new Date()).toISOString().slice(0,10);
  try {
    fetch(url, { cache: 'no-cache' })
      .then(function(r) { return r.ok ? r.json() : Promise.reject('http ' + r.status); })
      .then(function(data) {
        if (!Array.isArray(data) || !data.length) return;
        SCH_WINNERS = data;
        SCH_REFRESH_CALLBACKS.forEach(function(fn) { try { fn(); } catch (e) { /* per-callback swallow */ } });
      })
      .catch(function() { /* silent — embedded SCH_WINNERS remains */ });
  } catch (e) { /* older browsers w/o fetch: same silent fallback */ }
})();

/* -------- Winner Spotlight — YouTube grid + year filter -------- */
(function() {
  var grid = document.getElementById('spotGrid');
  var filters = document.getElementById('spotFilters');
  if (!grid || !filters) return;

  // Only winners with a YouTube video ID for the spotlight reel.
  var withVideo = SCH_WINNERS.filter(function(w) { return w.v; });
  // Newest first.
  withVideo.sort(function(a, b) {
    if (a.y !== b.y) return b.y - a.y;
    var order = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    return order.indexOf(b.m) - order.indexOf(a.m);
  });

  var years = Array.from(new Set(withVideo.map(function(w){return w.y;}))).sort(function(a,b){return b-a;});
  var activeYear = 'all';

  function renderFilters() {
    var html = '<button class="spot-chip ' + (activeYear === 'all' ? 'active' : '') + '" data-year="all">All years</button>';
    years.forEach(function(y) {
      html += '<button class="spot-chip ' + (activeYear == y ? 'active' : '') + '" data-year="' + y + '">' + y + '</button>';
    });
    filters.innerHTML = html;
    filters.querySelectorAll('.spot-chip').forEach(function(c) {
      c.addEventListener('click', function() {
        var v = this.getAttribute('data-year');
        activeYear = v === 'all' ? 'all' : parseInt(v, 10);
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    var list = activeYear === 'all' ? withVideo.slice(0, 9) : withVideo.filter(function(w){return w.y === activeYear;});
    // Toggle `.all-years` class so CSS can hide the 9th card on mobile (keeps 2x4=8 grid).
    if (activeYear === 'all') grid.classList.add('all-years'); else grid.classList.remove('all-years');
    if (!list.length) {
      grid.innerHTML = '<div style="grid-column:1/-1; padding:48px; text-align:center; color:var(--sch-muted);">No video winners in this year yet.</div>';
      return;
    }
    grid.innerHTML = list.map(function(w) {
      // Use the medium-quality YouTube thumbnail so the grid stays fast.
      var thumb = 'https://i.ytimg.com/vi/' + w.v + '/hqdefault.jpg';
      return (
        '<article class="spot-card" data-video="' + esc(w.v) + '" data-name="' + esc(w.n) + '">' +
          '<div class="spot-thumb" role="button" tabindex="0" aria-label="Play ' + esc(w.m) + ' ' + w.y + ' scholarship winner">' +
            '<img src="' + thumb + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + esc(w.v) + '/mqdefault.jpg\';" />' +
            '<div class="spot-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>' +
          '</div>' +
          '<div class="spot-meta">' +
            '<div class="spot-date">' + esc(w.m) + ' ' + w.y + '</div>' +
            '<div class="spot-name">' + esc(w.n) + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    grid.querySelectorAll('.spot-card').forEach(function(card) {
      var vid = card.getAttribute('data-video');
      var open = function() { openLightbox(vid); };
      card.querySelector('.spot-thumb').addEventListener('click', open);
      card.querySelector('.spot-thumb').addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  renderFilters();
  renderGrid();

  // R8f: re-render when winners.json fetch resolves with fresh data
  registerWinnersRefresh(function() {
    withVideo = SCH_WINNERS.filter(function(w) { return w.v; });
    withVideo.sort(function(a, b) {
      if (a.y !== b.y) return b.y - a.y;
      var order = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return order.indexOf(b.m) - order.indexOf(a.m);
    });
    years = Array.from(new Set(withVideo.map(function(w){return w.y;}))).sort(function(a,b){return b-a;});
    activeYear = 'all';
    renderFilters();
    renderGrid();
  });
})();

/* -------- Lightbox -> YouTube direct-open --------
   Error 153 root causes: (1) some of the winner videos have embedding restricted by the
   uploader; (2) file:// origin + iframe embeds trigger stricter YouTube policies;
   (3) even youtube-nocookie doesn't help when either (1) or (2) is true.
   The reliable fix is to open the video on youtube.com/watch in a new tab, which has
   no embed gate. Keeps the poster-click UX; only the playback surface changes. */
function openLightbox(videoId) {
  window.open('https://www.youtube.com/watch?v=' + videoId, '_blank', 'noopener,noreferrer');
}
(function() {
  var lb = document.getElementById('spotLightbox');
  if (!lb) return;
  function close() {
    lb.classList.remove('open');
    document.getElementById('spotLightboxFrame').innerHTML = '';
    document.body.style.overflow = '';
  }
  document.getElementById('spotLightboxClose').addEventListener('click', close);
  lb.addEventListener('click', function(e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });
})();

/* -------- All Past Winners — year-sidebar + list -------- */
(function() {
  var side = document.getElementById('pastwSide');
  var list = document.getElementById('pastwList');
  if (!side || !list) return;

  var PAGE_SIZE = 10;
  var years = Array.from(new Set(SCH_WINNERS.map(function(w){return w.y;}))).sort(function(a,b){return b-a;});
  var counts = {};
  SCH_WINNERS.forEach(function(w){ counts[w.y] = (counts[w.y]||0) + 1; });
  var activeYear = 'all';
  var page = 1;

  function renderSide() {
    var html = '<div class="label">Filter by year</div>';
    html += '<button class="pastw-year-btn ' + (activeYear==='all'?'active':'') + '" data-year="all">All years <span class="count">' + SCH_WINNERS.length + '</span></button>';
    years.forEach(function(y) {
      html += '<button class="pastw-year-btn ' + (activeYear==y?'active':'') + '" data-year="' + y + '">' + y + ' <span class="count">' + counts[y] + '</span></button>';
    });
    side.innerHTML = html;
    side.querySelectorAll('.pastw-year-btn').forEach(function(b) {
      b.addEventListener('click', function() {
        var v = this.getAttribute('data-year');
        activeYear = v === 'all' ? 'all' : parseInt(v, 10);
        page = 1;
        renderSide();
        renderList();
      });
    });
  }

  function renderList() {
    var items = activeYear === 'all' ? SCH_WINNERS.slice() : SCH_WINNERS.filter(function(w){return w.y === activeYear;});
    // Sort newest first
    items.sort(function(a,b) {
      if (a.y !== b.y) return b.y - a.y;
      var order = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return order.indexOf(b.m) - order.indexOf(a.m);
    });
    if (!items.length) {
      list.innerHTML = '<div class="pastw-empty">No winners for this year.</div>';
      return;
    }
    var total = items.length;
    var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (page > totalPages) page = totalPages;
    var start = (page - 1) * PAGE_SIZE;
    var pageItems = items.slice(start, start + PAGE_SIZE);

    var rowsHtml = pageItems.map(function(w) {
      var watchHtml = w.v
        ? '<a class="watch" href="#" data-video="' + esc(w.v) + '" aria-label="Watch video for ' + esc(w.n) + '">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Watch</a>'
        : '<span class="no-video">Social spotlight</span>';
      return (
        '<div class="pastw-row">' +
          '<div class="when">' + esc(w.m) + ' ' + w.y + '</div>' +
          '<div class="who"><h4>' + esc(w.n) + '</h4></div>' +
          watchHtml +
        '</div>'
      );
    }).join('');

    // Pagination controls
    var pagerHtml = '';
    if (totalPages > 1) {
      var from = start + 1;
      var to = Math.min(start + PAGE_SIZE, total);
      pagerHtml = '<div class="pastw-pager">' +
        '<div class="pastw-pager-info">Showing <strong>' + from + '&ndash;' + to + '</strong> of ' + total + '</div>' +
        '<div class="pastw-pager-ctrls">' +
          '<button class="pastw-pg-btn" data-pg="prev" ' + (page === 1 ? 'disabled' : '') + ' aria-label="Previous page">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
          '</button>';
      // page number buttons (show all if ≤7 pages, else condense)
      var nums = [];
      if (totalPages <= 7) {
        for (var i = 1; i <= totalPages; i++) nums.push(i);
      } else {
        nums.push(1);
        if (page > 3) nums.push('…');
        for (var j = Math.max(2, page - 1); j <= Math.min(totalPages - 1, page + 1); j++) nums.push(j);
        if (page < totalPages - 2) nums.push('…');
        nums.push(totalPages);
      }
      nums.forEach(function(n) {
        if (n === '…') {
          pagerHtml += '<span class="pastw-pg-ellipsis">…</span>';
        } else {
          pagerHtml += '<button class="pastw-pg-btn ' + (n === page ? 'active' : '') + '" data-pg="' + n + '">' + n + '</button>';
        }
      });
      pagerHtml += '<button class="pastw-pg-btn" data-pg="next" ' + (page === totalPages ? 'disabled' : '') + ' aria-label="Next page">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';
    }

    list.innerHTML = rowsHtml + pagerHtml;

    list.querySelectorAll('a.watch').forEach(function(a) {
      a.addEventListener('click', function(e) {
        e.preventDefault();
        openLightbox(this.getAttribute('data-video'));
      });
    });
    list.querySelectorAll('.pastw-pg-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (this.hasAttribute('disabled')) return;
        var v = this.getAttribute('data-pg');
        if (v === 'prev') page = Math.max(1, page - 1);
        else if (v === 'next') page = Math.min(totalPages, page + 1);
        else page = parseInt(v, 10);
        renderList();
        // Scroll back to section top so the new page is visible
        var sec = document.getElementById('all-winners');
        if (sec) window.scrollTo({ top: sec.offsetTop - 80, behavior: 'smooth' });
      });
    });
  }

  renderSide();
  renderList();

  // R8f: re-render All Past Winners when winners.json fetch resolves with fresh data
  registerWinnersRefresh(function() {
    years = Array.from(new Set(SCH_WINNERS.map(function(w){return w.y;}))).sort(function(a,b){return b-a;});
    counts = {};
    SCH_WINNERS.forEach(function(w){ counts[w.y] = (counts[w.y]||0) + 1; });
    activeYear = 'all';
    page = 1;
    renderSide();
    renderList();
  });
})();

/* -------- FAQ accordion (closed by default, one-at-a-time) -------- */
(function() {
  var wrap = document.getElementById('faqList');
  if (!wrap) return;
  wrap.innerHTML = SCH_FAQS.map(function(f, i) {
    return (
      '<div class="faq-item" data-i="' + i + '">' +
        '<button class="faq-q" aria-expanded="false" aria-controls="faq-a-' + i + '">' +
          '<span>' + esc(f.q) + '</span>' +
          '<span class="faq-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>' +
        '</button>' +
        '<div class="faq-a" id="faq-a-' + i + '" role="region"><div class="faq-a-inner">' + f.a + '</div></div>' +
      '</div>'
    );
  }).join('');
  wrap.querySelectorAll('.faq-item').forEach(function(item) {
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function() {
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      // One-at-a-time behavior: close siblings
      if (open) {
        wrap.querySelectorAll('.faq-item').forEach(function(other) {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          }
        });
      }
    });
  });
})();

/* -------- Form submission — routes to EXISTING Webflow form collector + Zapier + Retool
   Apr 24 R8d: POSTs to Webflow's internal form endpoint with the same pageId + elementId
   that the live /apply-for-scholarship form uses, so the existing Zapier integration picks
   up the submission and pushes to Retool with zero pipeline changes. Captured the exact
   endpoint + payload shape by intercepting a live submission on /apply-for-scholarship.
   Validation still uses browser HTML5 (checkValidity) so type=email / required catch the
   obvious user errors before we fire the POST. */
(function() {
  var form = document.getElementById('wf-form-Scholarship-Application');
  if (!form) return;
  var WF_SITE_ID = '69b02f65f0068e9fb16f09f7';
  var WF_PAGE_ID = '69b02f65f0068e9fb16f0af0';        // apply-for-scholarship — where Zapier is wired
  var WF_ELEMENT_ID = 'cec27ca6-5ea0-2df6-a288-1a8528599bec';
  var WF_FORM_NAME = 'Scholarship Application';
  var WF_DOMAIN = 'www.pulseofp3.org';
  var ENDPOINT = 'https://webflow.com/api/v1/form/' + WF_SITE_ID;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var succ = document.getElementById('appSuccess');
    var err = document.getElementById('appError');
    succ.classList.remove('show');
    err.classList.remove('show');
    // Browser HTML5 validation first — catches missing required / invalid email / etc.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Build the form-encoded body Webflow expects. Field keys use `data-name` attr
    // (human-readable) not `name` attr — that's how the internal endpoint routes fields.
    var parts = [
      'name=' + encodeURIComponent(WF_FORM_NAME),
      'pageId=' + encodeURIComponent(WF_PAGE_ID),
      'elementId=' + encodeURIComponent(WF_ELEMENT_ID),
      'domain=' + encodeURIComponent(WF_DOMAIN),
      'collectionId=',
      'itemSlug=',
      'source=' + encodeURIComponent(location.href),
      'test=false',
    ];
    form.querySelectorAll('input, textarea, select').forEach(function(el) {
      if (!el.name) return;
      var key = el.getAttribute('data-name') || el.name;
      var val;
      if (el.type === 'checkbox') { val = el.checked ? 'true' : 'false'; }
      else if (el.type === 'radio') { if (!el.checked) return; val = el.value; }
      else { val = el.value; }
      // Webflow's native forms on /apply-for-scholarship double-encode the field key on
      // the wire, but verified Apr 24 that Webflow accepts single-encoded keys too —
      // Thomas's staging submission landed in the Forms panel with all fields mapped
      // correctly via single-encoded. Keep single-encoding (simpler + proven working).
      parts.push('fields%5B' + encodeURIComponent(key) + '%5D=' + encodeURIComponent(val));
    });
    var body = parts.join('&');

    // Disable the submit button while in-flight so users can't double-submit.
    var btn = form.querySelector('button[type=submit], input[type=submit]');
    var origLabel = btn ? btn.innerHTML : null;
    if (btn) { btn.disabled = true; btn.innerHTML = 'Submitting&hellip;'; }

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'Accept': 'application/json' },
      body: body,
    }).then(function(res) {
      if (btn) { btn.disabled = false; btn.innerHTML = origLabel; }
      if (res.ok) {
        succ.classList.add('show');
        succ.scrollIntoView({ behavior: 'smooth', block: 'center' });
        form.reset();
      } else {
        err.textContent = 'Something went wrong while submitting (status ' + res.status + '). Please try again or email us at help@pulseofp3.org.';
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }).catch(function(e) {
      if (btn) { btn.disabled = false; btn.innerHTML = origLabel; }
      err.textContent = 'Network error: ' + (e && e.message ? e.message : 'could not reach server') + '. Please try again or email help@pulseofp3.org.';
      err.classList.add('show');
      err.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
})();


/* --- Hero CTA: Watch Winner Stories → scroll to #winners with nav offset
   (v1.0.1 first attempt used getElementById which collided with a
   Webflow-native "#winners" element left over at the top of the DOM
   — offsetTop 0 — so the scroll went nowhere. v1.0.2 scopes the lookup
   to #sch-root AND uses getBoundingClientRect for page-absolute Y so
   the offset math works regardless of offsetParent nesting.) */
document.addEventListener('click', function(e){
  var a = e.target && e.target.closest && e.target.closest('#sch-root a[href="#winners"], a[data-sch-scroll="winners"]');
  if (!a) return;
  var root = document.getElementById('sch-root');
  var sec = root ? root.querySelector('#winners') : null;
  if (!sec) return;
  e.preventDefault();
  var absY = sec.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({ top: absY - 80, behavior: 'smooth' });
});

})();

/* p3-rail:start */
/* p3-rail v1.3 (Nov 12 2026). Source: Website Folder/site-chrome/rail.js, applied by apply-rail.py.
   Safari paints its own chrome in the page's body background colour: the side rail on a folded
   iPhone Duo, the bars on other iPhones, the overscroll area. The body was white, so a maroon
   hero looked cut off beside a white rail. This keeps the body colour in step with the sections
   at the right edge of the view, so the rail continues the page. Touch devices only. Nothing the
   visitor sees inside the page changes: body children that relied on the white body get it
   as their own background first.
   v1.1: the colour BLENDS between two sections as their boundary crosses the middle half of the
   view (it used to flip at the midpoint), and the first colour fades in as soon as the hero
   lands. Measured on the Duo: Safari's rail follows per-frame changes and CSS transitions in
   step with the page.
   v1.2: understands a preset first-paint colour (see sync).
   v1.3: forces a 1px repaint with each colour change so Safari applies it at once (see sync). */
(function () {
  if (window.__p3Rail) return;
  window.__p3Rail = 1;
  if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) return;
  if (!document.elementsFromPoint) return;
  var MEDIA = [50, 18, 28, 1]; // behind a full-bleed photo or video: the heroes' dark maroon
  var FADE = 'background-color .35s ease';
  var orig = null, last = '', queued = false, scrolled = false, canFade = null, ping = null;
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null;

  function parse(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    if (p.length < 3 || isNaN(p[0])) return null;
    return [p[0], p[1], p[2], p.length > 3 && !isNaN(p[3]) ? p[3] : 1];
  }
  function gradient(layer) {
    var stops = layer.match(/rgba?\([^)]+\)/g);
    if (!stops) return null;
    var r = 0, g = 0, b = 0, a = 0, n = 0;
    for (var i = 0; i < stops.length; i++) {
      var c = parse(stops[i]);
      if (!c) continue;
      r += c[0] * c[3]; g += c[1] * c[3]; b += c[2] * c[3]; a += c[3]; n++;
    }
    if (!n || a === 0) return null;
    return [r / a, g / a, b / a, a / n];
  }
  // background-image is a comma list of layers, top first; split it outside parentheses.
  function split(img) {
    var out = [], depth = 0, start = 0;
    for (var i = 0; i < img.length; i++) {
      var ch = img.charAt(i);
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) { out.push(img.slice(start, i)); start = i + 1; }
    }
    out.push(img.slice(start));
    return out;
  }
  // One element's paint, top first. MEDIA marks a full-bleed photo or video.
  function layersOf(el, vw) {
    if (cache) { var hit = cache.get(el); if (hit) return hit; }
    var cs = getComputedStyle(el), out = [];
    if (cs.visibility !== 'hidden' && parseFloat(cs.opacity) >= 0.05) {
      var wide = el.getBoundingClientRect().width >= vw * 0.9;
      var tag = el.tagName;
      if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'PICTURE') {
        if (wide) out.push(MEDIA);
      } else {
        var img = cs.backgroundImage || 'none';
        if (img !== 'none') {
          var parts = split(img);
          for (var i = 0; i < parts.length; i++) {
            if (parts[i].indexOf('gradient') !== -1) { var gr = gradient(parts[i]); if (gr) out.push(gr); }
            else if (parts[i].indexOf('url(') !== -1 && wide) out.push(MEDIA);
          }
        }
        var bg = parse(cs.backgroundColor);
        if (bg && bg[3] > 0.02) out.push(bg);
      }
    }
    if (cache) cache.set(el, out);
    return out;
  }
  // The colour at the right edge of the view, y px down.
  function colourAt(y, vw) {
    var stack = document.elementsFromPoint(vw - 3, Math.round(y));
    var layers = [], base = [orig[0], orig[1], orig[2]], done = false;
    for (var i = 0; i < stack.length && !done; i++) {
      var el = stack[i];
      if (el === document.body || el === document.documentElement) break;
      var ls = layersOf(el, vw);
      for (var j = 0; j < ls.length; j++) {
        if (ls[j] === MEDIA) {
          // A photo under a mostly opaque wash reads as the wash; otherwise as the heroes' maroon.
          var cov = 0, acc = [0, 0, 0];
          for (var m = layers.length - 1; m >= 0; m--) {
            var t = layers[m], ta = Math.min(1, t[3]);
            acc = [t[0] * ta + acc[0] * (1 - ta), t[1] * ta + acc[1] * (1 - ta), t[2] * ta + acc[2] * (1 - ta)];
            cov = ta + cov * (1 - ta);
          }
          base = cov >= 0.6 ? [acc[0] / cov, acc[1] / cov, acc[2] / cov] : [MEDIA[0], MEDIA[1], MEDIA[2]];
          done = true; break;
        }
        layers.push(ls[j]);
        if (ls[j][3] >= 0.98) { done = true; break; }
      }
    }
    var c = base;
    for (var k = layers.length - 1; k >= 0; k--) {
      var l = layers[k], a = Math.min(1, l[3]);
      c = [l[0] * a + c[0] * (1 - a), l[1] * a + c[1] * (1 - a), l[2] * a + c[2] * (1 - a)];
    }
    return c;
  }
  function near(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 9; }
  // Blend the section above with the section below while their boundary crosses the middle half.
  function sample() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var y1 = vh * 0.25, y2 = vh * 0.75;
    var c1 = colourAt(y1, vw), c2 = colourAt(y2, vw), c = c1;
    if (!near(c1, c2)) {
      var lo = y1, hi = y2;
      for (var i = 0; i < 6; i++) {
        var mid = (lo + hi) / 2;
        if (near(colourAt(mid, vw), c1)) lo = mid; else hi = mid;
      }
      var t = (y2 - (lo + hi) / 2) / (y2 - y1);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      t = t * t * (3 - 2 * t);
      c = [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
    }
    return 'rgb(' + Math.round(c[0]) + ', ' + Math.round(c[1]) + ', ' + Math.round(c[2]) + ')';
  }
  // Body children that showed the body's own colour keep it once the body starts changing.
  function guard() {
    var kids = document.body.children, fill = 'rgb(' + orig[0] + ', ' + orig[1] + ', ' + orig[2] + ')';
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.__p3RailSeen) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'NOSCRIPT') continue;
      var cs = getComputedStyle(el);
      if (cs.display === 'none') continue;
      el.__p3RailSeen = 1;
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.position === 'sticky') continue;
      var bg = parse(cs.backgroundColor);
      if ((!bg || bg[3] < 0.02) && (cs.backgroundImage || 'none') === 'none') el.style.backgroundColor = fill;
    }
  }
  function sync() {
    var byScroll = scrolled;
    queued = false; scrolled = false;
    var body = document.body;
    if (!body) return;
    if (!orig) {
      var bcs = getComputedStyle(body), o = parse(bcs.backgroundColor);
      // v1.2: a page may preset the body colour for its first paint, before this file arrives
      // (<style id="p3-rail-initial"> in the page's Webflow head code). The body's computed colour
      // is then the hero's, not the page's base, so the base stays the white every page had.
      var preset = document.getElementById('p3-rail-initial');
      orig = !preset && o && o[3] > 0.5 ? [Math.round(o[0]), Math.round(o[1]), Math.round(o[2])] : [255, 255, 255];
      // Fade only if the page has no transition of its own on the body.
      canFade = !/[1-9]/.test(bcs.transitionDuration || '0s');
    }
    guard();
    var c = sample();
    if (c === last) return;
    last = c;
    // Scrolling drives the colour frame by frame; anything else (load, late content, rotation) fades.
    if (canFade) body.style.transition = byScroll ? 'none' : FADE;
    body.style.backgroundColor = c;
    // v1.3: Safari only picks the new body colour up with the page's next paint. With nothing else
    // repainting, the rail trailed the scroll by 0.1-0.3s in uneven steps (measured on the Duo from
    // a screen recording). Recolouring a 1px, near-transparent fixed element forces that paint, and
    // the rail then follows within a frame or two.
    if (!ping) {
      ping = document.createElement('div');
      ping.setAttribute('aria-hidden', 'true');
      ping.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:.02;pointer-events:none;z-index:2147483000';
      // On <html>, not <body>: the bundles hide every body child that is not their own root.
      document.documentElement.appendChild(ping);
    }
    ping.style.backgroundColor = c;
  }
  function queue(e) {
    if (e && e.type === 'scroll') scrolled = true;
    if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(sync); }
  }
  function reset() { if (cache) cache = new WeakMap(); queue(); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', reset);
  window.addEventListener('load', reset);
  document.addEventListener('DOMContentLoaded', queue);
  [0, 300, 900, 2000, 4000].forEach(function (t) { setTimeout(reset, t); });
  // The hero is injected a moment after this runs: pick its colour up the frame it lands.
  if (window.MutationObserver) {
    var start = function () {
      if (!document.body) return;
      var mo = new MutationObserver(reset);
      mo.observe(document.body, { childList: true, subtree: true });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); // the bundles reveal the page by a body class
      setTimeout(function () { mo.disconnect(); }, 8000);
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  queue();
})();
/* p3-navwide v1 (Nov 12 2026). Source: Website Folder/site-chrome/navwide.js, applied with rail.js
   by apply-rail.py. The full navigation (logo, four links, Enterprise and Login) needs 780px, but
   every page switched to the menu button at 991px. An open iPhone Duo is 951px wide in Safari, so
   it got the phone menu on a tablet-wide screen. From 860 to 991px the full bar now shows. The
   selectors out-rank the nav spec's and the pages' own 991px rules, whatever order the styles load in. */
(function () {
  if (window.__p3NavWide) return;
  window.__p3NavWide = 1;
  var css = '@media (min-width: 860px) and (max-width: 991px) {' +
    'html body .p3-nav .p3-nav-links, html body .p3-nav .p3-nav-actions { display: flex !important; }' +
    'html body .p3-nav .pp-mob-menu { display: none !important; }' +
    'html body .p3-nav { padding: 16px 32px !important; height: auto !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-nav-wide';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-phone v1 (Nov 29 2026). Source: Website Folder/site-chrome/phone.js, applied with rail.js, navwide.js and
   seasonal-strip/strip.js by apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   Phones and small tablets: a page's pair of call-to-action buttons sits side by side instead of stacked
   (Thomas, Nov 29 2026: "most pages ... except for the home page"). Each pair is named by its page's own row
   class, so the homepage (not listed) keeps its stacked buttons. The rules carry !important because the pages
   stack these rows with their own, sometimes id-scoped, rules; nothing outside these rows is touched.
   Labels never wrap: the buttons share the row equally while their labels fit, and a longer label takes the
   room it needs. */
(function () {
  if (window.__p3Phone) return;
  window.__p3Phone = 1;
  var ROWS = [
    '.fm-hero-buttons',          // /for-students, /for-mentors: hero
    '#ab-root .ab-hero-buttons', // /about: hero
    '#ab-root .cta-buttons',     // /about: closing call to action
    '.sch-hero-buttons',         // /scholarships: hero
    '.wa-hero-cta-row',          // /platform: hero
    '#dn-root .dn-hero-actions'  // /donate: hero
  ];
  var row = ROWS.map(function (r) { return 'html body ' + r; }).join(', ');
  var btn = ROWS.map(function (r) { return 'html body ' + r + ' > a, html body ' + r + ' > button'; }).join(', ');
  var css = '@media (max-width: 768px) {' +
    row + ' { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: stretch !important; justify-content: center !important; gap: 10px !important; width: 100% !important; max-width: 440px !important; margin-left: auto !important; margin-right: auto !important; }' +
    btn + ' { flex: 1 1 0 !important; min-width: max-content !important; width: auto !important; margin: 0 !important; padding-left: 14px !important; padding-right: 14px !important; font-size: clamp(12.5px, 3.6vw, 14px) !important; white-space: nowrap !important; justify-content: center !important; text-align: center !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-phone';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-season v3 (Nov 29 2026). Source: Website Folder/site-chrome/seasonal-strip/strip.js, applied with rail.js
   and navwide.js by ../apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   A seasonal band above the page: at both ends, small ridges and Christmas trees that shrink toward the middle,
   and holiday lights that climb off the top edge before the message, so the middle holds only the words, one line of copy with a link. It bleeds into the page: snow and icicles hang off its
   left and right ends, and flakes fall from it over the top of the page and fade out. Snow and lights are
   still for visitors who turn motion off. The fixed .p3-nav rides just below it and returns to the top once
   the strip has scrolled away. The X hides it for the rest of the browser tab (reloads included); a new tab
   shows it again (Thomas, Nov 29: keep it that way).
   Shows by Chicago date (PLAN at the bottom): Giving Tuesday through Dec 1, holidays Dec 2 to Dec 31, then
   nothing. ?p3season=gt|holiday|mentor|off forces a phase for checking.
   P3Season.mount({ look, phase, force }) draws it on demand (the mock-up scripts use this). */
(function () {
  if (window.P3Season) return;
  var MSG = {
    gt: { k: "This Giving Tuesday,", t: "unlock opportunity for a young visionary.", cta: "Give today", href: "https://www.pulseofp3.org/donate", m: ["Giving Tuesday:", "unlock opportunity"] },
    holiday: { k: "Happy holidays from P3.", t: "Unlock opportunity for a young visionary.", cta: "Give by Dec 31", href: "https://www.pulseofp3.org/donate", m: ["Happy holidays from P3.", "Give by Dec 31"] },
    mentor: { k: "January is National Mentoring Month.", t: "Share what you know with a student.", cta: "Become a mentor", href: "https://www.pulseofp3.org/for-mentors", m: ["National Mentoring Month:", "become a mentor"] }
  };
  var LOOK = {
    night: { bg: "linear-gradient(90deg,#0f1029 0%,#221636 50%,#0f1029 100%)", ink: "rgba(255,255,255,.88)", k: "#F5C56B", cta: "#fff", far: "#4c5486", near: "#7c2238", nearS: "#4a1424", snow: "#f6f5fd", pine: "#1f5a48", pine2: "#143c30", flake: "#fff", x: "rgba(255,255,255,.7)", line: "rgba(255,255,255,.08)" },
    snow: { bg: "linear-gradient(90deg,#fbf3ee 0%,#fdf8f5 50%,#f4eef3 100%)", ink: "#5E4A4F", k: "#B82E2E", cta: "#2B0A14", far: "#e6d3dc", near: "#93374b", nearS: "#5f1b2c", snow: "#ffffff", pine: "#1f5a48", pine2: "#143c30", flake: "#e0c9d3", x: "rgba(43,10,20,.55)", line: "rgba(43,10,20,.08)" }
  };
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // Ridges at BOTH ends, like the icicles: tallest at the edge, shrinking to nothing `reach` px in, so the middle
  // stays clear for the message (Thomas, Nov 29: "natural ridges on both ends, and keep the Christmas trees").
  // Two ranges (far, near), the near one with its shaded side and snow on the taller peaks; a decorated tree
  // and a few pines on each side. Drawn for the strip's width; `reach` comes from the room beside the message.
  function ridges(W, reach, L) {
    if (reach < 60) return "";
    var r = rng(31), out = "", defs = "";
    function hAt(d, k) { return k * Math.pow(Math.max(0, 1 - d / reach), 1.15); }
    function sky(k, s0, s1, off) {
      var pts = [[-12, hAt(0, k) * 0.9, false]], d = off, peak = true;
      while (d < reach) { pts.push([d, hAt(d, k) * (peak ? 0.86 + r() * 0.22 : 0.42 + r() * 0.18), peak]); d += s0 + r() * (s1 - s0); peak = !peak; }
      pts.push([reach + 12, 0, false]);
      return pts;
    }
    function pine(x, h, col) {
      var w = h * 0.56, f = function (n) { return n.toFixed(1); };
      return '<path d="M' + f(x - w / 2) + ',44 L' + f(x) + ',' + f(44 - h * 0.66) + ' L' + f(x + w / 2) + ',44 Z M' + f(x - w * 0.36) + ',' + f(44 - h * 0.4) + ' L' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.36) + ',' + f(44 - h * 0.4) + ' Z" fill="' + col + '"/>' +
        '<path d="M' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.17) + ',' + f(44 - h * 0.76) + ' L' + f(x + w * 0.05) + ',' + f(44 - h * 0.8) + ' L' + f(x - w * 0.04) + ',' + f(44 - h * 0.72) + ' L' + f(x - w * 0.17) + ',' + f(44 - h * 0.78) + ' Z" fill="' + L.snow + '"/>';
    }
    function dressed(x) {
      return '<g transform="translate(' + (x - 45).toFixed(1) + ',4.400) scale(.9)"><path d="M48,44 L48,40 L39,40 L45.500,32 L41,32 L46.500,24.500 L43.500,24.500 L50,14 L56.500,24.500 L53.500,24.500 L59,32 L54.500,32 L61,40 L52,40 L52,44 Z" fill="' + L.pine + '"/>' +
        '<path d="M50,14 L53,19 L51,18.300 L50,20 L48.600,18.600 L47,19.200 Z" fill="' + L.snow + '"/>' +
        '<path d="M44.500,27 Q50,31 56,26.500 M42.500,35 Q50,39.500 58.500,34" fill="none" stroke="#F5C56B" stroke-width=".7" opacity=".8"/>' +
        '<circle cx="46" cy="28.300" r="1.300" fill="#FF4F45"/><circle cx="50.500" cy="29.200" r="1.300" fill="#fff"/><circle cx="54.500" cy="27.600" r="1.300" fill="#FFE08A"/><circle cx="44.500" cy="36.300" r="1.300" fill="#FFE08A"/><circle cx="49" cy="37.600" r="1.300" fill="#4FD08A"/><circle cx="53.500" cy="37.200" r="1.300" fill="#FF4F45"/><circle cx="57" cy="35.400" r="1.300" fill="#fff"/>' +
        '<circle cx="50" cy="12.500" r="6" fill="#FFE08A" opacity=".22"/><path d="M50,8.500 L51.100,11.200 L54,11.400 L51.800,13.300 L52.500,16.100 L50,14.600 L47.500,16.100 L48.200,13.300 L46,11.400 L48.900,11.200 Z" fill="#F5C56B"/></g>';
    }
    // trees per side, as [distance from the edge, height] ("x" = the decorated tree, placed between two bulbs where
    // the lights have climbed above its star). The right side keeps 10-40px from the edge clear: the close button.
    var TREES = { "1": [[8, 20], [24, 14], [52, 12], [110, "x"], [140, 9], [164, 7]], "-1": [[5, 13], [48, 14], [64, 11], [110, "x"], [140, 9], [166, 7]] };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, f = function (n) { return n.toFixed(1); };
      var shape = function (pts) { return "M" + f(X(-12)) + ",44 " + pts.map(function (p) { return "L" + f(X(p[0])) + "," + f(44 - p[1]); }).join(" ") + " Z"; };
      var far = sky(30, 26, 40, 14), near = sky(24, 20, 32, 4), id = "p3s-n" + (sg > 0 ? "l" : "r"), idf = id + "f";
      defs += '<clipPath id="' + id + '"><path d="' + shape(near) + '"/></clipPath><clipPath id="' + idf + '"><path d="' + shape(far) + '"/></clipPath>';
      var cap = function (P, h, k) { var c = 3 + h * 0.2 * k, w = 2.5 + h * 0.22 * k; return "M" + f(P[0]) + "," + f(P[1] - 0.5) + " L" + f(P[0] + w) + "," + f(P[1] + c * 0.85) + " L" + f(P[0] + w * 0.45) + "," + f(P[1] + c * 0.6) + " L" + f(P[0] + w * 0.1) + "," + f(P[1] + c) + " L" + f(P[0] - w * 0.35) + "," + f(P[1] + c * 0.55) + " L" + f(P[0] - w * 0.8) + "," + f(P[1] + c * 0.85) + " Z "; };
      var fc = "";
      far.forEach(function (p) { if (p[2] && p[1] >= 18) fc += cap([X(p[0]), 44 - p[1]], p[1], 0.9); });
      out += '<path d="' + shape(far) + '" fill="' + L.far + '"/><path d="' + fc + '" fill="' + L.snow + '" opacity=".8" clip-path="url(#' + idf + ')"/>';
      var sh = "", sn = "";
      near.forEach(function (p, i) {
        if (!p[2]) return;
        var q = near[i + (sg > 0 ? 1 : -1)]; if (!q) return;          // the neighbour on the right: the side away from the sun
        var P = [X(p[0]), 44 - p[1]], Q = [X(q[0]), 44 - q[1]];
        sh += "M" + f(P[0]) + "," + f(P[1]) + " L" + f(Q[0]) + "," + f(Q[1]) + " L" + f(Q[0]) + ",44 L" + f(P[0] + (Q[0] - P[0]) * 0.3) + ",44 Z ";
        if (p[1] >= 13) sn += cap(P, p[1], 1);
      });
      out += '<path d="' + shape(near) + '" fill="' + L.near + '"/><g clip-path="url(#' + id + ')"><path d="' + sh + '" fill="' + L.nearS + '"/><path d="' + sn + '" fill="' + L.snow + '"/></g>';
      TREES[String(sg)].forEach(function (t, i) {
        if (t[0] > reach - 14) return;
        out += t[1] === "x" ? dressed(X(t[0])) : pine(X(t[0]), t[1] * (0.75 + 0.25 * (1 - t[0] / reach)), i % 2 ? L.pine2 : L.pine);
      });
    });
    return "<defs>" + defs + "</defs>" + out;
  }

  // The lights start low at both ends and climb off the top edge before they reach the message, so the middle stays
  // clear (Thomas, Nov 29: "keep the focus of the middle CTA on Giving Tuesday and the link"). One wire per side,
  // a bulb hanging from it every `gap` px; each bulb glows on its own (classes p3s-b0..3).
  function lights(W, reach, gap, k) {
    if (reach < 40) return "";
    var C = ["#FF4F45", "#FFE08A", "#4FD08A", "#ffffff"], out = "", wire = "", n = 0, f = function (v) { return v.toFixed(1); };
    // low at the ends, climbing faster as they near the middle; gone ~85% of the way in on desktop (k 1.8), sooner
    // on phones (k 1). Thomas, Nov 29: "go a bit further toward the middle before tapering off on desktop".
    var yAt = function (d) { return 12 - 21 * Math.pow(Math.max(0, d) / reach, k); };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, ds = [], d = 16;
      while (yAt(d) > -5) { ds.push(d); d += gap; }
      var prev = -8, path = "M" + f(X(prev)) + "," + f(yAt(prev) - 3.6);
      ds.concat([d]).forEach(function (pd) {
        path += " Q" + f(X((prev + pd) / 2)) + "," + f((yAt(prev) + yAt(pd)) / 2 + 2) + " " + f(X(pd)) + "," + f(yAt(pd) - 3.6); prev = pd;
      });
      wire += '<path d="' + path + '" fill="none" stroke="#c9b27a" stroke-opacity=".6" stroke-width="1"/>';
      ds.forEach(function (pd) {
        var x = X(pd), y = yAt(pd), c = C[n % 4];
        out += '<g class="p3s-b' + (n % 4) + '"><circle class="p3s-halo" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="6" fill="' + c + '"/><rect x="' + f(x - 1) + '" y="' + f(y) + '" width="2" height="1.800" fill="#c9b27a"/><circle class="p3s-core" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="2.500" fill="' + c + '"/></g>';
        n++;
      });
    });
    return wire + out;
  }

  // the snow that hangs off the strip's bottom edge: on the left and right only, thinning to nothing toward
  // the middle (Thomas, Nov 29: a full-width lip took away from the strip). y=3 is the strip's bottom edge.
  function lip(W) {
    var reach = Math.max(120, W * 0.34), r = rng(19), out = "", ice = "", phone = W < 760;
    // icicles at the far left and right: the long ones stay within 30px of the edge, clear of the logo and
    // the Login button (both start 40px in and 16px down); further in they are short. Drawn under the snow.
    var D = phone ? [5, 13, 24, 38, 54] : [7, 17, 27, 40, 55, 72, 92, 114], LEN = phone ? [9, 12, 8, 6, 4] : [15, 22, 17, 12, 9, 11, 7, 5];
    [1, -1].forEach(function (sign) {
      for (var k = 0; k < D.length; k++) {
        var x = sign > 0 ? D[k] + (r() - 0.5) * 3 : W - D[k] + (r() - 0.5) * 3, len = LEN[k] * (0.88 + r() * 0.24), w = 1.300 + len * 0.100, y0 = 4;
        ice += '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " Q" + (x + w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + (x + w).toFixed(1) + "," + y0 + ' Z" fill="#cfd6ee"/>' +
          '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " L" + (x - w * 0.15).toFixed(1) + "," + y0 + ' Z" fill="#f6f5fd"/>';
      }
    });
    [1, -1].forEach(function (sign) {
      var n = Math.ceil(reach / 20), top = "", pts = [];
      for (var i = 0; i <= n; i++) {
        var dist = Math.min(reach, i * 20), t = Math.pow(1 - dist / reach, 1.5), x = sign > 0 ? dist : W - dist;
        top += (i ? " L" : "M") + x.toFixed(1) + "," + (3 - 2 * t).toFixed(2);
        pts.push([x, 3 + 7 * t * (i % 2 ? 0.5 + r() * 0.15 : 0.85 + r() * 0.3)]);
      }
      var d = top;
      for (var j = n - 1; j >= 1; j--) d += " Q" + pts[j][0].toFixed(1) + "," + pts[j][1].toFixed(2) + " " + ((pts[j][0] + pts[j - 1][0]) / 2).toFixed(1) + "," + ((pts[j][1] + pts[j - 1][1]) / 2).toFixed(2);
      d += " L" + pts[0][0].toFixed(1) + "," + pts[0][1].toFixed(2) + " Z";
      out += '<path d="' + d + '" transform="translate(0,1.100)" fill="#aab2d8" opacity=".7"/><path d="' + d + '" fill="#f6f5fd"/>';
    });
    return ice + out;
  }
  // flakes that fall from the strip over the top of the page and fade out
  function fall() {
    var r = rng(41), h = "";
    for (var i = 0; i < 40; i++) {
      var sz = r() < 0.2 ? 4 + r() * 2 : 1.800 + r() * 2.200, dur = 7 + r() * 8;
      h += '<i style="left:' + (r() * 100).toFixed(2) + "%;width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) + "px;--o:" + (0.45 + r() * 0.45).toFixed(2) + ";--dx:" + ((r() - 0.5) * 46).toFixed(0) + "px;--y:" + r().toFixed(2) + ";animation-duration:" + dur.toFixed(1) + "s;animation-delay:-" + (r() * dur).toFixed(1) + 's"></i>';
    }
    return '<div class="p3s-fall" aria-hidden="true">' + h + "</div>";
  }

  function mount(cfg) {
    cfg = cfg || {};
    var old = document.getElementById("p3-season"); if (old) old.parentNode.removeChild(old);
    var os = document.getElementById("p3-season-css"); if (os) os.parentNode.removeChild(os);
    try { if (!cfg.force && sessionStorage.getItem("p3-season-off") === (cfg.phase || "gt")) return; } catch (e) {}
    var L = LOOK[cfg.look] || LOOK.night, M = MSG[cfg.phase] || MSG.gt, r = rng(77), dots = "", href = M.href;
    if (/^\/donate\/?$/.test(location.pathname) && /\/donate$/.test(href) && document.getElementById("dn-give-now")) href = "#dn-give-now";
    for (var i = 0; i < 24; i++) { var big = r() < 0.15; var fx = r() * 60; if (fx > 30) fx += 40; dots += '<circle cx="' + fx.toFixed(2) + '%" cy="' + (14 + r() * 28).toFixed(1) + '" r="' + (big ? 1.6 + r() * 0.8 : 0.7 + r() * 0.7).toFixed(1) + '" opacity="' + (0.35 + r() * 0.55).toFixed(2) + '"/>'; }
    var css = document.createElement("style"); css.id = "p3-season-css";
    css.textContent = [
      /* z 999: over the page, under the nav (1000), so the falling snow never covers a nav link */
      '#p3-season{position:relative;z-index:999;min-height:48px;display:flex;align-items:center;justify-content:center;background:' + L.bg + ';font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;box-sizing:border-box;padding:16px 56px 8px;--h:230px}',
      /* every page hides stray body children with display:none!important (body.<x>-active > :not(#root)...); the
         strongest, on Terms, carries three ids (#tp-root, #p3nav, #pp-mob-overlay), so this carries five */
      'html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:flex!important}',
      '@media print{html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:none!important}}',
      '#p3-season .p3s-in{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-garland{position:absolute;top:0;left:0;display:block}',
      '#p3-season .p3s-flakes{position:absolute;inset:0;width:100%;height:100%;fill:' + L.flake + '}',
      '#p3-season .p3s-ridges{position:absolute;left:0;bottom:0;display:block}',
      '#p3-season .p3s-lip{position:absolute;left:0;bottom:-33px;display:block;pointer-events:none}',
      /* the lights glow softly in turn, one colour after the next */
      '#p3-season .p3s-halo{opacity:.16;animation:p3s-glow 4s ease-in-out infinite}',
      '#p3-season .p3s-core{animation:p3s-core 4s ease-in-out infinite}',
      '#p3-season .p3s-b1 *{animation-delay:-1s}', '#p3-season .p3s-b2 *{animation-delay:-2s}', '#p3-season .p3s-b3 *{animation-delay:-3s}',
      '@keyframes p3s-glow{0%,100%{opacity:.1}50%{opacity:.55}}',
      '@keyframes p3s-core{0%,100%{opacity:.72}50%{opacity:1}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-halo,#p3-season .p3s-core{animation:none}#p3-season .p3s-halo{opacity:.25}}',
      '#p3-season .p3s-fall{position:absolute;left:0;right:0;top:100%;height:var(--h);overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-fall i{position:absolute;top:0;border-radius:50%;background:#fff;opacity:0;animation:p3s-fall linear infinite;will-change:transform,opacity}',
      '@keyframes p3s-fall{0%{transform:translate(0,-6px);opacity:0}8%{opacity:var(--o)}55%{opacity:calc(var(--o)*.6)}100%{transform:translate(var(--dx),var(--h));opacity:0}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-fall i{animation:none;transform:translateY(calc(var(--y)*var(--h)));opacity:calc(var(--o)*(1 - var(--y)))}}',
      '#p3-season .p3s-msg{position:relative;margin:0;font-size:14px;line-height:1.45;font-weight:500;color:' + L.ink + ';text-align:center;letter-spacing:0}',
      '#p3-season .p3s-k{font-weight:700;color:' + L.k + '}',
      '#p3-season a.p3s-cta{display:inline-block;margin-left:10px;font-weight:700;color:' + L.cta + ';text-decoration:none;border-bottom:1.5px solid ' + L.k + ';padding-bottom:1px;white-space:nowrap;transition:opacity .15s}',
      '#p3-season a.p3s-cta:hover{opacity:.8}',
      '#p3-season a.p3s-m{display:none;text-decoration:none;white-space:nowrap}',
      '#p3-season a.p3s-m b{font-weight:700;color:' + L.cta + ';margin-left:5px}',
      '#p3-season .p3s-x{position:absolute;right:10px;top:50%;margin-top:-10px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
      '#p3-season .p3s-x svg{display:block;stroke:' + L.x + '}',
      /* phone: one short centred line, the whole line is the link */
      '@media (max-width:760px){#p3-season{padding:17px 36px 9px;min-height:46px;--h:170px}#p3-season p.p3s-d{display:none}#p3-season a.p3s-m{display:block;font-size:clamp(11.5px,3.35vw,13.5px)}#p3-season .p3s-flakes{opacity:.4}#p3-season .p3s-x{right:4px}#p3-season .p3s-fall i:nth-child(2n){display:none}}',
      '@media (max-width:340px){#p3-season{padding-left:8px;padding-right:32px}}'
    ].join("\n");
    document.head.appendChild(css);
    var el = document.createElement("div"); el.id = "p3-season"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Seasonal message");
    el.innerHTML = '<div class="p3s-in"><svg class="p3s-flakes" aria-hidden="true">' + dots + "</svg>" + '<svg class="p3s-ridges" width="100%" height="44" aria-hidden="true"></svg><svg class="p3s-garland" width="100%" height="24" aria-hidden="true"></svg></div><svg class="p3s-lip" width="100%" height="36" aria-hidden="true"></svg>' + fall() +
      '<p class="p3s-msg p3s-d"><span class="p3s-k">' + M.k + "</span> " + M.t + ' <a class="p3s-cta" href="' + href + '">' + M.cta + " →</a></p>" +
      '<a class="p3s-msg p3s-m" href="' + href + '"><span class="p3s-k">' + M.m[0] + "</span> " + M.m[1] + "<b>→</b></a>" +
      '<button class="p3s-x" type="button" aria-label="Dismiss"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M2,2 L10,10 M10,2 L2,10"/></svg></button>';
    document.body.insertBefore(el, document.body.firstChild);
    function place() {
      var top = (document.getElementById("p3-season") ? Math.max(0, el.offsetHeight - window.scrollY) : 0) + "px";
      [].forEach.call(document.querySelectorAll(".p3-nav"), function (n) { if (n.style.top !== top && getComputedStyle(n).position === "fixed") n.style.top = top; });
    }
    // ridges and lights are sized from the room beside the message, so they never reach it; redrawn when either changes
    var drawn = "";
    function art() {
      var W = el.offsetWidth, m = [].filter.call(el.querySelectorAll(".p3s-msg"), function (x) { return x.offsetWidth; })[0];
      if (!W || !m) return;
      var key = W + "x" + m.offsetWidth; if (key === drawn) return; drawn = key;
      var free = (W - m.offsetWidth) / 2, phone = W < 760;
      el.querySelector(".p3s-ridges").innerHTML = ridges(W, Math.min(360, free - 40), L);
      el.querySelector(".p3s-garland").innerHTML = phone ? lights(W, W * 0.27, 30, 1) : lights(W, Math.min(480, free - 12), 38, 1.8);
      el.querySelector(".p3s-lip").innerHTML = lip(W);
    }
    art(); place(); window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", function () { art(); place(); });
    window.addEventListener("load", function () { art(); place(); }); [300, 1200, 3000].forEach(function (t) { setTimeout(place, t); });
    el.querySelector(".p3s-x").addEventListener("click", function () { el.parentNode.removeChild(el); place(); try { sessionStorage.setItem("p3-season-off", cfg.phase || "gt"); } catch (e) {} });
    return el;
  }
  window.P3Season = { mount: mount, MSG: MSG };

  // Schedule, by Chicago date: [last day, phase]. After the last row, nothing shows.
  // January's National Mentoring Month message (MSG.mentor) is written but not scheduled: add
  // ["2027-01-31", "mentor"] to turn it on.
  var PLAN = [["2026-12-01", "gt"], ["2026-12-31", "holiday"]];
  function today() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  }
  var q = /[?&]p3season=([a-z]+)/.exec(location.search), phase = null;
  if (q) phase = MSG[q[1]] ? q[1] : null;
  else for (var i = 0; i < PLAN.length; i++) if (today() <= PLAN[i][0]) { phase = PLAN[i][1]; break; }
  if (phase) {
    var go = function () { try { mount({ look: "night", phase: phase, force: !!q }); } catch (e) {} };
    if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
  }
})();
/* p3-rail:end */
