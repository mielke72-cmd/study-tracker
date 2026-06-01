/* ============================================================
   App logic. To change the PLAN, edit plan.js (not this file).
   Per-week hours + notes appear on any "week" card — that's any
   section whose id looks like w1, w2... OR that has  week: true.
   ============================================================ */
(function () {
  "use strict";

  var DONE_KEY     = "study-tracker:done:v1";
  var COLLAPSE_KEY = "study-tracker:collapsed:v1";
  var HOURS_KEY    = "study-tracker:hours:v1";
  var NOTES_KEY    = "study-tracker:notes:v1";

  function load(key) {
    try { return JSON.parse(localStorage.getItem(key) || "{}"); }
    catch (e) { return {}; }
  }
  function save(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {}
  }

  var done     = load(DONE_KEY);
  var collapsed= load(COLLAPSE_KEY);
  var hours    = load(HOURS_KEY);
  var notes    = load(NOTES_KEY);

  var checkSvg = '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>';
  var chevSvg  = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
  }
  function isCurrent(sec) {
    if (!sec.start || !sec.end) return false;
    var t = todayISO();
    return t >= sec.start && t <= sec.end;
  }
  function isWeek(sec) {
    return sec.week === true || (sec.type !== "holiday" && /^w\d+$/.test(sec.id));
  }
  function num(v) { v = parseFloat(v); return isFinite(v) && v > 0 ? v : 0; }

  var app = document.getElementById("app");

  function render() {
    document.getElementById("title").textContent = PLAN.title;
    document.getElementById("subtitle").textContent = PLAN.subtitle;
    document.title = PLAN.title + " — Study Tracker";
    app.innerHTML = "";

    PLAN.sections.forEach(function (sec) {
      var type = sec.type || "section";
      var now  = isCurrent(sec);

      var card = document.createElement("section");
      card.className = "card" + (type === "holiday" ? " holiday" : "") +
        (type === "info" ? " info" : "") + (now ? " is-now" : "");
      if (collapsed[sec.id]) card.classList.add("collapsed");

      /* ----- holiday card (no checkboxes) ----- */
      if (type === "holiday") {
        card.innerHTML =
          '<div class="card-head" style="cursor:default">' +
            '<span class="sec-name"><span class="holiday-icon">\u2600\uFE0F</span> ' + sec.name + '</span>' +
            '<span class="sec-tag">' + (sec.tag || "") + '</span>' +
            (now ? '<span class="now-badge">now</span>' : '') +
          '</div>' +
          '<div class="holiday-body"><p>' + (sec.note || "") + '</p></div>';
        app.appendChild(card);
        return;
      }

      var items = sec.items || [];
      var doneCount = items.filter(function (it) { return done[it.id]; }).length;

      /* ----- header ----- */
      var head = document.createElement("button");
      head.className = "card-head";
      head.setAttribute("aria-expanded", collapsed[sec.id] ? "false" : "true");
      head.innerHTML =
        '<span class="sec-name">' + sec.name + '</span>' +
        '<span class="sec-tag">' + (sec.tag || "") + '</span>' +
        (now ? '<span class="now-badge">now</span>' : '') +
        '<span class="sec-prog">' + doneCount + '/' + items.length + '</span>' +
        chevSvg;
      head.addEventListener("click", function () {
        var isCol = card.classList.toggle("collapsed");
        collapsed[sec.id] = isCol;
        head.setAttribute("aria-expanded", isCol ? "false" : "true");
        save(COLLAPSE_KEY, collapsed);
      });
      card.appendChild(head);

      if (sec.note) {
        var note = document.createElement("p");
        note.className = "sec-note";
        note.textContent = sec.note;
        card.appendChild(note);
      }

      /* ----- items ----- */
      var ul = document.createElement("ul");
      ul.className = "items";
      items.forEach(function (it) {
        var li = document.createElement("li");
        li.className = "item" + (done[it.id] ? " done" : "");
        li.setAttribute("role", "checkbox");
        li.setAttribute("tabindex", "0");
        li.setAttribute("aria-checked", done[it.id] ? "true" : "false");
        li.innerHTML =
          '<span class="box">' + checkSvg + '</span>' +
          '<span class="item-text">' + it.text + '</span>';

        function toggle() {
          var nowDone = !done[it.id];
          if (nowDone) done[it.id] = true; else delete done[it.id];
          save(DONE_KEY, done);
          li.classList.toggle("done", nowDone);
          li.setAttribute("aria-checked", nowDone ? "true" : "false");
          var pc = card.querySelector(".sec-prog");
          if (pc) {
            var dc = items.filter(function (x) { return done[x.id]; }).length;
            pc.textContent = dc + "/" + items.length;
          }
          updateProgress();
        }
        li.addEventListener("click", toggle);
        li.addEventListener("keydown", function (e) {
          if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); }
        });
        ul.appendChild(li);
      });
      card.appendChild(ul);

      /* ----- hours + notes (week cards only) ----- */
      if (isWeek(sec)) {
        var extra = document.createElement("div");
        extra.className = "extra";

        // hours stepper
        var hrsRow = document.createElement("div");
        hrsRow.className = "hours-row";
        var targetTxt = sec.target ? ' <span class="target">target ' + sec.target + '</span>' : ' <span class="target">target ~8–10</span>';
        hrsRow.innerHTML =
          '<span class="hours-label">Hours logged' + targetTxt + '</span>' +
          '<span class="stepper">' +
            '<button class="step minus" aria-label="Subtract half hour">\u2212</button>' +
            '<input class="hrs-input" type="number" inputmode="decimal" min="0" step="0.5" value="' + num(hours[sec.id]) + '" aria-label="Hours this week">' +
            '<button class="step plus" aria-label="Add half hour">+</button>' +
          '</span>';
        var input = hrsRow.querySelector(".hrs-input");
        function setHrs(v) {
          v = Math.max(0, Math.round(num(v) * 2) / 2);
          input.value = v;
          if (v > 0) hours[sec.id] = v; else delete hours[sec.id];
          save(HOURS_KEY, hours);
          updateHours();
        }
        hrsRow.querySelector(".minus").addEventListener("click", function () { setHrs(num(input.value) - 0.5); });
        hrsRow.querySelector(".plus").addEventListener("click", function () { setHrs(num(input.value) + 0.5); });
        input.addEventListener("change", function () { setHrs(input.value); });
        extra.appendChild(hrsRow);

        // notes / log
        var det = document.createElement("details");
        det.className = "notes";
        if (notes[sec.id]) det.open = true;
        var ta = document.createElement("textarea");
        ta.className = "notes-area";
        ta.placeholder = "What did you learn? Anything that frustrated staff or looked inefficient? Ideas for later…";
        ta.value = notes[sec.id] || "";
        ta.addEventListener("input", function () {
          var v = ta.value.trim();
          if (v) notes[sec.id] = ta.value; else delete notes[sec.id];
          save(NOTES_KEY, notes);
        });
        det.innerHTML = '<summary>Log / notes</summary>';
        det.appendChild(ta);
        extra.appendChild(det);

        card.appendChild(extra);
      }

      app.appendChild(card);
    });

    updateProgress();
    updateHours();
  }

  function allItems() {
    var arr = [];
    PLAN.sections.forEach(function (s) {
      if (s.type === "holiday") return;
      (s.items || []).forEach(function (i) { arr.push(i); });
    });
    return arr;
  }

  function updateProgress() {
    var items = allItems();
    var total = items.length;
    var dc = items.filter(function (i) { return done[i.id]; }).length;
    var pct = total ? Math.round((dc / total) * 100) : 0;
    document.getElementById("pct").textContent = pct + "%";
    document.getElementById("count").textContent = dc + " / " + total;
    document.getElementById("bar").style.width = pct + "%";
    var ring = document.getElementById("ring");
    var circ = 2 * Math.PI * 52;
    ring.style.strokeDashoffset = circ * (1 - pct / 100);
  }

  function totalHours() {
    var t = 0;
    Object.keys(hours).forEach(function (k) { t += num(hours[k]); });
    return Math.round(t * 2) / 2;
  }
  function updateHours() {
    var t = totalHours();
    var label = (t === 1 ? "1 hr" : t + " hrs") + " logged";
    document.getElementById("hours-stat").textContent = label;
  }

  /* ---------- CSV export ---------- */
  function csvCell(v) {
    v = (v == null ? "" : String(v));
    if (/[",\n\r]/.test(v)) v = '"' + v.replace(/"/g, '""') + '"';
    return v;
  }
  function exportCSV() {
    var rows = [["Section", "Dates / tag", "Task", "Done", "Week hours", "Week notes"]];
    PLAN.sections.forEach(function (s) {
      if (s.type === "holiday") {
        rows.push([s.name, s.tag || "", "(holiday — rest)", "", "", ""]);
        return;
      }
      var wkHrs = isWeek(s) ? (num(hours[s.id]) || "") : "";
      var wkNotes = isWeek(s) ? (notes[s.id] || "") : "";
      (s.items || []).forEach(function (it) {
        rows.push([s.name, s.tag || "", it.text, done[it.id] ? "Yes" : "No", wkHrs, wkNotes]);
      });
    });
    rows.push([]);
    rows.push(["TOTAL", "", "", "", totalHours(), ""]);

    var csv = rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
    var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "study-progress-" + todayISO() + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  document.getElementById("export").addEventListener("click", exportCSV);

  document.getElementById("reset").addEventListener("click", function () {
    if (confirm("Clear ticked items, hours and notes? This can't be undone.")) {
      done = {}; hours = {}; notes = {};
      save(DONE_KEY, done); save(HOURS_KEY, hours); save(NOTES_KEY, notes);
      render();
    }
  });

  /* collapse already-finished weeks on first paint (respects saved state) */
  (function autoCollapseFinished() {
    if (Object.keys(collapsed).length) return;
    PLAN.sections.forEach(function (s) {
      if (s.type === "holiday" || !s.items) return;
      var all = s.items.every(function (i) { return done[i.id]; });
      if (all && s.items.length) collapsed[s.id] = true;
    });
  })();

  render();
})();
