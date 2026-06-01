# Study Tracker 📋

A tiny, installable **mobile checklist app** for your autism-support + assistive-tech study plan
(UAE → Ireland, ~8–10 hrs/week). No frameworks, no build step, no app store — it's a
Progressive Web App you host free on **GitHub Pages** and add to your phone's home screen.

It saves your ticked items **on your device**, shows overall progress, and auto-highlights
the current week based on today's date.

### Features
- ✅ Tap-to-tick tasks with saved progress + a progress ring
- ⏱️ **Per-week hours counter** (½-hour stepper or type a number); running total shows in the header
- ✍️ **Log / notes box per week** — jot what you learned or inefficiencies you spotted
- 📤 **Export CSV** — one row per task with its done-status, plus that week's hours & notes (opens cleanly in Excel/Sheets)
- 📅 Auto-highlights the current week; collapses finished weeks
- 📶 Works offline once installed

---

## What's in here

| File | What it is |
|------|------------|
| `index.html` | The app shell |
| `styles.css` | Styling (mobile-first) |
| `app.js` | Logic + progress saving |
| **`plan.js`** | **The plan content — edit this to change tasks** |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | What makes it installable + work offline |
| `CHECKLIST.md` | Same list as plain GitHub checkboxes (handy in-browser) |

**To change the plan, you only ever edit `plan.js`.** Each task needs a unique `id`.

---

## Put it on GitHub + your phone (≈5 minutes)

### 1. Create the repo
- On GitHub: **New repository** → name it e.g. `study-tracker` → **Create**.
- Upload all these files (drag-and-drop into the repo, or use the commands below).

```bash
git init
git add .
git commit -m "Study tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/study-tracker.git
git push -u origin main
```

### 2. Turn on GitHub Pages
- Repo → **Settings** → **Pages**.
- Under **Source**, choose **Deploy from a branch** → branch **main** → folder **/ (root)** → **Save**.
- Wait ~1 minute. Your app is live at:
  `https://<your-username>.github.io/study-tracker/`

### 3. Install it on your phone
- Open that URL in **Safari** (iPhone) or **Chrome** (Android).
- **iPhone:** Share button → **Add to Home Screen**.
- **Android:** menu (⋮) → **Install app** / **Add to Home Screen**.
- It now opens full-screen like a native app and works offline.

---

## Editing the plan later

1. Edit `plan.js` (add/remove weeks or tasks — keep every `id` unique).
2. Bump the cache so phones pick up the change: in `sw.js` change
   `study-tracker-v1` → `study-tracker-v2`.
3. Commit + push. Reopen the app to update.

## Notes
- Progress, hours and notes are stored per-device in `localStorage`. Clearing browser data clears them — use **Export CSV** to keep a copy.
- Hours + notes appear on "week" cards: any section whose `id` is like `w1`, `w2`… or that has `week: true` in `plan.js`. Add an optional `target: "8–10"` to show a target hint.
- Want it themed differently? Colours live as CSS variables at the top of `styles.css`.
