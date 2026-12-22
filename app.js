// Interactive logic for Semester Mode · Gemini Notebook concept prototype
(function () {
  const D = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const courseById = (id) => D.courses.find((c) => c.id === id) || D.courses[0];

  const STEPS = [
    {
      id: "home",
      title: "Semester Home",
      desc: "Week 6 of 16 · daily 8-min recall loop",
      whyTitle: "Replaces exam-week panic with a 3-day-a-week rhythm",
      whyBody:
        "Today Gemini Notebook opens to a flat list of notebooks with zero pull between exams. Semester Home anchors on the student's actual timetable, surfaces one 8-minute recall set (2 new + 3 spaced), and tracks weekly consistency across all 6 courses instead of streak guilt.",
      ev: [
        ["4.50 cr", "Indian HE students (AISHE 2023–24); 77–78% non-STEM like B.Com"],
        ["80%", "Indian internet users are single-device phone-first (ICUBE 2025)"],
        ["68–72%", "NPTEL learners drop out mid-semester before exam registration"],
      ],
    },
    {
      id: "setup",
      title: "Timetable Setup",
      desc: "One photo creates all 6 course notebooks",
      whyTitle: "Removes Day-1 setup friction for 5–6 courses",
      whyBody:
        "Indian UG students juggle 5–6 courses at once. Snapping the college timetable + exam dates once auto-creates course notebooks, links weekly slots, and anchors FSRS spacing intervals to mid-sem and end-sem dates—eliminating the flat notebook list students complain about in Play Store reviews.",
      ev: [
        ["2–3×", "Higher D7 retention when users reach core value in Session 1 (Airship 2026)"],
        ["94.75%", "India mobile web traffic on Android; built phone-first (StatCounter)"],
      ],
    },
    {
      id: "inbox",
      title: "Intake Inbox",
      desc: "WhatsApp PDFs, portal slides & lecture audio",
      whyTitle: "Captures messy material the day it arrives",
      whyBody:
        "Course material arrives on WhatsApp, college portals, and classroom blackboards. Android Share Sheet + on-device audio compression route files into the right course & unit automatically, queuing uploads asynchronously on weak hostel networks and generating micro-recall cards immediately.",
      ev: [
        ["70:30", "DL:UL traffic shift for GenAI workloads (3× heavier uplink, Ericsson 2026)"],
        ["15.5%", "Share of 1–2★ India Play Store reviews citing upload/source failures"],
      ],
    },
    {
      id: "recall",
      title: "8-Min Active Recall",
      desc: "Answer-first retrieval + FSRS-6 spacing",
      whyTitle: "Stops cognitive offloading before it starts",
      whyBody:
        "Unrestricted AI answers boost assisted practice (+48%) but cut unassisted exam scores by 17% (Bastani et al., PNAS 2025). Here, the source quote and explanation stay locked until the student tries an answer or requests a progressive hint—making retrieval faster than bypassing to chat.",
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
      whyTitle: "Turns passive listening into durable understanding",
      whyBody:
        "In India Play Store student reviews, passive audio/podcasts are mentioned 2× as often as quizzes (19.6% vs 10.2%). Prompted self-explanation (Hedges' g = 0.55) in the student's natural Hinglish/Indic voice exposes missing links—like the MPS savings leak—and anchors correction directly to Slide 5.",
      ev: [
        ["g = 0.55", "Prompted self-explanation effect size (Bisra et al., 5,917 learners)"],
        ["98%", "Indian internet users consume Indic content online (ICUBE 2024)"],
      ],
    },
    {
      id: "map",
      title: "Understanding Map",
      desc: "Read vs. recalled unaided across the syllabus",
      whyTitle: "Exposes the illusion of competence",
      whyBody:
        "Students mistake neat summaries and listened podcasts for mastery. The Understanding Map separates 'opened/summarised' (14 topics) from 'recalled unaided' (6 topics), turning weak syllabus tiles into a calm 4-day revision plan before mid-sems.",
      ev: [
        ["83%", "LLM essay users couldn't quote their own text minutes later (MIT preprint)"],
        ["2.9×", "Post-class quizzing effect (g = 0.54) vs pre-class (g = 0.19, Yang et al.)"],
      ],
    },
    {
      id: "check",
      title: "Day+30 Cold Check",
      desc: "Measures true retention 1 month post-exam",
      whyTitle: "Directly measures the case's 1-month-later test",
      whyBody:
        "One month after the exam, a 3-minute unassisted cold check (zero hints, zero notes) tests whether the student still understands core concepts. This feeds our Learning North Star: Delayed Unassisted Retention (D+30), reported on stratified cohorts to avoid selection bias.",
      ev: [
        ["62.2%", "Spaced 8–30 day recall vs 32.8% massed cramming (Cepeda et al.)"],
        ["D+30", "Learning North Star + Assisted-to-Unassisted Gap early warning"],
      ],
    },
    {
      id: "gemini",
      title: "Gemini App Handoff",
      desc: "Clear role split + fixes silent privacy lock",
      whyTitle: "Defines standalone Notebook vs. Gemini app",
      whyBody:
        "Gemini app = fast open-web doubts & drafting. Standalone Gemini Notebook = strictly syllabus-grounded semester workspace, shared study libraries, and active recall. Saving a Gemini doubt into a course notebook now preserves peer-group sharing instead of silently locking it private.",
      ev: [
        ["4 surfaces", "Standalone, Gemini app, Search AI Mode, Classroom — fragmented today"],
        ["Fix", "Removes silent private-lock bug when saving Gemini chats to shared notebooks"],
      ],
    },
    {
      id: "settings",
      title: "Guardrails & DPDP",
      desc: "Free-tier compute, offline Android & <18 mode",
      whyTitle: "Built for India's real constraints & May 2027 law",
      whyBody:
        "Core recall runs inside the free 5-hour compute budget (<3% per session) and caches offline for Android 11–14 devices. For under-18 first-year UG students, DPDP Safe Mode disables server-side behavioral profiling and runs FSRS scheduling strictly on-device ahead of May 13, 2027 enforcement.",
      ev: [
        ["May 2027", "India DPDP Rules enforce <18 non-profiling (up to ₹200 cr penalty)"],
        ["31.5%", "India Android traffic runs on Android 11–14 (StatCounter Nov 2026)"],
        ["32%", "Users disable push when over-notified (Storyly) — capped at 3/wk"],
      ],
    },
  ];

  const state = {
    screen: "home",
    setupScanned: false,
    setupDone: false,
    filed: { i1: false, i2: false, i3: false, i4: false },
    showShare: false,
    recallIdx: 0,
    recallInput: "",
    recallHintLvl: 0,
    recallChecked: false,
    recallResults: [],
    recallDone: false,
    explainLang: "Hinglish",
    explainStage: "idle", // idle | rec | done
    mapCourse: "macro",
    checkStage: "notif", // notif | quiz | result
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

  // Query param support for clean 3x retina screenshots (?screen=recall&shot=1&sub=checked)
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
    t.innerHTML = `<span class="ms" style="font-size:18px;color:#A8C7FA">check_circle</span><span>${msg}</span>`;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function go(id) {
    state.screen = id;
    render();
    $("#screen").scrollTop = 0;
  }

  function renderSide() {
    const ol = $("#steps");
    ol.innerHTML = STEPS.map(
      (s, i) => `
      <li class="${s.id === state.screen ? "on" : ""}">
        <button data-go="${s.id}">
          <span class="num">${i + 1}</span>
          <span>
            <div class="st-t">${s.title}</div>
            <div class="st-d">${s.desc}</div>
          </span>
        </button>
      </li>`
    ).join("");
    ol.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));

    const cur = STEPS.find((s) => s.id === state.screen) || STEPS[0];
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
  }

  function topbar(title, backTo = "home", rightHtml = "") {
    return `
      <div class="topbar">
        ${
          backTo
            ? `<button class="icon-btn" data-go="${backTo}" aria-label="Back"><span class="ms">arrow_back</span></button>`
            : `<button class="icon-btn" data-go="setup" aria-label="Setup"><span class="ms">calendar_month</span></button>`
        }
        <div class="ttl">${title}</div>
        ${rightHtml}
      </div>`;
  }

  // -------------------- SCREENS --------------------
  function screenHome() {
    const unfiled = D.inbox.filter((x) => !state.filed[x.id]).length;
    const doneCourses = state.recallDone ? 4 : 3;
    const pct = Math.round((doneCourses / 6) * 100);
    return `
      ${topbar(
        `<span style="display:inline-flex;align-items:center;gap:8px"><span class="spark" style="width:22px;height:22px;border-radius:6px"></span>Gemini Notebook</span>`,
        null,
        `<button class="icon-btn" data-go="settings" title="Guardrails & Settings"><span class="ms">tune</span></button>
         <button class="avatar" data-go="settings" title="Priya Verma">P</button>`
      )}
      <div class="pad fade-in">
        <div class="row" style="justify-content:space-between;margin-bottom:4px">
          <span class="chip blue"><span class="ms">school</span>Semester Mode · Wk ${D.today.week}/${D.today.weeksTotal}</span>
          <span class="chip ghost">Mid-sems in ${D.today.midsemInDays}d</span>
        </div>
        <div class="h1">Good morning, <span class="grad">${D.student.name}</span></div>
        <p class="sub">${D.student.programme} · ${D.today.label}</p>

        <div class="hero">
          <div class="k">Today's active recall · 8 min</div>
          <div class="big">${state.recallDone ? "Today's set complete ✓" : "5 concepts ready to recall"}</div>
          <div class="mix">
            <span>2 new · Macro L11</span>
            <span>3 spaced · Stats, Law, Macro</span>
            <span>Free tier · 2% budget</span>
          </div>
          <button class="btn block" data-go="recall">
            <span class="ms fill">${state.recallDone ? "replay" : "play_arrow"}</span>
            ${state.recallDone ? "Review session summary" : "Start 8-min recall"}
          </button>
        </div>

        <div class="sec"><span>This week's consistency</span><a data-go="map">Understanding map</a></div>
        <div class="card">
          <div class="weekrow">
            <div class="ring" style="background:conic-gradient(#0B57D0 0 ${pct}%, #E9EEF6 ${pct}% 100%)">
              <div>${doneCourses}/6</div>
            </div>
            <div class="grow">
              <div class="b" style="font-size:14.5px">${doneCourses} of 6 courses recalled this week</div>
              <div class="small muted" style="margin-top:2px">Non-exam consistency: <b>5/5 weeks active</b> · no streak penalty for fests or travel</div>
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

        <div class="sec"><span>Intake inbox</span><a data-go="inbox">${unfiled ? `${unfiled} new to file` : "All filed ✓"}</a></div>
        <div class="card" style="cursor:pointer" data-go="inbox">
          <div class="row">
            <div class="src-ic wa"><span class="ms">description</span></div>
            <div class="grow">
              <div class="b" style="font-size:14px">${unfiled ? `${unfiled} files auto-matched to units` : "Inbox clear · 18 micro-cards queued"}</div>
              <div class="small muted">WhatsApp PDFs, portal slides & today's 9:00 Macro lecture</div>
            </div>
            <span class="ms muted">chevron_right</span>
          </div>
        </div>

        <div class="sec"><span>Today's classes</span><a data-go="setup">Edit timetable</a></div>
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
                  <div class="time">${cl.time}</div>
                  <div class="bar" style="background:${c.color}"></div>
                  <div class="grow">
                    <div class="tt">${cl.title}</div>
                    <div class="small muted">${c.name} · ${cl.note}</div>
                  </div>
                  ${badge}
                </div>`;
            })
            .join("")}
        </div>

        <div class="sec"><span>Deepen weak spots</span><a data-go="explain">60-sec explain-back</a></div>
        <div class="card" style="cursor:pointer" data-go="explain">
          <div class="row">
            <div class="src-ic" style="background:#5B4FC4"><span class="ms">mic</span></div>
            <div class="grow">
              <div class="b" style="font-size:14px">Explain "Investment multiplier" in Hinglish</div>
              <div class="small muted">Marked shaky · speak 60s without notes to check blind spots</div>
            </div>
            <span class="ms muted">chevron_right</span>
          </div>
        </div>

        <div class="disclaimer">Concept prototype · Priya Verma (B.Com Sem 4) · sample data</div>
      </div>
    `;
  }

  function screenSetup() {
    return `
      ${topbar("Set up your semester", "home", `<span class="chip blue">~2 min</span>`)}
      <div class="pad fade-in">
        <div class="card">
          <div class="b" style="font-size:15px;margin-bottom:4px">1. Snap your college timetable</div>
          <div class="small muted" style="margin-bottom:10px">One photo creates course notebooks, links lecture slots, and spaces reviews to your exam dates.</div>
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
          <div class="row" style="margin-top:12px">
            <button class="btn ${state.setupScanned ? "tonal" : "primary"} block" id="btnScan">
              <span class="ms">${state.setupScanned ? "check_circle" : "document_scanner"}</span>
              ${state.setupScanned ? "6 courses detected from timetable" : "Scan timetable photo"}
            </button>
          </div>
        </div>

        <div class="sec"><span>2. Course notebooks (${D.courses.length})</span><span class="small muted">Grouped in Sem 4</span></div>
        <div class="card">
          ${D.courses
            .map(
              (c) => `
            <div class="course-row">
              <div class="cicon" style="background:${c.color}">${c.short.slice(0, 2)}</div>
              <div class="grow">
                <div class="b" style="font-size:14px">${c.name}</div>
                <div class="small muted">${c.prof} · ${c.slots}</div>
              </div>
              <span class="chip green">Ready</span>
            </div>`
            )
            .join("")}
        </div>

        <div class="sec"><span>3. Exam anchors (for FSRS spacing)</span></div>
        <div class="card">
          <div class="row" style="justify-content:space-between;padding:4px 0">
            <div><div class="b" style="font-size:14px">Mid-semester exams</div><div class="small muted">Spaces Unit 1–2 recall peaks</div></div>
            <span class="chip blue">${D.today.midsem}</span>
          </div>
          <div class="divider"></div>
          <div class="row" style="justify-content:space-between;padding:4px 0">
            <div><div class="b" style="font-size:14px">End-semester exams</div><div class="small muted">Triggers Day+30 cold check on 26 May</div></div>
            <span class="chip blue">${D.today.endsem}</span>
          </div>
        </div>

        <div style="margin-top:14px">
          <button class="btn primary block" id="btnFinishSetup">
            <span class="ms">rocket_launch</span>Create Semester 4 Workspace
          </button>
        </div>
      </div>
    `;
  }

  function screenInbox() {
    const unfiled = D.inbox.filter((x) => !state.filed[x.id]).length;
    return `
      ${topbar(
        "Intake Inbox",
        "home",
        `<button class="chip blue" id="btnShareDemo"><span class="ms">share</span>Share sheet</button>`
      )}
      <div class="pad fade-in">
        <div class="card" style="background:var(--blue-xlt);box-shadow:none">
          <div class="row">
            <span class="ms" style="color:var(--blue)">offline_bolt</span>
            <div class="small" style="color:#041E49;line-height:1.4">
              <b>On-device compression & async queue:</b> PDFs & lecture audio compress locally before upload, saving 65% uplink on hostel Wi-Fi.
            </div>
          </div>
        </div>

        <div class="sec">
          <span>Waiting to file (${unfiled})</span>
          ${unfiled ? `<a id="btnFileAll">Approve all</a>` : `<span class="filed"><span class="ms" style="font-size:16px">check_circle</span>All filed</span>`}
        </div>

        ${D.inbox
          .map((item) => {
            const c = courseById(item.course);
            const isFiled = state.filed[item.id];
            const icCls = item.from === "WhatsApp" ? "wa" : item.from === "College portal" ? "portal" : "rec";
            const icName = item.from === "WhatsApp" ? "chat" : item.from === "College portal" ? "school" : "graphic_eq";
            return `
              <div class="card file-item">
                <div class="row">
                  <div class="src-ic ${icCls}"><span class="ms">${icName}</span></div>
                  <div class="grow">
                    <div class="fname ellipsis">${item.file}</div>
                    <div class="small muted">${item.from} · ${item.group}</div>
                    <div class="tiny muted">${item.meta}</div>
                  </div>
                </div>
                <div class="file-route">
                  <span class="dot" style="background:${c.color}"></span>
                  <div class="grow">
                    <div class="small b">${c.name} → ${item.unit}</div>
                    <div class="tiny muted">Generates ${item.cards} micro-recall cards · strictly syllabus-grounded</div>
                  </div>
                  <span class="match ${item.match < 80 ? "low" : ""}">${item.match}%</span>
                </div>
                <div class="row" style="justify-content:flex-end;margin-top:10px;gap:8px">
                  ${
                    isFiled
                      ? `<span class="filed"><span class="ms" style="font-size:17px">check_circle</span>Filed & ${item.cards} cards queued</span>`
                      : `<button class="btn text" style="height:34px;font-size:13px" data-file="${item.id}">Change unit</button>
                         <button class="btn tonal" style="height:34px;padding:0 14px;font-size:13px" data-file="${item.id}">
                           <span class="ms" style="font-size:17px">check</span>File & queue cards
                         </button>`
                  }
                </div>
              </div>`;
          })
          .join("")}

        <div style="margin-top:14px">
          <button class="btn primary block" data-go="recall">
            <span class="ms">play_arrow</span>Practice today's 5 recall cards
          </button>
        </div>
      </div>

      ${
        state.showShare
          ? `
        <div class="sheet-scrim" id="closeShare">
          <div class="sheet" onclick="event.stopPropagation()">
            <div class="grab"></div>
            <div class="b" style="font-size:15px">Share "Unit3_Transfer_of_Shares.pdf"</div>
            <div class="small muted">Android Share Sheet · from WhatsApp</div>
            <div class="share-apps">
              <div class="hl" id="pickNb" style="cursor:pointer">
                <div class="ai" style="background:var(--grad)"><span class="ms">auto_awesome</span></div>
                <b>Gemini Notebook</b>
              </div>
              <div><div class="ai" style="background:#0F9D58"><span class="ms">add_to_drive</span></div>Drive</div>
              <div><div class="ai" style="background:#EA4335"><span class="ms">mail</span></div>Gmail</div>
              <div><div class="ai" style="background:#5F6368"><span class="ms">more_horiz</span></div>More</div>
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
        ${topbar("Session complete", "home")}
        <div class="pad fade-in">
          <div class="card" style="text-align:center;padding:22px 16px">
            <span class="ms fill" style="font-size:44px;color:var(--green)">verified</span>
            <div class="h1" style="margin-top:6px">Nice work, ${D.student.name}</div>
            <div class="small muted">You recalled <b>${solid}/${total}</b> concepts before checking notes.</div>
            <div class="statgrid" style="margin-top:14px">
              <div class="stat"><div class="n" style="color:var(--blue)">${solid}/${total}</div><div class="l">Unaided recall</div></div>
              <div class="stat"><div class="n">7m</div><div class="l">Time spent</div></div>
              <div class="stat"><div class="n" style="color:var(--green)">2.1%</div><div class="l">5-hr budget</div></div>
            </div>
          </div>

          <div class="sec"><span>Scheduled by FSRS-6 (next review)</span></div>
          <div class="card">
            <div class="sched"><span>Investment multiplier (Macro)</span><span class="chip amber">In 2 days · shaky</span></div>
            <div class="sched"><span>Multiplier formula k = 1/(1−MPC)</span><span class="chip green">In 6 days</span></div>
            <div class="sched"><span>Standard deviation = 0 (Stats)</span><span class="chip green">In 11 days</span></div>
            <div class="sched"><span>Private vs Public share transfer</span><span class="chip amber">In 3 days</span></div>
          </div>

          <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px">
            <button class="btn primary block" data-go="explain">
              <span class="ms">mic</span>Strengthen shaky topic: 60s Explain-Back
            </button>
            <button class="btn outline block" id="btnResetRecall">Run recall set again</button>
          </div>
        </div>
      `;
    }

    const card = D.recall[state.recallIdx];
    const c = courseById(card.course);
    const pct = Math.round(((state.recallIdx + (state.recallChecked ? 1 : 0)) / D.recall.length) * 100);
    const res = state.recallChecked ? evaluateCard(card, state.recallInput) : null;

    return `
      ${topbar(
        `<div class="row" style="gap:10px;width:100%"><div class="progress"><div style="width:${pct}%"></div></div><span class="small muted">${state.recallIdx + 1}/${D.recall.length}</span></div>`,
        "home"
      )}
      <div class="pad fade-in">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <span class="chip"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
          <span class="small muted">${card.tag}</span>
        </div>

        <div class="qcard">
          <div class="qtext">${card.q}</div>

          ${
            !state.recallChecked
              ? `
            <div style="margin-top:14px">
              ${
                card.type === "number"
                  ? `<input class="answer num" id="ansBox" inputmode="decimal" placeholder="Type a number..." value="${state.recallInput}" />`
                  : `<textarea class="answer" id="ansBox" placeholder="Write or speak in English or Hinglish...">${state.recallInput}</textarea>`
              }
              <div class="answer-tools">
                <button class="btn text" id="btnFillSample" style="height:34px;font-size:12.5px">
                  <span class="ms" style="font-size:17px">auto_fix_high</span>Try sample answer
                </button>
                <span class="grow"></span>
                <button class="btn text" id="btnHint" style="height:34px;font-size:12.5px" ${state.recallHintLvl >= card.hints.length ? "disabled" : ""}>
                  <span class="ms" style="font-size:17px">lightbulb</span>Hint (${state.recallHintLvl}/${card.hints.length})
                </button>
              </div>
              ${
                state.recallHintLvl > 0
                  ? `<div class="hint"><span class="ms">lightbulb</span><div>${card.hints[state.recallHintLvl - 1]}</div></div>`
                  : ""
              }
              <div class="lockline">
                <span class="ms">lock</span>
                <span><b>Answer-first guardrail:</b> source quote & explanation unlock after your attempt.</span>
              </div>
            </div>
            <div style="margin-top:14px">
              <button class="btn primary block" id="btnCheck" ${state.recallInput.trim() ? "" : "disabled"}>Check my recall</button>
            </div>
          `
              : `
            <div style="margin-top:12px">
              <div class="yours"><b>Your recall:</b> ${state.recallInput}</div>
              <div class="verdict ${res.score >= 0.75 ? "good" : res.score > 0 ? "part" : "miss"}">
                <span class="ms fill" style="font-size:24px;color:${res.score >= 0.75 ? "var(--green)" : res.score > 0 ? "var(--amber)" : "var(--red)"}">${
                  res.score >= 0.75 ? "check_circle" : res.score > 0 ? "contrast" : "error"
                }</span>
                <div>
                  <div class="vt">${
                    card.type === "number"
                      ? res.ok
                        ? `Correct — ${card.answer}`
                        : `Expected ${card.answer}`
                      : `You nailed ${res.hits} of ${res.total} core ideas`
                  }</div>
                  <div class="small muted">${
                    state.recallHintLvl > 0 ? `Used ${state.recallHintLvl} hint · marked for shorter FSRS interval` : "Unaided recall · counts toward mastery"
                  }</div>
                </div>
              </div>

              ${
                card.type === "number"
                  ? `<div class="small" style="padding:4px 2px;line-height:1.45"><b>Working:</b> ${card.working}</div>`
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
                <div class="ch"><span class="ms" style="font-size:16px">menu_book</span>${card.source.doc} · ${card.source.loc}</div>
                <q>${card.source.quote}</q>
              </div>

              <div class="small muted" style="margin-top:12px">How hard was this to recall? (Sets FSRS-6 interval)</div>
              <div class="conf">
                <button data-next="hard">Again / Hard<small>1–2 days</small></button>
                <button data-next="good" class="sel">Good<small>5 days</small></button>
                <button data-next="easy">Easy<small>12 days</small></button>
              </div>
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  function screenExplain() {
    const ex = D.explain;
    const c = courseById(ex.course);
    return `
      ${topbar("60-sec Explain-Back", "home", `<span class="chip amber">Shaky topic</span>`)}
      <div class="pad fade-in">
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <span class="chip"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
            <div class="lang">
              ${["Hinglish", "English", "हिन्दी"]
                .map((l) => `<button class="${state.explainLang === l ? "on" : ""}" data-lang="${l}">${l}</button>`)
                .join("")}
            </div>
          </div>
          <div class="qtext" style="margin-top:12px">Explain <b>${ex.concept}</b> as if teaching a friend before class</div>
          <div class="small muted">${ex.why}</div>

          ${
            state.explainStage === "idle"
              ? `
            <div class="mic-wrap">
              <button class="mic" id="btnMic"><span class="ms fill">mic</span></button>
              <div class="small b" style="margin-top:12px">Tap to speak in ${state.explainLang} (no notes)</div>
              <div class="tiny muted" style="margin-top:3px">Audio processed on-device · ~1% of 5-hr compute budget</div>
            </div>
          `
              : state.explainStage === "rec"
              ? `
            <div class="mic-wrap">
              <button class="mic rec" id="btnStopMic"><span class="ms fill">stop</span></button>
              <div class="wave">${Array.from({ length: 12 }, (_, i) => `<i style="animation-delay:${(i % 5) * 0.14}s"></i>`).join("")}</div>
              <div class="small b" style="margin-top:10px;color:var(--red)">Listening in ${state.explainLang}… 0:24</div>
              <button class="btn tonal" id="btnStopMic2" style="margin-top:10px;height:36px;font-size:13px">Finish & check blind spots</button>
            </div>
          `
              : `
            <div style="margin-top:12px">
              <div class="small b" style="margin-bottom:4px">Your ${state.explainLang} explanation</div>
              <div class="transcript">“${ex.transcript}”</div>
              <div class="row" style="justify-content:space-between;margin-top:14px">
                <div class="b" style="font-size:14.5px">4 of 5 syllabus ideas covered</div>
                <span class="chip green">Strong grasp</span>
              </div>
              <div class="scorebar"><i></i><i></i><i></i><i></i><i class="off"></i></div>

              <div style="margin-top:10px">
                ${ex.ideas
                  .map(
                    (id) => `
                  <div class="idea ${id.hit ? "hit" : "miss"}">
                    <span class="ms fill">${id.hit ? "check_circle" : "error"}</span>
                    <div class="grow">
                      <div class="lbl">${id.label}</div>
                      <div class="tiny muted">${id.src}</div>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="fixbox">
                <div class="b" style="color:var(--red);margin-bottom:4px">1 missing link (from Slide 5)</div>
                ${ex.ideas[4].fix}
              </div>

              <div class="row" style="margin-top:12px;gap:8px">
                <button class="btn outline grow" id="btnRedoExplain" style="height:40px;font-size:13.5px">Try once more</button>
                <button class="btn primary grow" data-go="map" style="height:40px;font-size:13.5px">View Understanding Map</button>
              </div>
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  function screenMap() {
    const m = D.map.macro;
    return `
      ${topbar("Understanding Map", "home", `<span class="chip ghost">Sem 4</span>`)}
      <div class="pad fade-in">
        <div class="ctabs">
          ${D.courses
            .map((c) => `<button class="${c.id === state.mapCourse ? "on" : ""}" data-mc="${c.id}">${c.short}</button>`)
            .join("")}
        </div>

        <div class="gap-hero">
          <div>
            <div class="n" style="color:var(--ink2)">${m.opened}</div>
            <div class="l">Topics opened or summarised</div>
          </div>
          <div style="border:1.5px solid var(--blue)">
            <div class="n" style="color:var(--blue)">${m.recalled}</div>
            <div class="l"><b>Recalled unaided</b> (real mastery)</div>
          </div>
        </div>

        <div class="card" style="margin-top:10px">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="b" style="font-size:13.5px">Mid-sem readiness (Unit 1–2)</span>
            <span class="small b" style="color:var(--green)">62% · target 80%</span>
          </div>
          <div class="readiness">
            <div class="meter"><div style="width:62%"></div><span class="tgt" style="left:80%"></span></div>
          </div>
          <div class="tiny muted" style="margin-top:6px">4 topics read-only have never been recalled without notes — closing this gap prevents exam-week shock.</div>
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

        <div class="sec"><span>4-day calm plan before mid-sems</span></div>
        <div class="card">
          ${D.plan
            .map(
              (p) => `
            <div class="pday">
              <div class="d">${p.day}<div class="tiny muted">${p.mins}m</div></div>
              <ul>${p.items.map((it) => `<li>${it}</li>`).join("")}</ul>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function screenCheck() {
    if (state.checkStage === "notif") {
      return `
        <div class="lock-bg fade-in">
          <div class="lock-time">08:45</div>
          <div class="lock-date">Tuesday, 26 May · 30 days after end-sems</div>
          <div class="notif" style="color:var(--ink)">
            <div class="app">
              <span class="spark"></span>
              <b>Gemini Notebook</b> · 1m ago
            </div>
            <div class="b" style="font-size:15px;margin-top:8px">Still remember Semester 4? (3-min cold check)</div>
            <div class="small muted" style="margin-top:3px;line-height:1.4">5 quick questions across Macro, Law & Stats — zero hints, zero notes. See what actually stuck a month later.</div>
            <div class="row" style="margin-top:12px;gap:8px">
              <button class="btn primary grow" id="btnStartCheck" style="height:38px;font-size:13.5px">Take 3-min cold check</button>
              <button class="btn text" id="btnSkipCheck" style="height:38px;font-size:13px">View sample result</button>
            </div>
          </div>
          <div style="text-align:center;margin-top:26px;font-size:12px;opacity:.85;line-height:1.5">
            Directly measures our Learning North Star:<br/><b>Delayed Unassisted Retention (D+30)</b>
          </div>
        </div>
      `;
    }
    if (state.checkStage === "quiz") {
      const q = D.check[state.checkIdx];
      const c = courseById(q.course);
      return `
        ${topbar(`Day+30 Cold Check (${state.checkIdx + 1}/${D.check.length})`, "home", `<span class="chip red">No hints</span>`)}
        <div class="pad fade-in">
          <div class="qcard">
            <span class="chip"><span class="dot" style="background:${c.color}"></span>${c.name}</span>
            <div class="qtext">${q.q}</div>
            <input class="answer num" style="font-size:16px;margin-top:12px" id="chkBox" placeholder="Answer from memory..." value="${state.checkInput}" />
            <div class="row" style="margin-top:12px;gap:8px">
              <button class="btn text" id="btnChkSample" style="height:38px;font-size:13px">Fill sample</button>
              <button class="btn primary grow" id="btnChkNext" style="height:40px">${state.checkIdx === D.check.length - 1 ? "Finish check" : "Next question"}</button>
            </div>
          </div>
        </div>
      `;
    }
    const pct = Math.round(((state.checkScore || 4) / D.check.length) * 100);
    return `
      ${topbar("Day+30 Retention Result", "home")}
      <div class="pad fade-in">
        <div class="card">
          <div class="bigscore">
            <div class="chip green" style="margin-bottom:8px">30 days after end-sems · unassisted</div>
            <div class="n">${pct}%</div>
            <div class="small muted" style="margin-top:4px">${state.checkScore || 4} of ${D.check.length} core concepts recalled cold</div>
          </div>
          <div class="divider"></div>
          <div class="b" style="font-size:13.5px;margin-bottom:4px">How spaced recall compares (Cepeda et al. benchmark)</div>
          <div class="compare">
            <div class="cbar"><span class="lab"><b>You (Semester Mode)</b></span><div class="tr"><div style="width:${pct}%;background:var(--green)"></div></div><span class="v" style="color:var(--green)">${pct}%</span></div>
            <div class="cbar"><span class="lab">Spaced benchmark</span><div class="tr"><div style="width:62%;background:#4285F4"></div></div><span class="v">62%</span></div>
            <div class="cbar"><span class="lab">Exam-week cramming</span><div class="tr"><div style="width:33%;background:#9AA0A6"></div></div><span class="v">33%</span></div>
          </div>
        </div>

        <div class="card">
          <div class="b" style="font-size:14px">Why this metric beats "summaries generated"</div>
          <div class="small muted" style="margin-top:4px;line-height:1.45">
            Reported on stratified cohorts (not just voluntary returners) alongside the <b>Assisted-to-Unassisted Gap</b> during Weeks 2–10 to catch AI crutches early.
          </div>
        </div>

        <div style="margin-top:12px">
          <button class="btn primary block" data-go="gemini">See Gemini App → Notebook handoff</button>
        </div>
      </div>
    `;
  }

  function screenGemini() {
    return `
      <div class="gem-top">
        <button class="icon-btn" data-go="home"><span class="ms">arrow_back</span></button>
        <div class="ttl">Gemini</div>
        <span class="chip ghost">Open web + chat</span>
      </div>
      <div class="pad fade-in">
        <div class="bubble-u">Give me a real Indian example of the investment multiplier (like highways or metro)</div>

        <div class="gem-ans">
          <span class="spark"></span>
          <div class="txt">
            When NHAI spends ₹1,000 cr building a highway in UP, contractors pay cement suppliers, truckers, and workers. If their MPC is 0.75, ₹750 cr gets spent locally on groceries and rent—creating ₹4,000 cr of total income (k = 4).
            <div class="save-card">
              <div class="row" style="margin-bottom:8px">
                <span class="ms" style="color:var(--blue)">book_2</span>
                <div class="grow">
                  <div class="b" style="font-size:13.5px">Save to Macroeconomics notebook</div>
                  <div class="tiny muted">Shared with 4 study-group classmates</div>
                </div>
              </div>
              <div class="row" style="justify-content:space-between;background:var(--surface2);padding:8px 10px;border-radius:10px;margin-bottom:10px">
                <div class="small"><b>Keep notebook shared</b><div class="tiny muted">Fixes today's silent private-lock bug</div></div>
                <button class="switch ${state.keepShared ? "on" : ""}" id="swShare" aria-label="Keep shared"></button>
              </div>
              <button class="btn ${state.geminiSaved ? "tonal" : "primary"} block" id="btnSaveGem" style="height:38px;font-size:13.5px">
                <span class="ms">${state.geminiSaved ? "check_circle" : "add_circle"}</span>
                ${state.geminiSaved ? "Saved as citation · shared access intact" : "Save example to Macro notebook"}
              </button>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:16px;background:var(--blue-xlt);box-shadow:none">
          <div class="b" style="font-size:13.5px;color:#041E49">Clear role split across Google surfaces</div>
          <div class="small" style="color:#041E49;margin-top:4px;line-height:1.45">
            • <b>Gemini app:</b> quick open-web examples & drafting.<br/>
            • <b>Standalone Gemini Notebook:</b> syllabus-grounded library, shared peer notebooks, and active recall.
          </div>
        </div>

        <div style="margin-top:12px">
          <button class="btn outline block" data-go="settings">View Guardrails & DPDP settings</button>
        </div>
      </div>
    `;
  }

  function screenSettings() {
    return `
      ${topbar("Guardrails & Privacy", "home")}
      <div class="pad fade-in">
        <div class="sec" style="margin-top:4px"><span>Free-tier compute budget (5-hr window)</span></div>
        <div class="card">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="b" style="font-size:14px">11% used this window</span>
            <span class="chip green">Free tier · ₹0/mo</span>
          </div>
          <div class="progress" style="height:8px"><div style="width:11%;background:var(--green)"></div></div>
          <div class="small muted" style="margin-top:8px;line-height:1.4">
            Daily 8-min recall + Explain-Back uses <b>&lt;3%</b> of the 5-hr free budget—so habits never hit a paywall after 1-yr student AI Pro trials expire.
          </div>
        </div>

        <div class="sec"><span>India DPDP Act (enforces May 13, 2027)</span></div>
        <div class="card">
          <div class="set-row">
            <span class="ms">verified_user</span>
            <div class="grow">
              <div class="st">Under-18 Safe Mode (DPDP Sec 9)</div>
              <div class="sd">${
                state.dpdpUnder18
                  ? "ACTIVE: Server behavioral profiling OFF · FSRS runs strictly on-device · verifiable guardian consent"
                  : "Toggle to preview 17-yr-old first-year UG compliance mode"
              }</div>
            </div>
            <button class="switch ${state.dpdpUnder18 ? "on" : ""}" id="swDpdp"></button>
          </div>
          ${
            state.dpdpUnder18
              ? `<div class="chip amber" style="margin-top:4px;white-space:normal;line-height:1.35">No behavioral tracking or streaks sent to server · local FSRS schedule only</div>`
              : ""
          }
          <div class="set-row">
            <span class="ms">lock_person</span>
            <div class="grow">
              <div class="st">Shared-phone privacy lock</div>
              <div class="sd">Hides course alerts on lock screen (1 in 5 Indian users share phones)</div>
            </div>
            <button class="switch ${state.sharedPhoneLock ? "on" : ""}" id="swLock"></button>
          </div>
        </div>

        <div class="sec"><span>Android 11–14 & notification guardrails</span></div>
        <div class="card">
          <div class="set-row">
            <span class="ms">offline_pin</span>
            <div class="grow">
              <div class="st">Offline-first recall cache</div>
              <div class="sd">Pre-caches 5 cards + background-safe draft save (fixes sleep crashes)</div>
            </div>
            <button class="switch ${state.offlineCache ? "on" : ""}" id="swOff"></button>
          </div>
          <div class="set-row">
            <span class="ms">notifications_paused</span>
            <div class="grow">
              <div class="st">Quiet push cap (max 3/week)</div>
              <div class="sd">Prevents over-notification opt-out (32% disable push when spammed)</div>
            </div>
            <button class="switch ${state.pushCap ? "on" : ""}" id="swPush"></button>
          </div>
        </div>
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
        toast("Detected 6 courses from timetable photo");
        render();
      };
      $("#btnFinishSetup").onclick = () => {
        state.setupDone = true;
        toast("Semester 4 workspace ready");
        go("home");
      };
    }

    if (state.screen === "inbox") {
      $("#btnShareDemo").onclick = () => {
        state.showShare = true;
        render();
      };
      const fa = $("#btnFileAll");
      if (fa)
        fa.onclick = () => {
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
      if (pn)
        pn.onclick = () => {
          state.showShare = false;
          state.filed.i1 = true;
          toast("Routed to Company Law → Unit 3 (94% match)");
          render();
        };
    }

    if (state.screen === "recall") {
      if (state.recallDone) {
        const rr = $("#btnResetRecall");
        if (rr)
          rr.onclick = () => {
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
        if (fs)
          fs.onclick = () => {
            state.recallInput = card.type === "number" ? String(card.answer) : card.sample;
            render();
          };
        const bh = $("#btnHint");
        if (bh)
          bh.onclick = () => {
            state.recallHintLvl = Math.min(card.hints.length, state.recallHintLvl + 1);
            render();
          };
        const bc = $("#btnCheck");
        if (bc)
          bc.onclick = () => {
            state.recallChecked = true;
            render();
          };
        $("#screen").querySelectorAll("[data-next]").forEach((b) => {
          b.onclick = () => {
            const res = evaluateCard(card, state.recallInput);
            state.recallResults.push({ id: card.id, score: res.score, rating: b.dataset.next });
            if (state.recallIdx + 1 >= D.recall.length) {
              state.recallDone = true;
            } else {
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
      const s1 = $("#btnStopMic"), s2 = $("#btnStopMic2");
      const stop = () => { state.explainStage = "done"; render(); };
      if (s1) s1.onclick = stop;
      if (s2) s2.onclick = stop;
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
        b.onclick = () => toast(`Queued "${b.dataset.topic}" for next 8-min recall`);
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
      if (cs)
        cs.onclick = () => {
          const samples = ["4", "Private company restricts share transfer in its articles", "Quartile deviation", "Increases bank lending", "Savings leak out each round so less is spent"];
          state.checkInput = samples[state.checkIdx];
          render();
        };
      const cn = $("#btnChkNext");
      if (cn)
        cn.onclick = () => {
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

  render();
})();
