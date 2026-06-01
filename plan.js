/* ============================================================
   STUDY PLAN DATA
   This is the only file you need to edit to change the plan.
   - Add/remove sections or items freely.
   - Each item needs a UNIQUE "id" (used to remember what's ticked).
   - "type" can be: "section" (default), "holiday", or "info".
   - "start"/"end" are optional ISO dates (YYYY-MM-DD) used to
     auto-highlight the current week.
   ============================================================ */

const PLAN = {
  title: "Autism + Assistive Tech",
  subtitle: "Study tracker · UAE → Ireland · ~8–10 hrs/week",
  sections: [
    {
      id: "setup",
      name: "Setup",
      tag: "one-off admin",
      note: "Knock these out in week 1 — they unlock everything else.",
      items: [
        { id: "setup-1", text: "Email Enable Ireland (sdeakin@enableireland.ie): join the AT mailing list + register interest for Foundations in AT (Jan–Mar 2027 intake)" },
        { id: "setup-2", text: "Enrol in Enable Ireland summer course “Learning with Assistive Technology in Primary Education” (runs 1 Jul – 21 Aug)" },
        { id: "setup-3", text: "Enrol in FutureLearn “Understanding Autism” (free)" },
        { id: "setup-4", text: "Find a UAE IBT 40-hour course provider (IBAO route, not RBT) and enrol" },
        { id: "setup-5", text: "Email 2–3 Dubai autism centres asking about shadowing / volunteering" },
        { id: "setup-6", text: "Bookmark free resources: enableirelandat.ie intro module + atinternetmodules.org" }
      ]
    },

    /* ---------- JUNE — FOUNDATIONS ---------- */
    {
      id: "w1", name: "Week 1", tag: "Jun 1–7 · Foundations",
      start: "2026-06-01", end: "2026-06-07",
      items: [
        { id: "w1-a", text: "FutureLearn “Understanding Autism” — module 1  (3–4 hrs)" },
        { id: "w1-b", text: "IBT 40-hr coursework — first module  (2–3 hrs)" },
        { id: "w1-c", text: "Enable Ireland free AT intro module  (1–2 hrs)" },
        { id: "w1-d", text: "Start a learning log — 1 entry  (1 hr)" }
      ]
    },
    {
      id: "w2", name: "Week 2", tag: "Jun 8–14 · Foundations",
      start: "2026-06-08", end: "2026-06-14",
      items: [
        { id: "w2-a", text: "“Understanding Autism” — module 2  (3–4 hrs)" },
        { id: "w2-b", text: "IBT coursework — continue  (2–3 hrs)" },
        { id: "w2-c", text: "ATIM: complete 2 modules (AAC + data collection)  (2 hrs)" },
        { id: "w2-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w3", name: "Week 3", tag: "Jun 15–21 · Foundations",
      start: "2026-06-15", end: "2026-06-21",
      items: [
        { id: "w3-a", text: "“Understanding Autism” — module 3  (3–4 hrs)" },
        { id: "w3-b", text: "IBT coursework — continue  (2–3 hrs)" },
        { id: "w3-c", text: "Explore Proloquo2Go (watch demos / free trial)  (2 hrs)" },
        { id: "w3-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w4", name: "Week 4", tag: "Jun 22–28 · Foundations",
      start: "2026-06-22", end: "2026-06-28",
      items: [
        { id: "w4-a", text: "“Understanding Autism” — finish + download certificate  (3 hrs)" },
        { id: "w4-b", text: "IBT coursework — continue  (2–3 hrs)" },
        { id: "w4-c", text: "Explore TouchChat + one behaviour-tracking platform  (2 hrs)" },
        { id: "w4-d", text: "Learning log + chase any outreach replies  (1 hr)" }
      ]
    },

    /* ---------- EARLY JULY — AT FOCUS ---------- */
    {
      id: "w5", name: "Week 5", tag: "Jun 29–Jul 5 · AT focus",
      start: "2026-06-29", end: "2026-07-05",
      items: [
        { id: "w5-a", text: "Enable Ireland summer AT course starts 1 Jul — module 1  (3–4 hrs)" },
        { id: "w5-b", text: "IBT coursework — push toward finishing  (2–3 hrs)" },
        { id: "w5-c", text: "AAC hands-on notes — what worked, what didn’t  (2 hrs)" },
        { id: "w5-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w6", name: "Week 6", tag: "Jul 6–12 · AT focus",
      start: "2026-07-06", end: "2026-07-12",
      items: [
        { id: "w6-a", text: "Summer AT course — module 2  (3–4 hrs)" },
        { id: "w6-b", text: "Finish IBT coursework + book the competency assessment  (3 hrs)" },
        { id: "w6-c", text: "Lock in a shadowing / volunteer slot in Dubai  (1 hr)" },
        { id: "w6-d", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w7", name: "Week 7", tag: "Jul 13–17 · Wind down",
      start: "2026-07-13", end: "2026-07-17",
      note: "Light week (keep it under 5 hrs) — set yourself up to pause guilt-free.",
      items: [
        { id: "w7-a", text: "Summer AT course — skim ahead so you can pause over the break  (3 hrs)" },
        { id: "w7-b", text: "Close out any open IBT items  (1–2 hrs)" }
      ]
    },

    /* ---------- HOLIDAY ---------- */
    {
      id: "holiday", name: "Holiday", type: "holiday",
      tag: "Jul 18–27 · Bavaria & Bregenz",
      start: "2026-07-18", end: "2026-07-27",
      note: "Fully off. The summer AT course is self-paced and runs to 21 Aug, so these 10 days cost you nothing. Rest properly."
    },

    /* ---------- AUGUST — CONSOLIDATE + DEEPEN ---------- */
    {
      id: "w8", name: "Week 8", tag: "Jul 28–Aug 2 · Consolidate",
      start: "2026-07-28", end: "2026-08-02",
      items: [
        { id: "w8-a", text: "Resume the summer AT course  (3–4 hrs)" },
        { id: "w8-b", text: "AAC deep dive: build one sample communication board  (3 hrs)" },
        { id: "w8-c", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w9", name: "Week 9", tag: "Aug 3–9 · Deepen",
      start: "2026-08-03", end: "2026-08-09",
      items: [
        { id: "w9-a", text: "Summer AT course — continue  (3–4 hrs)" },
        { id: "w9-b", text: "Behaviour-data + IEP systems: sketch how YOU would track data  (3 hrs)" },
        { id: "w9-c", text: "Turn a contact into a regular volunteer slot  (1 hr)" }
      ]
    },
    {
      id: "w10", name: "Week 10", tag: "Aug 10–16 · Deepen",
      start: "2026-08-10", end: "2026-08-16",
      items: [
        { id: "w10-a", text: "Summer AT course — finish the coursework  (3–4 hrs)" },
        { id: "w10-b", text: "Draft a 1-page “systems + AT” positioning note (your edge)  (2 hrs)" },
        { id: "w10-c", text: "Learning log  (1 hr)" }
      ]
    },
    {
      id: "w11", name: "Week 11", tag: "Aug 17–23 · Wrap",
      start: "2026-08-17", end: "2026-08-23",
      items: [
        { id: "w11-a", text: "Submit the summer AT course (deadline ~21 Aug)  (3 hrs)" },
        { id: "w11-b", text: "Confirm your Foundations in AT 2027 place  (1 hr)" },
        { id: "w11-c", text: "Review the log → list 3 inefficiencies you’ve spotted in the field  (2 hrs)" }
      ]
    },

    /* ---------- BEYOND ---------- */
    {
      id: "beyond", name: "September onward", type: "info",
      tag: "keep the momentum",
      start: "2026-09-01", end: "2026-12-31",
      items: [
        { id: "beyond-1", text: "Keep steady hands-on hours going in Dubai" },
        { id: "beyond-2", text: "Light prep for Foundations in AT (Jan–Mar 2027)" },
        { id: "beyond-3", text: "If the Ireland move firms up: start SNA QQI Level 5 theory online (placement waits until you’re there)" }
      ]
    }
  ]
};
