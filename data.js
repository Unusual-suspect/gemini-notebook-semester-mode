// Sample data for the Semester Mode concept prototype.
// Persona: Priya Verma, 19, B.Com (Hons) Semester 4, a state-university college in Lucknow.
// Studies on a mid-range Android phone; no personal laptop. Thinks in Hinglish, lectures are in English.

window.DATA = {
  student: { name: "Priya", full: "Priya Verma", programme: "B.Com (Hons) · Semester 4", college: "Lucknow", age: 19 },
  today: { label: "Tue, 9 Feb", week: 6, weeksTotal: 16, midsem: "Mon, 22 Feb", midsemInDays: 13, endsem: "Mon, 26 Apr" },

  courses: [
    { id: "macro", name: "Macroeconomics", short: "Macro", color: "#1A73E8", prof: "Dr. A. Srivastava", slots: "Mon Tue Thu · 9:00", sources: 23 },
    { id: "stats", name: "Business Statistics", short: "Stats", color: "#9334E6", prof: "Prof. R. Khan", slots: "Mon Wed Fri · 11:00", sources: 19 },
    { id: "law", name: "Company Law", short: "Law", color: "#E8710A", prof: "Dr. S. Mishra", slots: "Tue Thu · 14:00", sources: 14 },
    { id: "acc", name: "Corporate Accounting", short: "Accounts", color: "#188038", prof: "Prof. N. Gupta", slots: "Wed Fri · 9:00", sources: 21 },
    { id: "tax", name: "Income Tax", short: "Tax", color: "#D93025", prof: "CA M. Agarwal", slots: "Mon Thu · 12:00", sources: 11 },
    { id: "ecom", name: "E-Commerce", short: "E-Com", color: "#007B83", prof: "Dr. P. Yadav", slots: "Sat · 10:00", sources: 8 },
  ],

  classesToday: [
    { time: "9:00", course: "macro", title: "L11 · The investment multiplier", status: "captured", note: "Recorded 48 min · 12 slides from portal" },
    { time: "11:00", course: "stats", title: "L10 · Measures of dispersion (contd.)", status: "now", note: "Recorder ready" },
    { time: "14:00", course: "law", title: "L8 · Transfer of shares", status: "later", note: "PDF already shared on WhatsApp" },
  ],

  inbox: [
    { id: "i1", from: "WhatsApp", group: "B.Com Sem 4 – Sec B", file: "Unit3_Transfer_of_Shares.pdf", meta: "PDF · 18 pages · forwarded 8:12 am", course: "law", unit: "Unit 3 · Share capital & transfer", match: 94, cards: 6 },
    { id: "i2", from: "College portal", group: "Macroeconomics", file: "L11_Multiplier_slides.pptx", meta: "12 slides · posted 10:02 am", course: "macro", unit: "Unit 2 · Income determination", match: 98, cards: 5 },
    { id: "i3", from: "Lecture recorder", group: "Today 9:00", file: "Macro L11 – audio", meta: "48 min · transcribed on device", course: "macro", unit: "Unit 2 · Income determination", match: 99, cards: 4 },
    { id: "i4", from: "WhatsApp", group: "Stats doubts 📊", file: "IMG_2041.jpg", meta: "Photo of handwritten notes", course: "stats", unit: "Unit 2 · Dispersion", match: 71, cards: 3, ask: true },
  ],

  // Today's recall set: 2 new from today's lecture + 3 spaced from earlier weeks (interleaved).
  recall: [
    {
      id: "c1", course: "macro", tag: "New · from today's lecture", type: "explain",
      q: "In your own words: why does a ₹100 crore rise in investment raise national income by MORE than ₹100 crore?",
      ideas: [
        { label: "One person's spending becomes another person's income", re: /(income|kamai|aay).*(spend|kharch|expenditure)|(spend|kharch|expenditure).*(income|kamai|aay)|another.*income|someone.*income|their income|others'? income/ },
        { label: "People re-spend a part of extra income (MPC)", re: /\bmpc\b|marginal propensity|part of|portion|fraction|some of|kuch hissa|percent|%/ },
        { label: "This repeats in rounds that get smaller", re: /round|chain|repeat|again|cycle|continues|chalta|smaller|keeps going|ripple|successive/ },
        { label: "Total rise = multiplier × initial investment", re: /multiplier|1\s*\/\s*\(?1\s*-\s*mpc|times|k\s*=|guna/ },
      ],
      source: { doc: "L11_Multiplier_slides.pptx", loc: "Slide 4", quote: "The ₹100 cr spent on the dam becomes income for workers and suppliers. They spend a part (MPC) of it, which becomes someone else's income… Each round is smaller. ΔY = k × ΔI, where k = 1 / (1 − MPC)." },
      hints: [
        "Look at Slide 4 of today's lecture. Where does the ₹100 crore go first, and what do those people do with it?",
        "Workers and suppliers receive it as income and spend a fraction of it. What happens to that spending next?",
      ],
      sample: "The 100 crore becomes income for workers and suppliers. They spend part of it, depending on MPC, and that spending becomes someone else's income, so the chain continues.",
    },
    {
      id: "c2", course: "macro", tag: "New · from today's lecture", type: "number",
      q: "If MPC = 0.8, what is the value of the investment multiplier (k)?",
      answer: 5, unit: "",
      working: "k = 1 / (1 − MPC) = 1 / (1 − 0.8) = 1 / 0.2 = 5",
      source: { doc: "L11_Multiplier_slides.pptx", loc: "Slide 6", quote: "k = 1 / (1 − MPC) = 1 / MPS. With MPC = 0.75, k = 4." },
      hints: ["The formula is on Slide 6: k = 1 / (1 − MPC).", "1 − 0.8 = 0.2. Now divide 1 by that."],
    },
    {
      id: "c3", course: "stats", tag: "Review · Week 3 · last seen 5 days ago", type: "explain",
      q: "A data set has a standard deviation of 0. What does that tell you about the values?",
      ideas: [
        { label: "All the values are identical", re: /same|identical|equal|constant|ek jaise|no different/ },
        { label: "There is no spread / dispersion around the mean", re: /no (spread|dispersion|variation|variability|deviation)|zero (spread|dispersion|variation)|dispersion is (zero|0)|mean/ },
      ],
      source: { doc: "Stats_Unit2_Dispersion.pdf", loc: "p. 7", quote: "σ = 0 only when every observation equals the mean, i.e. there is no dispersion at all." },
      hints: ["Standard deviation measures distance from the mean. When is every distance zero?"],
      sample: "All the values are the same, so there is no spread around the mean.",
    },
    {
      id: "c4", course: "law", tag: "Review · Week 4 · you found this hard", type: "explain",
      q: "How does a private company differ from a public company on the transfer of shares?",
      ideas: [
        { label: "A private company restricts the right to transfer shares (in its articles)", re: /private.*(restrict|limit|cannot|can't|not freely|approval|articles)|(restrict|limit).*private/ },
        { label: "A public company's shares are freely transferable", re: /public.*(free|freely|any ?one|anyone|open|stock exchange|market)|(free|freely).*public/ },
      ],
      source: { doc: "Unit3_Transfer_of_Shares.pdf", loc: "p. 3 · Sec 2(68), Sec 58", quote: "A private company by its articles restricts the right to transfer its shares (Sec 2(68)). Shares of a public company are freely transferable (Sec 58(2))." },
      hints: ["Think of Section 2(68): what must a private company's articles contain about share transfer?"],
      sample: "Private company restricts transfer of shares through its articles, but public company shares are freely transferable.",
    },
    {
      id: "c5", course: "macro", tag: "Review · Week 5 · mixed in", type: "number",
      q: "MPC + MPS = ?",
      answer: 1, unit: "",
      working: "Every extra rupee of income is either consumed or saved, so MPC + MPS = 1.",
      source: { doc: "L09_Consumption_function.pdf", loc: "p. 2", quote: "Since ΔY = ΔC + ΔS, dividing by ΔY gives MPC + MPS = 1." },
      hints: ["An extra rupee of income can only be spent or saved."],
    },
  ],

  explain: {
    concept: "The investment multiplier",
    course: "macro",
    why: "Marked shaky: you needed a hint on 2 of the last 3 multiplier cards.",
    transcript: "Dekho, agar koi firm 100 crore invest karti hai toh woh paisa workers aur suppliers ki income ban jaata hai. Woh log uska kuch part spend karte hain, jaise MPC 0.8 hai toh 80 rupees spend honge, aur yeh kisi aur ki income ban jaati hai. Yeh chain chalti rehti hai, har round chhota hota jaata hai. Total increase multiplier times investment hota hai.",
    ideas: [
      { label: "Investment becomes income for workers & suppliers", hit: true, src: "Slide 4" },
      { label: "A fraction (MPC) of new income is re-spent", hit: true, src: "Slide 4" },
      { label: "Rounds repeat and get smaller", hit: true, src: "Slide 5" },
      { label: "ΔY = k × ΔI", hit: true, src: "Slide 6" },
      { label: "Why the chain stops: the saved part (MPS) leaks out each round", hit: false, src: "Slide 5", fix: "Each round is smaller because people SAVE part of their income (MPS = 0.2). Savings leak out of the spending chain; that is why k = 1/MPS." },
    ],
  },

  map: {
    macro: {
      opened: 14, recalled: 6,
      units: [
        { name: "Unit 1 · National income", topics: [["GDP vs GNP", "solid"], ["Circular flow", "solid"], ["Value-added method", "shaky"], ["Real vs nominal GDP", "solid"]] },
        { name: "Unit 2 · Income determination", topics: [["Consumption function", "solid"], ["MPC & MPS", "solid"], ["Investment multiplier", "shaky"], ["Paradox of thrift", "read"], ["Equilibrium output", "read"]] },
        { name: "Unit 3 · Money & banking", topics: [["Functions of money", "solid"], ["Credit creation", "read"], ["RBI instruments", "read"], ["Repo vs reverse repo", "read"], ["Money multiplier", "new"]] },
        { name: "Unit 4 · Inflation", topics: [["Demand-pull", "new"], ["Cost-push", "new"], ["Phillips curve", "new"]] },
      ],
    },
  },

  plan: [
    { day: "Today", items: ["8-min recall (5 cards)", "Explain back: Investment multiplier"], mins: 14 },
    { day: "Wed", items: ["Recall: Credit creation, RBI instruments", "Stats: 4 dispersion problems"], mins: 18 },
    { day: "Thu", items: ["Explain back: Paradox of thrift", "Law: share transfer cards"], mins: 16 },
    { day: "Fri", items: ["Mixed set across 4 courses (interleaved)"], mins: 20 },
  ],

  check: [
    { q: "If MPS = 0.25, what is the investment multiplier?", answer: 4, course: "macro" },
    { q: "Give one reason a private company's shares cannot be freely sold.", ideas: [/restrict|articles|approval|consent|board|limit/], course: "law" },
    { q: "Which measure of dispersion is unaffected by extreme values: range or quartile deviation?", ideas: [/quartile|qd|q\.d/], course: "stats" },
    { q: "What does a repo rate cut aim to do to bank lending?", ideas: [/increase|raise|boost|more|cheaper|encourage|expand|badh/], course: "macro" },
    { q: "Why is the multiplier smaller when people save more?", ideas: [/sav|leak|mps|less (is )?spent|spend less|lower mpc/], course: "macro" },
  ],
};
