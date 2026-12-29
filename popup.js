const state = {
  category: "all",
  query: "",
  lang: "all",
  saved: [],
  history: []
};

const queryInput = document.getElementById("queryInput");
const langFilter = document.getElementById("langFilter");
const searchForm = document.getElementById("searchForm");
const liveResultsEl = document.getElementById("liveResults");
const liveCountEl = document.getElementById("liveCount");
const statusBarEl = document.getElementById("statusBar");
const enginesGridEl = document.getElementById("enginesGrid");
const savedListEl = document.getElementById("savedList");
const historyListEl = document.getElementById("historyList");

// ------------------------------------------------------------
// 1. Deep Multi-Engine Query Definitions
// ------------------------------------------------------------
function getEngines(rawQuery, category, lang) {
  const q = rawQuery.trim();
  const langHints = {
    en: " english",
    tr: " türkçe",
    de: " deutsch",
    fr: " français",
    es: " español"
  };
  const fullQ = (q + (langHints[lang] || "")).trim();
  const enc = encodeURIComponent(fullQ);
  const encRaw = encodeURIComponent(q);

  const extMap = {
    all: "(filetype:pdf OR filetype:docx OR filetype:pptx OR filetype:epub)",
    pdf: "(filetype:pdf OR filetype:epub OR filetype:djvu)",
    notes: '(filetype:pdf OR filetype:docx OR filetype:pptx) ("lecture notes" OR syllabus OR summary OR slides)',
    office: "(filetype:docx OR filetype:doc OR filetype:pptx OR filetype:xlsx)",
    academic: "(filetype:pdf) (paper OR thesis OR journal OR abstract)",
    apk: "apk download"
  };

  const ext = extMap[category] || extMap.all;

  const list = [
    {
      id: "google-deep",
      name: "Google Deep Docs",
      desc: "Multi-format precision operators",
      checked: true,
      cats: ["all", "pdf", "notes", "office", "academic"],
      url: `https://www.google.com/search?q=${encodeURIComponent(`${fullQ} ${ext}`)}`
    },
    {
      id: "yandex-deep",
      name: "Yandex Document Index",
      desc: "Broad index for hard-to-find PDFs",
      checked: true,
      cats: ["all", "pdf", "notes", "office", "academic"],
      url: `https://yandex.com/search/?text=${encodeURIComponent(`${fullQ} ${category === "office" ? "docx pptx" : "pdf"}`)}`
    },
    {
      id: "open-dir",
      name: "Open Directories",
      desc: 'Direct file servers (intitle:"index of")',
      checked: true,
      cats: ["all", "pdf", "notes", "office"],
      url: `https://www.google.com/search?q=${encodeURIComponent(`intitle:"index of" "${q}" (pdf|epub|docx|pptx|zip)`)}`
    },
    {
      id: "edu-global",
      name: "University Archives (.edu)",
      desc: "Academic syllabi & lecture PDFs",
      checked: category === "notes" || category === "academic" || category === "all",
      cats: ["all", "pdf", "notes", "office", "academic"],
      url: `https://www.google.com/search?q=${encodeURIComponent(`${q} (site:.edu OR site:.ac.uk OR site:.edu.tr) (filetype:pdf OR filetype:pptx)`)}`
    },
    {
      id: "archive-web",
      name: "Internet Archive",
      desc: "Millions of open books & texts",
      checked: category === "pdf" || category === "all",
      cats: ["all", "pdf", "notes", "academic"],
      url: `https://archive.org/search?query=${encRaw}`
    },
    {
      id: "bing-deep",
      name: "Bing File Search",
      desc: "Alternative document index",
      checked: false,
      cats: ["all", "pdf", "notes", "office"],
      url: `https://www.bing.com/search?q=${encodeURIComponent(`${fullQ} ${ext}`)}`
    },
    {
      id: "ddg-deep",
      name: "DuckDuckGo Docs",
      desc: "Unfiltered web document search",
      checked: false,
      cats: ["all", "pdf", "notes", "office"],
      url: `https://duckduckgo.com/?q=${encodeURIComponent(`${fullQ} ${ext}`)}`
    },
    {
      id: "scholar",
      name: "Google Scholar",
      desc: "Peer-reviewed papers & citations",
      checked: category === "academic" || category === "notes",
      cats: ["all", "pdf", "notes", "academic"],
      url: `https://scholar.google.com/scholar?q=${enc}`
    },
    {
      id: "core-ac",
      name: "CORE Open Access",
      desc: "Global open-access research PDFs",
      checked: category === "academic",
      cats: ["all", "academic"],
      url: `https://core.ac.uk/search?q=${encRaw}`
    },
    {
      id: "slides",
      name: "SlideShare & Academia",
      desc: "Presentations, notes & study guides",
      checked: category === "office" || category === "notes",
      cats: ["all", "notes", "office", "pdf"],
      url: `https://www.google.com/search?q=${encodeURIComponent(`${q} (site:slideshare.net OR site:academia.edu OR site:researchgate.net)`)}`
    },
    {
      id: "apkmirror",
      name: "APKMirror (Verified)",
      desc: "Signature-verified Android APKs",
      checked: category === "apk",
      cats: ["all", "apk"],
      url: `https://www.apkmirror.com/?post_type=app_release&searchtype=apk&s=${encRaw}`
    },
    {
      id: "fdroid",
      name: "F-Droid (Open Source)",
      desc: "Clean, free open-source APKs",
      checked: category === "apk",
      cats: ["all", "apk"],
      url: `https://search.f-droid.org/?q=${encRaw}`
    },
    {
      id: "github-rel",
      name: "GitHub Repositories",
      desc: "Open notes, books & APK releases",
      checked: category === "apk",
      cats: ["all", "notes", "apk", "pdf"],
      url: `https://github.com/search?q=${encodeURIComponent(category === "apk" ? `${q} android apk` : `${q} pdf OR notes`)}&type=repositories`
    }
  ];

  return list.filter((e) => e.cats.includes(category));
}

function renderEngines() {
  const q = queryInput.value.trim() || "Constitutional Law";
  const engines = getEngines(q, state.category, state.lang);
  enginesGridEl.innerHTML = "";

  engines.forEach((eng) => {
    const card = document.createElement("div");
    card.className = "engine-card";
    card.innerHTML = `
      <label class="engine-left">
        <input type="checkbox" class="engine-chk" data-url="${eng.url}" ${eng.checked ? "checked" : ""} />
        <div>
          <div class="engine-name">${escapeHtml(eng.name)}</div>
          <div class="engine-desc">${escapeHtml(eng.desc)}</div>
        </div>
      </label>
      <a class="btn-sm" href="${eng.url}" target="_blank" rel="noopener">Open</a>
    `;
    enginesGridEl.appendChild(card);
  });
}

// ------------------------------------------------------------
// 2. Live Parallel Multi-API Fetchers
// ------------------------------------------------------------
async function fetchInternetArchive(q) {
  const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(`(${q}) AND mediatype:(texts)`)}&fl[]=identifier,title,creator,year,downloads&sort[]=downloads+desc&rows=8&page=1&output=json`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.response?.docs || []).map((d) => ({
    source: "Internet Archive",
    badgeClass: "",
    title: d.title || d.identifier,
    meta: [d.creator, d.year, d.downloads ? `${Number(d.downloads).toLocaleString("en-US")} downloads` : ""].filter(Boolean).join(" · "),
    url: `https://archive.org/details/${encodeURIComponent(d.identifier)}`,
    directUrl: `https://archive.org/download/${encodeURIComponent(d.identifier)}`,
    directLabel: "Files (PDF/EPUB)"
  }));
}

async function fetchOpenLibrary(q) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=6`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.docs || []).map((d) => {
    const ia = Array.isArray(d.ia) && d.ia.length ? d.ia[0] : null;
    return {
      source: "Open Library",
      badgeClass: "",
      title: d.title || "Untitled Book",
      meta: [(d.author_name || []).slice(0, 2).join(", "), d.first_publish_year].filter(Boolean).join(" · "),
      url: `https://openlibrary.org${d.key}`,
      directUrl: ia ? `https://archive.org/details/${encodeURIComponent(ia)}` : null,
      directLabel: "Read Online"
    };
  });
}

async function fetchOpenAlex(q) {
  const url = `https://api.openalex.org/works?search=${encodeURIComponent(q)}&per-page=8&sort=relevance_score:desc`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.results || []).map((w) => {
    const pdfUrl = w?.best_oa_location?.pdf_url || w?.primary_location?.pdf_url || w?.open_access?.oa_url || null;
    const landing = w?.primary_location?.landing_page_url || w?.doi || w?.id;
    const authors = (w.authorships || []).slice(0, 2).map((a) => a?.author?.display_name).filter(Boolean).join(", ");
    return {
      source: pdfUrl ? "OpenAlex · PDF" : "OpenAlex",
      badgeClass: pdfUrl ? "b-pdf" : "",
      title: w.display_name || "Scholarly Work",
      meta: [authors, w.publication_year, w.cited_by_count ? `${w.cited_by_count} citations` : ""].filter(Boolean).join(" · "),
      url: landing,
      directUrl: pdfUrl,
      directLabel: "Direct PDF"
    };
  });
}

async function fetchGitHub(q, isApk) {
  const searchTerm = isApk ? `${q} android apk` : `${q} (pdf OR notes OR book OR guide)`;
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(searchTerm)}&sort=stars&order=desc&per_page=6`;
  const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.items || []).map((r) => ({
    source: isApk ? "GitHub · APK" : "GitHub",
    badgeClass: "b-accent",
    title: r.full_name + (r.description ? ` — ${r.description.slice(0, 72)}` : ""),
    meta: [`${r.stargazers_count.toLocaleString("en-US")} stars`, r.language || "Repository"].filter(Boolean).join(" · "),
    url: r.html_url,
    directUrl: `${r.html_url}/releases`,
    directLabel: isApk ? "Releases (APK)" : "Releases"
  }));
}

async function fetchFDroid(q) {
  const url = `https://search.f-droid.org/api/search_apps?q=${encodeURIComponent(q)}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.apps || []).slice(0, 8).map((a) => ({
    source: "F-Droid · APK",
    badgeClass: "b-pdf",
    title: a.name || "Android App",
    meta: a.summary || "Verified open-source Android app",
    url: a.url,
    directUrl: a.url,
    directLabel: "APK Page"
  }));
}

async function runComprehensiveSearch(q) {
  const cleanQ = q.trim();
  if (!cleanQ) return;

  state.query = cleanQ;
  saveToHistory(cleanQ);
  renderEngines();

  statusBarEl.classList.remove("hidden");
  statusBarEl.innerHTML = `<span>Scanning open archives for <strong>"${escapeHtml(cleanQ)}"</strong>...</span>`;
  liveResultsEl.innerHTML = "";
  liveCountEl.textContent = "…";

  const tasks = [];
  if (state.category === "apk") {
    tasks.push(fetchFDroid(cleanQ), fetchGitHub(cleanQ, true));
  } else if (state.category === "academic") {
    tasks.push(fetchOpenAlex(cleanQ), fetchInternetArchive(cleanQ), fetchOpenLibrary(cleanQ));
  } else if (state.category === "notes" || state.category === "office") {
    tasks.push(fetchOpenAlex(cleanQ), fetchInternetArchive(cleanQ), fetchGitHub(cleanQ, false));
  } else if (state.category === "pdf") {
    tasks.push(fetchInternetArchive(cleanQ), fetchOpenLibrary(cleanQ), fetchOpenAlex(cleanQ));
  } else {
    tasks.push(
      fetchInternetArchive(cleanQ),
      fetchOpenAlex(cleanQ),
      fetchOpenLibrary(cleanQ),
      fetchGitHub(cleanQ, false)
    );
  }

  const settled = await Promise.allSettled(tasks);
  const allItems = [];
  settled.forEach((s) => {
    if (s.status === "fulfilled" && Array.isArray(s.value)) {
      allItems.push(...s.value);
    }
  });

  liveCountEl.textContent = String(allItems.length);
  statusBarEl.innerHTML = `
    <span><strong>${allItems.length}</strong> live results found</span>
    <button type="button" id="jumpEnginesBtn" class="btn-sm primary">Deep Web Engines</button>
  `;
  document.getElementById("jumpEnginesBtn")?.addEventListener("click", () => switchTab("engines"));

  if (!allItems.length) {
    liveResultsEl.innerHTML = `
      <div class="empty-state">
        <h2>No direct open-API matches</h2>
        <p>Switch to <strong>Deep Web Engines</strong> to scan Google, Yandex, Open Directories, and university archives in one click.</p>
      </div>
    `;
    return;
  }

  allItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "result-card";
    const isSaved = state.saved.some((s) => s.url === item.url);
    card.innerHTML = `
      <div class="card-top">
        <a class="card-title" href="${item.url}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
        <span class="badge ${item.badgeClass}">${escapeHtml(item.source)}</span>
      </div>
      ${item.meta ? `<div class="card-meta">${escapeHtml(item.meta)}</div>` : ""}
      <div class="card-actions">
        <a class="btn-sm" href="${item.url}" target="_blank" rel="noopener">Open Source</a>
        ${item.directUrl ? `<a class="btn-sm primary" href="${item.directUrl}" target="_blank" rel="noopener">${escapeHtml(item.directLabel)}</a>` : ""}
        <button type="button" class="btn-sm save-btn">${isSaved ? "Saved" : "Save"}</button>
      </div>
    `;

    card.querySelector(".save-btn").addEventListener("click", (e) => {
      toggleSave(item);
      e.target.textContent = state.saved.some((s) => s.url === item.url) ? "Saved" : "Save";
    });

    liveResultsEl.appendChild(card);
  });
}

// ------------------------------------------------------------
// 3. Storage (Saved Library & History)
// ------------------------------------------------------------
function loadStorage() {
  chrome.storage.local.get(["saved", "history"], (res) => {
    state.saved = Array.isArray(res.saved) ? res.saved : [];
    state.history = Array.isArray(res.history) ? res.history : [];
    renderSavedAndHistory();
  });
}

function saveToHistory(q) {
  state.history = [q, ...state.history.filter((x) => x !== q)].slice(0, 12);
  chrome.storage.local.set({ history: state.history });
  renderSavedAndHistory();
}

function toggleSave(item) {
  const exists = state.saved.some((s) => s.url === item.url);
  if (exists) {
    state.saved = state.saved.filter((s) => s.url !== item.url);
  } else {
    state.saved = [{ title: item.title, url: item.directUrl || item.url, source: item.source }, ...state.saved].slice(0, 30);
  }
  chrome.storage.local.set({ saved: state.saved });
  renderSavedAndHistory();
}

function renderSavedAndHistory() {
  if (!state.saved.length) {
    savedListEl.innerHTML = `<span class="muted">No saved items yet.</span>`;
  } else {
    savedListEl.innerHTML = "";
    state.saved.forEach((s) => {
      const row = document.createElement("div");
      row.className = "mini-item";
      row.innerHTML = `
        <a href="${s.url}" target="_blank" rel="noopener" title="${escapeHtml(s.title)}">${escapeHtml(s.title)}</a>
        <span class="muted">${escapeHtml(s.source || "")}</span>
      `;
      savedListEl.appendChild(row);
    });
  }

  if (!state.history.length) {
    historyListEl.innerHTML = `<span class="muted">No recent searches.</span>`;
  } else {
    historyListEl.innerHTML = "";
    state.history.forEach((h) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = h;
      chip.addEventListener("click", () => {
        queryInput.value = h;
        switchTab("live");
        runComprehensiveSearch(h);
      });
      historyListEl.appendChild(chip);
    });
  }
}

// ------------------------------------------------------------
// 4. UI Events
// ------------------------------------------------------------
function switchTab(tabName) {
  document.querySelectorAll(".seg-btn").forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
}

document.querySelectorAll(".seg-btn").forEach((t) => {
  t.addEventListener("click", () => switchTab(t.dataset.tab));
});

document.querySelectorAll(".pill").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    state.category = p.dataset.cat;
    renderEngines();
    if (queryInput.value.trim()) {
      runComprehensiveSearch(queryInput.value.trim());
    }
  });
});

langFilter.addEventListener("change", () => {
  state.lang = langFilter.value;
  renderEngines();
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = queryInput.value.trim();
  if (!q) return;
  switchTab("live");
  runComprehensiveSearch(q);
});

document.getElementById("openAllEnginesBtn").addEventListener("click", () => {
  const q = queryInput.value.trim();
  if (!q) {
    queryInput.focus();
    return;
  }
  renderEngines();
  const checked = Array.from(document.querySelectorAll(".engine-chk:checked"));
  checked.slice(0, 8).forEach((chk) => {
    chrome.tabs.create({ url: chk.dataset.url, active: false });
  });
});

document.getElementById("clearSavedBtn").addEventListener("click", () => {
  state.saved = [];
  chrome.storage.local.set({ saved: [] });
  renderSavedAndHistory();
});

document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  state.history = [];
  chrome.storage.local.set({ history: [] });
  renderSavedAndHistory();
});

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

loadStorage();
renderEngines();
