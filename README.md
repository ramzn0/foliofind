# FolioFind — Universal Book, Paper & File Finder

**FolioFind** is a lightweight, Manifest V3 Chrome extension designed with an Apple-inspired light & anthracite interface. It combines **parallel live multi-API search** with **precision deep-web search engines** to help students, researchers, and everyday users discover open-access books, PDFs, university lecture notes, Office documents, scholarly papers, and verified open-source APKs.

![FolioFind UI Preview](assets/preview.png)

---

## Features

- **Parallel Live Multi-API Search** (results directly inside the popup):
  - **Internet Archive** — Millions of open books, PDFs, and digitized texts
  - **Open Library** — Book editions, metadata, and readable digital copies
  - **OpenAlex** — 250M+ scholarly works with direct Open Access PDF links
  - **GitHub** — Open-source study guides, book repositories, and APK releases
  - **F-Droid** — Verified, free, open-source Android APKs
- **Deep Web Search Engines Panel:**
  - Google Deep Docs, Yandex Document Index, Open Directories (`intitle:"index of"`), University Archives (`.edu` / `.ac.uk` / `.edu.tr`), Bing, DuckDuckGo, Google Scholar, CORE Open Access, SlideShare/Academia, and APKMirror.
  - One-click **Open Selected** batch scanning across checked engines.
- **Right-Click Context Menu:** Highlight any title or keyword on any webpage and search instantly with FolioFind.
- **Local Library & History:** Save discovered links and revisit recent searches via `chrome.storage.local`.
- **Zero Idle Footprint:** Pure vanilla HTML/CSS/JS with a Manifest V3 Service Worker.

---

## Installation (Chrome / Edge / Brave)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/ramzn0/foliofind.git
   ```
2. Open `chrome://extensions` in your browser.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the `foliofind` folder.
5. Pin **FolioFind** to your toolbar and start searching.

---

## Privacy & Safety

- FolioFind has **no analytics, no tracking, and no remote backend**.
- All searches are sent directly from your browser to the selected public APIs or search engines.
- APK searches prioritize verified repositories (**F-Droid**, **APKMirror**, **GitHub Releases**) to reduce malware risk.

## License

MIT License — see [LICENSE](LICENSE) for details.
