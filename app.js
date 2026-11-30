(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);

  // --- today in the calendar's timezone ---
  function todayInZone() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: CONFIG.zone, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date());
    const get = (t) => Number(parts.find((p) => p.type === t).value);
    return { y: get("year"), m: get("month"), d: get("day") };
  }

  function unlockFor(day) {
    return { y: CONFIG.startYear, m: 12, d: day };
  }

  function isUnlocked(day) {
    const t = todayInZone(), u = unlockFor(day);
    if (t.y !== u.y) return t.y > u.y;
    if (t.m !== u.m) return t.m > u.m;
    return t.d >= u.d;
  }

  const OPENED_KEY = "advent24.opened";
  function loadOpened() {
    try { return new Set(JSON.parse(localStorage.getItem(OPENED_KEY) || "[]")); }
    catch { return new Set(); }
  }
  const opened = loadOpened();
  function saveOpened() {
    try { localStorage.setItem(OPENED_KEY, JSON.stringify([...opened])); } catch {}
  }

  // --- build the grid ---
  const grid = $("#doors");
  const t = todayInZone();

  DOORS.forEach((door) => {
    const li = document.createElement("li");
    li.className = "door";
    li.dataset.day = door.day;

    const unlocked = isUnlocked(door.day);
    if (!unlocked) li.classList.add("locked");
    if (opened.has(door.day)) li.classList.add("opened");

    li.innerHTML = `
      <button type="button" class="door-btn" aria-expanded="false">
        <span class="num">${door.day}</span>
        <span class="hint">${unlocked ? "open me" : "Dec " + door.day}</span>
      </button>`;
    grid.appendChild(li);
  });

  // --- status line ---
  const status = $("#status");
  if (t.m < 12) {
    const daysLeft = (new Date(CONFIG.startYear, 11, 1) - new Date(t.y, t.m - 1, t.d)) / 86400000;
    status.textContent = `The first door opens in ${daysLeft} day${daysLeft === 1 ? "" : "s"}.`;
  } else if (t.d <= 24) {
    status.textContent = `Door ${Math.min(t.d, 24)} is open today. Come back tomorrow for the next.`;
  } else {
    status.textContent = "All 24 doors are open. Merry Christmas.";
  }

  // --- lightbox ---
  const box = $("#lightbox");
  const img = $("#lb-img");
  const ph = $("#lb-ph");
  const note = $("#lb-note");
  const dayLabel = $("#lb-day");

  function openDoor(door) {
    dayLabel.textContent = `Door ${door.day} of 24`;
    note.textContent = door.message;
    if (door.photo) {
      img.hidden = false; ph.hidden = true;
      img.src = door.photo; img.alt = `Day ${door.day}`;
      img.onerror = () => { img.hidden = true; ph.hidden = false; };
    } else {
      img.hidden = true; ph.hidden = false;
    }
    box.hidden = false;
    box.classList.add("show");
    document.body.style.overflow = "hidden";
    $("#lb-close").focus();
  }

  function closeDoor() {
    box.classList.remove("show");
    box.hidden = true;
    document.body.style.overflow = "";
    img.removeAttribute("src");
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".door-btn");
    if (!btn) return;
    const li = btn.closest(".door");
    const day = Number(li.dataset.day);
    const door = DOORS.find((d) => d.day === day);

    if (li.classList.contains("locked")) {
      li.classList.remove("shake");
      void li.offsetWidth;
      li.classList.add("shake");
      return;
    }
    if (!opened.has(day)) { opened.add(day); saveOpened(); li.classList.add("opened"); }
    openDoor(door);
  });

  $("#lb-close").addEventListener("click", closeDoor);
  box.addEventListener("click", (e) => { if (e.target === box) closeDoor(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDoor(); });

  // --- header text ---
  document.title = `${CONFIG.title} · for ${CONFIG.recipientName}`;
  $("#title").textContent = CONFIG.title;
  $("#for-name").textContent = `for ${CONFIG.recipientName}`;
  $("#subtitle").textContent = CONFIG.subtitle;
  $("#footer").textContent = CONFIG.footer;
})();
