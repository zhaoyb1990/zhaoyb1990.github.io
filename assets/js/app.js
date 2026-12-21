/* ==========================================================================
   Site Application Logic — Zero-Build Vanilla JS (Bilingual ZH / EN)
   Handles: Language Switching (?lang=en|zh + localStorage + browser locale),
            Theme Switching, Hash Routing, Timeline Filtering, Public Speaking,
            Interactive A4 Resume Preview, Copy Toast, and Bilingual PDF Export.
   ========================================================================== */

(function () {
  "use strict";

  const I18N = window.SITE_I18N || {};

  const state = {
    lang: "zh",   // "zh" | "en"
    view: "home", // "home" | "resume"
    filter: "all"
  };

  function getData() {
    return I18N[state.lang] || I18N.zh;
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  function copyText(text) {
    const ui = getData().ui;
    const msg =
      state.lang === "en"
        ? `${ui.copiedPrefix}${ui.copyEmailLabel}: ${text}`
        : `${ui.copiedPrefix}${ui.copyEmailLabel}：${text}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(msg),
        () => fallbackCopy(text, msg)
      );
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    showToast(msg);
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Language Management
     ------------------------------------------------------------------------ */
  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get("lang") || "").toLowerCase();
    if (urlLang === "en" || urlLang === "zh") return urlLang;

    const stored = localStorage.getItem("site-lang");
    if (stored === "en" || stored === "zh") return stored;

    const navLang = (navigator.language || "zh").toLowerCase();
    return navLang.startsWith("zh") ? "zh" : "en";
  }

  function syncUrlLang(lang) {
    try {
      const url = new URL(window.location.href);
      if (lang === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  function setLanguage(lang, updateUrl = true) {
    state.lang = lang === "en" ? "en" : "zh";
    localStorage.setItem("site-lang", state.lang);
    document.documentElement.setAttribute("lang", getData().lang);
    document.documentElement.setAttribute("data-lang", state.lang);
    if (updateUrl) syncUrlLang(state.lang);
    renderAll();
    updateDocTitle();
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  }

  function toggleLanguage() {
    setLanguage(state.lang === "zh" ? "en" : "zh", true);
  }

  function updateDocTitle() {
    const d = getData();
    document.title = state.view === "resume" ? d.docTitleResume : d.docTitleHome;
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function getPreferredTheme() {
    const stored = localStorage.getItem("site-theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = $("#theme-toggle");
    if (btn) {
      const isDark = theme === "dark";
      const ui = getData().ui;
      const tip = isDark ? ui.themeToLight : ui.themeToDark;
      btn.setAttribute("aria-label", tip);
      btn.setAttribute("title", tip);
      btn.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("site-theme", next);
    applyTheme(next);
  }

  /* ------------------------------------------------------------------------
     Renderers — Chrome & Section Headings
     ------------------------------------------------------------------------ */
  function renderChrome() {
    const ui = getData().ui;
    const s = ui.sections;

    $("#brand-name").textContent = ui.brandName;
    $$("[data-nav]").forEach((el) => {
      const k = el.dataset.nav;
      if (ui.nav[k]) el.textContent = ui.nav[k];
    });

    $("#tab-home").textContent = ui.viewHome;
    $("#tab-resume").textContent = ui.viewResume;
    $("#topbar-pdf-label").textContent = ui.exportPdf;
    $("#topbar-pdf-btn").setAttribute("aria-label", ui.exportPdfAria);

    const langBtn = $("#lang-toggle");
    langBtn.textContent = ui.langToggleText;
    langBtn.setAttribute("title", ui.langToggleTitle);
    langBtn.setAttribute("aria-label", ui.langToggleTitle);

    $("#hero-cta-resume").textContent = ui.heroCtaResume;
    $("#hero-cta-speaking").textContent = ui.heroCtaSpeaking;
    $("#hero-cta-copy").textContent = ui.heroCtaCopyEmail;
    $("#snapshot-label").textContent = ui.snapshotLabel;

    $("#sec-timeline-kicker").textContent = s.timelineKicker;
    $("#sec-timeline-title").textContent = s.timelineTitle;
    $("#sec-timeline-desc").textContent = s.timelineDesc;

    $("#timeline-filters").innerHTML = s.filters
      .map(
        (f) =>
          `<button class="filter-pill ${state.filter === f.key ? "is-active" : ""}" type="button" data-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join("");

    $("#sec-works-kicker").textContent = s.worksKicker;
    $("#sec-works-title").textContent = s.worksTitle;
    $("#sec-works-desc").textContent = s.worksDesc;

    $("#sec-oss-kicker").textContent = s.ossKicker;
    $("#sec-oss-title").textContent = s.ossTitle;
    $("#sec-oss-desc").textContent = s.ossDesc;
    $("#oss-panel-title").textContent = s.ossPanelTitle;
    $("#oss-all-repos").textContent = `${s.ossAllRepos} ↗`;
    $("#radar-panel-title").textContent = s.radarPanelTitle;
    $("#radar-badge").textContent = s.radarBadge;

    $("#sec-speaking-kicker").textContent = s.speakingKicker;
    $("#sec-speaking-title").textContent = s.speakingTitle;
    $("#sec-speaking-desc").textContent = s.speakingDesc;

    $("#sec-edu-kicker").textContent = s.eduKicker;
    $("#sec-edu-title").textContent = s.eduTitle;

    $("#resume-toolbar-info").innerHTML = ui.resume.toolbarHtml;
    $("#resume-back-btn").textContent = ui.resume.backHome;
    $("#resume-print-label").textContent = ui.resume.printBtn;

    $("#footer-copyright").textContent = ui.footerCopyright;
    $("#footer-resume-link").textContent = ui.footerResume;
  }

  /* ------------------------------------------------------------------------
     Renderers — Home View Sections
     ------------------------------------------------------------------------ */
  function renderHero() {
    const DATA = getData();
    const p = DATA.profile;
    $("#hero-status-text").textContent = p.statusText;
    $("#hero-name").textContent = p.name;
    $("#hero-handle").textContent = p.handleLine;
    $("#hero-headline").textContent = p.headline;
    $("#hero-lead").textContent = p.lead;

    $("#hero-meta-list").innerHTML = p.meta
      .map((item) => {
        let valueHtml = escapeHtml(item.val);
        if (item.href) {
          valueHtml = `<a class="meta-link" href="${item.href}" target="_blank" rel="noopener noreferrer">${valueHtml} ↗</a>`;
        } else if (item.copy) {
          valueHtml = `<button class="meta-link" type="button" data-copy="${escapeHtml(item.copy)}">${valueHtml}</button>`;
        }
        return `<li class="meta-item"><span class="meta-key">${escapeHtml(item.key)}</span><span class="meta-val">${valueHtml}</span></li>`;
      })
      .join("");

    $("#metrics-grid").innerHTML = DATA.metrics
      .map(
        (m) => `
      <div class="metric-cell">
        <div class="metric-value tabular">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-note">${escapeHtml(m.note)}</div>
      </div>`
      )
      .join("");
  }

  function renderTimeline(filter = state.filter) {
    const DATA = getData();
    state.filter = filter;
    const list =
      filter === "all"
        ? DATA.timeline
        : DATA.timeline.filter((item) => item.category === filter);

    $("#timeline-list").innerHTML = list
      .map(
        (item) => `
      <article class="timeline-item">
        <div class="timeline-left">
          <div class="timeline-period tabular">${escapeHtml(item.period)}</div>
          <div class="timeline-duration">${escapeHtml(item.duration)}</div>
          <span class="timeline-stage ${item.current ? "is-current" : ""}">${escapeHtml(item.stage)}</span>
        </div>
        <div class="timeline-body">
          <div class="timeline-header">
            <h3 class="timeline-company">${escapeHtml(item.company)}</h3>
            <span class="timeline-role">${escapeHtml(item.role)}</span>
          </div>
          <p class="timeline-summary">${escapeHtml(item.summary)}</p>
          <ul class="timeline-bullets">
            ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");

    $$(".filter-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === filter);
    });
  }

  function renderProjects() {
    const DATA = getData();
    $("#projects-grid").innerHTML = DATA.projects
      .map((proj) => {
        const badges = (proj.badges || [])
          .map(
            (b) =>
              `<span class="tag ${b.type === "accent" ? "tag-accent" : "tag-award"}">${escapeHtml(b.text)}</span>`
          )
          .join("");

        const links = (proj.links || [])
          .map(
            (l) =>
              `<a class="text-link" href="${l.href}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
          )
          .join("");

        return `
        <article class="project-card ${proj.featured ? "is-featured" : ""}">
          <div>
            <div class="project-top">
              <span class="project-index">${escapeHtml(proj.index)} · ${escapeHtml(proj.period)}</span>
              <div class="project-badges">${badges}</div>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.desc)}</p>
            <div class="project-impact">${escapeHtml(proj.impact)}</div>
          </div>
          <div class="project-footer">
            <div class="tag-row">
              ${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            ${links ? `<div class="project-links">${links}</div>` : ""}
          </div>
        </article>`;
      })
      .join("");
  }

  function renderOpenSourceAndRadar() {
    const DATA = getData();
    $("#oss-list").innerHTML = DATA.openSource
      .map(
        (repo) => `
      <div class="oss-item">
        <div class="oss-item-head">
          <a class="oss-repo" href="${repo.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.repo)} ↗</a>
          <div class="oss-stats">
            <span>★ ${escapeHtml(repo.stars)}</span>
            <span>⑂ ${escapeHtml(repo.forks)}</span>
            <span>${escapeHtml(repo.lang)}</span>
          </div>
        </div>
        <p class="oss-desc">${escapeHtml(repo.desc)}</p>
        <div class="tag-row">
          <span class="tag tag-accent">${escapeHtml(repo.role)}</span>
        </div>
      </div>`
      )
      .join("");

    $("#radar-list").innerHTML = DATA.agentRadar
      .map(
        (item) => `
      <div class="radar-item">
        <div class="radar-head">
          <h4 class="radar-title">${escapeHtml(item.title)}</h4>
          <span class="tag">${escapeHtml(item.tag)}</span>
        </div>
        <p class="radar-desc">${escapeHtml(item.desc)}</p>
        <div class="tag-row">
          ${item.refs.map((r) => `<span class="tag">${escapeHtml(r)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  function renderSpeakingList() {
    const DATA = getData();
    $("#speaking-list").innerHTML = DATA.speaking
      .map(
        (s) => `
      <a class="essay-row" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <div class="essay-date-col">
          <div class="essay-date tabular">${escapeHtml(s.date)}</div>
          <span class="tag tag-accent" style="margin-top:6px;">${escapeHtml(s.role)}</span>
        </div>
        <div>
          <div class="speaking-event">${escapeHtml(s.event)}</div>
          <h3 class="essay-title">${escapeHtml(s.title)}</h3>
          <p class="essay-excerpt">${escapeHtml(s.summary)}</p>
          <div class="essay-meta">
            ${s.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="essay-cta">${escapeHtml(s.linkLabel)} ↗</div>
      </a>`
      )
      .join("");
  }

  function renderEducationAndAwards() {
    const DATA = getData();
    const s = DATA.ui.sections;
    const edu = DATA.education;

    $("#edu-card").innerHTML = `
      <div class="panel-header">
        <h3 class="panel-title">${escapeHtml(s.eduCardTitle)}</h3>
        <span class="tag mono">${escapeHtml(edu.period)}</span>
      </div>
      <div>
        <div class="timeline-header" style="margin-bottom:4px;">
          <strong style="font-size:1.05rem;">${escapeHtml(edu.school)}</strong>
        </div>
        <p style="font-size:14px;color:var(--ink-secondary);margin-bottom:6px;">${escapeHtml(edu.college)}</p>
        <div class="tag-row" style="margin-bottom:18px;">
          <span class="tag tag-accent">${escapeHtml(edu.rank)}</span>
        </div>
        <div style="padding-top:16px;border-top:1px dashed var(--border);">
          <div class="aside-label" style="margin-bottom:8px;">${escapeHtml(s.philosophyLabel)}</div>
          <p style="font-size:14px;color:var(--ink-secondary);line-height:1.75;">${escapeHtml(DATA.profile.selfEvaluation)}</p>
        </div>
      </div>
    `;

    $("#awards-card").innerHTML = `
      <div class="panel-header">
        <h3 class="panel-title">${escapeHtml(s.awardsCardTitle)}</h3>
        <span class="tag mono">2011 – 2021</span>
      </div>
      <ul class="award-list">
        ${DATA.awards
          .map(
            (aw) => `
          <li class="award-item">
            <span class="award-year">${escapeHtml(aw.year)}</span>
            <div><strong>${escapeHtml(aw.title)}</strong>${aw.note ? ` · ${escapeHtml(aw.note)}` : ""}</div>
          </li>`
          )
          .join("")}
      </ul>
    `;
  }

  /* ------------------------------------------------------------------------
     Renderer — Unified Resume Sheet (Bilingual A4 Preview + Print PDF)
     ------------------------------------------------------------------------ */
  function buildResumeSheetHtml() {
    const DATA = getData();
    const p = DATA.profile;
    const r = DATA.ui.resume;
    const edu = DATA.education;
    const colon = state.lang === "en" ? ": " : "：";

    const expHtml = DATA.timeline
      .map(
        (t) => `
      <div class="rs-entry">
        <div class="rs-entry-head">
          <div>
            <span class="rs-entry-title">${escapeHtml(t.company)}</span>
            <span class="rs-entry-sub">${escapeHtml(t.role)}</span>
          </div>
          <span class="rs-entry-date">${escapeHtml(t.period)}</span>
        </div>
        <ul class="rs-bullets">
          ${t.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");

    const ossHtml = DATA.openSource
      .map(
        (o) => `
      <div class="rs-entry">
        <div class="rs-entry-head">
          <div>
            <span class="rs-entry-title">${escapeHtml(o.repo)}</span>
            <span class="rs-entry-sub">${escapeHtml(o.shortRole || o.role)} · ★ ${escapeHtml(o.stars)}</span>
          </div>
          <span class="rs-entry-date">${escapeHtml(o.url.replace("https://", ""))}</span>
        </div>
        <p class="rs-summary">${escapeHtml(o.desc)}</p>
      </div>`
      )
      .join("");

    const speakingHtml = DATA.speaking
      .map((s) => {
        const paren = state.lang === "en" ? ` (${escapeHtml(s.role)})` : `（${escapeHtml(s.role)}）`;
        return `<li><strong>${escapeHtml(s.event)}${paren}</strong>${colon}${escapeHtml(s.title)}</li>`;
      })
      .join("");

    const skillsHtml = DATA.skills
      .map((s) => `<div><strong>${escapeHtml(s.group)}${colon}</strong>${escapeHtml(s.items)}</div>`)
      .join("");

    return `
      <div class="resume-sheet">
        <header class="rs-header">
          <div>
            <h1 class="rs-name">${escapeHtml(p.name)}</h1>
            <p class="rs-tagline">${escapeHtml(r.tagline)}</p>
          </div>
          <div class="rs-contact mono">
            <span>${escapeHtml(p.location)} · ${escapeHtml(r.expYears)}</span>
            <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
            <a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">github.com/zhaoyb1990</a>
            <a href="https://zhaoyb.dev" target="_blank" rel="noopener noreferrer">zhaoyb.dev</a>
          </div>
        </header>

        <section class="rs-section">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secProfile)}</span>PROFILE</h2>
          <p class="rs-summary">${escapeHtml(p.resumeSummary)}</p>
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secExperience)}</span>EXPERIENCE</h2>
          ${expHtml}
        </section>

        <section class="rs-section rs-keep-together">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secOpenSource)}</span>OPEN SOURCE</h2>
          ${ossHtml}
        </section>

        <section class="rs-section rs-keep-together">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secSpeaking)}</span>PUBLIC SPEAKING</h2>
          <ul class="rs-bullets">${speakingHtml}</ul>
        </section>

        <section class="rs-section rs-keep-together">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secSkills)}</span>TECHNICAL SKILLS</h2>
          <div class="rs-skills-grid">${skillsHtml}</div>
        </section>

        <section class="rs-section rs-keep-together">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secEdu)}</span>EDUCATION &amp; HONORS</h2>
          <div class="rs-entry">
            <div class="rs-entry-head">
              <div>
                <span class="rs-entry-title">${escapeHtml(edu.school)}</span>
              </div>
              <span class="rs-entry-date">${escapeHtml(edu.period)}</span>
            </div>
            <p class="rs-summary">${escapeHtml(edu.college)} · ${escapeHtml(edu.rank)}</p>
          </div>
          <ul class="rs-bullets">
            ${r.honorsBullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </section>

        <section class="rs-section rs-keep-together">
          <h2 class="rs-section-title"><span>${escapeHtml(r.secSummary)}</span>SUMMARY</h2>
          <p class="rs-summary">${escapeHtml(p.selfEvaluation)}</p>
        </section>
      </div>
    `;
  }

  function renderResumeViews() {
    const sheetHtml = buildResumeSheetHtml();
    $("#resume-preview-mount").innerHTML = sheetHtml;
    $("#print-resume-mount").innerHTML = sheetHtml;
  }

  function renderAll() {
    renderChrome();
    renderHero();
    renderTimeline(state.filter);
    renderProjects();
    renderOpenSourceAndRadar();
    renderSpeakingList();
    renderEducationAndAwards();
    renderResumeViews();
  }

  /* ------------------------------------------------------------------------
     View Switching & Hash Router
     ------------------------------------------------------------------------ */
  function setView(viewName, scrollTargetId = null) {
    state.view = viewName;
    document.body.classList.remove("view-home", "view-resume");
    document.body.classList.add(`view-${viewName}`);

    $("#view-home").hidden = viewName !== "home";
    $("#view-resume").hidden = viewName !== "resume";

    $$(".view-switch-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });

    if (viewName !== "home") {
      $$(".nav-link").forEach((l) => l.classList.remove("is-active"));
    } else if (!scrollTargetId) {
      $$(".nav-link").forEach((l) => {
        l.classList.toggle("is-active", l.getAttribute("href") === "#overview");
      });
    }

    updateDocTitle();

    if (scrollTargetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
    }
  }

  function handleHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");

    if (raw === "resume") {
      setView("resume");
      return;
    }

    if (raw === "overview" || raw === "") {
      if (state.view !== "home") {
        setView("home");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const sectionIds = ["timeline", "works", "opensource", "speaking", "education"];
    if (sectionIds.includes(raw)) {
      if (state.view !== "home") {
        setView("home", raw);
      } else {
        const el = document.getElementById(raw);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    setView("home");
  }

  /* ------------------------------------------------------------------------
     Export PDF Resume Trigger
     ------------------------------------------------------------------------ */
  function exportResumePdf() {
    document.body.classList.add("printing-resume");
    const cleanup = () => {
      document.body.classList.remove("printing-resume");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
    setTimeout(cleanup, 1200);
  }

  /* ------------------------------------------------------------------------
     Active Nav Highlight on Scroll
     ------------------------------------------------------------------------ */
  function bindScrollListeners() {
    const navLinks = $$(".nav-link");
    const sectionIds = ["overview", "timeline", "works", "opensource", "speaking"];

    window.addEventListener(
      "scroll",
      () => {
        if (state.view !== "home") return;
        const scrollPos = window.scrollY + 120;
        let activeId = sectionIds[0];
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPos) activeId = id;
        }
        navLinks.forEach((l) => {
          l.classList.toggle("is-active", l.getAttribute("href") === `#${activeId}`);
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Event Binding & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    $("#theme-toggle").addEventListener("click", toggleTheme);
    $("#lang-toggle").addEventListener("click", toggleLanguage);

    $$("[data-export-pdf]").forEach((btn) => {
      btn.addEventListener("click", exportResumePdf);
    });

    $$(".view-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.view;
        window.location.hash = target === "resume" ? "#resume" : "#overview";
      });
    });

    document.addEventListener("click", (e) => {
      const filterBtn = e.target.closest(".filter-pill");
      if (filterBtn) {
        renderTimeline(filterBtn.dataset.filter);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        e.preventDefault();
        copyText(copyBtn.dataset.copy);
      }
    });

    window.addEventListener("hashchange", handleHashRoute);
  }

  function init() {
    state.lang = detectInitialLang();
    document.documentElement.setAttribute("lang", getData().lang);
    document.documentElement.setAttribute("data-lang", state.lang);
    applyTheme(getPreferredTheme());
    renderAll();
    updateDocTitle();
    bindEvents();
    bindScrollListeners();
    handleHashRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
