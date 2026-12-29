// Interactive logic for Semester Mode · Gemini Notebook (Round 2 High-Craft Prototype)
// Visual Hierarchy · 8-Point Grid · Modular Type Scale · Full-Bleed Heroes · Layered Glass · Ambient Light
(function () {
  const D = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const courseById = (id) => D.courses.find((c) => c.id === id) || D.courses[0];

  const STEPS = [
    {
      id: "home",
      title: "Semester Home",
      desc: "Week 6 of 16 · daily 8-min recall loop",
      dock: true,
      lightStatus: false,
      whyTitle: "Replaces exam-week panic with a 3-day-a-week rhythm",
      whyBody:
        "Today Gemini Notebook opens to a flat column of notebooks with zero pull between exams. Semester Home anchors on Priya's real timetable, puts one 8-minute recall session front and centre, and tracks weekly consistency across 6 courses without streak guilt.",
      ev: [
        ["4.50 cr", "Indian HE students (AISHE 2023–24); 77–78% non-STEM like B.Com"],
        ["80%", "Indian internet users are single-device phone-first (ICUBE 2025)"],
        ["68–72%", "SWAYAM–NPTEL learners drop out mid-semester before exam registration"],
      ],
    },
    {
      id: "setup",
      title: "Timetable Setup",
      desc: "One photo creates all 6 course notebooks",
      dock: false,
      lightStatus: false,
      whyTitle: "Eliminates Day-1 setup friction for 5–6 courses",
      whyBody:
        "Snapping the college timetable + exam dates once auto-creates grouped course notebooks—directly solving the #1 organisation request in our 7,600 India Play Store review scrape (+51 votes)—and anchors FSRS-6 spacing to mid-sem and end-sem dates.",
      ev: [
        ["2–3×", "Higher D7 retention when users reach core value in Session 1 (Airship 2026)"],
        ["94.75%", "India mobile web traffic on Android; built phone-first (StatCounter)"],
      ],
    },
    {
      id: "inbox",
      title: "Intake Inbox",
      desc: "WhatsApp PDFs, portal slides & lecture audio",
      dock: true,
      lightStatus: false,
      whyTitle: "Captures messy material the day it arrives",
      whyBody:
        "Course material lands on WhatsApp, college portals, and classroom boards. Android Share Sheet + on-device compression route files into the right unit automatically, cutting uplink payload 65% on weak hostel Wi-Fi and queuing micro-recall cards immediately.",
      ev: [
        ["70:30", "DL:UL traffic shift for GenAI workloads (3× heavier uplink, Ericsson 2026)"],
        ["15.5%", "Share of 1–2★ India Play Store reviews citing upload/source failures"],
      ],
    },
    {
      id: "recall",
      title: "8-Min Active Recall",
      desc: "Answer-first frosted veil + FSRS-6 spacing",
      dock: true,
      lightStatus: false,
      whyTitle: "Stops cognitive offloading before it starts",
      whyBody:
        "Unrestricted GPT-4 boosted assisted practice +48% but cut unassisted exam scores by 17%, while a hint-based tutor eliminated that penalty (Bastani et al., PNAS 2025). The Slide 4 source quote stays behind frosted glass until Priya attempts an answer or requests a progressive LearnLM hint.",
      ev: [
        ["−17%", "Unassisted exam penalty from unguarded GPT-4; hint tutor = 0% penalty (PNAS)"],
        ["g = 0.74", "Spaced retrieval effect size across 29 studies (Latimier et al.)"],
        ["0.346", "FSRS-6 recall log-loss vs 0.616 for legacy SM-2 (700M reviews)"],
      ],
    },
    {
      id: "explain",
      title: "Hinglish Explain-Back",
      desc: "60-sec voice self-explanation on shaky topics",
      dock: false,
      lightStatus: false,
      whyTitle: "Converts passive listening into durable understanding",
      whyBody:
        "In our scrape of 7,600 India Play Store reviews, students mention passive audio 2× more than quizzes (19.6% vs 10.2%). Prompted self-explanation (Hedges' g = 0.55) in natural Hinglish/Indic voice exposes missing links—like the MPS savings leak—and cites Slide 5 directly.",
      ev: [
        ["g = 0.55", "Prompted self-explanation effect size (Bisra et al., 5,917 learners)"],
        ["98%", "Indian internet users consume Indic content online (ICUBE 2024)"],
      ],
    },
    {
      id: "map",
      title: "Understanding Map",
      desc: "Read vs. recalled unaided across the syllabus",
      dock: true,
      lightStatus: false,
      whyTitle: "Exposes the illusion of competence",
      whyBody:
        "Students mistake neat summaries and listened podcasts for mastery. The Understanding Map contrasts '14 topics opened/summarised' against '6 recalled unaided', turning weak syllabus tiles into a calm 4-day pre-mid-sem plan.",
      ev: [
        ["83%", "LLM essay users couldn't quote their own text minutes later (MIT preprint)"],
        ["2.9×", "Post-class quizzing effect (g = 0.54) vs pre-class (g = 0.19, Yang et al.)"],
      ],
    },
    {
      id: "check",
      title: "Day+30 Cold Check",
      desc: "Measures true retention 1 month post-exam",
      dock: false,
      lightStatus: false,
      whyTitle: "Directly measures the case's 1-month-later test",
      whyBody:
        "Thirty days after end-sems, a 3-minute unassisted cold check (zero hints, zero notes) measures our Learning North Star: Delayed Unassisted Retention (D+30), validated via a stratified 10% holdout Intent-to-Treat RCT to prevent selection bias.",
      ev: [
        ["62.2%", "Spaced 8–30 day recall vs 32.8% massed cramming (Cepeda et al.)"],
        ["+10 pp", "Pre-registered pilot RCT Go/No-Go gate (target ≥55% cold recall)"],
      ],
    },
    {
      id: "gemini",
      title: "Gemini App Handoff",
      desc: "Clear role split + fixes silent privacy lock",
      dock: false,
      lightStatus: true,
      whyTitle: "Defines standalone Notebook vs. Gemini app",
      whyBody:
        "Gemini app owns fast open-web doubts and Workspace drafting. Standalone Gemini Notebook owns syllabus-bounded RAG, shared peer libraries, and Semester Mode active recall. Saving a Gemini doubt into Macroeconomics now keeps the shared notebook unlocked.",
      ev: [
        ["4 surfaces", "Standalone, Gemini app, Search AI Mode, Classroom — fragmented today"],
        ["ACL Fix", "Removes silent private-lock bug when saving Gemini chats to shared notebooks"],
      ],
    },
    {
      id: "settings",
      title: "Guardrails & DPDP",
      desc: "Free-tier compute, Android 11–14 & <18 mode",
      dock: false,
      lightStatus: false,
      whyTitle: "Built for India's real constraints & May 2027 law",
      whyBody:
        "Core Semester Mode runs inside the free 5-hour compute budget (<3%/session) and caches offline for Android 11–14. Ahead of India's May 13, 2027 DPDP enforcement, Under-18 Safe Mode disables server behavioral profiling and runs FSRS strictly on-device.",
      ev: [
        ["May 2027", "India DPDP Rules enforce <18 non-profiling (up to ₹200 cr penalty)"],
        ["31.5%", "India Android traffic runs on Android 11–14 (StatCounter Nov 2026)"],
        ["32%", "Users disable push when spammed (Storyly) — hard cap ≤3 pushes/wk"],
      ],
    },
  ];

  const state = {
    screen: "home",
    setupScanned: false,
    filed: { i1: false, i2: false, i3: false, i4: false },
    showShare: false,
    recallIdx: 0,
    recallInput: "",
    recallHintLvl: 0,
    recallChecked: false,
    recallResults: [],
    recallDone: false,
    explainLang: "Hinglish",
    explainStage: "idle",
    mapCourse: "macro",
    checkStage: "notif",
    checkIdx: 0,
    checkInput: "",
    checkScore: 0,
    geminiSaved: false,
    keepShared: true,
    dpdpUnder18: false,
    offlineCache: true,
    sharedPhoneLock: true,
    pushCap: true,
  };

  // Query params for crisp deck screenshot captures
  const params = new URLSearchParams(location.search);
  if (params.get("shot") === "1") document.body.classList.add("shot");
  if (params.get("screen") && STEPS.some((s) => s.id === params.get("screen"))) {
    state.screen = params.get("screen");
  }
  if (params.get("sub") === "checked") {
    state.recallInput = D.recall[0].sample;
    state.recallChecked = true;
  }
  if (params.get("sub") === "explain_done") state.explainStage = "done";
  if (params.get("sub") === "check_result") {
    state.checkStage = "result";
    state.checkScore = 4;
  }
  if (params.get("sub") === "setup_scanned") state.setupScanned = true;
  if (params.get("sub") === "dpdp") state.dpdpUnder18 = true;

  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = `<span class="ms fill" style="font-size:18px;color:#8AB4F8">check_circle</span><span>${msg}</span>`;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2300);
  }

  function go(id) {
    state.screen = id;
    render();
    $("#screen").scrollTop = 0;
  }

  function stepDelta(delta) {
    const idx = STEPS.findIndex((s) => s.id === state.screen);
    const next = (idx + delta + STEPS.length) % STEPS.length;
    go(STEPS[next].id);
  }

  // Keyboard navigation for effortless 3-minute video recording
  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight") stepDelta(1);
    else if (e.key === "ArrowLeft") stepDelta(-1);
    else if (e.key >= "1" && e.key <= "9") {
      const i = parseInt(e.key, 10) - 1;
      if (STEPS[i]) go(STEPS[i].id);
    }
  });

  function renderSide() {
    const idx = STEPS.findIndex((s) => s.id === state.screen);
    const ol = $("#steps");
    ol.innerHTML = STEPS.map(
      (s, i) => `
      <li class="${s.id === state.screen ? "on" : ""}">
        <button data-go="${s.id}">
          <span class="num num-tab">${i + 1}</span>
          <span class="grow">
            <div class="st-t">${s.title}</div>
            <div class="st-d">${s.desc}</div>
          </span>
        </button>
      </li>`
    ).join("");
    ol.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));

    const cur = STEPS[idx] || STEPS[0];
    $("#stepCounter").textContent = `${idx + 1} / ${STEPS.length}`;
    $("#whyBody").innerHTML = `
      <div class="why-card">
        <h4>${cur.whyTitle}</h4>
        <p>${cur.whyBody}</p>
      </div>
      <div class="why-card">
        <h4>Evidence behind this screen</h4>
        ${cur.ev.map((e) => `<div class="ev"><b>${e[0]}</b><span>${e[1]}</span></div>`).join("")}
      </div>
    `;
    $("#btnPrevStep").onclick = () => stepDelta(-1);
    $("#btnNextStep").onclick = () => stepDelta(1);
  }

  function renderDock() {
    const cur = STEPS.find((s) => s.id === state.screen) || STEPS[0];
    const sb = $("#statusbar");
    const nb = $("#navbar");
    sb.classList.toggle("light", !!cur.lightStatus);
    nb.classList.toggle("dark", state.screen === "check" && state.checkStage === "notif");

    const dw = $("#dockWrap");
    if (!cur.dock) {
      dw.innerHTML = "";
      return;
    }
    const items = [
      ["home", "home", "Today"],
      ["inbox", "inbox", "Inbox"],
      ["recall", "bolt", "Recall"],
      ["map", "grid_view", "Map"],
    ];
    dw.innerHTML = `
      <nav class="dock" aria-label="Primary navigation">
        ${items
          .map(
            (it) => `
          <button class="${state.screen === it[0] ? "on" : ""}" data-go="${it[0]}">
            <span class="ms">${it[1]}</span>
            <span>${it[2]}</span>
          </button>`
          )
          .join("")}
      </nav>`;
    dw.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  }

  // -------------------- SCREENS --------------------
  function screenHome() {
    const unfiled = D.inbox.filter((x) => !state.filed[x.id]).length;
    const doneCourses = state.recallDone ? 4 : 3;
    const pct = Math.round((doneCourses / 6) * 100);
    return `
      <div class="fade-in">
        <section class="hero-bleed">
          <div class="hero-bar">
            <button class="icon-glass" data-go="setup" title="Timetable setup"><span class="ms">calendar_month</span></button>
            <div class="ttl" style="display:flex;align-items:center;gap:8px">
              <span class="spark" style="width:22px;height:22px;border-radius:6px"></span>
              Gemini Notebook
            </div>
            <button class="icon-glass" data-go="settings" title="Guardrails & DPDP"><span class="ms">tune</span></button>
            <button class="avatar" data-go="settings" title="Priya Verma">P</button>
          </div>

          <div class="row between" style="margin-bottom:8px">
            <span class="chip glass"><span class="ms">school</span>Semester Mode · Wk ${D.today.week}/${D.today.weeksTotal}</span>
            <span class="chip glass num-tab">Mid-sems in ${D.today.midsemInDays}d</span>
          </div>

          <h1 class="t-display">Good morning, <span class="grad-text">${D.student.name}</span></h1>
          <p class="t-cap" style="margin:4px 0 16px;color:rgba(255,255,255,0.78)">${D.student.programme} · ${D.today.label}</p>

          <!-- Layered Glass Hero Recall CTA Card -->
          <div class="glass-hero">
            <div class="t-micro" style="color:#93C5FD">Today’s active recall · 8 min</div>
            <div class="t-h1" style="margin-top:4px;color:#FFFFFF">${state.recallDone ? "Today’s set complete ✓" : "5 concepts ready to recall"}</div>
            <div class="mix-row">
              <span class="mix-tag">2 new · Macro L11</span>
              <span class="mix-tag">3 spaced · FSRS-6</span>
              <span class="mix-tag num-tab">Free · 2% budget</span>
            </div>
            <button class="btn hero-cta block" data-go="recall">
              <span class="ms fill">${state.recallDone ? "replay" : "play_arrow"}</span>
              ${state.recallDone ? "Review session summary" : "Start 8-min recall"}
            </button>
          </div>
        </section>

        <section class="sheet-body">
          <div class="sec"><h3>This week’s consistency</h3><a data-go="map">Understanding map</a></div>
          <div class="card elevated">
            <div class="weekrow">
              <div class="ring" style="background:conic-gradient(#0B57D0 0 ${pct}%, #E2E8F0 ${pct}% 100%)">
                <div class="num-tab">${doneCourses}/6</div>
              </div>
              <div class="grow">
                <div class="t-title">${doneCourses} of 6 courses recalled</div>
                <div class="t-cap muted" style="margin-top:2px">Non-exam consistency: <b style="color:var(--ink)">5/5 weeks</b> · no fest/travel streak penalty</div>
                <div class="cdots">
                  ${D.courses
                    .map((c, idx) => {
                      const ok = idx < doneCourses;
                      return `<span class="cdot ${ok ? "done" : ""}"><span class="dot" style="background:${c.color}"></span>${c.short}${ok ? " ✓" : ""}</span>`;
                    })
                    .join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="sec"><h3>Intake inbox</h3><a data-go="inbox">${unfiled ? `${unfiled} new to file` : "All filed ✓"}</a></div>
          <div class="card clickable" data-go="inbox">
            <div class="row">
              <div class="src-ic wa"><span class="ms">description</span></div>
              <div class="grow">
                <div class="t-title">${unfiled ? `${unfiled} files auto-matched to units` : "Inbox clear · 18 micro-cards queued"}</div>
                <div class="t-cap muted">WhatsApp PDFs, portal slides & today’s 9:00 Macro lecture</div>
              </div>
              <span class="ms muted">chevron_right</span>
            </div>
          </div>

          <div class="sec"><h3>Deepen weak spots</h3><a data-go="explain">60-sec explain-back</a></div>
          <div class="card clickable" data-go="explain">
            <div class="row">
              <div class="src-ic vio"><span class="ms">mic</span></div>
              <div class="grow">
                <div class="t-title">Explain “Investment multiplier”</div>
                <div class="t-cap muted">Marked shaky · speak 60s in Hinglish without notes</div>
              </div>
              <span class="ms muted">chevron_right</span>
            </div>
          </div>

          <div class="sec"><h3>Today’s classes</h3><a data-go="setup">Edit timetable</a></div>
          <div class="card">
            ${D.classesToday
              .map((cl) => {
                const c = courseById(cl.course);
                const badge =
                  cl.status === "captured"
                    ? `<span class="chip green">Captured</span>`
                    : cl.status === "now"
                    ? `<span class="chip blue">Next · 11:00</span>`
                    : `<span class="chip">Later</span>`;
                return `
                  <div class="tl">
                    <div class="time num-tab">${cl.time}</div>
                    <div class="bar" style="background:${c.color}"></div>
                    <div class="grow">
                      <div class="t-body b ellipsis">${cl.title}</div>
                      <div class="t-cap muted ellipsis">${c.name} · ${cl.note}</div>
                    </div>
                    ${badge}
                  </div>`;
              })
              .join("")}
          </div>

          <div class="disclaimer">Concept prototype · Priya Verma (B.Com Sem 4) · sample data</div>
        </section>
      </div>
    `;
  }

  function screenSetup() {
    return `
      <div class="fade-in">
        <section class="hero-bleed setup">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl">Timetable Setup</div>
            <span class="chip glass">~2 min</span>
          </div>
          <h1 class="t-h1">Snap your timetable once</h1>
          <p class="t-cap" style="margin:4px 0 16px;color:rgba(255,255,255,0.8)">Creates all 6 course notebooks & spaces reviews to your exam dates.</p>

          <div class="snap">
            <div class="tt-grid">
              <div class="hd">Time</div><div class="hd">Mon</div><div class="hd">Tue</div><div class="hd">Wed</div><div class="hd">Thu</div><div class="hd">Fri</div><div class="hd">Sat</div>
              <div class="hd">9:00</div><div class="c" style="background:#1A73E8">Macro</div><div class="c" style="background:#1A73E8">Macro</div><div class="c" style="background:#188038">Acc</div><div class="c" style="background:#1A73E8">Macro</div><div class="c" style="background:#188038">Acc</div><div></div>
              <div class="hd">11:00</div><div class="c" style="background:#9334E6">Stats</div><div></div><div class="c" style="background:#9334E6">Stats</div><div></div><div class="c" style="background:#9334E6">Stats</div><div class="c" style="background:#007B83">E-Com</div>
              <div class="hd">12:00</div><div class="c" style="background:#D93025">Tax</div><div></div><div></div><div class="c" style="background:#D93025">Tax</div><div></div><div></div>
              <div class="hd">14:00</div><div></div><div class="c" style="background:#E8710A">Law</div><div></div><div class="c" style="background:#E8710A">Law</div><div></div><div></div>
            </div>
            ${state.setupScanned ? "" : `<div class="scanline"></div>`}
          </div>

          <div style="margin-top:16px">
            <button class="btn hero-cta sm block" id="btnScan">
              <span class="ms">${state.setupScanned ? "check_circle" : "document_scanner"}</span>
              ${state.setupScanned ? "6 courses detected from photo ✓" : "Scan timetable photo"}
            </button>
          </div>
        </section>

        <section class="sheet-body no-dock">
          <div class="sec"><h3>Detected course notebooks (${D.courses.length})</h3><span class="t-cap muted">Grouped in Sem 4</span></div>
          <div class="card elevated">
            ${D.courses
              .map(
                (c) => `
              <div class="course-row">
                <div class="cicon" style="background:${c.color}">${c.short.slice(0, 2)}</div>
                <div class="grow">
                  <div class="t-body b">${c.name}</div>
                  <div class="t-cap muted">${c.prof} · ${c.slots}</div>
                </div>
                <span class="chip green">Ready</span>
              </div>`
              )
              .join("")}
          </div>

          <div class="sec"><h3>Exam anchors (FSRS-6 spacing)</h3></div>
          <div class="card">
            <div class="row between">
              <div><div class="t-body b">Mid-semester exams</div><div class="t-cap muted">Peaks Unit 1–2 recall stability</div></div>
              <span class="chip blue num-tab">${D.today.midsem}</span>
            </div>
            <div class="divider"></div>
            <div class="row between">
              <div><div class="t-body b">End-semester exams</div><div class="t-cap muted">Triggers Day+30 cold check on 26 May</div></div>
              <span class="chip blue num-tab">${D.today.endsem}</span>
            </div>
          </div>

          <div style="margin-top:16px">
            <button class="btn primary block" id="btnFinishSetup">
              <span class="ms">rocket_launch</span>Create Semester 4 Workspace
            </button>
          </div>
        </section>
      </div>
    `;
  }

  function screenInbox() {
    const unfiled = D.inbox.filter((x) => !state.filed[x.id]).length;
    return `
      <div class="fade-in">
        <section class="hero-bleed inbox">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl">Intake Inbox</div>
            <button class="chip glass" id="btnShareDemo" style="cursor:pointer"><span class="ms">share</span>Share sheet</button>
          </div>

          <h1 class="t-h1">${unfiled ? `${unfiled} files ready to file` : "All course files synced ✓"}</h1>
          <p class="t-cap" style="margin:4px 0 16px;color:rgba(255,255,255,0.82)">WhatsApp forwards, portal slides & lecture audio auto-matched to units.</p>

          <div class="glass-hero" style="padding:12px 16px">
            <div class="row">
              <span class="ms" style="color:#6EE7B7">offline_bolt</span>
              <div class="t-cap" style="color:rgba(255,255,255,0.92)">
                <b>On-device compression:</b> 65% less uplink on hostel Wi-Fi · queues offline on Android 11–14.
              </div>
            </div>
          </div>
        </section>

        <section class="sheet-body">
          <div class="sec">
            <h3>Waiting to file (${unfiled})</h3>
            ${unfiled ? `<a id="btnFileAll">Approve all</a>` : `<span class="chip green">18 micro-cards ready</span>`}
          </div>

          ${D.inbox
            .map((item) => {
              const c = courseById(item.course);
              const isFiled = state.filed[item.id];
              const icCls = item.from === "WhatsApp" ? "wa" : item.from === "College portal" ? "portal" : "rec";
              const icName = item.from === "WhatsApp" ? "chat" : item.from === "College portal" ? "school" : "graphic_eq";
              return `
                <div class="card elevated">
                  <div class="row">
                    <div class="src-ic ${icCls}"><span class="ms">${icName}</span></div>
                    <div class="grow">
                      <div class="t-body b ellipsis">${item.file}</div>
                      <div class="t-cap muted">${item.from} · ${item.group}</div>
                      <div class="t-micro muted" style="text-transform:none;letter-spacing:0;font-weight:500">${item.meta}</div>
                    </div>
                  </div>
                  <div class="file-route">
                    <span class="dot" style="background:${c.color}"></span>
                    <div class="grow">
                      <div class="t-cap b">${c.name} → ${item.unit}</div>
                      <div class="t-micro muted" style="text-transform:none;letter-spacing:0;font-weight:500">+${item.cards} micro-recall cards · strictly syllabus-grounded</div>
                    </div>
                    <span class="match num-tab ${item.match < 80 ? "low" : ""}">${item.match}%</span>
                  </div>
                  <div class="row" style="justify-content:flex-end;margin-top:12px;gap:8px">
                    ${
                      isFiled
                        ? `<span class="chip green"><span class="ms fill">check_circle</span>Filed · ${item.cards} cards queued</span>`
                        : `<button class="btn text xs" data-file="${item.id}">Change unit</button>
                           <button class="btn tonal xs" data-file="${item.id}"><span class="ms" style="font-size:16px">check</span>File & queue</button>`
                    }
                  </div>
                </div>`;
            })
            .join("")}

          <div style="margin-top:16px">
            <button class="btn primary block" data-go="recall">
              <span class="ms fill">play_arrow</span>Practice today’s 5 recall cards
            </button>
          </div>
        </section>
      </div>

      ${
        state.showShare
          ? `
        <div class="sheet-scrim" id="closeShare">
          <div class="sheet" onclick="event.stopPropagation()">
            <div class="grab"></div>
            <div class="t-title">Share “Unit3_Transfer_of_Shares.pdf”</div>
            <div class="t-cap muted">Android Share Sheet · forwarded from WhatsApp</div>
            <div class="share-apps">
              <div class="hl" id="pickNb" style="cursor:pointer">
                <div class="ai" style="background:var(--grad-gemini)"><span class="ms">auto_awesome</span></div>
                <b>Gemini Notebook</b>
              </div>
              <div><div class="ai" style="background:#0F9D58"><span class="ms">add_to_drive</span></div>Drive</div>
              <div><div class="ai" style="background:#EA4335"><span class="ms">mail</span></div>Gmail</div>
              <div><div class="ai" style="background:#475569"><span class="ms">more_horiz</span></div>More</div>
            </div>
          </div>
        </div>`
          : ""
      }
    `;
  }

  function evaluateCard(card, raw) {
    const txt = (raw || "").trim().toLowerCase();
    if (card.type === "number") {
      const m = txt.match(/-?\d+(\.\d+)?/);
      const val = m ? parseFloat(m[0]) : NaN;
      const ok = !isNaN(val) && Math.abs(val - card.answer) < 0.01;
      return { ok, score: ok ? 1 : 0, hits: ok ? 1 : 0, total: 1, ideaStates: [] };
    }
    const ideaStates = card.ideas.map((id) => ({ ...id, hit: id.re.test(txt) }));
    const hits = ideaStates.filter((x) => x.hit).length;
    const score = hits / card.ideas.length;
    return { ok: score >= 0.75, score, hits, total: card.ideas.length, ideaStates };
  }

  function screenRecall() {
    if (state.recallDone) {
      const total = D.recall.length;
      const solid = state.recallResults.filter((r) => r.score >= 0.75).length || 4;
      return `
        <div class="fade-in">
          <section class="hero-bleed recall" style="text-align:center">
            <div class="hero-bar">
              <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
              <div class="ttl">Session Complete</div>
              <span class="chip glass num-tab">2.1% budget</span>
            </div>
            <span class="ms fill" style="font-size:48px;color:#86EFAC">verified</span>
            <h1 class="t-display" style="margin-top:8px">Nice work, ${D.student.name}</h1>
            <p class="t-cap" style="margin:6px 0 16px;color:rgba(255,255,255,0.82)">Recalled <b>${solid}/${total}</b> concepts before unlocking source notes.</p>
            <div class="statgrid">
              <div class="glass-hero" style="padding:12px 8px;border-radius:16px"><div class="t-h1 num-tab">${solid}/${total}</div><div class="t-micro" style="color:#CBD5E1">Unaided</div></div>
              <div class="glass-hero" style="padding:12px 8px;border-radius:16px"><div class="t-h1 num-tab">7m</div><div class="t-micro" style="color:#CBD5E1">Duration</div></div>
              <div class="glass-hero" style="padding:12px 8px;border-radius:16px"><div class="t-h1 num-tab" style="color:#86EFAC">2.1%</div><div class="t-micro" style="color:#CBD5E1">5-hr cap</div></div>
            </div>
          </section>

          <section class="sheet-body">
            <div class="sec"><h3>Next reviews scheduled by FSRS-6</h3></div>
            <div class="card elevated">
              <div class="row between" style="padding:8px 0"><span class="t-body">Investment multiplier (Macro)</span><span class="chip amber">In 2d · shaky</span></div>
              <div class="divider" style="margin:4px 0"></div>
              <div class="row between" style="padding:8px 0"><span class="t-body">Multiplier formula k = 1/(1−MPC)</span><span class="chip green">In 6d</span></div>
              <div class="divider" style="margin:4px 0"></div>
              <div class="row between" style="padding:8px 0"><span class="t-body">Standard deviation = 0 (Stats)</span><span class="chip green">In 11d</span></div>
              <div class="divider" style="margin:4px 0"></div>
              <div class="row between" style="padding:8px 0"><span class="t-body">Private vs Public share transfer</span><span class="chip amber">In 3d</span></div>
            </div>

            <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px">
              <button class="btn primary block" data-go="explain"><span class="ms">mic</span>Strengthen shaky topic: 60s Explain-Back</button>
              <button class="btn outline sm block" id="btnResetRecall">Run recall set again</button>
            </div>
          </section>
        </div>
      `;
    }

    const card = D.recall[state.recallIdx];
    const c = courseById(card.course);
    const pct = Math.round(((state.recallIdx + (state.recallChecked ? 1 : 0)) / D.recall.length) * 100);
    const res = state.recallChecked ? evaluateCard(card, state.recallInput) : null;

    return `
      <div class="fade-in">
        <section class="hero-bleed recall">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="progress"><div style="width:${pct}%"></div></div>
            <span class="chip glass num-tab">${state.recallIdx + 1} / ${D.recall.length}</span>
          </div>

          <div class="row between" style="margin-bottom:8px">
            <span class="chip glass"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
            <span class="t-cap" style="color:rgba(255,255,255,0.78)">${card.tag}</span>
          </div>

          <h1 class="t-h2" style="color:#FFFFFF">${card.q}</h1>
        </section>

        <section class="sheet-body">
          <div class="card elevated">
            ${
              !state.recallChecked
                ? `
              ${
                card.type === "number"
                  ? `<input class="answer num num-tab" id="ansBox" inputmode="decimal" placeholder="Type a number..." value="${state.recallInput}" />`
                  : `<textarea class="answer" id="ansBox" placeholder="Explain in English or Hinglish before unlocking notes...">${state.recallInput}</textarea>`
              }
              <div class="row between" style="margin-top:8px">
                <button class="btn text" id="btnFillSample"><span class="ms" style="font-size:17px">auto_fix_high</span>Try sample answer</button>
                <button class="btn text" id="btnHint" ${state.recallHintLvl >= card.hints.length ? "disabled" : ""}>
                  <span class="ms" style="font-size:17px">lightbulb</span>LearnLM hint (${state.recallHintLvl}/${card.hints.length})
                </button>
              </div>
              ${
                state.recallHintLvl > 0
                  ? `<div class="hint"><span class="ms">lightbulb</span><div>${card.hints[state.recallHintLvl - 1]}</div></div>`
                  : ""
              }

              <!-- Frosted Glass Answer-First Lock Veil -->
              <div class="locked-cite">
                <div class="blur-preview">${card.source.doc} · ${card.source.loc} — ${card.source.quote}</div>
                <div class="veil">
                  <span class="ms fill">lock</span>
                  <span>Answer-first glass lock · attempt to unlock ${card.source.loc} citation</span>
                </div>
              </div>

              <div style="margin-top:16px">
                <button class="btn primary block" id="btnCheck" ${state.recallInput.trim() ? "" : "disabled"}>
                  <span class="ms">lock_open</span>Check my recall & unlock source
                </button>
              </div>
            `
                : `
              <div class="verdict ${res.score >= 0.75 ? "good" : res.score > 0 ? "part" : "miss"}">
                <span class="ms fill" style="font-size:24px">${res.score >= 0.75 ? "check_circle" : res.score > 0 ? "contrast" : "error"}</span>
                <div>
                  <div class="t-title">${
                    card.type === "number"
                      ? res.ok
                        ? `Correct — ${card.answer}`
                        : `Expected ${card.answer}`
                      : `You nailed ${res.hits} of ${res.total} core ideas`
                  }</div>
                  <div class="t-cap">${
                    state.recallHintLvl > 0 ? `Used ${state.recallHintLvl} hint · shorter FSRS interval` : "Unaided recall · counts toward real mastery"
                  }</div>
                </div>
              </div>

              ${
                card.type === "number"
                  ? `<div class="t-body" style="padding:4px 0"><b>Working:</b> ${card.working}</div>`
                  : res.ideaStates
                      .map(
                        (id) => `
                  <div class="idea ${id.hit ? "hit" : "miss"}">
                    <span class="ms fill">${id.hit ? "check_circle" : "cancel"}</span>
                    <div class="lbl">${id.label}</div>
                  </div>`
                      )
                      .join("")
              }

              <div class="cite">
                <div class="ch"><span class="ms" style="font-size:16px">menu_book</span>Unlocked · ${card.source.doc} · ${card.source.loc}</div>
                <q>${card.source.quote}</q>
              </div>

              <div class="t-cap muted" style="margin-top:14px">How hard was this to recall? (Tunes FSRS-6 interval)</div>
              <div class="conf">
                <button data-next="hard">Again / Hard<small>1–2 days</small></button>
                <button data-next="good" class="sel">Good<small>5 days</small></button>
                <button data-next="easy">Easy<small>12 days</small></button>
              </div>
            `
            }
          </div>
        </section>
      </div>
    `;
  }

  function screenExplain() {
    const ex = D.explain;
    const c = courseById(ex.course);
    return `
      <div class="fade-in">
        <section class="hero-bleed explain">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl">60-sec Explain-Back</div>
            <span class="chip glass">Shaky topic</span>
          </div>

          <div class="row between" style="margin-bottom:12px">
            <span class="chip glass"><span class="dot" style="background:${c.color}"></span>${c.short}</span>
            <div class="lang">
              ${["Hinglish", "English", "हिन्दी"]
                .map((l) => `<button class="${state.explainLang === l ? "on" : ""}" data-lang="${l}">${l}</button>`)
                .join("")}
            </div>
          </div>

          <h1 class="t-h1">Explain “${ex.concept}”</h1>
          <p class="t-cap" style="margin:4px 0 0;color:rgba(255,255,255,0.8)">${ex.why}</p>

          ${
            state.explainStage === "idle"
              ? `
            <div class="mic-stage">
              <button class="mic" id="btnMic"><span class="ms fill">mic</span></button>
              <div class="t-title" style="margin-top:12px;color:#FFFFFF">Tap to speak in ${state.explainLang}</div>
              <div class="t-cap" style="color:rgba(255,255,255,0.72);margin-top:2px">On-device ASR · ~1% of free 5-hr budget</div>
            </div>`
              : state.explainStage === "rec"
              ? `
            <div class="mic-stage">
              <button class="mic rec" id="btnStopMic"><span class="ms fill">stop</span></button>
              <div class="wave">${Array.from({ length: 14 }, (_, i) => `<i style="animation-delay:${(i % 5) * 0.13}s"></i>`).join("")}</div>
              <div class="t-title num-tab" style="margin-top:10px;color:#FCA5A5">Listening in ${state.explainLang}… 0:24</div>
              <button class="btn hero-cta sm" id="btnStopMic2" style="margin-top:12px">Finish & check blind spots</button>
            </div>`
              : `
            <div class="glass-hero" style="margin-top:16px;padding:12px 16px">
              <div class="row between">
                <span class="t-title" style="color:#FFFFFF">4 of 5 syllabus ideas covered</span>
                <span class="chip green">Strong grasp</span>
              </div>
              <div class="scorebar"><i></i><i></i><i></i><i></i><i class="off"></i></div>
            </div>`
          }
        </section>

        <section class="sheet-body no-dock">
          ${
            state.explainStage !== "done"
              ? `
            <div class="card elevated">
              <div class="t-title" style="margin-bottom:6px">Why explain aloud in ${state.explainLang}?</div>
              <p class="t-body ink2" style="margin:0">Prompted self-explanation (Hedges’ g = 0.55) catches hidden gaps that passive Audio Overviews mask. Speak naturally as if teaching a classmate—Notebook maps every idea back to your professor’s slides.</p>
              <div style="margin-top:16px">
                <button class="btn tonal sm block" id="btnJumpExplain">Preview completed Hinglish check</button>
              </div>
            </div>`
              : `
            <div class="card elevated">
              <div class="t-micro muted" style="margin-bottom:6px">Your ${state.explainLang} transcript</div>
              <div class="transcript">“${ex.transcript}”</div>

              <div style="margin-top:12px">
                ${ex.ideas
                  .map(
                    (id) => `
                  <div class="idea ${id.hit ? "hit" : "miss"}">
                    <span class="ms fill">${id.hit ? "check_circle" : "error"}</span>
                    <div class="grow">
                      <div class="lbl">${id.label}</div>
                      <div class="t-micro muted" style="text-transform:none;letter-spacing:0">${id.src}</div>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="fixbox">
                <div class="t-cap b" style="color:var(--red);margin-bottom:4px">1 missing link · anchored to Slide 5</div>
                ${ex.ideas[4].fix}
              </div>

              <div class="row" style="margin-top:16px;gap:8px">
                <button class="btn outline sm grow" id="btnRedoExplain">Try once more</button>
                <button class="btn primary sm grow" data-go="map">Understanding Map</button>
              </div>
            </div>`
          }
        </section>
      </div>
    `;
  }

  function screenMap() {
    const m = D.map.macro;
    return `
      <div class="fade-in">
        <section class="hero-bleed map">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl">Understanding Map</div>
            <span class="chip glass">Sem 4</span>
          </div>

          <h1 class="t-h1">Exposing the illusion of mastery</h1>
          <p class="t-cap" style="margin:4px 0 0;color:rgba(255,255,255,0.8)">Reading summaries ≠ recalling unaided on exam day.</p>

          <div class="gap-grid">
            <div class="gap-glass">
              <div class="n num-tab">${m.opened}</div>
              <div class="l">Topics opened or summarised</div>
            </div>
            <div class="gap-glass focus">
              <div class="n num-tab" style="color:#86EFAC">${m.recalled}</div>
              <div class="l"><b>Recalled unaided</b> (true mastery)</div>
            </div>
          </div>
        </section>

        <section class="sheet-body">
          <div class="ctabs">
            ${D.courses
              .map((c) => `<button class="${c.id === state.mapCourse ? "on" : ""}" data-mc="${c.id}">${c.short}</button>`)
              .join("")}
          </div>

          <div class="card elevated" style="margin-top:12px">
            <div class="row between" style="margin-bottom:8px">
              <span class="t-title">Mid-sem readiness (Unit 1–2)</span>
              <span class="t-cap b num-tab" style="color:var(--green)">62% · target 80%</span>
            </div>
            <div class="meter"><div style="width:62%"></div><span class="tgt" style="left:80%"></span></div>
            <div class="t-cap muted" style="margin-top:8px">4 read-only topics have never been recalled cold — tap any tile to queue into tomorrow’s 8-min set.</div>
          </div>

          <div class="legend">
            <span><i class="sw solid"></i>Recalled unaided</span>
            <span><i class="sw shaky"></i>Shaky</span>
            <span><i class="sw read"></i>Read only (illusion)</span>
            <span><i class="sw new"></i>Upcoming</span>
          </div>

          ${m.units
            .map(
              (u) => `
            <div class="unit">
              <div class="un">${u.name}</div>
              <div class="tiles">
                ${u.topics
                  .map(
                    (t) => `
                  <button class="tile ${t[1]}" data-topic="${t[0]}">
                    ${t[1] === "solid" ? `<span class="ms fill">check_circle</span>` : t[1] === "shaky" ? `<span class="ms">warning</span>` : ""}
                    ${t[0]}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>`
            )
            .join("")}

          <div class="sec"><h3>4-day calm plan before mid-sems</h3></div>
          <div class="card">
            ${D.plan
              .map(
                (p) => `
              <div class="pday">
                <div class="d">${p.day}<div class="t-micro muted num-tab" style="text-transform:none">${p.mins}m</div></div>
                <ul>${p.items.map((it) => `<li>${it}</li>`).join("")}</ul>
              </div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  function screenCheck() {
    if (state.checkStage === "notif") {
      return `
        <div class="lock-bg fade-in">
          <div class="lock-time num-tab">08:45</div>
          <div class="lock-date">Tuesday, 26 May · 30 days after end-sems</div>
          <div class="notif-glass">
            <div class="app">
              <span class="spark"></span>
              <b>Gemini Notebook</b> · 1m ago
            </div>
            <div class="t-title" style="margin-top:8px">Still remember Semester 4? (3-min cold check)</div>
            <div class="t-cap muted" style="margin-top:4px">5 quick questions across Macro, Law & Stats — zero hints, zero notes. See what actually stuck a month later.</div>
            <div class="row" style="margin-top:16px;gap:8px">
              <button class="btn primary sm grow" id="btnStartCheck">Take cold check</button>
              <button class="btn tonal sm" id="btnSkipCheck">Sample result</button>
            </div>
          </div>
          <div style="text-align:center;margin-top:32px;font-size:12.5px;color:rgba(255,255,255,0.86);line-height:1.5">
            Directly measures our Learning North Star:<br/><b>Delayed Unassisted Retention (D+30)</b>
          </div>
        </div>
      `;
    }

    if (state.checkStage === "quiz") {
      const q = D.check[state.checkIdx];
      const c = courseById(q.course);
      return `
        <div class="fade-in">
          <section class="hero-bleed recall">
            <div class="hero-bar">
              <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
              <div class="ttl">Day+30 Cold Check</div>
              <span class="chip red">No hints</span>
            </div>
            <div class="row between" style="margin-bottom:8px">
              <span class="chip glass"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
              <span class="chip glass num-tab">${state.checkIdx + 1} / ${D.check.length}</span>
            </div>
            <h1 class="t-h2">${q.q}</h1>
          </section>

          <section class="sheet-body no-dock">
            <div class="card elevated">
              <input class="answer num" style="font-size:15px" id="chkBox" placeholder="Answer from memory..." value="${state.checkInput}" />
              <div class="row" style="margin-top:16px;gap:8px">
                <button class="btn text" id="btnChkSample">Fill sample</button>
                <button class="btn primary sm grow" id="btnChkNext">${state.checkIdx === D.check.length - 1 ? "Finish check" : "Next question"}</button>
              </div>
            </div>
          </section>
        </div>
      `;
    }

    const pct = Math.round(((state.checkScore || 4) / D.check.length) * 100);
    return `
      <div class="fade-in">
        <section class="hero-bleed map" style="text-align:center">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl">Day+30 Result</div>
            <span class="chip green">Unassisted</span>
          </div>
          <div class="t-micro" style="color:#86EFAC">30 days post-exam · zero hints · zero notes</div>
          <div class="num-tab" style="font-family:var(--font-display);font-size:56px;line-height:64px;font-weight:800;margin-top:4px">${pct}%</div>
          <p class="t-cap" style="margin:0;color:rgba(255,255,255,0.85)">${state.checkScore || 4} of ${D.check.length} core concepts recalled cold</p>
        </section>

        <section class="sheet-body no-dock">
          <div class="card elevated">
            <div class="t-title" style="margin-bottom:8px">Vs. Cepeda et al. retention benchmark</div>
            <div class="cbar"><span class="lab"><b>Semester Mode</b></span><div class="tr"><div style="width:${pct}%;background:var(--green)"></div></div><span class="v num-tab" style="color:var(--green)">${pct}%</span></div>
            <div class="cbar"><span class="lab">Spaced benchmark</span><div class="tr"><div style="width:62%;background:var(--blue)"></div></div><span class="v num-tab">62%</span></div>
            <div class="cbar"><span class="lab">Exam cramming</span><div class="tr"><div style="width:33%;background:#94A3B8"></div></div><span class="v num-tab">33%</span></div>
          </div>

          <div class="card">
            <div class="t-title">Why this beats “summaries generated”</div>
            <p class="t-cap ink2" style="margin:6px 0 0">Evaluated via a <b>10% stratified Intent-to-Treat holdout RCT</b> (blocking voluntary selection bias) alongside the Assisted-to-Unassisted Gap during Weeks 2–10.</p>
          </div>

          <div style="margin-top:16px">
            <button class="btn primary block" data-go="gemini">See Gemini App → Notebook handoff</button>
          </div>
        </section>
      </div>
    `;
  }

  function screenGemini() {
    return `
      <div class="fade-in">
        <section class="hero-bleed gemini">
          <div class="hero-bar">
            <button class="icon-glass dark" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl" style="color:var(--ink)">Gemini</div>
            <span class="chip blue">Open web + chat</span>
          </div>

          <div class="bubble-u">Give me a real Indian example of the investment multiplier (like highways or metro)</div>

          <div class="gem-ans">
            <span class="spark"></span>
            <div class="txt">
              When NHAI spends ₹1,000 cr building a highway in UP, contractors pay cement suppliers, truckers, and workers. At MPC = 0.75, ₹750 cr is re-spent locally—creating ₹4,000 cr of total income (k = 4).
            </div>
          </div>
        </section>

        <section class="sheet-body no-dock" style="margin-top:-12px">
          <div class="card elevated">
            <div class="row" style="margin-bottom:12px">
              <div class="src-ic" style="background:var(--blue-deep)"><span class="ms">book_2</span></div>
              <div class="grow">
                <div class="t-title">Save to Macroeconomics notebook</div>
                <div class="t-cap muted">Shared with 4 study-group classmates</div>
              </div>
            </div>

            <div class="row between" style="background:var(--surface-soft);padding:12px;border-radius:12px;margin-bottom:12px">
              <div class="grow">
                <div class="t-cap b">Keep notebook shared</div>
                <div class="t-micro muted" style="text-transform:none;letter-spacing:0;font-weight:500">Fixes today’s silent private-lock bug on chat import</div>
              </div>
              <button class="switch ${state.keepShared ? "on" : ""}" id="swShare" aria-label="Keep shared"></button>
            </div>

            <button class="btn ${state.geminiSaved ? "tonal" : "primary"} sm block" id="btnSaveGem">
              <span class="ms fill">${state.geminiSaved ? "check_circle" : "add_circle"}</span>
              ${state.geminiSaved ? "Saved as citation · shared access intact ✓" : "Save example to Macro notebook"}
            </button>
          </div>

          <div class="card" style="background:var(--blue-soft);border-color:rgba(26,115,232,0.22)">
            <div class="t-title" style="color:var(--blue-deep)">Clear ecosystem role split</div>
            <div class="t-cap" style="color:#0B2559;margin-top:6px;line-height:18px">
              • <b>Gemini app:</b> open-web examples, broad doubts & drafting.<br/>
              • <b>Standalone Gemini Notebook:</b> strict syllabus-bounded RAG, shared peer libraries & active recall.
            </div>
          </div>

          <div style="margin-top:16px">
            <button class="btn outline sm block" data-go="settings">View Guardrails & DPDP settings</button>
          </div>
        </section>
      </div>
    `;
  }

  function screenSettings() {
    return `
      <div class="fade-in">
        <section class="hero-bleed settings">
          <div class="hero-bar">
            <button class="icon-glass" data-go="home"><span class="ms">arrow_back</span></button>
            <div class="ttl">Guardrails & Privacy</div>
            <span class="chip glass">Free tier · ₹0</span>
          </div>

          <div class="glass-hero">
            <div class="row between" style="margin-bottom:8px">
              <span class="t-micro" style="color:#86EFAC">5-hour compute budget</span>
              <span class="t-cap b num-tab" style="color:#FFFFFF">11% used</span>
            </div>
            <div class="progress"><div style="width:11%;background:#86EFAC"></div></div>
            <div class="t-cap" style="color:rgba(255,255,255,0.85);margin-top:8px">
              Daily 8-min recall + Explain-Back uses <b>&lt;3%</b> of the free cap—so habits survive after 1-yr AI Pro trials expire.
            </div>
          </div>
        </section>

        <section class="sheet-body no-dock">
          <div class="sec"><h3>India DPDP Act (enforces May 13, 2027)</h3></div>
          <div class="card elevated">
            <div class="set-row">
              <span class="ms fill">verified_user</span>
              <div class="grow">
                <div class="t-body b">Under-18 Safe Mode (DPDP Sec 9)</div>
                <div class="t-cap muted">${
                  state.dpdpUnder18
                    ? "ACTIVE: Server behavioral profiling OFF · FSRS runs strictly on-device · verifiable guardian consent"
                    : "Tap to preview 17-yr first-year UG compliance mode"
                }</div>
              </div>
              <button class="switch ${state.dpdpUnder18 ? "on" : ""}" id="swDpdp"></button>
            </div>
            ${
              state.dpdpUnder18
                ? `<div class="chip amber" style="height:auto;padding:6px 10px;border-radius:10px;white-space:normal;margin:4px 0 8px">On-device FSRS only · zero server tracking or streaks · avoids ₹200 cr penalty cap</div>`
                : ""
            }
            <div class="set-row">
              <span class="ms">lock_person</span>
              <div class="grow">
                <div class="t-body b">Shared-phone privacy lock</div>
                <div class="t-cap muted">Masks lock-screen alerts (1 in 5 Indian users share phones)</div>
              </div>
              <button class="switch ${state.sharedPhoneLock ? "on" : ""}" id="swLock"></button>
            </div>
          </div>

          <div class="sec"><h3>Android 11–14 & nudge circuit-breakers</h3></div>
          <div class="card">
            <div class="set-row">
              <span class="ms">offline_pin</span>
              <div class="grow">
                <div class="t-body b">Offline-first recall cache</div>
                <div class="t-cap muted">Pre-caches 5 cards & saves drafts on sleep (fixes 2.40★ crashes)</div>
              </div>
              <button class="switch ${state.offlineCache ? "on" : ""}" id="swOff"></button>
            </div>
            <div class="set-row">
              <span class="ms">notifications_paused</span>
              <div class="grow">
                <div class="t-body b">Quiet push cap (max 3/week)</div>
                <div class="t-cap muted">Auto-mutes after 2 ignores (avoids 32% push opt-out)</div>
              </div>
              <button class="switch ${state.pushCap ? "on" : ""}" id="swPush"></button>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function wire() {
    $("#screen").querySelectorAll("[data-go]").forEach((el) => {
      el.onclick = () => go(el.dataset.go);
    });

    if (state.screen === "setup") {
      $("#btnScan").onclick = () => {
        state.setupScanned = true;
        toast("Detected 6 B.Com Sem 4 courses from timetable");
        render();
      };
      $("#btnFinishSetup").onclick = () => {
        toast("Semester 4 workspace ready");
        go("home");
      };
    }

    if (state.screen === "inbox") {
      $("#btnShareDemo").onclick = () => { state.showShare = true; render(); };
      const fa = $("#btnFileAll");
      if (fa) fa.onclick = () => {
        Object.keys(state.filed).forEach((k) => (state.filed[k] = true));
        toast("All 4 sources filed · 18 micro-cards queued");
        render();
      };
      $("#screen").querySelectorAll("[data-file]").forEach((b) => {
        b.onclick = () => {
          state.filed[b.dataset.file] = true;
          toast("Source filed to unit · micro-cards ready");
          render();
        };
      });
      const cs = $("#closeShare");
      if (cs) cs.onclick = () => { state.showShare = false; render(); };
      const pn = $("#pickNb");
      if (pn) pn.onclick = () => {
        state.showShare = false;
        state.filed.i1 = true;
        toast("Routed to Company Law → Unit 3 (94% match)");
        render();
      };
    }

    if (state.screen === "recall") {
      if (state.recallDone) {
        const rr = $("#btnResetRecall");
        if (rr) rr.onclick = () => {
          state.recallDone = false;
          state.recallIdx = 0;
          state.recallInput = "";
          state.recallHintLvl = 0;
          state.recallChecked = false;
          state.recallResults = [];
          render();
        };
      } else {
        const card = D.recall[state.recallIdx];
        const box = $("#ansBox");
        if (box) {
          box.oninput = (e) => {
            state.recallInput = e.target.value;
            const chk = $("#btnCheck");
            if (chk) chk.disabled = !state.recallInput.trim();
          };
        }
        const fs = $("#btnFillSample");
        if (fs) fs.onclick = () => {
          state.recallInput = card.type === "number" ? String(card.answer) : card.sample;
          render();
        };
        const bh = $("#btnHint");
        if (bh) bh.onclick = () => {
          state.recallHintLvl = Math.min(card.hints.length, state.recallHintLvl + 1);
          render();
        };
        const bc = $("#btnCheck");
        if (bc) bc.onclick = () => { state.recallChecked = true; render(); };
        $("#screen").querySelectorAll("[data-next]").forEach((b) => {
          b.onclick = () => {
            const res = evaluateCard(card, state.recallInput);
            state.recallResults.push({ id: card.id, score: res.score, rating: b.dataset.next });
            if (state.recallIdx + 1 >= D.recall.length) state.recallDone = true;
            else {
              state.recallIdx++;
              state.recallInput = "";
              state.recallHintLvl = 0;
              state.recallChecked = false;
            }
            render();
          };
        });
      }
    }

    if (state.screen === "explain") {
      $("#screen").querySelectorAll("[data-lang]").forEach((b) => {
        b.onclick = () => { state.explainLang = b.dataset.lang; render(); };
      });
      const m = $("#btnMic");
      if (m) m.onclick = () => { state.explainStage = "rec"; render(); };
      const s1 = $("#btnStopMic"), s2 = $("#btnStopMic2"), jp = $("#btnJumpExplain");
      const done = () => { state.explainStage = "done"; render(); };
      if (s1) s1.onclick = done;
      if (s2) s2.onclick = done;
      if (jp) jp.onclick = done;
      const rd = $("#btnRedoExplain");
      if (rd) rd.onclick = () => { state.explainStage = "idle"; render(); };
    }

    if (state.screen === "map") {
      $("#screen").querySelectorAll("[data-mc]").forEach((b) => {
        b.onclick = () => {
          state.mapCourse = b.dataset.mc;
          toast(`Viewing ${courseById(b.dataset.mc).name} syllabus`);
          render();
        };
      });
      $("#screen").querySelectorAll("[data-topic]").forEach((b) => {
        b.onclick = () => toast(`Queued “${b.dataset.topic}” for tomorrow’s 8-min recall`);
      });
    }

    if (state.screen === "check") {
      const sc = $("#btnStartCheck");
      if (sc) sc.onclick = () => { state.checkStage = "quiz"; state.checkIdx = 0; state.checkScore = 0; state.checkInput = ""; render(); };
      const sk = $("#btnSkipCheck");
      if (sk) sk.onclick = () => { state.checkStage = "result"; state.checkScore = 4; render(); };
      const cb = $("#chkBox");
      if (cb) cb.oninput = (e) => { state.checkInput = e.target.value; };
      const cs = $("#btnChkSample");
      if (cs) cs.onclick = () => {
        const samples = ["4", "Private company restricts share transfer in its articles", "Quartile deviation", "Increases bank lending", "Savings leak out each round so less is spent"];
        state.checkInput = samples[state.checkIdx];
        render();
      };
      const cn = $("#btnChkNext");
      if (cn) cn.onclick = () => {
        const q = D.check[state.checkIdx];
        const t = state.checkInput.trim().toLowerCase();
        const ok = q.answer !== undefined ? Math.abs(parseFloat(t) - q.answer) < 0.01 : q.ideas.some((r) => r.test(t));
        if (ok) state.checkScore++;
        if (state.checkIdx + 1 >= D.check.length) state.checkStage = "result";
        else { state.checkIdx++; state.checkInput = ""; }
        render();
      };
    }

    if (state.screen === "gemini") {
      $("#swShare").onclick = () => { state.keepShared = !state.keepShared; render(); };
      $("#btnSaveGem").onclick = () => {
        state.geminiSaved = true;
        toast("Saved to Macroeconomics · shared access preserved");
        render();
      };
    }

    if (state.screen === "settings") {
      $("#swDpdp").onclick = () => { state.dpdpUnder18 = !state.dpdpUnder18; render(); };
      $("#swLock").onclick = () => { state.sharedPhoneLock = !state.sharedPhoneLock; render(); };
      $("#swOff").onclick = () => { state.offlineCache = !state.offlineCache; render(); };
      $("#swPush").onclick = () => { state.pushCap = !state.pushCap; render(); };
    }
  }

  function render() {
    renderSide();
    renderDock();
    const map = {
      home: screenHome,
      setup: screenSetup,
      inbox: screenInbox,
      recall: screenRecall,
      explain: screenExplain,
      map: screenMap,
      check: screenCheck,
      gemini: screenGemini,
      settings: screenSettings,
    };
    $("#screen").innerHTML = (map[state.screen] || screenHome)();
    wire();
  }

  function fitStage() {
    const stage = $(".stage");
    if (!stage) return;
    if (document.body.classList.contains("shot") || window.innerWidth <= 760) {
      stage.style.transform = "";
      return;
    }
    const s = Math.min(1, (window.innerHeight - 24) / 872, (window.innerWidth - 24) / 1184);
    stage.style.transform = `translate(-50%, -50%) scale(${s.toFixed(4)})`;
  }
  window.addEventListener("resize", fitStage);

  render();
  fitStage();
})();
