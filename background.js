chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "ff-root",
      title: 'Search with FolioFind: "%s"',
      contexts: ["selection"]
    });
    chrome.contextMenus.create({
      id: "ff-pdf",
      parentId: "ff-root",
      title: "Books & PDFs",
      contexts: ["selection"]
    });
    chrome.contextMenus.create({
      id: "ff-notes",
      parentId: "ff-root",
      title: "University Lecture Notes (.edu + PDF)",
      contexts: ["selection"]
    });
    chrome.contextMenus.create({
      id: "ff-office",
      parentId: "ff-root",
      title: "Word, Slides & Spreadsheets (DOCX / PPTX)",
      contexts: ["selection"]
    });
    chrome.contextMenus.create({
      id: "ff-academic",
      parentId: "ff-root",
      title: "Academic Papers (Scholar + OpenAlex)",
      contexts: ["selection"]
    });
    chrome.contextMenus.create({
      id: "ff-apk",
      parentId: "ff-root",
      title: "Verified APKs (APKMirror + F-Droid)",
      contexts: ["selection"]
    });
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  const q = (info.selectionText || "").trim();
  if (!q) return;
  const enc = encodeURIComponent(q);

  if (info.menuItemId === "ff-pdf") {
    chrome.tabs.create({ url: `https://www.google.com/search?q=${encodeURIComponent(`${q} (filetype:pdf OR filetype:epub)`)}` });
    chrome.tabs.create({ url: `https://archive.org/search?query=${enc}` });
  } else if (info.menuItemId === "ff-notes") {
    chrome.tabs.create({ url: `https://www.google.com/search?q=${encodeURIComponent(`${q} ("lecture notes" OR syllabus OR slides OR "ders notu") (site:.edu OR site:.edu.tr OR filetype:pdf)`)}` });
  } else if (info.menuItemId === "ff-office") {
    chrome.tabs.create({ url: `https://www.google.com/search?q=${encodeURIComponent(`${q} (filetype:docx OR filetype:doc OR filetype:pptx OR filetype:xlsx)`)}` });
  } else if (info.menuItemId === "ff-academic") {
    chrome.tabs.create({ url: `https://scholar.google.com/scholar?q=${enc}` });
    chrome.tabs.create({ url: `https://openalex.org/works?page=1&filter=default.search:${enc}` });
  } else if (info.menuItemId === "ff-apk") {
    chrome.tabs.create({ url: `https://www.apkmirror.com/?post_type=app_release&searchtype=apk&s=${enc}` });
    chrome.tabs.create({ url: `https://search.f-droid.org/?q=${enc}` });
  }
});
