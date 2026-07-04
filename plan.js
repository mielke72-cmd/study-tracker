/* ============================================================
   STUDY PLAN DATA
   This is the only file you need to edit to change the plan.
   - Add/remove sections or items freely.
   - Each item needs a UNIQUE "id" (used to remember what's ticked).
   - "type" can be: "section" (default), "holiday", or "info".
   - "week: true" turns on the per-week hours counter + notes box.
   - "start"/"end" are optional ISO dates (YYYY-MM-DD) used to
     auto-highlight the current week. "target" shows an hours hint.
   ============================================================ */

const PLAN = {
  title: "Autism + Assistive Tech",
  subtitle: "Study tracker · UAE → Ireland · ~8–10 hrs/week",
  sections: [
    {
      id: "setup",
      name: "Start today",
      tag: "one-off admin · Sat 4 Jul",
      note: "Do these first — a few of them are time-sensitive.",
      items: [
        { id: "setup-3", text: "Enrol in FutureLearn “Understanding Autism” (free) and start this weekend" },
        { id: "setup-2", text: "Enrol in Enable Ireland summer course “Learning with AT in Primary Education” (open now — must be finished by 21 Aug)" },
        { id: "setup-4", text: "Book a call with Pulse Centre re: IBT + ABAT (IBAO route) — confirm September batch dates + 300-hr fieldwork placement" },
        { id: "setup-5", text: "Email 2–3 Dubai autism centres about shadowing / volunteering (this starts your IBT fieldwork hours)" },
        { id: "setup-1", text: "Email Enable Ireland (sdeakin@enableireland.ie): join the AT mailing list + register interest for Foundations in AT (Jan–Mar 2027)" },
        { id: "setup-6", text: "Bookmark free resources: enableirelandat.ie intro module + atinternetmodules.org" }
      ]
    },

    /* ---------- JULY (pre-holiday) — FOUNDATIONS ---------- */
    {
      id: "w1", name: "Week 1", tag: "Jul 4–12 · Foundations", week: true, target: "8–10",
      start: "2026-07-04", end: "2026-07-12",
      note: "You're away Mon–Wed (6–8 Jul) — the load is set for the weekends + Thu/Fri you do have.",
      items: [
        { id: "w1-a", text: "FutureLearn “Understanding Autism” — modules 1–2  (4 hrs)" },
        { id: "w1-b", text: "Enable Ireland free AT intro module  (1–2 hrs)" },
        { id: "w1-c", text: "Lock in your first shadowing / volunteering session  (1 hr)" },
        { id: "w1-d", text: "Start a learning log — 1 entry  (1 hr)" }
      ]
    },
    {
      id: "w2", name: "Week 2", tag: "Jul 13–17 · Wind down", week: true, target: "< 6",
      start: "2026-07-13", end: "2026-07-17",
      note: "Short week before you travel — keep it light.",
      items: [
        { id: "w2-a", text: "“Understanding Autism” — modules 3–4, finish + download certificate  (3–4 hrs)" },
        { id: "w2-b", text: "Tidy your notes + hands-on tracker so you can pause guilt-free  (1 hr)" }
      ]
    },

    /* ---------- HOLIDAY ---------- */
    {
      id: "holiday", name: "Holiday", type: "holiday",
      tag: "Jul 18–27 · Bavaria & Bregenz",
      start: "2026-07-18", end: "2026-07-27",
      note: "Fully off. The summer AT course runs to 21 Aug, so pausing here costs you nothing. Rest properly."
    },

    /* ---------- LATE JULY – AUGUST — AT FOCUS ---------- */
    {
      id: "w3", name: "Week 3", tag: "Jul 28–Aug 2 · AT focus", week: true, target: "8–10",
      start: "2026-07-28", end: "2026-08-02",
      items: [
        { id: "w3-a", text: "Enable Ireland summer AT course — module 1  (3–4 hrs)" },
        { id: "w3-b", text: "Explore Proloquo2Go (watch demos / free trial)  (2 hrs)" },
        { id: "w3-c", text: "Hands-on / volunteering session — keep logging hours  (2–3 hrs)" },
        { id: "w3-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w4", name: "Week 4", tag: "Aug 3–9 · AT + hands-on", week: true, target: "8–10",
      start: "2026-08-03", end: "2026-08-09",
      items: [
        { id: "w4-a", text: "Summer AT course — module 2  (3–4 hrs)" },
        { id: "w4-b", text: "Explore TouchChat + one behaviour-tracking platform  (2 hrs)" },
        { id: "w4-c", text: "Hands-on / volunteering session  (2–3 hrs)" },
        { id: "w4-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w5", name: "Week 5", tag: "Aug 10–16 · Deepen", week: true, target: "8–10",
      start: "2026-08-10", end: "2026-08-16",
      items: [
        { id: "w5-a", text: "Summer AT course — continue  (3–4 hrs)" },
        { id: "w5-b", text: "AAC deep dive: build one sample communication board  (2–3 hrs)" },
        { id: "w5-c", text: "Behaviour-data + IEP systems: sketch how YOU would track data  (2 hrs)" },
        { id: "w5-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w6", name: "Week 6", tag: "Aug 17–23 · Finish + enrol", week: true, target: "7–8",
      start: "2026-08-17", end: "2026-08-23",
      items: [
        { id: "w6-a", text: "Finish & submit the summer AT course (deadline ~21 Aug)  (3 hrs)" },
        { id: "w6-b", text: "Register & pay for the Pulse IBT + ABAT September batch — choose dual IBT+ABAT supervision  (1 hr)" },
        { id: "w6-c", text: "Confirm your Foundations in AT 2027 place  (0.5 hr)" },
        { id: "w6-d", text: "Hands-on / volunteering session  (2 hrs)" }
      ]
    },
    {
      id: "w7", name: "Week 7", tag: "Aug 24–30 · Prep for September", week: true, target: "7–8",
      start: "2026-08-24", end: "2026-08-30",
      items: [
        { id: "w7-a", text: "Light pre-read: ABA basics (DTT, NET, prompting, reinforcement) so the IBT course lands faster  (3 hrs)" },
        { id: "w7-b", text: "Draft a 1-page “systems + AT” positioning note (your edge)  (2 hrs)" },
        { id: "w7-c", text: "Review your log → list 3 inefficiencies you’ve spotted in the field  (2 hrs)" },
        { id: "w7-d", text: "Confirm your Pulse start date + materials ready  (1 hr)" }
      ]
    },

    /* ---------- SEPTEMBER — THE IBT + ABAT COURSE (PULSE) ---------- */
    {
      id: "s1", name: "IBT course · Wk 1", tag: "Sep · Pulse 40-hr batch begins", week: true, target: "~10",
      start: "2026-09-01", end: "2026-09-07",
      note: "Pulse runs the 40 hours as live Zoom classes over ~4 weeks. Start your supervision alongside the course — it's required for the IBT path.",
      items: [
        { id: "s1-a", text: "Attend the Pulse IBT + ABAT Zoom sessions  (~6 hrs)" },
        { id: "s1-b", text: "Start your IBT/ABAT supervision alongside the course (required for IBT)  (2 hrs)" },
        { id: "s1-c", text: "Work through study material + mock quizzes  (2 hrs)" }
      ]
    },
    {
      id: "s2", name: "IBT course · Wk 2", tag: "Sep · coursework", week: true, target: "~10",
      start: "2026-09-08", end: "2026-09-14",
      items: [
        { id: "s2-a", text: "Pulse Zoom sessions  (~6 hrs)" },
        { id: "s2-b", text: "Supervision: record your first competency demo  (2 hrs)" },
        { id: "s2-c", text: "Mock quizzes + case studies  (2 hrs)" }
      ]
    },
    {
      id: "s3", name: "IBT course · Wk 3", tag: "Sep · coursework", week: true, target: "~10",
      start: "2026-09-15", end: "2026-09-21",
      items: [
        { id: "s3-a", text: "Pulse Zoom sessions  (~6 hrs)" },
        { id: "s3-b", text: "More supervision demos + prep for the BCBA interview  (2 hrs)" },
        { id: "s3-c", text: "Exam prep  (2 hrs)" }
      ]
    },
    {
      id: "s4", name: "IBT course · Wk 4", tag: "Sep · finish + certs", week: true, target: "~10",
      start: "2026-09-22", end: "2026-09-28",
      items: [
        { id: "s4-a", text: "Finish the 40-hr coursework → collect IBT, ABAT + KHDA-attested certificates  (4 hrs)" },
        { id: "s4-b", text: "Book the ABAT board exam (120 MCQs, 72% to pass)  (1 hr)" },
        { id: "s4-c", text: "Keep logging fieldwork hours toward the 300 needed for IBT  (ongoing)" }
      ]
    },

    /* ---------- BEYOND ---------- */
    {
      id: "beyond", name: "October onward", type: "info",
      tag: "certify + keep momentum",
      start: "2026-10-01", end: "2026-12-31",
      items: [
        { id: "beyond-1", text: "Sit & pass the ABAT exam → register with the QABA board (quick win — only 15 fieldwork hrs)" },
        { id: "beyond-2", text: "Keep building 300 fieldwork + 10 supervision hrs for IBT, then sit the IBT exam (≈3–4 months total)" },
        { id: "beyond-3", text: "Light prep for Foundations in AT (Jan–Mar 2027)" },
        { id: "beyond-4", text: "If the Ireland move firms up: start SNA QQI Level 5 theory online (placement waits until you’re there)" }
      ]
    }
  ]
};
