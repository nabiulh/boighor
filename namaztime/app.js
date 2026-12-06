const FIRESTORE_PROJECT = "promptedge-27e7a";
const SYNC_STATE_URL = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents/app_config/sync_state`;
const POSTS_URL = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents/daily_teachings?pageSize=200`;
const APP_DOWNLOAD_URL = "https://github.com/nabiulhasan30-droid/Namaz-Time-Releases/releases/latest";

const THEMES = [
  { id: "royal_gold", nameBn: "১. মসজিদুল হারাম গোল্ড", icon: "🕌", bgBase: "#07090F", domeTop: "#002E10", domeBottom: "#004D1C", dateBg: "#001489", tableBg: "#000A6E", activeRowBg: "#0B3B8C", footerBg: "#0014D6", primary: "#FFD600", secondary: "#00E5FF", textPrimary: "#FFFFFF", textSecondary: "#FFE082", archOuter: "#D50000", archInner: "#FFD600" },
  { id: "emerald_green", nameBn: "২. মসজিদে নববী এমেরাল্ড", icon: "🌿", bgBase: "#03110A", domeTop: "#064E3B", domeBottom: "#047857", dateBg: "#063B27", tableBg: "#052E1D", activeRowBg: "#0D5C3B", footerBg: "#045D3A", primary: "#34D399", secondary: "#FDE047", textPrimary: "#ECFDF5", textSecondary: "#A7F3D0", archOuter: "#10B981", archInner: "#FDE047" },
  { id: "midnight_blue", nameBn: "৩. মদিনা মুনলাইট সাফায়ার", icon: "🌙", bgBase: "#050A18", domeTop: "#0F172A", domeBottom: "#1E3A8A", dateBg: "#0F2657", tableBg: "#09163B", activeRowBg: "#1D4ED8", footerBg: "#1E3A8A", primary: "#38BDF8", secondary: "#A78BFA", textPrimary: "#F0F9FF", textSecondary: "#BAE6FD", archOuter: "#0284C7", archInner: "#E0F2FE" },
  { id: "sunset_amber", nameBn: "৪. ইস্তানবুল সুলতান রুবি", icon: "🔥", bgBase: "#13060A", domeTop: "#4C0519", domeBottom: "#881337", dateBg: "#430A1C", tableBg: "#2B0712", activeRowBg: "#7F1D1D", footerBg: "#6B0F2B", primary: "#FB923C", secondary: "#F43F5E", textPrimary: "#FFF1F2", textSecondary: "#FDBA74", archOuter: "#E11D48", archInner: "#FBBF24" },
  { id: "royal_purple", nameBn: "৫. রয়্যাল অ্যামেথিস্ট", icon: "✨", bgBase: "#0D0618", domeTop: "#2E1065", domeBottom: "#581C87", dateBg: "#2A0F54", tableBg: "#1B0938", activeRowBg: "#6B21A8", footerBg: "#4C1D95", primary: "#C084FC", secondary: "#67E8F9", textPrimary: "#FAF5FF", textSecondary: "#E9D5FF", archOuter: "#9333EA", archInner: "#67E8F9" },
  { id: "al_quds_teal", nameBn: "৬. আল-কুদস জেসমিন টিল", icon: "💧", bgBase: "#041214", domeTop: "#134E4A", domeBottom: "#0F766E", dateBg: "#0D3D3F", tableBg: "#07292D", activeRowBg: "#0F766E", footerBg: "#0D5C57", primary: "#2DD4BF", secondary: "#FDE68A", textPrimary: "#F0FDFA", textSecondary: "#99F6E4", archOuter: "#0D9488", archInner: "#FDE68A" },
  { id: "makkah_bronze", nameBn: "৭. মক্কা ডেজার্ট ব্রোঞ্জ", icon: "☀️", bgBase: "#120C06", domeTop: "#451A03", domeBottom: "#78350F", dateBg: "#3B1B08", tableBg: "#241105", activeRowBg: "#92400E", footerBg: "#78350F", primary: "#FBBF24", secondary: "#FDE68A", textPrimary: "#FFFBEB", textSecondary: "#FDE68A", archOuter: "#D97706", archInner: "#FFFBEB" },
  { id: "andalusia_rose", nameBn: "৮. আন্দালুসিয়া রোজ গোল্ড", icon: "💖", bgBase: "#130711", domeTop: "#500724", domeBottom: "#831843", dateBg: "#420A26", tableBg: "#290618", activeRowBg: "#9D174D", footerBg: "#701A45", primary: "#F472B6", secondary: "#FDE047", textPrimary: "#FDF2F8", textSecondary: "#FBCFE8", archOuter: "#DB2777", archInner: "#FDE047" },
  { id: "firdaus_aqua", nameBn: "৯. জান্নাতুল ফিরদাউস অ্যাকুয়া", icon: "💎", bgBase: "#040E17", domeTop: "#0C4A6E", domeBottom: "#0369A1", dateBg: "#0A2E4F", tableBg: "#061B33", activeRowBg: "#0284C7", footerBg: "#075985", primary: "#22D3EE", secondary: "#34D399", textPrimary: "#ECFEFF", textSecondary: "#A5F3FC", archOuter: "#06B6D4", archInner: "#FFFFFF" },
  { id: "sahara_olive", nameBn: "১০. সাহারা পার্ল ও অলিভ", icon: "🌿", bgBase: "#0A0F05", domeTop: "#365314", domeBottom: "#3F6212", dateBg: "#253B0C", tableBg: "#172606", activeRowBg: "#4D7C0F", footerBg: "#365314", primary: "#A3E635", secondary: "#FACC15", textPrimary: "#F7FEE7", textSecondary: "#D9F99D", archOuter: "#84CC16", archInner: "#FACC15" }
];

const CATEGORIES = [
  { id: "all", titleBn: "সব পোস্ট" },
  { id: "hadith", titleBn: "হাদিস" },
  { id: "quran", titleBn: "কুরআন" },
  { id: "namaz", titleBn: "নামাজ" },
  { id: "masala", titleBn: "মাসায়েল" },
  { id: "dua", titleBn: "দুআ" },
  { id: "character", titleBn: "আখলাক" },
  { id: "general", titleBn: "সাধারণ" }
];

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (str) => String(str).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

let prayerDb = null;
let allPosts = [];
let selectedCategory = "all";
let searchQuery = "";
let calendarAdjustment = 0;
let activeThemeId = "royal_gold";
let manualThemeOverride = false;
let currentReaderPost = null;

function applyTheme(themeId) {
  const t = THEMES.find((x) => x.id === themeId) || THEMES[0];
  activeThemeId = t.id;
  const r = document.documentElement.style;
  r.setProperty("--bg-base", t.bgBase);
  r.setProperty("--dome-top", t.domeTop);
  r.setProperty("--dome-bottom", t.domeBottom);
  r.setProperty("--date-bg", t.dateBg);
  r.setProperty("--table-bg", t.tableBg);
  r.setProperty("--active-row-bg", t.activeRowBg);
  r.setProperty("--footer-bg", t.footerBg);
  r.setProperty("--primary", t.primary);
  r.setProperty("--secondary", t.secondary);
  r.setProperty("--text-primary", t.textPrimary);
  r.setProperty("--text-secondary", t.textSecondary);
  r.setProperty("--arch-outer", t.archOuter);
  r.setProperty("--arch-inner", t.archInner);
}

// Convert "h-mm" slot with AM/PM context to minutes since midnight
function parseSlotMinutes(slotStr, isPm) {
  if (!slotStr) return 0;
  const parts = slotStr.split("-").map(Number);
  let h = parts[0] || 0;
  const m = parts[1] || 0;
  if (isPm && h < 12) h += 12;
  if (!isPm && h === 12) h = 0;
  return h * 60 + m;
}

function getTodaySchedule() {
  if (!prayerDb) return null;
  const now = new Date();
  const month = String(now.getMonth() + 1);
  const day = String(now.getDate());
  const slots = prayerDb.months?.[month]?.days?.[day];
  if (!slots || slots.length < 11) return null;

  // slots: [0:fajr_start, 1:fajr_end, 2:ishraq_start, 3:chasht_start, 4:zawal_start,
  //         5:zuhr_start, 6:asr_start, 7:asr_end, 8:maghrib_start, 9:isha_start, 10:tahajjud_start]
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const rows = [
    { name: "ফজর", start: slots[0], end: slots[1], startMin: parseSlotMinutes(slots[0], false), endMin: parseSlotMinutes(slots[1], false) },
    { name: "ইশরাক", start: slots[2], end: slots[3], startMin: parseSlotMinutes(slots[2], false), endMin: parseSlotMinutes(slots[3], false) },
    { name: "জোয়াল", start: slots[4], end: slots[5], startMin: parseSlotMinutes(slots[4], false), endMin: parseSlotMinutes(slots[5], false) },
    { name: "যোহর", start: slots[5], end: slots[6], startMin: parseSlotMinutes(slots[5], false), endMin: parseSlotMinutes(slots[6], true) },
    { name: "আসর", start: slots[6], end: slots[7], startMin: parseSlotMinutes(slots[6], true), endMin: parseSlotMinutes(slots[7], true) },
    { name: "মাগরিব", start: slots[8], end: slots[9], startMin: parseSlotMinutes(slots[8], true), endMin: parseSlotMinutes(slots[9], true) },
    { name: "ঈশা", start: slots[9], end: "= =", startMin: parseSlotMinutes(slots[9], true), endMin: parseSlotMinutes(slots[10], true) },
    { name: "তাহাজ্জুদ", start: slots[10], end: slots[0], startMin: parseSlotMinutes(slots[10], true), endMin: 24 * 60 }
  ];

  let activeIdx = rows.findIndex((r) => nowMin >= r.startMin && nowMin < r.endMin);
  if (activeIdx === -1 && nowMin < rows[0].startMin) activeIdx = 7; // Tahajjud after midnight

  return { rows, activeIdx, nowMin };
}

function renderPosterTable() {
  const container = document.getElementById("prayerRowsContainer");
  const data = getTodaySchedule();
  if (!data) return;

  container.innerHTML = data.rows.map((r, idx) => {
    const isActive = idx === data.activeIdx;
    return `
      <div class="waqt-row ${isActive ? "active-waqt" : ""}">
        <span>${r.name}</span>
        <span>${toBn(r.start)},</span>
        <span>${r.end === "= =" ? "= =" : toBn(r.end)}</span>
      </div>
    `;
  }).join("");

  const nextEl = document.getElementById("nextPrayerCountdown");
  if (data.activeIdx >= 0) {
    const cur = data.rows[data.activeIdx];
    const nextRow = data.rows[(data.activeIdx + 1) % data.rows.length];
    let diff = nextRow.startMin - data.nowMin;
    if (diff < 0) diff += 24 * 60;
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    nextEl.textContent = `• ${cur.name} চলছে (পরবর্তী ${nextRow.name}: ${toBn(h)}ঘ ${toBn(m)}মি)`;
  }
}

function updateDatesAndClock() {
  const now = new Date();
  const weekdaysBn = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  const monthsBn = ["জানুয়ারী", "ফেব্রুয়ারী", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];

  const wd = weekdaysBn[now.getDay()];
  const gregStr = `${toBn(now.getDate())} ${monthsBn[now.getMonth()]} ${toBn(now.getFullYear())} খ্রিষ্টাব্দ`;

function getBengaliHijriDate(date) {
  const HIJRI_MONTHS_BN = [
    "মহররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি",
    "জমাদিউল আউয়াল", "জমাদিউস সানি", "রজব", "শাবান",
    "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ"
  ];
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  let m = month;
  let y = year;
  if (m < 3) { y -= 1; m += 12; }
  const a = Math.floor(y / 100);
  let b = 2 - a + Math.floor(a / 4);
  if (y < 1583) b = 0;
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;
  const z = jd - 1948440 + 10632;
  const n = Math.floor((z - 1) / 10631);
  const z2 = z - 10631 * n + 354;
  const j = (Math.floor((10985 - z2) / 5316)) * (Math.floor((50 * z2) / 17719)) + (Math.floor(z2 / 5670)) * (Math.floor((43 * z2) / 15238));
  const z3 = z2 - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
  const hMonth = Math.floor((24 * z3) / 709);
  const hDay = z3 - Math.floor((709 * hMonth) / 24);
  const hYear = 30 * n + j - 30;
  return `${toBn(hDay)} ${HIJRI_MONTHS_BN[hMonth - 1] || ""} ${toBn(hYear)} হিজরী`;
}

  let hijriStr = "";
  try {
    const adjDate = new Date(now.getTime() + (calendarAdjustment + 2) * 86400000);
    hijriStr = getBengaliHijriDate(adjDate);
  } catch {
    hijriStr = "";
  }

function getBanglaCalendarDate(date) {
  const BANGLA_MONTHS = [
    "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন",
    "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"
  ];
  const gDay = date.getDate();
  const gMonth = date.getMonth() + 1;
  const gYear = date.getFullYear();
  const isLeap = (gYear % 4 === 0 && gYear % 100 !== 0) || (gYear % 400 === 0);
  const startOfBanglaYear = new Date(gYear, 3, 14);
  let bYear = gYear - 593;
  if (date < startOfBanglaYear) bYear -= 1;
  const monthDays = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, isLeap ? 30 : 29, 30];
  const refStart = new Date(date < startOfBanglaYear ? gYear - 1 : gYear, 3, 14);
  let diffDays = Math.floor((new Date(gYear, gMonth - 1, gDay) - refStart) / 86400000);
  let bMonthIdx = 0;
  while (bMonthIdx < 11 && diffDays >= monthDays[bMonthIdx]) {
    diffDays -= monthDays[bMonthIdx];
    bMonthIdx++;
  }
  const bDay = diffDays + 1;
  return `${toBn(bDay)} ${BANGLA_MONTHS[bMonthIdx]} ${toBn(bYear)} বঙ্গাব্দ`;
}

  document.getElementById("dateLine1").textContent = hijriStr ? `আজ ${wd}। ${hijriStr}।` : `আজ ${wd}।`;
  document.getElementById("dateLine2").textContent = `${gregStr} • ${getBanglaCalendarDate(now)}।`;

  const hrs = now.getHours();
  const ampm = hrs >= 12 ? "PM" : "AM";
  const h12 = String(hrs % 12 || 12).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  document.getElementById("liveClockBn").textContent = `${toBn(h12)}:${toBn(mm)}:${toBn(ss)} ${ampm}`;
}

const TIMETABLE_OVERRIDE_URL = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT}/databases/(default)/documents/app_config/timetable_override`;
let lastSyncedTimetableTime = 0;

async function syncFromFirestore() {
  try {
    const res = await fetch(`${SYNC_STATE_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      const fields = json.fields || {};
      const adj = parseInt(fields.calendarAdjustment?.integerValue || "0", 10);
      if (!Number.isNaN(adj)) {
        calendarAdjustment = adj;
        updateDatesAndClock();
      }
      const cloudTheme = fields.activeThemeId?.stringValue;
      if (cloudTheme && !manualThemeOverride) {
        applyTheme(cloudTheme);
      }
      const ttUpdated = parseInt(fields.timetableLastUpdated?.integerValue || "0", 10);
      if (ttUpdated > lastSyncedTimetableTime) {
        lastSyncedTimetableTime = ttUpdated;
        try {
          const ttRes = await fetch(`${TIMETABLE_OVERRIDE_URL}?t=${Date.now()}`, { cache: "no-store" });
          if (ttRes.ok) {
            const ttJson = await ttRes.json();
            const overrideStr = ttJson.fields?.overrideJson?.stringValue;
            if (overrideStr) {
              prayerDb = JSON.parse(overrideStr);
              window._cloudPrayerDbApplied = true;
              renderPosterTable();
              const calSel = document.getElementById("calendarMonthSelect");
              if (calSel && calSel.value) renderAnnualCalendar(calSel.value);
            }
          }
        } catch {}
      }
    }
  } catch (e) {
    console.warn("SyncState fetch skipped:", e);
  }
}

async function fetchBlogPosts() {
  const listEl = document.getElementById("blogWallList");
  try {
    const res = await fetch(POSTS_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    const docs = json.documents || [];
    allPosts = docs.map((d) => {
      const f = d.fields || {};
      return {
        id: f.id?.stringValue || d.name,
        title: f.title?.stringValue || "",
        categoryId: f.categoryId?.stringValue || "general",
        arabicText: f.arabicText?.stringValue || "",
        bengaliText: f.bengaliText?.stringValue || "",
        explanation: f.explanation?.stringValue || "",
        reference: f.reference?.stringValue || "",
        dateBn: f.dateBn?.stringValue || "",
        timestamp: Number(f.timestamp?.integerValue || 0),
        isFeatured: Boolean(f.isFeatured?.booleanValue),
        isPublished: f.isPublished?.booleanValue !== false
      };
    }).filter((p) => p.isPublished)
      .sort((a, b) => (b.isFeatured - a.isFeatured) || (b.timestamp - a.timestamp));

    renderBlogWall();
  } catch (e) {
    listEl.innerHTML = `<div class="loading-state">পোস্ট লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।</div>`;
  }
}

function stripHtmlAndMd(txt) {
  return String(txt || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/[*_#`]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderBlogWall() {
  const listEl = document.getElementById("blogWallList");
  const filtered = allPosts.filter((p) => {
    const matchCat = selectedCategory === "all" || p.categoryId === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.bengaliText.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="loading-state">কোনো পোস্ট পাওয়া যায়নি।</div>`;
    return;
  }

  listEl.innerHTML = filtered.map((p) => {
    const cat = CATEGORIES.find((c) => c.id === p.categoryId)?.titleBn || "সাধারণ";
    const topic = p.title || stripHtmlAndMd(p.bengaliText).slice(0, 95) || "দ্বীনি পোস্ট";
    return `
      <article class="topic-card" data-post-id="${p.id}">
        <div class="topic-meta-row">
          <span>${p.dateBn ? p.dateBn + " • " : ""}${cat}</span>
          ${p.isFeatured ? "<span>⭐ পিন করা</span>" : ""}
        </div>
        <h3 class="topic-title">${topic}</h3>
        <div class="topic-footer-row">
          <span>${p.reference ? "সূত্র: " + p.reference : "Admin Post"}</span>
          <span>বিস্তারিত পড়ুন →</span>
        </div>
      </article>
    `;
  }).join("");

  listEl.querySelectorAll(".topic-card").forEach((card) => {
    card.addEventListener("click", () => {
      const post = allPosts.find((x) => x.id === card.dataset.postId);
      if (post) openReaderModal(post);
    });
  });
}

function openReaderModal(post) {
  currentReaderPost = post;
  const cat = CATEGORIES.find((c) => c.id === post.categoryId)?.titleBn || "দ্বীনি শিক্ষা";
  document.getElementById("readerCategoryBadge").textContent = cat;
  document.getElementById("readerTitle").textContent = post.title || "দ্বীনি পোস্ট";
  document.getElementById("readerMeta").textContent = `${post.dateBn || ""} • লেখক: Admin`;

  const arabicEl = document.getElementById("readerArabic");
  if (post.arabicText) {
    arabicEl.textContent = post.arabicText;
    arabicEl.hidden = false;
  } else {
    arabicEl.hidden = true;
  }

  document.getElementById("readerBengali").textContent = stripHtmlAndMd(post.bengaliText);

  const expEl = document.getElementById("readerExplanation");
  if (post.explanation) {
    expEl.textContent = "ব্যাখ্যা ও শিক্ষা: " + stripHtmlAndMd(post.explanation);
    expEl.hidden = false;
  } else {
    expEl.hidden = true;
  }

  const refEl = document.getElementById("readerReference");
  if (post.reference) {
    refEl.textContent = "উৎস / রেফারেন্স: " + post.reference;
    refEl.hidden = false;
  } else {
    refEl.hidden = true;
  }

  document.getElementById("readerModal").hidden = false;
}

function renderAnnualCalendar(monthKey) {
  if (!prayerDb) return;
  const days = prayerDb.months?.[monthKey]?.days || {};
  const now = new Date();
  const isCurrentMonth = String(now.getMonth() + 1) === String(monthKey);
  const todayDay = String(now.getDate());

  const tbody = document.getElementById("calTableBody");
  tbody.innerHTML = Object.keys(days).sort((a, b) => Number(a) - Number(b)).map((d) => {
    const s = days[d];
    const isToday = isCurrentMonth && d === todayDay;
    return `
      <tr class="${isToday ? "today-row" : ""}">
        <td>${toBn(d)}</td>
        <td>${toBn(s[0])}</td>
        <td>${toBn(s[5])}</td>
        <td>${toBn(s[6])}</td>
        <td>${toBn(s[8])}</td>
        <td>${toBn(s[9])}</td>
      </tr>
    `;
  }).join("");
}

function initTabs() {
  const dockBtns = document.querySelectorAll(".dock-btn");
  const panels = document.querySelectorAll(".tab-panel");
  const switchTab = (tabId) => {
    dockBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
    panels.forEach((p) => p.classList.toggle("active", p.id === tabId));
  };
  dockBtns.forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.getElementById("btnOpenBlogSpotlight").addEventListener("click", () => switchTab("tab-blog"));
}

function initTasbih() {
  let count = Number(localStorage.getItem("nt_tasbih_count") || 0);
  let total = Number(localStorage.getItem("nt_tasbih_total") || 0);
  let target = 33;

  const updateUI = () => {
    document.getElementById("tasbihCountDisplay").textContent = toBn(count);
    document.getElementById("tasbihTotalDisplay").textContent = toBn(total);
    document.getElementById("tasbihTargetLabel").textContent = target > 0 ? `লক্ষ্য: ${toBn(target)}` : "লক্ষ্য: অসীম";
  };

  document.querySelectorAll(".target-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".target-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      target = Number(chip.dataset.target);
      updateUI();
    });
  });

  document.getElementById("btnTasbihTap").addEventListener("click", () => {
    count += 1;
    total += 1;
    if (target > 0 && count > target) count = 1;
    if (navigator.vibrate) navigator.vibrate(target > 0 && count === target ? [60, 40, 60] : 20);
    localStorage.setItem("nt_tasbih_count", String(count));
    localStorage.setItem("nt_tasbih_total", String(total));
    updateUI();
  });

  document.getElementById("btnResetTasbih").addEventListener("click", () => {
    count = 0;
    localStorage.setItem("nt_tasbih_count", "0");
    updateUI();
  });

  updateUI();
}

function initQibla() {
  let qiblaBearing = 277.9; // Kolkata default
  const needle = document.getElementById("compassNeedle");
  needle.style.transform = `rotate(${qiblaBearing}deg)`;

  const calcBearing = (lat1, lon1) => {
    const toRad = (d) => (d * Math.PI) / 180;
    const toDeg = (r) => (r * 180) / Math.PI;
    const lat2 = 21.4225, lon2 = 39.8262;
    const dLon = toRad(lon2 - lon1);
    const y = Math.sin(dLon) * Math.cos(toRad(lat2));
    const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
  };

  document.getElementById("btnDetectQiblaLoc").addEventListener("click", () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      qiblaBearing = calcBearing(pos.coords.latitude, pos.coords.longitude);
      document.getElementById("qiblaBearingText").textContent = `${toBn(qiblaBearing.toFixed(1))}° কাবা অভিমুখ`;
      needle.style.transform = `rotate(${qiblaBearing}deg)`;
    }, () => {
      document.getElementById("qiblaSensorHint").textContent = "লোকেশন অনুমতি পাওয়া যায়নি; কলকাতা ডিফল্ট (২৭৭.৯°) দেখানো হচ্ছে।";
    });
  });

  document.getElementById("btnEnableCompass").addEventListener("click", async () => {
    try {
      if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
        await DeviceOrientationEvent.requestPermission();
      }
      window.addEventListener("deviceorientation", (e) => {
        const heading = e.webkitCompassHeading ?? (e.alpha != null ? 360 - e.alpha : null);
        if (heading != null) {
          needle.style.transform = `rotate(${qiblaBearing - heading}deg)`;
        }
      });
      document.getElementById("qiblaSensorHint").textContent = "লাইভ কম্পাস সক্রিয় হয়েছে!";
    } catch {
      document.getElementById("qiblaSensorHint").textContent = "এই ডিভাইসে কম্পাস সেন্সর সাপোর্ট করছে না।";
    }
  });
}

async function shareUrl(title, text, url) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    alert("ডাউনলোড লিংক কপি হয়েছে!");
  } catch {
    prompt("লিংক কপি করুন:", url);
  }
}

async function boot() {
  initTabs();
  initTasbih();
  initQibla();

  // Category chips
  const chipsEl = document.getElementById("categoryChips");
  chipsEl.innerHTML = CATEGORIES.map((c) => `<button class="cat-chip ${c.id === "all" ? "active" : ""}" data-cat="${c.id}">${c.titleBn}</button>`).join("");
  chipsEl.querySelectorAll(".cat-chip").forEach((b) => {
    b.addEventListener("click", () => {
      chipsEl.querySelectorAll(".cat-chip").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      selectedCategory = b.dataset.cat;
      renderBlogWall();
    });
  });

  document.getElementById("blogSearchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderBlogWall();
  });

  document.getElementById("btnRefreshPosts").addEventListener("click", fetchBlogPosts);
  document.getElementById("btnCloseReader").addEventListener("click", () => { document.getElementById("readerModal").hidden = true; });
  document.getElementById("btnDoneReader").addEventListener("click", () => { document.getElementById("readerModal").hidden = true; });
  document.getElementById("btnSharePost").addEventListener("click", () => {
    if (!currentReaderPost) return;
    shareUrl(currentReaderPost.title, `${currentReaderPost.title}\n\n${stripHtmlAndMd(currentReaderPost.bengaliText)}`, window.location.href);
  });

  const shareText = "🕌 নামাজের সময় (Namaz Time) — ৩৬৫ দিনের নামাজের সময়সূচী, কুরআন-হাদিস ব্লগ, কিবলা ও তসবিহ!\nওয়েবসাইট ও অ্যান্ড্রয়েড অ্যাপ:";
  document.getElementById("btnShareApp").addEventListener("click", () => shareUrl("Namaz Time", shareText, APP_DOWNLOAD_URL));
  document.getElementById("btnShareWeb").addEventListener("click", () => shareUrl("Namaz Time Web", shareText, window.location.href));

  // Theme modal
  const themeList = document.getElementById("themeListContainer");
  themeList.innerHTML = THEMES.map((t) => `
    <div class="theme-item" data-theme-id="${t.id}" style="background: linear-gradient(90deg, ${t.tableBg}, ${t.domeBottom}); color: ${t.textPrimary};">
      <span>${t.icon} <strong>${t.nameBn}</strong></span>
      <span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${t.primary};border:1px solid #fff;"></span>
    </div>
  `).join("");
  themeList.querySelectorAll(".theme-item").forEach((el) => {
    el.addEventListener("click", () => {
      manualThemeOverride = true;
      applyTheme(el.dataset.themeId);
      document.getElementById("themeModal").hidden = true;
    });
  });
  document.getElementById("btnThemeQuick").addEventListener("click", () => { document.getElementById("themeModal").hidden = false; });
  document.getElementById("btnCloseTheme").addEventListener("click", () => { document.getElementById("themeModal").hidden = true; });

  // Annual Calendar modal
  document.getElementById("btnAnnualCalendar").addEventListener("click", () => {
    document.getElementById("calendarModal").hidden = false;
  });
  document.getElementById("btnCloseCalendar").addEventListener("click", () => {
    document.getElementById("calendarModal").hidden = true;
  });

  // Load 365-day database.json from GitHub
  try {
    const dbRes = await fetch("database.json");
    const defaultDb = await dbRes.json();
    if (!window._cloudPrayerDbApplied) prayerDb = defaultDb;
    const calSel = document.getElementById("calMonthSelect");
    const curMonth = String(new Date().getMonth() + 1);
    calSel.innerHTML = Object.keys(prayerDb.months).sort((a, b) => Number(a) - Number(b)).map((m) =>
      `<option value="${m}" ${m === curMonth ? "selected" : ""}>${prayerDb.months[m].name}</option>`
    ).join("");
    calSel.addEventListener("change", (e) => renderAnnualCalendar(e.target.value));
    renderAnnualCalendar(curMonth);
    renderPosterTable();
  } catch (e) {
    console.error("Failed to load database.json", e);
  }

  updateDatesAndClock();
  setInterval(() => {
    updateDatesAndClock();
    renderPosterTable();
  }, 1000);

  await syncFromFirestore();
  await fetchBlogPosts();
  setInterval(syncFromFirestore, 3000);
}

boot();
