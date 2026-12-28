(function () {
  const STORY = { width: 1080, height: 1920 };

  function vy(px) {
    return Math.round((px * STORY.height) / 1920);
  }

  function isPost() {
    return false;
  }

  const THEMES = {
    parchment: { bg: "#f3e6d4", ink: "#2b1c16", muted: "#7a5c4d", accent: "#8f2d2a" },
    midnight: { bg: "#151a24", ink: "#f4efe6", muted: "#b7c0ce", accent: "#d4b483" },
    sage: { bg: "#dce6d8", ink: "#1e2a22", muted: "#4f6556", accent: "#3f5c4b" },
    blush: { bg: "#f4ddd6", ink: "#3a1f24", muted: "#8a5b63", accent: "#9c3d4a" },
  };

  const els = {
    dropzone: document.getElementById("dropzone"),
    file: document.getElementById("file-input"),
    chooseFile: document.getElementById("choose-file-label"),
    sample: document.getElementById("sample-btn"),
    status: document.getElementById("status"),
    filename: document.getElementById("filename"),
    workspace: document.getElementById("workspace"),
    year: document.getElementById("year-filter"),
    month: document.getElementById("month-filter"),
    readStatus: document.getElementById("status-filter"),
    sort: document.getElementById("sort-filter"),
    perPage: document.getElementById("per-page"),
    includeStats: document.getElementById("include-stats"),
    grid: document.getElementById("book-grid"),
    counts: document.getElementById("counts"),
    selectVisible: document.getElementById("select-visible"),
    clear: document.getElementById("clear-selection"),
    title: document.getElementById("story-title"),
    readingGoal: document.getElementById("reading-goal"),
    fontFamily: document.getElementById("font-family"),
    textSize: document.getElementById("text-size"),
    textColor: document.getElementById("text-color"),
    solidColor: document.getElementById("solid-color"),
    bgColorLabel: document.getElementById("bg-color-label"),
    accentColor: document.getElementById("accent-color"),
    bgOpacity: document.getElementById("bg-opacity"),
    bgBlur: document.getElementById("bg-blur"),
    bgBlurLabel: document.getElementById("bg-blur-label"),
    bgPicks: document.getElementById("bg-picks"),
    bgUpload: document.getElementById("bg-upload"),
    bgCredit: document.getElementById("bg-credit"),
    downloadVideo: document.getElementById("download-video-btn"),
    strip: document.getElementById("story-strip"),
    stage: document.getElementById("story-stage"),
    viewer: document.getElementById("story-viewer"),
    storyLoading: document.getElementById("story-loading"),
    viewport: document.getElementById("story-viewport"),
    prevStory: document.getElementById("prev-story"),
    nextStory: document.getElementById("next-story"),
    slideSummary: document.getElementById("slide-summary"),
    slideCaption: document.getElementById("slide-caption"),
  };

  const state = {
    books: [],
    selectedIds: [],
    slideIndex: 0,
    bgPhoto: null,
    bgImage: null,
    customBgUrl: null,
    customBgPhoto: null,
    source: "storygraph",
  };

  // Free results for the Unsplash search "cozy landscape". Unsplash+ photos are left out.
  const UNSPLASH_PHOTOS = [
    { id: "solid", label: "Solid", url: "", credit: "Solid color (no photo)." },
    {
      id: "zyslr75hc6A",
      url: "https://images.unsplash.com/photo-1604715686140-d5bef96c8b9d?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Pat Whelen on Unsplash",
      creditUrl: "https://unsplash.com/photos/green-grass-field-near-lake-under-white-sky-during-daytime-zyslr75hc6A",
    },
    {
      id: "LAQ9iATQTss",
      url: "https://images.unsplash.com/photo-1639257985296-fe80bc0de1f8?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Michal Janek on Unsplash",
      creditUrl: "https://unsplash.com/photos/a-cabin-in-the-woods-at-night-with-the-stars-in-the-sky-LAQ9iATQTss",
    },
    {
      id: "fgM8FqZfkMw",
      url: "https://images.unsplash.com/photo-1639405791326-b1168dd7ad71?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Dan Cutler on Unsplash",
      creditUrl: "https://unsplash.com/photos/a-house-in-the-middle-of-a-forest-next-to-a-river-fgM8FqZfkMw",
    },
    {
      id: "YU0N3TWecOo",
      url: "https://images.unsplash.com/photo-1665074625555-08aaba10a180?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Roxana Zerni on Unsplash",
      creditUrl: "https://unsplash.com/photos/a-landscape-with-trees-and-hills-YU0N3TWecOo",
    },
    {
      id: "8CbasEoII98",
      url: "https://images.unsplash.com/photo-1665019648420-46f8eae3a240?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Roxana Zerni on Unsplash",
      creditUrl: "https://unsplash.com/photos/a-house-with-a-boat-in-the-water-8CbasEoII98",
    },
    {
      id: "Pd-otMv5Trc",
      url: "https://images.unsplash.com/photo-1688673678101-15195a13a44a?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Daniel J. Schwarz on Unsplash",
      creditUrl: "https://unsplash.com/photos/a-house-in-the-middle-of-a-field-with-mountains-in-the-background-Pd-otMv5Trc",
    },
    {
      id: "OjZQpt3aQ-Y",
      url: "https://images.unsplash.com/photo-1794943400357-a389227706c4?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Preet Patel on Unsplash",
      creditUrl: "https://unsplash.com/photos/small-house-nestled-in-green-hills-OjZQpt3aQ-Y",
    },
    {
      id: "OEquo0fsV4E",
      url: "https://images.unsplash.com/photo-1604261288039-9dafd14e21c7?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Tolga Ahmetler on Unsplash",
      creditUrl: "https://unsplash.com/photos/white-and-red-house-on-top-of-mountain-OEquo0fsV4E",
    },
    {
      id: "BhV0OyPkdoE",
      url: "https://images.unsplash.com/photo-1788740877623-3dd7738bf287?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by rainathan on Unsplash",
      creditUrl: "https://unsplash.com/photos/house-with-large-windows-in-field-BhV0OyPkdoE",
    },
    {
      id: "RhfikKdacBg",
      url: "https://images.unsplash.com/photo-1770306938708-80070c245161?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Taylor Friehl on Unsplash",
      creditUrl: "https://unsplash.com/photos/view-of-a-snowy-field-through-large-windows-RhfikKdacBg",
    },
  ];
  const coverCache = new Map();
  const COVER_CACHE_VER = "v16";
  const COVER_STORE = "sg-cover-cache-" + COVER_CACHE_VER;
  let skipGoogle = false;

  try {
    const saved = JSON.parse(localStorage.getItem(COVER_STORE) || "{}");
    Object.keys(saved).forEach(function (key) {
      coverCache.set(key, saved[key]);
    });
  } catch (error) {}

  function persistCoverCache() {
    try {
      const dump = {};
      coverCache.forEach(function (value, key) {
        dump[key] = value;
      });
      localStorage.setItem(COVER_STORE, JSON.stringify(dump));
    } catch (error) {}
  }

  els.file.addEventListener("change", () => {
    const file = els.file.files && els.file.files[0];
    if (file) readFile(file);
  });
  els.sample.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    fetch("sample.csv")
      .then(function (response) {
        return response.text();
      })
      .then(function (text) {
        loadCsv(text, "sample library");
      })
      .catch(function (error) {
        setStatus("Could not load the sample file: " + error.message);
      });
  });
  els.dropzone.addEventListener("click", function (event) {
    if (event.target.closest("label, button, a")) return;
    if (els.dropzone.classList.contains("is-loaded")) return;
    els.file.click();
  });
  ["dragenter", "dragover"].forEach(function (name) {
    els.dropzone.addEventListener(name, function (event) {
      event.preventDefault();
      els.dropzone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach(function (name) {
    els.dropzone.addEventListener(name, function (event) {
      event.preventDefault();
      els.dropzone.classList.remove("dragover");
    });
  });
  els.dropzone.addEventListener("drop", function (event) {
    const file = event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) readFile(file);
  });
  [els.year, els.month, els.readStatus].forEach(function (el) {
    el.addEventListener("change", function () {
      maybeAutotitle();
      addVisible();
      loadCovers(visibleBooks(), true);
    });
  });
  els.sort.addEventListener("change", function () {
    reorderSelection();
    renderLibrary();
    presentStory();
  });
  els.perPage.addEventListener("change", renderStory);
  els.includeStats.addEventListener("change", renderStory);
  const rerenderSoon = debounce(renderStory, 80);
  if (els.textColor) {
    els.textColor.addEventListener("input", function () {
      els.textColor.dataset.touched = "1";
      rerenderSoon();
    });
  }
  if (els.solidColor) {
    els.solidColor.addEventListener("input", function () {
      syncSolidSwatch();
      rerenderSoon();
    });
  }
  if (els.accentColor) {
    els.accentColor.addEventListener("input", function () {
      els.accentColor.dataset.touched = "1";
      rerenderSoon();
    });
  }
  if (els.bgOpacity) {
    els.bgOpacity.addEventListener("input", rerenderSoon);
  }
  if (els.bgBlur) {
    els.bgBlur.addEventListener("change", renderStory);
  }
  [els.fontFamily, els.textSize].forEach(function (el) {
    el.addEventListener("change", renderStory);
  });
  els.title.addEventListener("input", debounce(renderStory, 250));
  els.title.addEventListener("focus", function () {
    els.title.dataset.touched = "1";
  });
  if (els.readingGoal) {
    try {
      const savedGoal = localStorage.getItem("shelfreview-reading-goal");
      if (savedGoal && /^\d+$/.test(savedGoal)) els.readingGoal.value = savedGoal;
    } catch (error) {}
    els.readingGoal.addEventListener("input", function () {
      const goal = readingGoal();
      try {
        if (goal) localStorage.setItem("shelfreview-reading-goal", String(goal));
        else localStorage.removeItem("shelfreview-reading-goal");
      } catch (error) {}
      rerenderSoon();
    });
  }
  els.selectVisible.addEventListener("click", addVisible);
  els.clear.addEventListener("click", function () {
    state.selectedIds = [];
    renderLibrary();
    renderStory();
  });
  if (els.downloadVideo) els.downloadVideo.addEventListener("click", downloadVideo);
  els.prevStory.addEventListener("click", function () {
    showSlide(state.slideIndex - 1);
  });
  els.nextStory.addEventListener("click", function () {
    showSlide(state.slideIndex + 1);
  });
  bindSwipe(els.viewport);
  window.addEventListener("resize", function () {
    showSlide(state.slideIndex, true);
  });
  document.addEventListener("keydown", function (event) {
    if (videoRecording) return;
    if (!els.workspace || els.workspace.hidden) return;
    if (event.key === "ArrowLeft") showSlide(state.slideIndex - 1);
    if (event.key === "ArrowRight") showSlide(state.slideIndex + 1);
  });

  initBgPicks();
  if (els.file.files && els.file.files[0]) readFile(els.file.files[0]);

  function showLoadedImport() {
    els.filename.hidden = true;
    els.dropzone.classList.add("is-loaded");
    if (els.chooseFile) els.chooseFile.textContent = "Change file";
  }

  function readFile(file) {
    els.filename.hidden = false;
    els.filename.textContent = "Selected: " + file.name;
    setStatus("Reading " + file.name + "…");
    const reader = new FileReader();
    reader.onload = function () {
      loadCsv(String(reader.result), file.name);
    };
    reader.onerror = function () {
      setStatus("Could not read that file.");
    };
    reader.readAsText(file);
  }

  function loadCsv(text, label) {
    try {
      state.books = parseCsv(text);
      state.selectedIds = [];
      state.slideIndex = 0;
      if (!state.books.length) throw new Error("No books found in that file.");
      coverWork.queue = [];
      coverWork.cursor = 0;
      fillYearFilter();
      maybeAutotitle();
      els.workspace.hidden = false;
      addVisible();
      const sourceLabel = state.source === "goodreads" ? "Goodreads" : "StoryGraph";
      showLoadedImport();
      setStatus("Loaded " + state.books.length + " books from " + sourceLabel + " (" + label + "). Covers fill in across as many stories as needed.");
      loadCovers(state.books);
    } catch (error) {
      setStatus(error.message);
    }
  }

  function parseCsv(text) {
    const rows = splitCsv(text.replace(/^\uFEFF/, ""));
    if (!rows.length) return [];
    const header = rows[0].map(function (cell) {
      return cell.replace(/^\uFEFF/, "").trim();
    });
    const source = detectSource(header);
    state.source = source;
    if (source === "unknown") {
      throw new Error(
        "This CSV does not look like a StoryGraph or Goodreads export. First row: " + header.slice(0, 8).join(", ")
      );
    }
    if (source === "goodreads") return parseGoodreads(rows, header);
    return parseStoryGraph(rows, header);
  }

  function detectSource(header) {
    const names = header.map(function (h) {
      return h.toLowerCase();
    });
    if (names.indexOf("exclusive shelf") !== -1 || names.indexOf("book id") !== -1) return "goodreads";
    if (names.indexOf("isbn/uid") !== -1 || names.indexOf("read status") !== -1) return "storygraph";
    if (names.indexOf("authors") !== -1) return "storygraph";
    if (names.indexOf("author") !== -1 && names.indexOf("isbn13") !== -1) return "goodreads";
    return "unknown";
  }

  function emptyBook(i, title) {
    return {
      id: i + "-" + title,
      title: title,
      authors: "",
      isbn: "",
      asin: "",
      status: "",
      lastRead: null,
      dateAdded: null,
      year: null,
      month: null,
      rating: "",
      ratingValue: null,
      moods: [],
      pace: "",
      format: "",
      tags: [],
      pages: null,
      daysToFinish: null,
      pubYear: null,
      genres: [],
      coverUrl: null,
      metaLoaded: false,
    };
  }

  function parseStoryGraph(rows, header) {
    const titleI = findCol(header, "title");
    const authorsI = findCol(header, "authors", "author");
    const isbnI = findCol(header, "isbn/uid", "isbn");
    const statusI = findCol(header, "read status", "status");
    const lastI = findCol(header, "last date read");
    const datesI = findCol(header, "dates read");
    const addedI = findCol(header, "date added");
    const ratingI = findCol(header, "star rating", "rating");
    const moodsI = findCol(header, "moods");
    const genresI = findCol(header, "genres", "genre");
    const paceI = findCol(header, "pace");
    const formatI = findCol(header, "format");
    const tagsI = findCol(header, "tags");
    const pagesI = findCol(header, "pages", "number of pages");

    return rows
      .slice(1)
      .filter(function (row) {
        return row.some(function (cell) {
          return String(cell).trim();
        });
      })
      .map(function (row, i) {
        const title = get(row, titleI);
        const finished = parseFinishedDate(get(row, lastI), get(row, datesI));
        const added = parseLooseDate(get(row, addedI));
        const ratingText = get(row, ratingI);
        const rating = parseFloat(ratingText);
        const book = emptyBook(i, title);
        book.authors = get(row, authorsI);
        const uid = get(row, isbnI);
        book.isbn = normalizeIsbn(uid);
        book.asin = normalizeAsin(uid);
        book.status = normalizeStatus(get(row, statusI));
        book.lastRead = finished;
        book.dateAdded = added;
        book.year = finished ? finished.getFullYear() : null;
        book.month = finished ? finished.getMonth() + 1 : null;
        book.rating = ratingText;
        book.ratingValue = isNaN(rating) || rating === 0 ? null : rating;
        book.moods = splitList(get(row, moodsI));
        book.genres = splitList(get(row, genresI));
        book.pace = get(row, paceI);
        book.format = get(row, formatI);
        book.tags = splitList(get(row, tagsI));
        const pages = parseInt(get(row, pagesI), 10);
        book.pages = isNaN(pages) || pages <= 0 ? null : pages;
        book.daysToFinish = readDays(get(row, datesI));
        return book;
      })
      .filter(function (book) {
        return book.title;
      });
  }

  function parseGoodreads(rows, header) {
    const titleI = findCol(header, "title");
    const authorI = findCol(header, "author");
    const extraI = findCol(header, "additional authors");
    const isbn13I = findCol(header, "isbn13");
    const isbnI = findCol(header, "isbn");
    const ratingI = findCol(header, "my rating");
    const pagesI = findCol(header, "number of pages");
    const bindingI = findCol(header, "binding");
    const dateReadI = findCol(header, "date read");
    const addedI = findCol(header, "date added");
    const shelfI = findCol(header, "exclusive shelf");
    const shelvesI = findCol(header, "bookshelves");
    const origYearI = findCol(header, "original publication year");
    const yearPubI = findCol(header, "year published");

    return rows
      .slice(1)
      .filter(function (row) {
        return row.some(function (cell) {
          return String(cell).trim();
        });
      })
      .map(function (row, i) {
        const title = get(row, titleI);
        const author = get(row, authorI);
        const extra = get(row, extraI);
        const finished = parseLooseDate(get(row, dateReadI));
        const added = parseLooseDate(get(row, addedI));
        const ratingText = get(row, ratingI);
        const rating = parseFloat(ratingText);
        const pages = parseInt(get(row, pagesI), 10);
        const orig = parseInt(get(row, origYearI), 10);
        const pub = parseInt(get(row, yearPubI), 10);
        const shelves = splitList(get(row, shelvesI)).filter(function (shelf) {
          return !/^(read|to-read|currently-reading|currently reading)$/i.test(shelf);
        });
        const book = emptyBook(i, title);
        book.authors = extra ? author + ", " + extra : author;
        const isbn13 = cleanGoodreadsIsbn(get(row, isbn13I));
        const isbn10 = cleanGoodreadsIsbn(get(row, isbnI));
        book.isbn = normalizeIsbn(isbn13) || normalizeIsbn(isbn10);
        book.asin = normalizeAsin(isbn13) || normalizeAsin(isbn10);
        book.status = normalizeStatus(get(row, shelfI) || "read");
        book.lastRead = finished;
        book.dateAdded = added;
        book.year = finished ? finished.getFullYear() : null;
        book.month = finished ? finished.getMonth() + 1 : null;
        book.rating = ratingText;
        book.ratingValue = isNaN(rating) || rating === 0 ? null : rating;
        book.format = get(row, bindingI);
        book.tags = shelves;
        book.pages = isNaN(pages) || pages <= 0 ? null : pages;
        book.pubYear = !isNaN(orig) && orig > 0 ? orig : !isNaN(pub) && pub > 0 ? pub : null;
        return book;
      })
      .filter(function (book) {
        return book.title;
      });
  }

  function cleanGoodreadsIsbn(value) {
    return String(value || "")
      .replace(/^="/, "")
      .replace(/"$/, "")
      .replace(/="/g, "")
      .replace(/"/g, "")
      .trim();
  }

  function splitList(value) {
    return String(value || "")
      .split(",")
      .map(function (part) {
        return part.trim();
      })
      .filter(Boolean);
  }

  function findCol(header) {
    const names = Array.prototype.slice.call(arguments, 1).filter(Boolean);
    const normalized = header.map(function (h) {
      return h.toLowerCase();
    });
    for (let n = 0; n < names.length; n += 1) {
      const exact = normalized.indexOf(names[n]);
      if (exact !== -1) return exact;
    }
    for (let n = 0; n < names.length; n += 1) {
      const fuzzy = normalized.findIndex(function (h) {
        return h.indexOf(names[n]) !== -1;
      });
      if (fuzzy !== -1) return fuzzy;
    }
    return -1;
  }

  function get(row, index) {
    if (index < 0) return "";
    return unescapeHtml(String(row[index] || "").trim());
  }

  function unescapeHtml(value) {
    return value
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
  }

  function normalizeStatus(status) {
    const value = status.toLowerCase().replace(/_/g, "-").trim();
    if (value === "currently-reading") return "currently reading";
    if (value === "to read") return "to-read";
    if (value === "dnf") return "did-not-finish";
    return value;
  }

  function normalizeIsbn(value) {
    const compact = String(value || "").replace(/[^0-9Xx]/g, "").toUpperCase();
    if (/^97[89]\d{10}$/.test(compact)) return compact;
    if (compact.length > 13) {
      const last13 = compact.slice(-13);
      if (/^97[89]\d{10}$/.test(last13)) return last13;
    }
    if (/^\d{9}[\dX]$/.test(compact)) return compact;
    return "";
  }

  function normalizeAsin(value) {
    const raw = String(value || "").trim().toUpperCase();
    if (/^B0[A-Z0-9]{8}$/.test(raw)) return raw;
    return "";
  }

  function parseFinishedDate(lastRead, datesRead) {
    const fromLast = parseLooseDate(lastRead);
    if (fromLast) return fromLast;
    const ranges = String(datesRead || "")
      .split(",")
      .map(function (part) {
        return part.trim();
      })
      .filter(Boolean);
    const newest = ranges[0] || "";
    const end = newest.indexOf("-") !== -1 ? newest.split("-").pop() : newest;
    return parseLooseDate(end);
  }

  function parseLooseDate(value) {
    const text = String(value || "").trim();
    if (!text) return null;
    const iso = text.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    const dayFirst = text.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dayFirst) return new Date(Number(dayFirst[3]), Number(dayFirst[2]) - 1, Number(dayFirst[1]));
    return null;
  }

  function readDays(datesRead) {
    const parts = String(datesRead || "").split(",");
    for (let i = 0; i < parts.length; i += 1) {
      const days = spanDays(parts[i]);
      if (days != null) return days;
    }
    return null;
  }

  function spanDays(part) {
    const text = String(part || "").trim();
    if (!text) return null;
    const slash = text.match(/(\d{4}\/\d{1,2}\/\d{1,2})\s*-\s*(\d{4}\/\d{1,2}\/\d{1,2})/);
    const iso = text.match(/(\d{4}-\d{1,2}-\d{1,2})\s*-\s*(\d{4}-\d{1,2}-\d{1,2})/);
    const match = slash || iso;
    if (!match) return null;
    const start = parseLooseDate(match[1]);
    const end = parseLooseDate(match[2]);
    if (!start || !end) return null;
    const days = Math.round((end.getTime() - start.getTime()) / 86400000);
    if (days < 0) return null;
    return days < 1 ? 1 : days;
  }

  function splitCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i += 1) {
      const char = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (char === '"' && next === '"') {
          cell += '"';
          i += 1;
        } else if (char === '"') {
          inQuotes = false;
        } else {
          cell += char;
        }
        continue;
      }
      if (char === '"') inQuotes = true;
      else if (char === ",") {
        row.push(cell);
        cell = "";
      } else if (char === "\n") {
        row.push(cell.replace(/\r$/, ""));
        rows.push(row);
        row = [];
        cell = "";
      } else cell += char;
    }
    if (cell.length || row.length) {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
    }
    return rows;
  }

  function fillYearFilter() {
    const years = [];
    state.books.forEach(function (book) {
      if (book.year && years.indexOf(book.year) === -1) years.push(book.year);
    });
    years.sort(function (a, b) {
      return b - a;
    });
    els.year.innerHTML =
      '<option value="">All years</option>' +
      years
        .map(function (year) {
          return '<option value="' + year + '">' + year + "</option>";
        })
        .join("");
    els.year.value = years[0] ? String(years[0]) : "";
  }

  function visibleBooks() {
    const year = els.year.value;
    const month = els.month.value;
    const status = els.readStatus.value;
    const filtered = state.books.filter(function (book) {
      if (year && String(book.year) !== year) return false;
      if (month && String(book.month) !== month) return false;
      if (status !== "all" && book.status !== status) return false;
      return true;
    });
    return sortBooks(filtered);
  }

  function sortBooks(books) {
    const mode = els.sort ? els.sort.value : "date-desc";
    const copy = books.slice();
    copy.sort(function (a, b) {
      if (mode === "title") return a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
      if (mode === "author") return authorSortKey(a.authors).localeCompare(authorSortKey(b.authors), undefined, { sensitivity: "base" });
      if (mode === "rating-desc") return (b.ratingValue || -1) - (a.ratingValue || -1);
      if (mode === "rating-asc") return (a.ratingValue == null ? 99 : a.ratingValue) - (b.ratingValue == null ? 99 : b.ratingValue);
      if (mode === "added-desc") return (b.dateAdded ? b.dateAdded.getTime() : 0) - (a.dateAdded ? a.dateAdded.getTime() : 0);
      if (mode === "date-asc") return (a.lastRead ? a.lastRead.getTime() : 0) - (b.lastRead ? b.lastRead.getTime() : 0);
      return (b.lastRead ? b.lastRead.getTime() : 0) - (a.lastRead ? a.lastRead.getTime() : 0);
    });
    return copy;
  }

  function authorSortKey(authors) {
    const first = String(authors || "").split(",")[0].trim();
    const parts = first.split(/\s+/);
    const last = parts.length ? parts[parts.length - 1] : first;
    return (last + " " + first).toLowerCase();
  }

  function reorderSelection() {
    const visible = visibleBooks();
    const selected = {};
    state.selectedIds.forEach(function (id) {
      selected[id] = true;
    });
    const ordered = [];
    visible.forEach(function (book) {
      if (selected[book.id]) ordered.push(book.id);
    });
    state.selectedIds.forEach(function (id) {
      if (ordered.indexOf(id) === -1) ordered.push(id);
    });
    state.selectedIds = ordered;
  }

  function selectedBooks() {
    const byId = {};
    state.books.forEach(function (book) {
      byId[book.id] = book;
    });
    return state.selectedIds.map(function (id) {
      return byId[id];
    }).filter(Boolean);
  }

  function renderLibrary() {
    const books = visibleBooks();
    els.counts.textContent = books.length + " shown · " + state.selectedIds.length + " on the story";
    els.grid.innerHTML = "";
    books.forEach(function (book) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "book-card" + (state.selectedIds.indexOf(book.id) !== -1 ? " selected" : "");
      card.dataset.id = book.id;
      const coverHtml = coverBoxHtml(book);
      card.innerHTML =
        '<div class="cover" data-html="' +
        escapeHtml(coverHtml) +
        '">' +
        coverHtml +
        "</div><div class=\"meta\"><div class=\"title\">" +
        escapeHtml(book.title) +
        '</div><div class="author">' +
        escapeHtml(book.authors) +
        "</div></div>";
      watchCoverImage(book, card.querySelector("img"));
      card.addEventListener("click", function () {
        toggleBook(book.id);
      });
      els.grid.appendChild(card);
    });
  }

  function toggleBook(id) {
    const at = state.selectedIds.indexOf(id);
    if (at !== -1) state.selectedIds.splice(at, 1);
    else state.selectedIds.push(id);
    renderLibrary();
    presentStory();
  }

  function addVisible() {
    state.selectedIds = visibleBooks().map(function (book) {
      return book.id;
    });
    renderLibrary();
    maybeAutotitle();
    presentStory();
  }

  function findBookCard(id) {
    const cards = els.grid.children;
    for (let i = 0; i < cards.length; i += 1) {
      if (cards[i].dataset && cards[i].dataset.id === id) return cards[i];
    }
    return null;
  }

  function patchCover(book) {
    const card = findBookCard(book.id);
    if (!card) return;
    const box = card.querySelector(".cover");
    if (!box) return;
    const html = coverBoxHtml(book);
    if (box.dataset.html === html) return;
    box.dataset.html = html;
    box.innerHTML = html;
    watchCoverImage(book, box.querySelector("img"));
  }

  function watchCoverImage(book, coverImg) {
    if (!coverImg) return;
    coverImg.addEventListener("load", function () {
      const width = coverImg.naturalWidth || 0;
      const height = coverImg.naturalHeight || 0;
      if (width >= 8 && height >= 8) return;
      book.coverUrl = "";
      book.coverGaveUp = true;
      rememberCover(book);
      noteStoryCover(book);
    });
    coverImg.addEventListener("error", function () {
      if (book.coverRetry) return;
      book.coverRetry = true;
      fillCoverFromSearch(book).then(function () {
        noteStoryCover(book);
      });
    });
  }

  const coverWork = { queue: [], cursor: 0, inflight: 0 };

  function coverYearRank(book) {
    const now = new Date().getFullYear();
    if (book.year === now) return 0;
    if (book.year) return 1;
    return 2;
  }

  function sortCoverQueue(books) {
    return books.slice().sort(function (a, b) {
      const rank = coverYearRank(a) - coverYearRank(b);
      if (rank) return rank;
      return (b.year || 0) - (a.year || 0);
    });
  }

  function loadCovers(books, preferFront) {
    const incoming = books.filter(function (book) {
      return !book.metaLoaded && !book.coverLoading;
    });
    const pending = coverWork.queue.slice(coverWork.cursor);
    const incomingIds = {};
    incoming.forEach(function (book) {
      incomingIds[book.id] = true;
    });
    const rest = pending.filter(function (book) {
      return !incomingIds[book.id];
    });
    const next = preferFront
      ? sortCoverQueue(incoming).concat(rest)
      : sortCoverQueue(incoming.concat(rest));
    coverWork.queue = coverWork.queue.slice(0, coverWork.cursor).concat(next);
    pumpCovers();
  }

  function pumpCovers() {
    const limit = 12;
    while (coverWork.inflight < limit && coverWork.cursor < coverWork.queue.length) {
      const book = coverWork.queue[coverWork.cursor];
      coverWork.cursor += 1;
      if (book.metaLoaded || book.coverLoading) continue;
      book.coverLoading = true;
      coverWork.inflight += 1;
      let settled = false;
      function finishCover() {
        if (settled) return;
        settled = true;
        coverFinished(book);
      }
      const timer = window.setTimeout(function () {
        book.coverGaveUp = !book.coverUrl;
        book.metaLoaded = true;
        finishCover();
      }, 7000);
      resolveCover(book).then(
        function () {
          window.clearTimeout(timer);
          book.metaLoaded = true;
          if (book.coverUrl) book.coverGaveUp = false;
          const late = settled;
          finishCover();
          if (late && book.coverUrl) noteStoryCover(book);
        },
        function () {
          window.clearTimeout(timer);
          book.coverGaveUp = !book.coverUrl;
          book.metaLoaded = true;
          finishCover();
        }
      );
    }
  }

  function coverFinished(book) {
    coverWork.inflight -= 1;
    noteStoryCover(book);
    pumpCovers();
  }

  function coverBoxHtml(book) {
    if (book.coverUrl) return '<img alt="" src="' + libraryCoverSrc(book.coverUrl) + '">';
    return '<span class="cover-fallback">' + escapeHtml(book.title) + "</span>";
  }

  function withTimeout(promise, ms) {
    return new Promise(function (resolve) {
      let settled = false;
      const timer = window.setTimeout(function () {
        if (settled) return;
        settled = true;
        resolve(null);
      }, ms);
      promise.then(
        function (value) {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          resolve(value);
        },
        function () {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          resolve(null);
        }
      );
    });
  }

  function foldName(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function lookupMetadata(book) {
    if (book.metaSettled) return Promise.resolve();
    const title = String(book.title || "").replace(/"/g, "");
    const author = firstAuthor(book.authors).replace(/"/g, "");
    let settled = false;
    function publish() {
      if (book.genres && book.genres.length) {
        rememberCover(book);
        noteStoryMeta();
      }
    }
    function finish() {
      if (settled) return;
      settled = true;
      book.metaSettled = true;
      rememberCover(book);
      noteStoryMeta();
    }
    const fromStore = itunesMatches(book).then(function (match) {
      if (match) applyVolume(book, match);
      publish();
    });
    const fromCatalog = openLibrarySearch(book)
      .then(function (openLib) {
        applyVolume(book, openLib);
        publish();
        if ((book.genres && book.genres.length) || book.pages) return null;
        const folded = foldName(author) || author;
        const query = 'intitle:"' + title + '" inauthor:"' + folded + '"';
        return fetchGoogleVolume(query).then(function (vol) {
          if (vol) return vol;
          return fetchGoogleVolume((title + " " + folded).trim());
        });
      })
      .then(function (vol) {
        if (vol) applyVolume(book, vol);
        publish();
      });
    return Promise.all([fromStore, fromCatalog]).then(finish, finish);
  }

  function coverCacheKey(book) {
    return COVER_CACHE_VER + ":" + (book.isbn || book.asin || book.title + "|" + book.authors);
  }

  function rememberCover(book) {
    coverCache.set(coverCacheKey(book), {
      url: book.coverUrl,
      pages: book.pages,
      genres: book.genres || [],
    });
    persistCoverCache();
  }

  function enrichInBackground(book) {
    openLibrarySearch(book).then(function (openLib) {
      applyVolume(book, openLib);
      const finish = function () {
        rememberCover(book);
        noteStoryCover(book);
      };
      if (book.coverUrl) {
        finish();
        return;
      }
      const candidates = (openLib.covers || []).slice();
      if (openLib.cover && candidates.indexOf(openLib.cover) === -1) candidates.unshift(openLib.cover);
      firstUsableCover(candidates).then(function (url) {
        if (url) book.coverUrl = url;
        finish();
      });
    });
  }

  function resolveCover(book) {
    const key = coverCacheKey(book);
    if (coverCache.has(key) && coverCache.get(key).url) {
      applyCachedMeta(book, coverCache.get(key));
      if (!book.genres || !book.genres.length) enrichInBackground(book);
      return Promise.resolve(book.coverUrl);
    }
    if (isAudioFormat(book) || !book.isbn) {
      lookupMetadata(book);
      return withTimeout(fillCoverFromSearch(book), 6500).then(function (url) {
        if (url && !book.coverUrl) book.coverUrl = url;
        if (!book.coverUrl) book.coverGaveUp = true;
        book.metaLoaded = true;
        rememberCover(book);
        return book.coverUrl || "";
      });
    }
    const isbnUrl = openLibraryIsbn(book.isbn);
    return coverIsUsable(isbnUrl).then(function (ok) {
      if (!ok) return fillCoverFromSearch(book);
      book.coverUrl = isbnUrl;
      book.metaLoaded = true;
      rememberCover(book);
      enrichInBackground(book);
      return isbnUrl;
    });
  }

  function isAudioFormat(book) {
    return /audio|audible/.test(String(book.format || "").toLowerCase());
  }

  function printIsbns(isbns) {
    const print = [];
    const rest = [];
    (isbns || []).forEach(function (isbn) {
      const clean = normalizeIsbn(isbn);
      if (!clean) return;
      if (/^979/.test(clean)) rest.push(clean);
      else if (print.indexOf(clean) === -1) print.push(clean);
    });
    return print.length ? print : rest;
  }

  function fillCoverFromSearch(book) {
    return itunesPrintCover(book).then(function (url) {
      if (url) {
        book.coverUrl = url;
        book.metaLoaded = true;
        rememberCover(book);
        enrichInBackground(book);
        return url;
      }
      const amazon = (!isAudioFormat(book) && (amazonCover(book.asin) || amazonCover(book.isbn))) || "";
      const fromCatalog = function () {
        return openLibrarySearch(book).then(function (openLib) {
          applyVolume(book, openLib);
          const candidates = (openLib.covers || []).slice();
          if (openLib.cover && candidates.indexOf(openLib.cover) === -1) candidates.unshift(openLib.cover);
          return firstUsableCover(candidates).then(function (fromOl) {
            if (fromOl) {
              book.coverUrl = fromOl;
              book.metaLoaded = true;
              rememberCover(book);
              return fromOl;
            }
            return googlePrintCover(book).then(function (gurl) {
              return coverIsUsable(gurl).then(function (ok) {
                book.coverUrl = ok ? gurl : "";
                book.metaLoaded = true;
                rememberCover(book);
                return book.coverUrl;
              });
            });
          });
        });
      };
      if (!amazon) return fromCatalog();
      return coverIsUsable(amazon).then(function (ok) {
        if (!ok) return fromCatalog();
        book.coverUrl = amazon;
        book.metaLoaded = true;
        rememberCover(book);
        enrichInBackground(book);
        return amazon;
      });
    });
  }

  function itunesMatches(book) {
    if (book.itunesMatches) return book.itunesMatches;
    const title = String(book.title || "").trim();
    const author = firstAuthor(book.authors);
    const term = (title + " " + author).trim();
    if (!term) {
      book.itunesMatches = Promise.resolve(null);
      return book.itunesMatches;
    }
    const want = normalizeTitle(title);
    const last = author.split(/\s+/).filter(Boolean).pop() || "";
    book.itunesMatches = itunesLookup(term, "ebook", want, last).then(function (match) {
      if (match) return match;
      return itunesLookup(term, "audiobook", want, last);
    });
    return book.itunesMatches;
  }

  function itunesPrintCover(book) {
    return itunesMatches(book).then(function (match) {
      if (!match) return "";
      applyVolume(book, match);
      return match.url || "";
    });
  }

  function titlesLooselyMatch(want, name) {
    if (!want || !name) return false;
    if (name.indexOf(want.slice(0, 24)) !== -1) return true;
    return name.length >= 4 && want.indexOf(name) === 0;
  }

  function itunesLookup(term, entity, want, last) {
    const url =
      "https://itunes.apple.com/search?term=" + encodeURIComponent(term) + "&entity=" + entity + "&limit=8";
    return fetchJsonTimed(url, 4000).then(function (data) {
        const results = data.results || [];
        const foldedLast = foldName(last).toLowerCase();
        let i;
        for (i = 0; i < results.length; i += 1) {
          const item = results[i];
          const name = normalizeTitle(item.trackName || item.collectionName || "");
          if (!titlesLooselyMatch(want, name)) continue;
          if (/summary|easy reads|minutes books|bundle/.test(name)) continue;
          const artist = foldName(item.artistName || "").toLowerCase();
          if (foldedLast && artist.indexOf(foldedLast) === -1) continue;
          const art = item.artworkUrl100 || item.artworkUrl60 || "";
          return {
            url: art ? enlargeItunesArt(art) : "",
            genres: normalizeGenres((item.genres || []).concat(item.primaryGenreName || [])),
            pages: null,
          };
        }
        return null;
      })
      .catch(function () {
        return null;
      });
  }

  function enlargeItunesArt(url) {
    return String(url || "").replace(/\d+x\d+bb/, "600x600bb");
  }

  function normalizeTitle(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function googlePrintCover(book) {
    const title = String(book.title || "").replace(/"/g, "");
    const author = firstAuthor(book.authors).replace(/"/g, "");
    const folded = foldName(author) || author;
    const query = 'intitle:"' + title + '" inauthor:"' + folded + '"';
    return fetchGoogleVolume(query).then(function (vol) {
      if (!vol) return fetchGoogleVolume((title + " " + folded).trim());
      return vol;
    }).then(function (vol) {
      if (vol) applyVolume(book, vol);
      if (!vol || !vol.id) return "";
      return googleFlatCover(vol.id);
    });
  }

  function applyCachedMeta(book, cached) {
    book.coverUrl = cached.url || book.coverUrl;
    if (!book.pages && cached.pages) book.pages = cached.pages;
    if ((!book.genres || !book.genres.length) && cached.genres) book.genres = cached.genres.slice();
    book.metaLoaded = true;
  }

  function applyVolume(book, volume) {
    if (!volume) return;
    if (!book.pages && volume.pages) book.pages = volume.pages;
    if (volume.genres && volume.genres.length) book.genres = mergeGenres(book.genres, volume.genres);
  }

  function mergeGenres(current, extra) {
    const out = (current || []).slice();
    (extra || []).forEach(function (genre) {
      if (genre && out.indexOf(genre) === -1) out.push(genre);
    });
    return preferGenreOrder(out).slice(0, 4);
  }

  function uniqueUrls(list) {
    const seen = {};
    const out = [];
    list.forEach(function (url) {
      if (!url || seen[url]) return;
      seen[url] = true;
      out.push(url);
    });
    return out;
  }

  function flattenGoogle(url) {
    if (!url) return "";
    return url.replace(/zoom=\d/, "zoom=0");
  }

  function googleFlatCover(id) {
    return "https://books.google.com/books/content?id=" + encodeURIComponent(id) + "&printsec=frontcover&img=1&zoom=0";
  }

  function pickBestCover(urls) {
    if (!urls.length) return Promise.resolve("");
    return Promise.all(
      urls.map(function (url) {
        return scoreCover(url);
      })
    ).then(function (scored) {
      scored.sort(function (a, b) {
        return b.score - a.score;
      });
      const usable = scored.filter(function (item) {
        return item.score > 0;
      });
      const best = usable[0] || null;
      return best ? best.url : "";
    });
  }

  function scoreCover(url) {
    return loadScoreImage(proxiedCover(url)).then(function (image) {
      if (image) return { url: url, score: coverScore(image, url) };
      return loadScoreImage(url).then(function (fallback) {
        return { url: url, score: fallback ? coverScore(fallback, url) : -120 };
      });
    });
  }

  function loadScoreImage(src) {
    return new Promise(function (resolve) {
      if (!src) {
        resolve(null);
        return;
      }
      const image = new Image();
      const timer = window.setTimeout(function () {
        resolve(null);
      }, 3500);
      image.crossOrigin = "anonymous";
      image.onload = function () {
        window.clearTimeout(timer);
        resolve(image);
      };
      image.onerror = function () {
        window.clearTimeout(timer);
        resolve(null);
      };
      image.src = src;
    });
  }

  function coverScore(image, url) {
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    const aspect = width / height;
    const minSide = Math.min(width, height);
    let score = 70 - Math.abs(aspect - 2 / 3) * 200;
    if (aspect > 0.78) score -= 120;
    if (aspect < 0.5) score -= 50;
    if (minSide < 300) score -= 90;
    if (height < 450) score -= 70;
    if (/ssl-images-amazon\.com|images-na\.ssl-images-amazon/.test(url)) score += 6;
    if (/openlibrary\.org/.test(url)) score += 12;
    if (/zoom=0/.test(url)) score += 8;
    if (/zoom=1|zoom=2|thumbnail|smallThumbnail/.test(url)) score -= 80;
    try {
      const size = 48;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;
      let edge = 0;
      let edgeN = 0;
      let center = 0;
      let centerN = 0;
      let sum = 0;
      let sum2 = 0;
      let pale = 0;
      const n = size * size;
      const margin = Math.floor(size * 0.18);
      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
          const i = (y * size + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = (r + g + b) / 3;
          const sat = Math.max(r, g, b) - Math.min(r, g, b);
          sum += lum;
          sum2 += lum * lum;
          if (lum > 215 && sat < 45) pale += 1;
          if (x === 0 || y === 0 || x === size - 1 || y === size - 1) {
            edge += lum;
            edgeN += 1;
          } else if (x >= margin && y >= margin && x < size - margin && y < size - margin) {
            center += lum;
            centerN += 1;
          }
        }
      }
      const mean = sum / n;
      const stdev = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
      const paleRatio = pale / n;
      const edgeMean = edgeN ? edge / edgeN : mean;
      const centerMean = centerN ? center / centerN : mean;
      if (edgeMean > 200 && centerMean < edgeMean - 45) score -= 80;
      if ((paleRatio > 0.92 && stdev < 9) || (mean > 242 && stdev < 8)) {
        score -= 160;
      }
      if (looksLikeRevealedPlaceholder(data, size)) score -= 240;
    } catch (error) {}
    return score;
  }

  function looksLikeRevealedPlaceholder(data, size) {
    let peel = 0;
    let peelN = 0;
    let peelLum = 0;
    const buckets = {};
    let field = 0;
    let fieldLum = 0;
    const peelX = Math.floor(size * 0.58);
    const peelY = Math.floor(size * 0.28);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const i = (y * size + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = (r + g + b) / 3;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (x >= peelX && y <= peelY) {
          peelN += 1;
          peelLum += lum;
          if (lum > 200 && sat < 48) peel += 1;
        } else {
          field += 1;
          fieldLum += lum;
          const key = (r >> 4) + "," + (g >> 4) + "," + (b >> 4);
          buckets[key] = (buckets[key] || 0) + 1;
        }
      }
    }
    let dominant = 0;
    Object.keys(buckets).forEach(function (key) {
      if (buckets[key] > dominant) dominant = buckets[key];
    });
    const peelRatio = peelN ? peel / peelN : 0;
    const flatRatio = field ? dominant / field : 0;
    const peelMean = peelN ? peelLum / peelN : 0;
    const fieldMean = field ? fieldLum / field : 0;
    return peelRatio > 0.22 && flatRatio > 0.42 && peelMean > fieldMean + 35;
  }

  function coverIsUsable(url) {
    if (!url) return Promise.resolve(false);
    return scoreCover(url).then(function (scored) {
      return scored.score > 0;
    });
  }

  function firstUsableCover(urls) {
    const list = urls || [];
    function next(index) {
      if (index >= list.length) return Promise.resolve("");
      return coverIsUsable(list[index]).then(function (ok) {
        return ok ? list[index] : next(index + 1);
      });
    }
    return next(0);
  }

  function firstAuthor(authors) {
    return String(authors || "").split(",")[0].trim();
  }

  function openLibraryIsbn(isbn) {
    return "https://covers.openlibrary.org/b/isbn/" + isbn + "-L.jpg?default=false";
  }

  function toIsbn10(isbn) {
    const digits = String(isbn || "").replace(/[^0-9Xx]/g, "");
    if (digits.length === 10) return digits.toUpperCase();
    if (digits.length !== 13 || digits.slice(0, 3) !== "978") return "";
    const core = digits.slice(3, 12);
    let sum = 0;
    for (let i = 0; i < 9; i += 1) sum += (10 - i) * Number(core[i]);
    const check = (11 - (sum % 11)) % 11;
    return core + (check === 10 ? "X" : String(check));
  }

  function amazonCover(id) {
    const asin = normalizeAsin(id);
    if (asin) return "https://images-na.ssl-images-amazon.com/images/P/" + asin + ".01.LZZZZZZZ.jpg";
    const isbn10 = toIsbn10(id);
    if (!isbn10) return "";
    return "https://images-na.ssl-images-amazon.com/images/P/" + isbn10 + ".01.LZZZZZZZ.jpg";
  }

  function isAudioVolume(info) {
    const text = [info.title, info.subtitle, info.publisher]
      .concat(info.categories || [])
      .join(" ")
      .toLowerCase();
    return /audiobook|audible studios|audible\.com|audio cd|\bmp3 cd\b/.test(text);
  }

  function googleIsbns(info) {
    return (info.industryIdentifiers || [])
      .filter(function (id) {
        return id.type === "ISBN_13" || id.type === "ISBN_10";
      })
      .map(function (id) {
        return String(id.identifier || "").replace(/-/g, "");
      })
      .filter(Boolean);
  }

  function fetchGoogleVolume(query) {
    if (skipGoogle) return Promise.resolve(null);
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = window.setTimeout(function () {
      if (ctrl) ctrl.abort();
    }, 5000);
    return fetch(
      "https://www.googleapis.com/books/v1/volumes?q=" + encodeURIComponent(query) + "&printType=books&maxResults=5",
      ctrl ? { signal: ctrl.signal } : undefined
    )
      .then(function (response) {
        window.clearTimeout(timer);
        if (response.status === 429) skipGoogle = true;
        if (!response.ok) return null;
        return response.json();
      })
      .then(function (data) {
        if (!data || !data.items) return null;
        const volumes = data.items
          .map(function (item) {
            return { id: item.id, info: item.volumeInfo || {} };
          })
          .filter(function (item) {
            return !isAudioVolume(item.info);
          });
        const printFirst = volumes.filter(function (item) {
          return item.info.pageCount;
        });
        const ranked = printFirst.concat(
          volumes.filter(function (item) {
            return !item.info.pageCount;
          })
        );
        const best = ranked[0];
        if (!best) return null;
        const isbns = [];
        ranked.forEach(function (item) {
          googleIsbns(item.info).forEach(function (isbn) {
            if (isbns.indexOf(isbn) === -1) isbns.push(isbn);
          });
        });
        return {
          id: best.id,
          ids: ranked.map(function (item) {
            return item.id;
          }),
          isbns: isbns,
          pages: best.info.pageCount || null,
          genres: normalizeGenres(best.info.categories || []),
        };
      })
      .catch(function () {
        window.clearTimeout(timer);
        return null;
      });
  }

  function normalizeGenres(categories) {
    const found = [];
    categories.forEach(function (category) {
      String(category)
        .split(/[/,]/)
        .forEach(function (part) {
          const pretty = canonicalGenre(part);
          if (!pretty || found.indexOf(pretty) !== -1) return;
          found.push(pretty);
        });
    });
    return preferGenreOrder(found).slice(0, 4);
  }

  function canonicalGenre(raw) {
    const label = String(raw || "")
      .trim()
      .replace(/\s+/g, " ");
    if (!label || label.length > 42) return "";
    const t = label.toLowerCase();
    if (
      /^(fiction|general|accessible book|protected daisy|in library|overdrive|english|american|british|ebooks?|open library|lending library|internet archive|large type|large print|audiobooks?|compact discs|romans, nouvelles|romans|nouvelles|fin du monde|vol spatial|astronautes)$/.test(
        t
      )
    ) {
      return "";
    }
    if (/^nyt:|new york times|printdisabled/.test(t)) return "";
    if (/^books?$/.test(t)) return "";
    if (/sci-?fi|science[-\s]?fiction|hard sci/.test(t)) return "Science Fiction";
    if (/\bfantasy\b/.test(t)) return "Fantasy";
    if (/\bromance\b/.test(t)) return "Romance";
    if (/\bthriller|\bsuspense\b/.test(t)) return "Thriller";
    if (/\bmystery|\bdetective\b/.test(t)) return "Mystery";
    if (/\bhorror\b/.test(t)) return "Horror";
    if (/young adult|^ya\b|juvenile/.test(t)) return "Young Adult";
    if (/historical fiction/.test(t)) return "Historical Fiction";
    if (/memoir|biography|autobiograph/.test(t)) return "Memoir";
    if (/^historical$/.test(t)) return "Historical";
    if (/dystop/.test(t)) return "Dystopia";
    if (/\badventure\b/.test(t) && !/\btravel\b/.test(t)) return "Adventure";
    if (/non-?fiction/.test(t)) return "Nonfiction";
    return label.replace(/\b\w/g, function (ch) {
      return ch.toUpperCase();
    });
  }

  // Store subjects mix a parent label (Nonfiction, Fiction & Literature) with the
  // real shelf (History, Religion). Parents only fill in when nothing specific matched.
  const GENRE_SHELF_RULES = [
    ["Historical Fiction", "fiction", false, /historical fiction/],
    ["Science Fiction", "fiction", false, /science fiction|\bdystopia\b/],
    ["Fantasy", "fiction", false, /\bfantasy\b/],
    ["Horror", "fiction", false, /\bhorror\b/],
    ["Mystery & Thriller", "fiction", false, /\bmystery\b|\bthriller\b|\bdetective\b/],
    ["Romance", "fiction", false, /\bromance\b/],
    ["Classics", "fiction", false, /\bclassics\b/],
    ["Literary Fiction", "fiction", false, /literary fiction/],
    ["Young Adult", "fiction", false, /young adult/],
    ["Poetry", "fiction", false, /\bpoetry\b/],
    ["Adventure", "fiction", false, /\badventure\b/],
    ["Biography", "nonfiction", false, /memoir|biograph|autobiograph/],
    ["Art & Architecture", "nonfiction", false, /art & architecture|art history|\barchitecture\b/],
    ["Literary Criticism", "nonfiction", false, /literary criticism|\bcriticism\b/],
    ["History", "nonfiction", false, /\bhistory\b|archaeolog|arqueolog|antiquit/],
    ["Religion & Spirituality", "nonfiction", false, /religion|spiritual/],
    ["Philosophy", "nonfiction", false, /philosoph/],
    ["Social Science", "nonfiction", false, /social science|anthropolog|sociolog|psycholog|\bsociety\b/],
    ["Politics", "nonfiction", false, /politic/],
    ["Science & Nature", "nonfiction", false, /science & nature|life science|\bscience\b|\bnature\b|\bgeography\b/],
    ["Business", "nonfiction", false, /business|econom/],
    ["Parenting", "nonfiction", false, /parenting|family & relationship/],
    ["Health", "nonfiction", false, /\bhealth\b|\bfitness\b|pregnancy/],
    ["Travel", "nonfiction", false, /\btravel\b/],
    ["Essays", "nonfiction", false, /\bessays?\b/],
    ["Fiction & Literature", "fiction", true, /fiction & literature|^fiction$|^literature$|\bfiction\b/],
    ["Nonfiction", "nonfiction", true, /^nonfiction$|non-fiction/],
  ];

  function plainGenre(label) {
    return String(label || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function matchShelf(label) {
    const t = plainGenre(label);
    if (!t) return null;
    if (/\badventure\b/.test(t) && /\btravel\b/.test(t)) {
      return { name: "Travel", family: "nonfiction", umbrella: false };
    }
    for (let i = 0; i < GENRE_SHELF_RULES.length; i += 1) {
      const rule = GENRE_SHELF_RULES[i];
      if (!rule[3].test(t)) continue;
      return { name: rule[0], family: rule[1], umbrella: rule[2] };
    }
    return null;
  }

  function genreKeepRank(label) {
    const t = String(label || "").toLowerCase();
    if (t === "historical") return 0;
    const shelf = matchShelf(t);
    if (!shelf) return 2;
    return shelf.umbrella ? 1 : 0;
  }

  function preferGenreOrder(genres) {
    return (genres || [])
      .map(function (name, index) {
        return { name: name, index: index, rank: genreKeepRank(name) };
      })
      .sort(function (a, b) {
        if (a.rank !== b.rank) return a.rank - b.rank;
        return a.index - b.index;
      })
      .map(function (item) {
        return item.name;
      });
  }

  function shelfForBook(genres) {
    const labels = genres || [];
    const lowers = labels.map(function (label) {
      return String(label || "").toLowerCase();
    });
    const fictionSignal = lowers.some(function (label) {
      if (/non-?fiction/.test(label)) return false;
      return /fiction|classic|horror|fantasy|romance|mystery|thriller|poetry|science fiction|dystopia|young adult/.test(
        label
      ) || (/\badventure\b/.test(label) && !/\btravel\b/.test(label));
    });
    const historySignal = lowers.some(function (label) {
      return /\bhistory\b/.test(label);
    });
    const memoirSignal = lowers.some(function (label) {
      return /memoir|biograph|autobiograph/.test(label);
    });
    const shelves = [];
    function add(shelf) {
      if (!shelf) return;
      if (shelves.some(function (item) { return item.name === shelf.name; })) return;
      shelves.push(shelf);
    }
    labels.forEach(function (label) {
      const t = String(label || "").toLowerCase();
      if (t === "historical") {
        if (memoirSignal) add({ name: "Biography", family: "nonfiction", umbrella: false });
        else if (fictionSignal && !historySignal) add({ name: "Historical Fiction", family: "fiction", umbrella: false });
        else add({ name: "History", family: "nonfiction", umbrella: false });
        return;
      }
      add(matchShelf(t));
    });
    const specific = shelves.filter(function (shelf) {
      return !shelf.umbrella;
    });
    return specific[0] || shelves[0] || null;
  }

  function packOlDocs(docs) {
    const covers = [];
    const subjects = [];
    docs.forEach(function (doc) {
      if (doc.cover_i) {
        const url = "https://covers.openlibrary.org/b/id/" + doc.cover_i + "-L.jpg";
        if (covers.indexOf(url) === -1) covers.push(url);
      }
      (doc.subject || []).forEach(function (subject) {
        subjects.push(subject);
      });
    });
    const doc = docs[0] || {};
    return {
      cover: covers[0] || "",
      covers: covers,
      pages: doc.number_of_pages_median || null,
      genres: normalizeGenres(subjects.slice(0, 24)),
    };
  }

  function openLibraryLoose(book) {
    const author = foldName(firstAuthor(book.authors));
    const parts = author.split(/\s+/).filter(Boolean);
    const first = (parts[0] || "").toLowerCase();
    const last = (parts[parts.length - 1] || "").toLowerCase();
    const params = new URLSearchParams({
      q: (book.title + " " + author)
        .replace(/[:/]+/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
      limit: "6",
    });
    return olFetch(
      "/search.json?" + params.toString() + "&fields=key,title,author_name,subject,cover_i,number_of_pages_median"
    ).then(function (data) {
      const docs = ((data && data.docs) || []).filter(function (doc) {
        const names = foldName((doc.author_name || []).join(" ")).toLowerCase();
        if (last && names.indexOf(last) === -1) return false;
        if (first && names.indexOf(first) === -1) return false;
        return true;
      });
      if (!docs.length) return {};
      return packOlDocs(docs.slice(0, 3));
    });
  }

  function openLibrarySearch(book) {
    if (book.olSearch) return book.olSearch;
    const author = foldName(firstAuthor(book.authors)) || firstAuthor(book.authors);
    function hasGenres(result) {
      return result && result.genres && result.genres.length;
    }
    function searchOnce() {
      const first = book.isbn ? openLibraryQuery(book.title, author) : openLibraryLoose(book);
      return first.then(function (result) {
        if (hasGenres(result)) return result;
        const second = book.isbn ? openLibraryLoose(book) : openLibraryQuery(book.title, author);
        return second.then(function (next) {
          if (hasGenres(next)) return next;
          if (result && (result.pages || (result.covers && result.covers.length))) return result;
          return next || result || {};
        });
      });
    }
    book.olSearch = searchOnce();
    return book.olSearch;
  }

  function openLibraryQuery(title, author) {
    const params = new URLSearchParams({
      title: title,
      author: author,
      limit: "4",
    });
    return olFetch(
      "/search.json?" +
        params.toString() +
        "&fields=key,title,subtitle,cover_i,cover_width,cover_height,number_of_pages_median,subject,isbn"
    )
      .then(function (data) {
        const want = String(title || "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, " ")
          .trim();
        const matched = ((data && data.docs) || []).filter(function (doc) {
          const title = String(doc.title || "");
          const hay = (title + " " + (doc.subtitle || "")).toLowerCase();
          if (/audiobook|audible|boxed set|box set|omnibus|boxset/.test(hay)) return false;
          if (/\//.test(title)) return false;
          const got = title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
          if (want && got.indexOf(want.slice(0, 24)) === -1) return false;
          if (want && got.length > want.length + 18) return false;
          return true;
        });
        const docs = matched
          .filter(function (doc) {
            const width = doc.cover_width || 0;
            const height = doc.cover_height || 0;
            if (width && height && width / height > 1.2) return false;
            return !!doc.cover_i;
          })
          .sort(function (a, b) {
            return (b.cover_height || 0) - (a.cover_height || 0);
          });
        const covers = [];
        const isbns = [];
        docs.forEach(function (doc) {
          const url = "https://covers.openlibrary.org/b/id/" + doc.cover_i + "-L.jpg";
          if (covers.indexOf(url) === -1) covers.push(url);
          printIsbns(doc.isbn || []).forEach(function (isbn) {
            if (isbns.indexOf(isbn) === -1) isbns.push(isbn);
          });
        });
        const doc = matched[0] || docs[0];
        if (!doc) return { covers: covers, isbns: isbns };
        const subjects = [];
        matched.forEach(function (item) {
          (item.subject || []).forEach(function (subject) {
            subjects.push(subject);
          });
        });
        const base = {
          cover: covers[0] || "",
          covers: covers,
          isbns: isbns,
          pages: doc.number_of_pages_median || null,
          genres: normalizeGenres(subjects.slice(0, 24)),
        };
        if (base.genres.length || !doc.key) return base;
        return olFetch(doc.key + ".json")
          .then(function (work) {
            const fromWork = (work && (work.subjects || work.subject)) || [];
            base.genres = mergeGenres(base.genres, normalizeGenres(fromWork.slice(0, 24)));
            return base;
          })
          .catch(function () {
            return base;
          });
      })
      .catch(function () {
        return {};
      });
  }

  function fetchJsonTimed(url, ms) {
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = window.setTimeout(function () {
      if (ctrl) ctrl.abort();
    }, ms || 4000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (response) {
        window.clearTimeout(timer);
        if (!response.ok) return {};
        return response.json();
      })
      .catch(function () {
        window.clearTimeout(timer);
        return {};
      });
  }

  const olQueue = [];
  let olActive = 0;

  function pumpOl() {
    while (olActive < 2 && olQueue.length) {
      const run = olQueue.shift();
      olActive += 1;
      Promise.resolve()
        .then(run)
        .then(
          function () {
            olActive -= 1;
            pumpOl();
          },
          function () {
            olActive -= 1;
            pumpOl();
          }
        );
    }
  }

  function olFetch(pathAndQuery) {
    return new Promise(function (resolve) {
      olQueue.push(function () {
        const remote = "https://openlibrary.org" + pathAndQuery;
        return fetchJsonTimed(remote, 10000).then(function (data) {
          if (data && (data.docs || data.key || data.title || data.subjects || data.subject)) return data;
          return fetchJsonTimed("/ol" + pathAndQuery, 10000);
        }).then(
          function (data) {
            resolve(data || {});
          },
          function () {
            resolve({});
          }
        );
      });
      pumpOl();
    });
  }

  function libraryCoverSrc(url) {
    if (!url) return "";
    if (/amazon\.com|ssl-images-amazon|mzstatic\.com/.test(url)) return url;
    return proxiedCover(url);
  }

  function proxiedCover(url) {
    if (!url) return "";
    return "https://wsrv.nl/?url=" + encodeURIComponent(url.replace(/^https?:\/\//, "")) + "&w=800&we=1&output=jpg";
  }

  let renderToken = 0;
  let slideDraws = [];
  let slideKinds = [];
  let motion = null;
  let motionFrame = 0;
  let motionNow = null;
  let drawingIndex = -1;
  let titleKey = "";
  let videoRecording = false;
  const MOTION_MS = 1200;
  const VIDEO_FPS = 30;
  const VIDEO_FRAME_MS = 1000 / VIDEO_FPS;
  const VIDEO_HOLD_MS = 3000;
  const VIDEO_EXTRA_HOLD_MS = 1000;

  function holdMs(index, count) {
    const kind = slideKinds[index] || "";
    const graph = kind === "recap";
    const genre = kind === "genres" || kind === "moods";
    const last = index === count - 1;
    return VIDEO_HOLD_MS + (graph || genre || last ? VIDEO_EXTRA_HOLD_MS : 0);
  }

  function coverAspect() {
    return 2 / 3;
  }

  function booksPerPage() {
    const value = els.perPage ? els.perPage.value : "auto";
    if (value !== "auto") return Number(value);
    const options = [30, 24, 20, 16, 12, 9, 6, 4];
    const floor = isPost() ? 200 : 250;
    for (let i = 0; i < options.length; i += 1) {
      const grid = packGrid(options[i], floor);
      if (grid && grid.score != null && grid.cellH >= floor) return options[i];
    }
    return isPost() ? 9 : 12;
  }

  function packGrid(count, minCellH, bounds) {
    const post = isPost();
    const pad = bounds && bounds.pad != null ? bounds.pad : post ? 68 : 32;
    const bottom = bounds && bounds.bottom != null ? bounds.bottom : post ? 92 : 56;
    const top = bounds && bounds.top != null ? bounds.top : post ? 64 : pad;
    const gap = bounds && bounds.gap != null ? bounds.gap : count && count <= 9 ? 22 : 12;
    const areaW = STORY.width - pad * 2;
    const areaH = Math.max(200, STORY.height - top - bottom);
    const ratio = coverAspect();
    const target = Math.max(count || 12, 1);
    let best = null;
    for (let cols = 1; cols <= 6; cols += 1) {
      for (let rows = 1; rows <= 8; rows += 1) {
        const slots = cols * rows;
        if (slots < target) continue;
        if (slots - target >= cols) continue;
        const maxW = (areaW - gap * (cols - 1)) / cols;
        const maxH = (areaH - gap * (rows - 1)) / rows;
        const cellW = Math.min(maxW, maxH * ratio);
        const cellH = cellW / ratio;
        if (minCellH && cellH < minCellH) continue;
        if (cellW < 90) continue;
        const gridW = cols * cellW + (cols - 1) * gap;
        const gridH = rows * cellH + (rows - 1) * gap;
        const leftover = slots - target;
        const lastRowCount = target % cols || cols;
        const widthFill = gridW / areaW;
        const heightFill = gridH / areaH;
        const areaFill = (gridW * gridH) / (areaW * areaH);
        const towerPenalty = cols === 1 && target > 2 ? 22 : 0;
        const orphanPenalty = lastRowCount === 1 && cols > 2 && target > 3 ? 5 : 0;
        const score =
          areaFill * 42 +
          widthFill * 32 +
          heightFill * 10 +
          (leftover === 0 ? 8 : 0) -
          leftover * 2.2 -
          towerPenalty -
          orphanPenalty;
        if (!best || score > best.score) {
          best = {
            cols: cols,
            rows: rows,
            cellW: cellW,
            cellH: cellH,
            gap: gap,
            pad: pad,
            top: top,
            bottom: bottom,
            perPage: count || slots,
            originX: pad + (areaW - gridW) / 2,
            originY: top + (areaH - gridH) / 2,
            score: score,
          };
        }
      }
    }
    return (
      best || {
        cols: 3,
        rows: 4,
        cellW: 240,
        cellH: 360,
        gap: gap,
        pad: pad,
        top: top,
        bottom: bottom,
        perPage: count || 12,
        originX: pad,
        originY: top,
      }
    );
  }

  function coverCellOrigin(index, count, grid) {
    const cols = grid.cols;
    const row = Math.floor(index / cols);
    const col = index % cols;
    const rowsUsed = Math.ceil(count / cols);
    const lastCount = count - (rowsUsed - 1) * cols;
    const itemsInRow = row === rowsUsed - 1 ? lastCount : cols;
    const rowW = itemsInRow * grid.cellW + Math.max(0, itemsInRow - 1) * grid.gap;
    const fullW = cols * grid.cellW + Math.max(0, cols - 1) * grid.gap;
    const offsetX = (fullW - rowW) / 2;
    return {
      x: grid.originX + offsetX + col * (grid.cellW + grid.gap),
      y: grid.originY + row * (grid.cellH + grid.gap),
    };
  }

  function chunkBooks(books, size) {
    const pages = [];
    for (let i = 0; i < books.length; i += size) pages.push(books.slice(i, i + size));
    return pages.length ? pages : [[]];
  }

  const MONTH_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function buildStatSlides(books) {
    const slides = [];
    if (!books.length) return slides;

    slides.push({
      kind: "recap",
      label: "Recap",
      books: [],
      draw: function (ctx, images, theme, page, total) {
        drawRecapSlide(ctx, books, theme, page, total);
      },
    });

    const five = books
      .filter(function (book) {
        return book.ratingValue != null && book.ratingValue >= 4.75;
      })
      .sort(function (a, b) {
        return b.ratingValue - a.ratingValue;
      });
    if (five.length) {
      const shown = five.slice(0, 12);
      slides.push({
        kind: "fivestar",
        label: "5 stars",
        books: shown,
        draw: function (ctx, images, theme, page, total) {
          drawFiveStarSlide(ctx, images, five.length, theme, page, total);
        },
      });
    }

    const rated = books
      .filter(function (book) {
        return book.ratingValue != null;
      })
      .sort(function (a, b) {
        return a.ratingValue - b.ratingValue;
      });
    if (rated.length >= 2 && rated[0].ratingValue < rated[rated.length - 1].ratingValue) {
      const low = rated[0];
      slides.push({
        kind: "lowest",
        label: "Lowest rated",
        books: [low],
        draw: function (ctx, images, theme, page, total) {
          drawSpotlightSlide(ctx, images[0], theme, page, total, {
            kicker: "THE HONEST TAKE",
            headline: "Lowest rated",
            detail: starsLabel(low.ratingValue),
            sub: low.authors,
          });
        },
      });
    }

    const sized = books
      .filter(function (book) {
        return book.pages && book.pages > 0;
      })
      .sort(function (a, b) {
        return a.pages - b.pages;
      });
    if (sized.length >= 2 && sized[0].id !== sized[sized.length - 1].id) {
      const shortest = sized[0];
      const longest = sized[sized.length - 1];
      slides.push({
        kind: "length",
        label: "Long & short",
        books: [longest, shortest],
        draw: function (ctx, images, theme, page, total) {
          drawLengthSlide(ctx, images[0], longest, images[1], shortest, theme, page, total);
        },
      });
    }

    const genreStory = genreBreakdown(books);
    const genreCounts = genreStory.slices;
    const moodCounts =
      state.source === "storygraph"
        ? countTags(books, function (book) {
            return book.moods || [];
          })
        : [];
    if (moodCounts.length >= 2) {
      const moodItems = withOther(moodCounts, 6).map(function (item) {
        return {
          name: item.name === "Other" ? "Other" : titleWord(item.name),
          count: item.count,
        };
      });
      const vibe = vibeFromMoods(moodCounts);
      slides.push({
        kind: "moods",
        label: "Moods",
        books: [],
        draw: function (ctx, images, theme, page, total) {
          drawPieSlide(ctx, "The mood", moodItems, theme, page, total, vibe);
        },
      });
    } else if (genreCounts.length >= 2) {
      slides.push({
        kind: "genres",
        label: "Genres",
        books: [],
        draw: function (ctx, images, theme, page, total) {
          drawPieSlide(ctx, "The genre", withOther(genreCounts, 6), theme, page, total, null, genreStory.note);
        },
      });
    } else if (
      books.some(function (book) {
        return !book.metaLoaded && !book.metaSettled;
      })
    ) {
      slides.push({
        kind: "genres",
        label: "Genres",
        books: [],
        draw: function (ctx, images, theme, page, total) {
          drawWaitingSlide(ctx, "The genre", "Looking up genres with the covers…", theme, page, total);
        },
      });
    }

    if (state.source === "goodreads") {
      const shelfCounts = countTags(books, function (book) {
        return book.tags || [];
      });
      if (shelfCounts.length >= 2) {
        slides.push({
          kind: "shelves",
          label: "Shelves",
          books: [],
          draw: function (ctx, images, theme, page, total) {
            drawBarsSlide(ctx, "Your shelves", shelfCounts.slice(0, 6), theme, page, total);
          },
        });
      }
      const formatCounts = countTags(books, function (book) {
        return book.format ? [book.format] : [];
      });
      if (formatCounts.length >= 2) {
        slides.push({
          kind: "formats",
          label: "Formats",
          books: [],
          draw: function (ctx, images, theme, page, total) {
            drawBarsSlide(ctx, "Formats", formatCounts.slice(0, 6), theme, page, total);
          },
        });
      }
      const dated = books
        .filter(function (book) {
          return book.pubYear;
        })
        .sort(function (a, b) {
          return a.pubYear - b.pubYear;
        });
      if (dated.length >= 2 && dated[0].id !== dated[dated.length - 1].id) {
        const oldest = dated[0];
        const newest = dated[dated.length - 1];
        slides.push({
          kind: "published",
          label: "Oldest & newest",
          books: [oldest, newest],
          draw: function (ctx, images, theme, page, total) {
            drawLengthSlide(ctx, images[0], oldest, images[1], newest, theme, page, total, {
              kicker: "THE TIMELINE",
              headline: "Oldest & newest",
              leftLabel: "Oldest",
              rightLabel: "Newest",
              detail: function (book) {
                return String(book.pubYear);
              },
            });
          },
        });
      }
    }

    return slides;
  }

  function genreFamilyNote(nonfiction, fiction) {
    const total = nonfiction + fiction;
    if (total < 2) return "";
    if (nonfiction >= fiction) {
      if (nonfiction === total) return "All " + total + " are nonfiction";
      return nonfiction + " of " + total + " are nonfiction";
    }
    if (fiction === total) return "All " + total + " are fiction";
    return fiction + " of " + total + " are fiction";
  }

  function genreBreakdown(books) {
    const counts = {};
    const families = {};
    const order = [];
    let nonfiction = 0;
    let fiction = 0;
    books.forEach(function (book) {
      const shelf = shelfForBook(book.genres || []);
      if (!shelf) return;
      if (!counts[shelf.name]) {
        order.push(shelf.name);
        families[shelf.name] = shelf.family;
      }
      counts[shelf.name] = (counts[shelf.name] || 0) + 1;
      if (shelf.family === "nonfiction") nonfiction += 1;
      else if (shelf.family === "fiction") fiction += 1;
    });
    const specificNonfiction = order.some(function (name) {
      return families[name] === "nonfiction" && name !== "Nonfiction";
    });
    const slices = order
      .map(function (name) {
        const label = name === "Nonfiction" && specificNonfiction ? "Other nonfiction" : name;
        return { name: label, count: counts[name] };
      })
      .sort(function (a, b) {
        return b.count - a.count;
      });
    return {
      slices: slices,
      note: genreFamilyNote(nonfiction, fiction),
    };
  }

  function countTags(books, getter) {
    const counts = {};
    books.forEach(function (book) {
      getter(book).forEach(function (tag) {
        const key = tag;
        counts[key] = (counts[key] || 0) + 1;
      });
    });
    return Object.keys(counts)
      .map(function (name) {
        return { name: name, count: counts[name] };
      })
      .sort(function (a, b) {
        return b.count - a.count;
      });
  }

  function starsLabel(value) {
    if (value == null) return "unrated";
    if (value === 5) return "5 stars";
    return value + " stars";
  }

  function busiestMonth(books) {
    const counts = {};
    books.forEach(function (book) {
      if (!book.month) return;
      counts[book.month] = (counts[book.month] || 0) + 1;
    });
    let bestCount = 0;
    Object.keys(counts).forEach(function (month) {
      if (counts[month] > bestCount) bestCount = counts[month];
    });
    if (!bestCount) return null;
    const months = Object.keys(counts)
      .map(Number)
      .filter(function (month) {
        return counts[month] === bestCount;
      })
      .sort(function (a, b) {
        return a - b;
      });
    return { months: months, count: bestCount };
  }

  function topAuthor(books) {
    const counts = {};
    const order = [];
    books.forEach(function (book) {
      const name = firstAuthor(book.authors);
      if (!name) return;
      if (!counts[name]) order.push(name);
      counts[name] = (counts[name] || 0) + 1;
    });
    let bestCount = 0;
    order.forEach(function (name) {
      if (counts[name] > bestCount) bestCount = counts[name];
    });
    if (bestCount < 2) return null;
    return {
      names: order.filter(function (name) {
        return counts[name] === bestCount;
      }),
      count: bestCount,
    };
  }

  function totalPages(books) {
    return books.reduce(function (sum, book) {
      return sum + (book.pages > 0 ? book.pages : 0);
    }, 0);
  }

  function averageFinishDays(books) {
    const known = books.filter(function (book) {
      return book.daysToFinish != null && book.daysToFinish > 0;
    });
    if (!known.length) return null;
    const sum = known.reduce(function (total, book) {
      return total + book.daysToFinish;
    }, 0);
    return Math.max(1, Math.round(sum / known.length));
  }

  function joinStatNames(names) {
    if (names.length <= 1) return names[0] || "";
    if (names.length === 2) return names[0] + " & " + names[1];
    return names[0] + ", " + names[1] + " & " + (names.length - 2) + " more";
  }

  function recapLines(books) {
    const lines = [];
    const avg = averageRating(books);
    const busy = busiestMonth(books);
    const author = topAuthor(books);
    const pages = totalPages(books);
    const days = averageFinishDays(books);
    if (avg != null) lines.push("Average rating: " + avg + " ★");
    if (busy) {
      const label = busy.months.length > 1 ? "Busiest months: " : "Busiest month: ";
      lines.push(label + joinStatNames(busy.months.map(function (month) {
        return MONTH_NAMES[month - 1];
      })));
    }
    if (author) {
      const label = author.names.length > 1 ? "Most read authors: " : "Most read author: ";
      lines.push(label + joinStatNames(author.names));
    }
    if (pages) lines.push("Pages logged: " + pages.toLocaleString());
    if (days != null) lines.push("Average time to finish: " + days + (days === 1 ? " day" : " days"));
    return lines;
  }

  function monthSeries(books) {
    const bookCounts = [];
    const pageCounts = [];
    for (let i = 0; i < 12; i += 1) {
      bookCounts.push(0);
      pageCounts.push(0);
    }
    books.forEach(function (book) {
      if (!book.month || book.month < 1 || book.month > 12) return;
      const index = book.month - 1;
      bookCounts[index] += 1;
      if (book.pages > 0) pageCounts[index] += book.pages;
    });
    return { books: bookCounts, pages: pageCounts };
  }

  function niceCeiling(value, steps) {
    if (value <= 0) return steps;
    const rough = value / steps;
    const mag = Math.pow(10, Math.floor(Math.log10(rough)));
    const norm = rough / mag;
    let nice = 10;
    if (norm <= 1) nice = 1;
    else if (norm <= 2) nice = 2;
    else if (norm <= 2.5) nice = 2.5;
    else if (norm <= 5) nice = 5;
    const max = nice * mag * steps;
    return max + 0.0001 < value ? niceCeiling(value * 1.01, steps) : max;
  }

  function niceBookMax(value) {
    if (value <= 2) return 2;
    if (value <= 4) return 4;
    if (value <= 6) return 6;
    if (value <= 8) return 8;
    if (value <= 10) return 10;
    return niceCeiling(value, 4);
  }

  function withOther(counts, limit) {
    if (counts.length <= limit) return counts.slice();
    const head = counts.slice(0, limit - 1);
    const extra = counts.slice(limit - 1).reduce(function (sum, item) {
      return sum + item.count;
    }, 0);
    if (extra > 0) head.push({ name: "Other", count: extra });
    return head;
  }

  function titleWord(name) {
    const text = String(name || "");
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  const VIBE_RULES = [
    { need: ["emotional", "adventurous", "dark"], label: "Beautifully haunted" },
    { need: ["reflective", "adventurous", "dark"], label: "Existential adventurer" },
    { need: ["reflective", "emotional", "dark"], label: "Quietly haunted" },
    { need: ["adventurous", "hopeful", "dark"], label: "Hope in the dark" },
    { need: ["emotional", "dark"], label: "Beautifully haunted" },
    { need: ["adventurous", "dark"], label: "Existential adventurer" },
    { need: ["reflective", "dark"], label: "After-dark thinker" },
    { need: ["emotional", "reflective"], label: "Tender and thoughtful" },
    { need: ["emotional", "sad"], label: "Bittersweet heart" },
    { need: ["emotional", "hopeful"], label: "Hopeful heart" },
    { need: ["emotional", "romantic"], label: "Hopeless romantic" },
    { need: ["emotional", "adventurous"], label: "Heart on the road" },
    { need: ["mysterious", "dark"], label: "Shadow chaser" },
    { need: ["mysterious", "tense"], label: "On the case" },
    { need: ["mysterious", "adventurous"], label: "Curious explorer" },
    { need: ["mysterious", "reflective"], label: "Quiet enigma" },
    { need: ["hopeful", "adventurous"], label: "Hopeful adventurer" },
    { need: ["hopeful", "lighthearted"], label: "Sunny side" },
    { need: ["hopeful", "relaxing"], label: "Soft landing" },
    { need: ["hopeful", "inspiring"], label: "Lit from within" },
    { need: ["funny", "lighthearted"], label: "Easy laughter" },
    { need: ["funny", "emotional"], label: "Laughing and aching" },
    { need: ["funny", "adventurous"], label: "Chaotic good" },
    { need: ["romantic", "adventurous"], label: "Star-crossed" },
    { need: ["romantic", "hopeful"], label: "Starry optimist" },
    { need: ["sad", "dark"], label: "Midnight melancholy" },
    { need: ["sad", "reflective"], label: "Gentle melancholy" },
    { need: ["tense", "adventurous"], label: "High-wire" },
    { need: ["tense", "dark"], label: "Pulse in the dark" },
    { need: ["relaxing", "lighthearted"], label: "Cozy escape" },
    { need: ["informative", "challenging"], label: "Deep study" },
    { need: ["informative", "inspiring"], label: "Curious spark" },
    { need: ["informative", "reflective"], label: "Quiet scholar" },
    { need: ["challenging", "dark"], label: "Unflinching" },
    { need: ["challenging", "reflective"], label: "Heavy thoughts" },
    { need: ["lighthearted", "adventurous"], label: "Sunny wanderer" },
    { need: ["inspiring", "adventurous"], label: "Bold and rising" },
  ];

  const VIBE_SOLO = {
    adventurous: "Restless wanderer",
    challenging: "In it for the hard parts",
    dark: "After-dark reader",
    emotional: "All feeling",
    funny: "Here for the jokes",
    hopeful: "Looking for light",
    informative: "Here to learn",
    inspiring: "Looking up",
    lighthearted: "Keeping it light",
    mysterious: "Drawn to riddles",
    reflective: "Quiet mind",
    relaxing: "Reading to exhale",
    romantic: "In it for the love",
    sad: "Tender and blue",
    tense: "On the edge",
  };

  function vibeRanksBetter(lenA, ranksA, lenB, ranksB) {
    if (lenA !== lenB) return lenA > lenB;
    for (let i = 0; i < ranksA.length; i += 1) {
      if (ranksA[i] !== ranksB[i]) return ranksA[i] < ranksB[i];
    }
    return false;
  }

  function vibeFromMoods(items) {
    const top = items
      .filter(function (item) {
        const name = String(item.name || "").toLowerCase();
        return name && name !== "other";
      })
      .slice(0, 3);
    if (!top.length) return "";
    const rank = {};
    top.forEach(function (item, i) {
      rank[String(item.name).toLowerCase()] = i;
    });
    let best = null;
    VIBE_RULES.forEach(function (rule) {
      const ranks = [];
      for (let i = 0; i < rule.need.length; i += 1) {
        if (!(rule.need[i] in rank)) return;
        ranks.push(rank[rule.need[i]]);
      }
      ranks.sort(function (a, b) {
        return a - b;
      });
      if (!best || vibeRanksBetter(rule.need.length, ranks, best.len, best.ranks)) {
        best = { len: rule.need.length, ranks: ranks, label: rule.label };
      }
    });
    if (best) return best.label;
    const first = String(top[0].name).toLowerCase();
    if (VIBE_SOLO[first]) return VIBE_SOLO[first];
    return "Mostly " + first;
  }

  function averageRating(books) {
    const rated = books.filter(function (book) {
      return book.ratingValue != null;
    });
    if (!rated.length) return null;
    const sum = rated.reduce(function (total, book) {
      return total + book.ratingValue;
    }, 0);
    return Math.round((sum / rated.length) * 100) / 100;
  }

  const COVER_HOLD_MS = 5000;
  let coverRefreshDeadline = 0;
  let coverRefreshTimer = null;
  let quietTimer = null;

  function selectedCoversPending() {
    return selectedBooks().some(function (book) {
      return !book.metaLoaded && !book.coverGaveUp;
    });
  }

  function setStoryLoading(on) {
    if (els.stage) els.stage.classList.toggle("is-loading", !!on);
    if (els.storyLoading) els.storyLoading.hidden = !on;
  }

  function presentStory() {
    if (selectedCoversPending()) beginCoverHold();
    else renderStory();
  }

  function beginCoverHold() {
    if (!coverRefreshDeadline) {
      coverRefreshDeadline = Date.now() + COVER_HOLD_MS;
      setStoryLoading(true);
    }
    scheduleCoverFlush();
  }

  function scheduleCoverFlush() {
    window.clearTimeout(coverRefreshTimer);
    const remaining = Math.max(0, coverRefreshDeadline - Date.now());
    const delay = selectedCoversPending() ? remaining : Math.min(remaining, 400);
    coverRefreshTimer = window.setTimeout(function () {
      coverRefreshTimer = null;
      if (coverRefreshDeadline && selectedCoversPending() && Date.now() + 30 < coverRefreshDeadline) {
        scheduleCoverFlush();
        return;
      }
      coverRefreshDeadline = 0;
      paintStory();
    }, delay);
  }

  function noteStoryCover(book) {
    if (book) patchCover(book);
    if (book && state.selectedIds.indexOf(book.id) === -1) return;
    if (coverRefreshDeadline) scheduleCoverFlush();
    else quietStoryRefresh();
  }

  function noteStoryMeta() {
    if (coverRefreshDeadline) scheduleCoverFlush();
    else quietStoryRefresh();
  }

  function quietStoryRefresh() {
    window.clearTimeout(quietTimer);
    quietTimer = window.setTimeout(function () {
      quietTimer = null;
      if (coverRefreshDeadline) return;
      paintStory();
    }, 700);
  }

  function renderStory() {
    if (coverRefreshDeadline) return Promise.resolve();
    return paintStory();
  }

  function paintStory() {
    const token = (renderToken += 1);
    const books = selectedBooks();
    const perPage = booksPerPage();
    const pages = books.length ? chunkBooks(books, perPage) : [];
    const stats = els.includeStats && els.includeStats.checked ? buildStatSlides(books) : [];
    const totalSlides = 1 + pages.length + stats.length;
    const theme = currentTheme();
    const title = els.title.value || "My 2026 Reads";
    const sampleGrid = packGrid(Math.min(perPage, books.length || perPage));

    els.slideSummary.textContent =
      totalSlides +
      (STORY.height === 1080 ? " posts" : " stories") +
      " · title" +
      (pages.length ? " + " + books.length + " covers (" + perPage + "/page, " + sampleGrid.cols + "×" + sampleGrid.rows + ")" : "") +
      (stats.length ? " + " + stats.length + " stats" : "");

    const keepIndex = state.slideIndex;
    const jobs = [
      Promise.resolve({
        page: 1,
        label: "Title",
        draw: function (ctx) {
          drawTitleSlide(ctx, title, books.length, theme, 1, totalSlides);
        },
      }),
    ];
    pages.forEach(function (pageBooks, index) {
      const coverPage = index + 2;
      jobs.push(
        Promise.all(
          pageBooks.map(function (book) {
            return loadCoverImage(book);
          })
        ).then(function (images) {
          const grid = packGrid(pageBooks.length);
          return {
            page: coverPage,
            label: "Covers " + (index + 1),
            draw: function (ctx) {
              drawCoverSlide(ctx, images, grid, theme, coverPage, totalSlides);
            },
          };
        })
      );
    });
    stats.forEach(function (stat, index) {
      const statPage = 2 + pages.length + index;
      jobs.push(
        Promise.all(
          (stat.books || []).map(function (book) {
            return loadCoverImage(book);
          })
        ).then(function (images) {
          return {
            page: statPage,
            label: stat.label,
            draw: function (ctx) {
              stat.draw(ctx, images, theme, statPage, totalSlides);
            },
          };
        })
      );
    });

    return Promise.all([loadBackground(), ensureThemeFont(theme)].concat(jobs)).then(function (results) {
      if (token !== renderToken) return;
      commitSlides(results.slice(2), keepIndex);
      setStoryLoading(false);
    }, function () {
      if (token !== renderToken) return;
      setStoryLoading(false);
    });
  }

  function slideKind(label) {
    return String(label || "story")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function easeOut(u) {
    const t = Math.max(0, Math.min(1, u));
    return 1 - Math.pow(1 - t, 3);
  }

  function motionLinear() {
    if (motionNow == null && prefersReducedMotion()) return 1;
    if (!motion || motion.done || drawingIndex !== motion.index || !motion.duration) return 1;
    const now = motionNow == null ? performance.now() : motionNow;
    return Math.max(0, Math.min(1, (now - motion.start) / motion.duration));
  }

  function animP() {
    const u = motionLinear();
    return u >= 1 ? 1 : easeOut(u);
  }

  function chartP() {
    const u = motionLinear();
    if (u >= 1) return 1;
    const t = Math.max(0, Math.min(1, u));
    return t * t * (3 - 2 * t);
  }

  function delayedP(start) {
    const u = motionLinear();
    if (u >= 1) return 1;
    const local = (u - start) / (1 - start);
    if (local <= 0) return 0;
    if (local >= 1) return 1;
    return easeOut(local);
  }

  function revealAt(i, count) {
    const u = motionLinear();
    if (u >= 1) return 1;
    const span = 0.55;
    const start = count <= 1 ? 0 : (i / (count - 1)) * span;
    const local = (u - start) / (1 - span);
    if (local <= 0) return 0;
    if (local >= 1) return 1;
    return easeOut(local);
  }

  function fadeUp(ctx, t, dy, draw) {
    if (t <= 0.001) return;
    if (t >= 0.999) {
      draw();
      return;
    }
    ctx.save();
    ctx.globalAlpha *= t;
    ctx.translate(0, (1 - t) * dy);
    draw();
    ctx.restore();
  }

  function shownInt(n) {
    if (animP() >= 1) return n;
    return Math.round(n * animP());
  }

  function paintSlide(index) {
    const draw = slideDraws[index];
    const phone = els.strip.querySelectorAll(".phone")[index];
    const canvas = phone && phone.querySelector("canvas");
    if (!canvas || !draw) return;
    drawingIndex = index;
    draw(canvas.getContext("2d"));
    drawingIndex = -1;
  }

  function settleMotion() {
    if (!motion || motion.done) return;
    const index = motion.index;
    motion.done = true;
    window.cancelAnimationFrame(motionFrame);
    paintSlide(index);
  }

  function pumpMotion() {
    if (videoRecording) return;
    window.cancelAnimationFrame(motionFrame);
    if (!motion || motion.done) return;
    function tick() {
      if (!motion || motion.done) return;
      paintSlide(motion.index);
      if (!motion || motion.done) return;
      if (performance.now() - motion.start < motion.duration) {
        motionFrame = window.requestAnimationFrame(tick);
      } else {
        motion.done = true;
        paintSlide(motion.index);
      }
    }
    motionFrame = window.requestAnimationFrame(tick);
  }

  function armMotion(index, count) {
    if (videoRecording) return;
    const i = Math.max(0, Math.min(index, Math.max(0, count - 1)));
    window.cancelAnimationFrame(motionFrame);
    if (prefersReducedMotion()) {
      motion = { index: i, start: 0, duration: 0, done: true };
      return;
    }
    motion = { index: i, start: performance.now(), duration: MOTION_MS, done: false };
  }

  function playSlide(index) {
    if (videoRecording || !slideDraws.length) return;
    const i = Math.max(0, Math.min(index, slideDraws.length - 1));
    if (motion && !motion.done && motion.index !== i) settleMotion();
    armMotion(i, slideDraws.length);
    paintSlide(i);
    if (motion && !motion.done) pumpMotion();
  }

  function beginTitleMotion(count, goal) {
    const key = count + ":" + goal;
    if (key === titleKey) return;
    const first = titleKey === "";
    titleKey = key;
    if (videoRecording || first || state.slideIndex !== 0 || prefersReducedMotion()) return;
    motion = { index: 0, start: performance.now(), duration: MOTION_MS, done: false };
  }

  function commitSlides(slides, keepIndex) {
    slideDraws = slides.map(function (slide) {
      return slide.draw;
    });
    slideKinds = slides.map(function (slide) {
      return slideKind(slide.label);
    });
    const existing = els.strip.querySelectorAll(".phone");
    const reusable =
      existing.length === slides.length &&
      slides.every(function (slide, i) {
        const canvas = existing[i].querySelector("canvas");
        return (
          existing[i].dataset.kind === slideKind(slide.label) &&
          canvas &&
          canvas.width === STORY.width &&
          canvas.height === STORY.height
        );
      });
    if (reusable) {
      slides.forEach(function (slide, i) {
        const canvas = existing[i].querySelector("canvas");
        drawingIndex = i;
        slide.draw(canvas.getContext("2d"));
        drawingIndex = -1;
        const caption = existing[i].querySelector(".phone-label");
        if (caption) caption.textContent = slide.page + " / " + slides.length + " · " + slide.label;
        canvas.setAttribute("aria-label", slide.label + " story " + slide.page + " of " + slides.length);
      });
      showSlide(keepIndex, true);
      if (motion && !motion.done) pumpMotion();
      return;
    }
    const nextIndex = Math.max(0, Math.min(keepIndex, slides.length - 1));
    const nextKind = slides[nextIndex] ? slideKind(slides[nextIndex].label) : "";
    const prevPhone = existing[nextIndex];
    const prevKind = prevPhone ? prevPhone.dataset.kind : "";
    const prevCanvas = prevPhone && prevPhone.querySelector("canvas");
    const formatChanged = !!(
      prevCanvas &&
      (prevCanvas.width !== STORY.width || prevCanvas.height !== STORY.height)
    );
    const replay = !existing.length || formatChanged || nextKind !== prevKind;
    if (replay) armMotion(nextIndex, slides.length);
    const frag = document.createDocumentFragment();
    slides.forEach(function (slide, i) {
      const phone = makePhone(slide.page, slides.length, slide.label);
      drawingIndex = i;
      slide.draw(phone.canvas.getContext("2d"));
      drawingIndex = -1;
      frag.appendChild(phone.wrap);
    });
    els.strip.replaceChildren(frag);
    showSlide(keepIndex, true);
    if (!videoRecording && replay && motion && !motion.done) motion.start = performance.now();
    if (!videoRecording && motion && !motion.done) {
      if (replay) paintSlide(motion.index);
      pumpMotion();
    }
  }

  function currentTheme() {
    const preset = state.bgPhoto ? THEMES.midnight : THEMES.blush;
    const bg = state.bgPhoto ? preset.bg : (els.solidColor ? els.solidColor.value : preset.bg);
    const ink = els.textColor ? els.textColor.value : preset.ink;
    return {
      bg: bg,
      ink: ink,
      accent: els.accentColor ? els.accentColor.value : preset.accent,
      muted: mixHex(ink, bg, 0.42),
      font: els.fontFamily ? els.fontFamily.value : "Bebas Neue",
      size: els.textSize ? Number(els.textSize.value) : 1.22,
    };
  }

  function titleCanvas(theme, px) {
    return Math.round(px * (theme.size || 1));
  }

  function uiCanvas(theme, px) {
    return Math.round(Math.max(px, 30) * (theme.size || 1) * 1.55);
  }

  function fontTitle(theme, px) {
    const display = theme.font === "Bebas Neue" || theme.font === "Outfit";
    const style = display ? "" : "italic ";
    const fallback = display ? "Outfit, sans-serif" : "Georgia, serif";
    return style + titleCanvas(theme, px) + "px '" + theme.font + "', " + fallback;
  }

  function fontTitleExact(theme, canvasPx) {
    const display = theme.font === "Bebas Neue" || theme.font === "Outfit";
    const style = display ? "" : "italic ";
    const fallback = display ? "Outfit, sans-serif" : "Georgia, serif";
    return style + Math.round(canvasPx) + "px '" + theme.font + "', " + fallback;
  }

  function fontUi(theme, px, weight) {
    return (weight ? weight + " " : "") + uiCanvas(theme, px) + "px '" + theme.font + "', Outfit, sans-serif";
  }

  function fitTitle(ctx, theme, text, maxW, specPx) {
    let size = titleCanvas(theme, specPx);
    ctx.font = fontTitleExact(theme, size);
    while (size > 22 && ctx.measureText(text).width > maxW) {
      size -= 1;
      ctx.font = fontTitleExact(theme, size);
    }
    return size;
  }

  function paintRecapLine(ctx, theme, line, y) {
    const maxW = STORY.width - 120;
    let size = uiCanvas(theme, isPost() ? 26 : 32);
    ctx.font = size + "px '" + theme.font + "', Outfit, sans-serif";
    while (size > 26 && ctx.measureText(line).width > maxW) {
      size -= 2;
      ctx.font = size + "px '" + theme.font + "', Outfit, sans-serif";
    }
    ctx.fillStyle = theme.ink;
    ctx.textAlign = "center";
    ctx.fillText(line, STORY.width / 2, y);
  }

  function ensureThemeFont(theme) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return document.fonts.load(fontTitle(theme, 80)).catch(function () {
      return null;
    });
  }

  function hexLum(hex) {
    const h = String(hex || "").replace("#", "");
    const full = h.length === 3 ? h[0] + h[0] + h[1] + h[1] + h[2] + h[2] : h;
    if (full.length < 6) return 0.5;
    const r = parseInt(full.slice(0, 2), 16) / 255;
    const g = parseInt(full.slice(2, 4), 16) / 255;
    const b = parseInt(full.slice(4, 6), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function inkOn(fill, theme) {
    return hexLum(fill) > 0.62 ? theme.ink : theme.bg;
  }

  function percentsSum100(counts) {
    const sum =
      counts.reduce(function (n, c) {
        return n + c;
      }, 0) || 1;
    const raw = counts.map(function (c) {
      return (c / sum) * 100;
    });
    const floors = raw.map(function (v) {
      return Math.floor(v);
    });
    let leftover =
      100 -
      floors.reduce(function (n, v) {
        return n + v;
      }, 0);
    const order = raw
      .map(function (v, i) {
        return { i: i, frac: v - Math.floor(v) };
      })
      .sort(function (a, b) {
        return b.frac - a.frac;
      });
    const out = floors.slice();
    let k = 0;
    while (leftover > 0 && order.length) {
      out[order[k % order.length].i] += 1;
      leftover -= 1;
      k += 1;
    }
    return out;
  }

  function mixHex(a, b, t) {
    function parse(hex) {
      let h = hex.replace("#", "");
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    const A = parse(a);
    const B = parse(b);
    const m = A.map(function (v, i) {
      return Math.round(v * (1 - t) + B[i] * t);
    });
    return (
      "#" +
      m
        .map(function (v) {
          return v.toString(16).padStart(2, "0");
        })
        .join("")
    );
  }

  function hexToRgba(hex, alpha) {
    const h = hex.replace("#", "");
    const full = h.length === 3 ? h[0] + h[0] + h[1] + h[1] + h[2] + h[2] : h;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function applyBackground(photo, selectedEl) {
    state.bgPhoto = photo && photo.url ? photo : null;
    state.bgImage = null;
    Array.prototype.forEach.call(els.bgPicks.children, function (child) {
      child.classList.toggle("selected", child === selectedEl);
    });
    if (photo && photo.creditUrl) {
      els.bgCredit.innerHTML = photo.credit.replace(
        "Unsplash",
        '<a href="' + photo.creditUrl + '" target="_blank" rel="noreferrer">Unsplash</a>'
      );
    } else {
      els.bgCredit.textContent = photo && photo.credit ? photo.credit : "Solid color (no photo).";
    }
    if (els.textColor && els.textColor.dataset.touched !== "1") {
      els.textColor.value = state.bgPhoto ? THEMES.midnight.ink : THEMES.blush.ink;
    }
    if (els.accentColor && els.accentColor.dataset.touched !== "1") {
      els.accentColor.value = state.bgPhoto ? "#f5cc00" : THEMES.blush.accent;
    }
    syncBgColorVisibility();
    renderStory();
  }

  function thumbUrl(url) {
    return url.replace("w=1080&h=1920", "w=180&h=320");
  }

  function showSwatchWhenLoaded(btn, url) {
    btn.hidden = true;
    const probe = new Image();
    probe.onload = function () {
      if (!probe.naturalWidth) {
        btn.remove();
        return;
      }
      btn.style.backgroundImage = "url('" + url.replace(/'/g, "%27") + "')";
      btn.hidden = false;
    };
    probe.onerror = function () {
      btn.remove();
    };
    probe.src = url;
  }

  function initBgPicks() {
    els.bgPicks.innerHTML = "";
    UNSPLASH_PHOTOS.forEach(function (photo) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bg-swatch" + (photo.url ? "" : " solid") + (photo.id === "solid" ? " selected" : "");
      btn.title = photo.credit;
      if (photo.url) showSwatchWhenLoaded(btn, thumbUrl(photo.url));
      else {
        btn.textContent = "Solid";
        btn.style.backgroundColor = els.solidColor ? els.solidColor.value : THEMES.blush.bg;
      }
      btn.addEventListener("click", function () {
        applyBackground(photo.url ? photo : { credit: photo.credit }, btn);
      });
      els.bgPicks.appendChild(btn);
    });

    const uploadBtn = document.createElement("button");
    uploadBtn.type = "button";
    uploadBtn.className = "bg-swatch upload";
    uploadBtn.title = "Upload a photo from your computer";
    uploadBtn.textContent = "Upload";
    uploadBtn.addEventListener("click", function () {
      if (state.customBgPhoto && state.bgPhoto !== state.customBgPhoto) {
        applyBackground(state.customBgPhoto, uploadBtn);
        return;
      }
      if (els.bgUpload) els.bgUpload.click();
    });
    els.bgPicks.appendChild(uploadBtn);
    els.bgUploadSwatch = uploadBtn;

    if (els.bgUpload) {
      els.bgUpload.addEventListener("change", function () {
        const file = els.bgUpload.files && els.bgUpload.files[0];
        els.bgUpload.value = "";
        if (!file || file.type.indexOf("image/") !== 0) return;
        if (state.customBgUrl) URL.revokeObjectURL(state.customBgUrl);
        const url = URL.createObjectURL(file);
        state.customBgUrl = url;
        const photo = {
          id: "upload",
          url: url,
          credit: file.name + " · on this device",
          local: true,
        };
        state.customBgPhoto = photo;
        uploadBtn.style.backgroundImage = "url('" + url + "')";
        uploadBtn.classList.add("has-photo");
        uploadBtn.textContent = "Your photo";
        applyBackground(photo, uploadBtn);
      });
    }
    syncBgColorVisibility();
  }

  function syncBgColorVisibility() {
    if (els.bgColorLabel) els.bgColorLabel.hidden = !!state.bgPhoto;
    if (els.bgBlurLabel) els.bgBlurLabel.hidden = !state.bgPhoto;
  }

  function syncSolidSwatch() {
    const solidBtn = els.bgPicks.querySelector(".bg-swatch.solid");
    if (solidBtn && els.solidColor) solidBtn.style.backgroundColor = els.solidColor.value;
  }

  function loadBackground() {
    const url = state.bgPhoto && state.bgPhoto.url;
    if (!url) {
      state.bgImage = null;
      return Promise.resolve();
    }
    if (state.bgImage && state.bgImage._src === url) return Promise.resolve();
    const local = state.bgPhoto.local || url.indexOf("blob:") === 0 || url.indexOf("data:") === 0;
    return new Promise(function (resolve) {
      const image = new Image();
      if (!local) image.crossOrigin = "anonymous";
      image.onload = function () {
        image._src = url;
        state.bgImage = image;
        resolve();
      };
      image.onerror = function () {
        state.bgImage = null;
        resolve();
      };
      image.src = local ? url : proxiedCover(url);
    });
  }

  function slideCount() {
    return els.strip.querySelectorAll(".phone").length;
  }

  function slideWidth() {
    return els.viewport.clientWidth || 280;
  }

  function sizeSlides() {
    const w = slideWidth() + "px";
    Array.prototype.forEach.call(els.strip.querySelectorAll(".phone"), function (phone) {
      phone.style.flex = "0 0 " + w;
      phone.style.width = w;
    });
  }

  function showSlide(index, instant) {
    const total = slideCount();
    if (!total) return;
    const prev = state.slideIndex;
    state.slideIndex = Math.max(0, Math.min(index, total - 1));
    sizeSlides();
    if (instant) els.strip.classList.add("no-anim");
    else els.strip.classList.remove("no-anim");
    els.strip.style.transform = "translateX(-" + state.slideIndex * slideWidth() + "px)";
    els.prevStory.disabled = videoRecording || state.slideIndex === 0;
    els.nextStory.disabled = videoRecording || state.slideIndex >= total - 1;
    const current = els.strip.querySelectorAll(".phone")[state.slideIndex];
    const label = current ? current.querySelector(".phone-label") : null;
    if (els.slideCaption && label) {
      els.slideCaption.textContent = label.textContent + ". Swipe or use the arrows. Upload in this order.";
    }
    if (instant) {
      window.requestAnimationFrame(function () {
        els.strip.classList.remove("no-anim");
      });
    }
    if (!videoRecording && !instant && state.slideIndex !== prev) playSlide(state.slideIndex);
  }

  function bindSwipe(viewport) {
    let startX = 0;
    let delta = 0;
    let dragging = false;
    viewport.addEventListener("pointerdown", function (event) {
      if (videoRecording) return;
      dragging = true;
      startX = event.clientX;
      delta = 0;
      viewport.classList.add("dragging");
      viewport.setPointerCapture(event.pointerId);
      els.strip.classList.add("no-anim");
    });
    viewport.addEventListener("pointermove", function (event) {
      if (!dragging) return;
      delta = event.clientX - startX;
      els.strip.style.transform = "translateX(" + (-state.slideIndex * slideWidth() + delta) + "px)";
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove("dragging");
      els.strip.classList.remove("no-anim");
      if (delta < -50) showSlide(state.slideIndex + 1);
      else if (delta > 50) showSlide(state.slideIndex - 1);
      else showSlide(state.slideIndex);
      delta = 0;
    }
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
  }

  function makePhone(page, total, label) {
    const wrap = document.createElement("div");
    wrap.className = "phone";
    wrap.dataset.kind = String(label || "story").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const canvas = document.createElement("canvas");
    canvas.width = STORY.width;
    canvas.height = STORY.height;
    canvas.setAttribute("aria-label", label + " story " + page + " of " + total);
    const caption = document.createElement("p");
    caption.className = "phone-label";
    caption.textContent = page + " / " + total + " · " + label;
    wrap.appendChild(canvas);
    wrap.appendChild(caption);
    return { wrap: wrap, canvas: canvas };
  }

  function paintBase(ctx, theme, seed) {
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, STORY.width, STORY.height);
    if (state.bgImage) {
      const img = state.bgImage;
      const blurOn = !!(els.bgBlur && els.bgBlur.checked);
      const blurPx = blurOn ? 36 : 0;
      const scale = Math.max(STORY.width / img.width, STORY.height / img.height) * (blurOn ? 1.12 : 1);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.save();
      if (blurOn) ctx.filter = "blur(" + blurPx + "px)";
      ctx.globalAlpha = els.bgOpacity ? Number(els.bgOpacity.value) / 100 : 0.55;
      ctx.drawImage(img, (STORY.width - dw) / 2, (STORY.height - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      paintTexture(ctx, theme, seed);
    }
  }

  function drawPageMark(ctx, page, total, theme) {
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "center";
    if (isPost()) {
      const size = Math.round(24 * (theme.size || 1));
      ctx.font = fontTitleExact(theme, size);
      ctx.fillText(page + " / " + total, STORY.width / 2, STORY.height - 30);
      return;
    }
    ctx.font = fontUi(theme, 24);
    ctx.fillText(page + " / " + total, STORY.width / 2, STORY.height - Math.max(22, Math.round(uiCanvas(theme, 24) * 0.38)));
  }

  function drawRecapSlide(ctx, books, theme, page, total) {
    paintBase(ctx, theme, 2);
    const post = isPost();
    const lines = recapLines(books);
    const countLabel = books.length === 1 ? "book" : "books";
    const showChart = books.some(function (book) {
      return book.month;
    });
    const countPx = post ? 132 : 172;
    const countSize = titleCanvas(theme, countPx);
    const kickerSize = uiCanvas(theme, 20);
    const labelSize = uiCanvas(theme, post ? 24 : 30);
    const lineGap = uiCanvas(theme, post ? 24 : 28) + (post ? 26 : 36);
    const kickerAscent = Math.round(kickerSize * 0.78);
    const kickerToCount = Math.round(countSize * 0.88) + (post ? 14 : 22);
    const countToLabel = Math.round(labelSize * 0.9) + (post ? 4 : 8);
    const labelToLines = Math.round(lineGap * 0.72) + (post ? 16 : 28);
    const linesH = lines.length * lineGap;
    const recapH = kickerAscent + kickerToCount + countToLabel + labelToLines + linesH;
    const chartGap = showChart ? (post ? 28 : 40) : 0;
    const legendLead = post ? 46 : 52;
    const monthTail = post ? 34 : 42;
    const topPad = post ? 24 : 56;
    const bottomPad = post ? 70 : 96;
    const room =
      STORY.height - topPad - bottomPad - recapH - (showChart ? chartGap + legendLead + monthTail : 0);
    const plotH = showChart ? Math.max(post ? 140 : 240, Math.min(post ? 190 : 420, room)) : 0;
    const chartH = showChart ? chartGap + legendLead + plotH + monthTail : 0;
    const slack = STORY.height - topPad - bottomPad - recapH - chartH;
    const free = Math.max(0, slack);
    // Keep a modest, even gap between the count, the stats, and the chart.
    // The rest of the slack stays in the outer margins.
    const open = showChart ? Math.min(Math.round(free * 0.36), post ? 44 : 100) : 0;
    const above = (free - open) / 2;
    const kickerY = topPad + kickerAscent + above;
    const lineAscent = Math.round(uiCanvas(theme, post ? 26 : 32) * 0.72);
    const legendAscent = Math.round((post ? 22 : 26) * 0.5);
    const linesShift =
      showChart && lines.length
        ? Math.max(0, Math.min(open, (chartGap + open - labelToLines + lineAscent - legendAscent) / 2))
        : 0;

    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 20, "500");
    fadeUp(ctx, animP(), 16, function () {
      ctx.fillText("THE RECAP", STORY.width / 2, kickerY);
    });
    const countY = kickerY + kickerToCount;
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, countPx);
    fadeUp(ctx, delayedP(0.08), 22, function () {
      ctx.fillText(String(shownInt(books.length)), STORY.width / 2, countY);
    });
    const labelY = countY + countToLabel;
    ctx.font = fontUi(theme, post ? 24 : 30);
    ctx.fillStyle = theme.muted;
    fadeUp(ctx, delayedP(0.16), 14, function () {
      ctx.fillText(countLabel, STORY.width / 2, labelY);
    });
    let y = labelY + labelToLines + linesShift;
    lines.forEach(function (line, i) {
      fadeUp(ctx, revealAt(i, Math.max(lines.length, 1)), 16, function () {
        paintRecapLine(ctx, theme, line, y);
      });
      y += lineGap;
    });
    if (showChart) drawMonthChart(ctx, books, theme, y - lineGap + chartGap + open - linesShift, plotH);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "center";
    drawPageMark(ctx, page, total, theme);
  }

  function drawStatHeader(ctx, theme, kicker, headline, sub) {
    const kickerY = vy(220);
    const headY = vy(310);
    const subY = headY + Math.round(titleCanvas(theme, 72) * 0.55) + Math.round(uiCanvas(theme, 28) * 0.35);
    fadeUp(ctx, animP(), 16, function () {
      ctx.textAlign = "center";
      ctx.fillStyle = theme.accent;
      ctx.font = fontUi(theme, 22, "500");
      ctx.fillText(kicker, STORY.width / 2, kickerY);
      ctx.fillStyle = theme.ink;
      ctx.font = fontTitle(theme, 72);
      ctx.fillText(headline, STORY.width / 2, headY);
      if (sub) {
        ctx.fillStyle = theme.muted;
        ctx.font = fontUi(theme, 28);
        ctx.fillText(sub, STORY.width / 2, subY);
      }
    });
    return sub ? subY : headY;
  }

  function fitCoverGrid(count, bounds, maxCellW) {
    const grid = packGrid(count, 0, bounds);
    if (!maxCellW || grid.cellW <= maxCellW) return grid;
    const ratio = coverAspect();
    grid.cellW = maxCellW;
    grid.cellH = maxCellW / ratio;
    const cols = Math.max(1, Math.min(grid.cols, count));
    const rows = Math.max(1, Math.ceil(count / cols));
    const gridW = cols * grid.cellW + Math.max(0, cols - 1) * grid.gap;
    const gridH = rows * grid.cellH + Math.max(0, rows - 1) * grid.gap;
    const areaW = STORY.width - grid.pad * 2;
    const areaH = Math.max(200, STORY.height - grid.top - grid.bottom);
    grid.originX = grid.pad + (areaW - gridW) / 2;
    grid.originY = grid.top + (areaH - gridH) / 2;
    return grid;
  }

  function drawFiveStarSlide(ctx, images, totalFive, theme, page, total) {
    paintBase(ctx, theme, 3);
    ctx.textAlign = "center";
    const sub = totalFive === 1 ? "1 perfect rating" : shownInt(totalFive) + " books you rated 4.75+";
    const headerBottom = drawStatHeader(ctx, theme, "THE PERFECT SCORES", "5-star books", sub);
    const grid = packGrid(Math.max(images.length, 1), 0, {
      top: headerBottom + 50,
      bottom: 70,
      pad: 48,
    });
    images.forEach(function (entry, i) {
      const pos = coverCellOrigin(i, images.length, grid);
      drawCoverRevealed(ctx, entry, pos.x, pos.y, grid.cellW, grid.cellH, theme, revealAt(i, images.length));
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawSpotlightSlide(ctx, entry, theme, page, total, copy) {
    paintBase(ctx, theme, 4);
    ctx.textAlign = "center";
    const headerBottom = drawStatHeader(ctx, theme, copy.kicker, copy.headline, copy.detail);
    const cellW = 420;
    const cellH = Math.round(cellW / coverAspect());
    const coverX = (STORY.width - cellW) / 2;
    const titlePx = 42;
    const authorPx = 28;
    const titleSize = titleCanvas(theme, titlePx);
    const authorSize = titleCanvas(theme, authorPx);
    ctx.font = fontTitle(theme, titlePx);
    const titleLines = wrapText(ctx, entry && entry.book ? entry.book.title : "", cellW + 120).slice(0, 3);
    const titleGap = Math.round(titleSize * 1.45);
    const titleAscent = Math.round(titleSize * 0.8);
    const gapCover = 80;
    const gapAuthor = Math.round(titleSize * 1.2);
    const titleBlock = titleAscent + Math.max(0, titleLines.length - 1) * titleGap;
    const authorBlock = copy.sub ? gapAuthor + Math.round(authorSize * 0.8) : 0;
    const stackH = cellH + gapCover + titleBlock + authorBlock;
    const bodyTop = headerBottom + 48;
    const bodyBottom = STORY.height - 96;
    const coverY = bodyTop + Math.max(0, (bodyBottom - bodyTop - stackH) / 2) - 48;
    drawCoverRevealed(ctx, entry, coverX, coverY, cellW, cellH, theme, delayedP(0.1));
    const firstTitleY = coverY + cellH + gapCover + titleAscent;
    const lastTitleY = firstTitleY + Math.max(0, titleLines.length - 1) * titleGap;
    fadeUp(ctx, delayedP(0.42), 18, function () {
      ctx.textAlign = "center";
      ctx.fillStyle = theme.ink;
      ctx.font = fontTitle(theme, titlePx);
      titleLines.forEach(function (line, i) {
        ctx.fillText(line, STORY.width / 2, firstTitleY + i * titleGap);
      });
      if (copy.sub) {
        ctx.fillStyle = theme.muted;
        ctx.font = fontTitle(theme, authorPx);
        ctx.fillText(copy.sub, STORY.width / 2, lastTitleY + gapAuthor);
      }
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawLengthSlide(ctx, longEntry, longest, shortEntry, shortest, theme, page, total, copy) {
    const opts = copy || {
      kicker: "THE PAGE COUNT",
      headline: "Longest & shortest",
      leftLabel: "Marathon",
      rightLabel: "Sprint",
      detail: function (book) {
        return book.pages + " pages";
      },
    };
    paintBase(ctx, theme, 5);
    ctx.textAlign = "center";
    const headerBottom = drawStatHeader(ctx, theme, opts.kicker, opts.headline);
    const grid = packGrid(2, 0, { top: headerBottom + 36, bottom: 96, pad: 48 });
    const labelH = 52;
    const captionH = 168;
    const bodyTop = headerBottom + 36;
    const bodyBottom = STORY.height - 96;
    const clusterH = labelH + grid.cellH + captionH;
    grid.originY = bodyTop + Math.max(0, (bodyBottom - bodyTop - clusterH) / 2) + labelH;
    const pair = [
      { entry: longEntry, book: longest, label: opts.leftLabel },
      { entry: shortEntry, book: shortest, label: opts.rightLabel },
    ];
    pair.forEach(function (item, i) {
      const pos = coverCellOrigin(i, 2, grid);
      drawPair(ctx, item.entry, item.book, pos.x, pos.y, grid.cellW, grid.cellH, item.label, theme, opts.detail, revealAt(i, 2));
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawPair(ctx, entry, book, x, y, w, h, label, theme, detailFn, reveal) {
    const t = reveal == null ? 1 : reveal;
    if (t <= 0.001) return;
    ctx.save();
    if (t < 0.999) ctx.globalAlpha *= t;
    ctx.textAlign = "center";
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, 26);
    ctx.fillText(label, x + w / 2, y - 28);
    drawCover(ctx, entry, x, y, w, h, theme);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 34);
    const pairGap = Math.round(titleCanvas(theme, 34) * 1.22);
    wrapText(ctx, book.title, w).slice(0, 2).forEach(function (line, i) {
      ctx.fillText(line, x + w / 2, y + h + 58 + i * pairGap);
    });
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 28);
    const detail = detailFn ? detailFn(book) : book.pages + " pages";
    ctx.fillText(detail, x + w / 2, y + h + 58 + pairGap * 2 + Math.round(uiCanvas(theme, 28) * 0.7));
    ctx.restore();
  }

  function pieSliceColors(theme, count) {
    const dark = hexLum(theme.bg) < 0.45;
    const palette = dark
      ? [
          theme.accent,
          mixHex(theme.ink, theme.accent, 0.22),
          mixHex(theme.accent, theme.ink, 0.5),
          mixHex(theme.ink, theme.bg, 0.18),
          mixHex(theme.accent, theme.bg, 0.32),
          mixHex(theme.ink, theme.accent, 0.68),
        ]
      : [
          theme.accent,
          mixHex(theme.ink, theme.accent, 0.15),
          mixHex(theme.accent, "#e2b7ac", 0.38),
          mixHex(theme.ink, theme.bg, 0.42),
          "#b08978",
          mixHex(theme.accent, theme.bg, 0.58),
        ];
    const colors = [];
    for (let i = 0; i < count; i += 1) colors.push(palette[i % palette.length]);
    return colors;
  }

  function drawWaitingSlide(ctx, headline, note, theme, page, total) {
    paintBase(ctx, theme, 7);
    const post = isPost();
    ctx.textAlign = "center";
    fadeUp(ctx, animP(), 16, function () {
      ctx.fillStyle = theme.ink;
      ctx.font = fontTitle(theme, post ? 68 : 76);
      ctx.fillText(headline, STORY.width / 2, post ? STORY.height / 2 : vy(300));
      ctx.fillStyle = theme.muted;
      ctx.font = fontUi(theme, 28);
      ctx.fillText(note, STORY.width / 2, post ? STORY.height / 2 + 70 : vy(440));
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawPieSlide(ctx, headline, items, theme, page, total, vibe, note) {
    paintBase(ctx, theme, 7);
    const post = isPost();
    ctx.textAlign = "center";
    const headSpec = post ? 64 : 76;
    const headY = post
      ? 92 + Math.round(titleCanvas(theme, headSpec) * 0.8)
      : vy(210) + Math.round(titleCanvas(theme, headSpec) * 0.8);
    const vibeText = note || (vibe ? "Your vibe · " + vibe : "");
    const vibeGap = vibeText ? (post ? 52 : 64) : 0;
    fadeUp(ctx, animP(), 16, function () {
      ctx.fillStyle = theme.ink;
      ctx.font = fontTitle(theme, headSpec);
      ctx.fillText(headline, STORY.width / 2, headY);
      if (vibeText) {
        const vibeY = headY + Math.round(titleCanvas(theme, headSpec) * 0.42) + (post ? 20 : 28);
        ctx.textAlign = "center";
        fitTitle(ctx, theme, vibeText, STORY.width - 140, post ? 32 : 40);
        ctx.fillStyle = theme.accent;
        ctx.fillText(vibeText, STORY.width / 2, vibeY);
      }
    });

    const sum = items.reduce(function (n, item) {
      return n + item.count;
    }, 0) || 1;
    const colors = pieSliceColors(theme, items.length);
    const pcts = percentsSum100(
      items.map(function (item) {
        return item.count;
      })
    );
    const colW = post ? Math.min(460, Math.floor((STORY.width - 140) / 2)) : 430;
    const colGap = post ? 36 : 52;
    const nameSpec = post ? 34 : 40;
    const metaSpec = post ? 24 : 28;
    const nameH = titleCanvas(theme, nameSpec);
    const metaH = titleCanvas(theme, metaSpec);
    const rowH = nameH + metaH + (post ? 12 : 52);
    const cols = items.length <= 1 ? 1 : 2;
    const leftN = cols === 1 ? items.length : Math.ceil(items.length / 2);
    const legendRows = Math.max(1, leftN);
    const legendBottom = STORY.height - (post ? 148 : Math.max(96, uiCanvas(theme, 24) + 40));
    const legendY = legendBottom - legendRows * rowH;
    const pieTop = headY + Math.round(titleCanvas(theme, headSpec) * 0.25) + (post ? 16 : 24) + vibeGap;
    const pieBottom = legendY - (post ? 18 : 28);
    const cx = STORY.width / 2;
    const cy = (pieTop + pieBottom) / 2;
    const radius = Math.max(
      72,
      Math.min(STORY.width / 2 - (post ? 150 : 56), (pieBottom - pieTop) / 2, post ? 250 : STORY.width / 2 - 56)
    );
    const inner = Math.round(radius * 0.54);
    const sweepEnd = -Math.PI / 2 + Math.PI * 2 * animP();
    let angle = -Math.PI / 2;
    items.forEach(function (item, i) {
      const slice = (item.count / sum) * Math.PI * 2;
      const drawEnd = Math.min(angle + slice, sweepEnd);
      if (drawEnd > angle + 0.001) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, angle, drawEnd);
        ctx.closePath();
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.strokeStyle = theme.bg;
        ctx.lineWidth = Math.max(8, Math.round(radius * 0.03));
        ctx.stroke();
      }
      angle += slice;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = theme.bg;
    ctx.fill();

    const top = items[0];
    if (top) {
      ctx.textAlign = "center";
      ctx.fillStyle = theme.ink;
      let holeName = Math.round(inner * 0.2);
      ctx.font = fontTitleExact(theme, holeName);
      const maxHole = inner * 1.65;
      while (holeName > 20 && ctx.measureText(top.name).width > maxHole) {
        holeName -= 1;
        ctx.font = fontTitleExact(theme, holeName);
      }
      let holePct = Math.round(inner * 0.38);
      ctx.font = fontTitleExact(theme, holePct);
      while (holePct > 36 && ctx.measureText(pcts[0] + "%").width > maxHole) {
        holePct -= 1;
        ctx.font = fontTitleExact(theme, holePct);
      }
      const stack = holeName * 0.85 + holePct * 0.9 + 16;
      const nameY = cy - stack / 2 + holeName * 0.8;
      const pctY = nameY + holePct * 0.92 + 10;
      fadeUp(ctx, delayedP(0.48), 10, function () {
        ctx.textAlign = "center";
        ctx.fillStyle = theme.ink;
        ctx.font = fontTitleExact(theme, holeName);
        ctx.fillText(top.name, cx, nameY);
        ctx.fillStyle = theme.accent;
        ctx.font = fontTitleExact(theme, holePct);
        ctx.fillText(pcts[0] + "%", cx, pctY);
      });
    }

    const originX = (STORY.width - (cols === 1 ? colW : colW * 2 + colGap)) / 2;
    const swatch = Math.max(28, Math.round(nameH * 0.55));
    items.forEach(function (item, i) {
      const col = i < leftN ? 0 : 1;
      const row = i < leftN ? i : i - leftN;
      const x = originX + col * (colW + colGap);
      const y = legendY + row * rowH;
      fadeUp(ctx, delayedP(Math.min(0.78, 0.34 + i * 0.08)), 12, function () {
        roundRect(ctx, x, y + Math.round((nameH - swatch) / 2) + 6, swatch, swatch, 8);
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.textAlign = "left";
        ctx.fillStyle = theme.ink;
        let px = nameSpec;
        ctx.font = fontTitle(theme, px);
        const maxNameW = colW - swatch - 24;
        while (px > 26 && ctx.measureText(item.name).width > maxNameW) {
          px -= 1;
          ctx.font = fontTitle(theme, px);
        }
        const textX = x + swatch + 16;
        ctx.fillText(item.name, textX, y + 10 + nameH * 0.82);
        ctx.fillStyle = theme.muted;
        ctx.font = fontTitle(theme, metaSpec);
        ctx.fillText(item.count === 1 ? "1 book" : item.count + " books", textX, y + 22 + nameH + metaH * 0.82);
      });
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawBarsSlide(ctx, headline, items, theme, page, total) {
    paintBase(ctx, theme, 6);
    const post = isPost();
    ctx.textAlign = "center";
    const headY = post ? 92 + titleCanvas(theme, 60) : vy(260);
    fadeUp(ctx, animP(), 16, function () {
      ctx.fillStyle = theme.ink;
      ctx.font = fontTitle(theme, post ? 60 : 76);
      ctx.fillText(headline, STORY.width / 2, headY);
    });
    const max = items[0] ? items[0].count : 1;
    const colors = pieSliceColors(theme, items.length);
    const nameBar = uiCanvas(theme, post ? 22 : 30);
    const metaBar = titleCanvas(theme, post ? 22 : 28);
    const n = Math.max(items.length, 1);
    const regionTop = headY + (post ? 28 : 48);
    const regionBottom = STORY.height - (post ? 78 : 80);
    const step = (regionBottom - regionTop) / n;
    const barH = Math.min(nameBar + metaBar + (post ? 18 : 36), Math.max(46, step - 12));
    let y = regionTop + Math.max(0, (step - barH) / 2);
    items.forEach(function (item, i) {
      const grow = revealAt(i, items.length);
      const fullW = Math.min(
        (post ? 140 : 180) + ((post ? 760 : 700) * item.count) / max,
        STORY.width - (post ? 144 : 180)
      );
      const barW = grow >= 0.999 ? fullW : fullW * grow;
      if (barW > 1) {
        const fill = colors[i];
        roundRect(ctx, post ? 72 : 140, y, barW, barH, 18);
        ctx.fillStyle = fill;
        ctx.fill();
        fadeUp(ctx, grow, 0, function () {
          ctx.fillStyle = inkOn(fill, theme);
          ctx.textAlign = "left";
          ctx.font = fontUi(theme, post ? 22 : 30);
          ctx.fillText(item.name, post ? 96 : 164, y + 12 + nameBar * 0.78);
          ctx.font = fontTitle(theme, post ? 22 : 28);
          ctx.fillText(item.count === 1 ? "1 book" : item.count + " books", post ? 96 : 164, y + 18 + nameBar + metaBar * 0.8);
        });
      }
      y += step;
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawMonthChart(ctx, books, theme, legendY, plotH) {
    const post = isPost();
    const dark = hexLum(theme.bg) < 0.45;
    const booksColor = dark ? "#9ec4f5" : "#3d7ec8";
    const pagesColor = dark ? "#f0a598" : "#d4544a";
    const series = monthSeries(books);
    const bookMax = niceBookMax(Math.max.apply(null, series.books.concat([1])));
    const pageMaxRaw = Math.max.apply(null, series.pages.concat([0]));
    const pageMax = pageMaxRaw > 0 ? niceCeiling(pageMaxRaw, 4) : 0;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function axisTicks(max) {
      const ticks = [0];
      if (!(max > 0)) return ticks;
      let step = 1;
      if (max > 6) {
        const rough = max / 4;
        const mag = Math.pow(10, Math.floor(Math.log10(rough)));
        const norm = rough / mag;
        const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
        step = nice * mag;
      }
      for (let value = step; value < max - step * 0.001; value += step) {
        ticks.push(Math.round(value * 1000) / 1000);
      }
      ticks.push(Math.round(max * 1000) / 1000);
      return ticks;
    }
    function formatTick(value) {
      return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    const bookTicks = axisTicks(bookMax);
    const pageTicks = pageMax ? axisTicks(pageMax) : [];
    const plotY = legendY + (post ? 46 : 52);
    const monthsY = plotY + plotH + (post ? 12 : 16);
    const tickPx = post ? 18 : 22;
    ctx.font = fontTitleExact(theme, tickPx);
    let maxLeft = 24;
    let maxRight = 0;
    bookTicks.forEach(function (tick) {
      maxLeft = Math.max(maxLeft, ctx.measureText(formatTick(tick)).width);
    });
    pageTicks.forEach(function (tick) {
      maxRight = Math.max(maxRight, ctx.measureText(formatTick(tick)).width);
    });
    const inset = post ? 64 : 88;
    const plotX = inset + maxLeft + 18;
    const plotRight = inset + (pageMax ? maxRight + 18 : 28);
    const plotW = STORY.width - plotX - plotRight;

    fadeUp(ctx, delayedP(0.22), 10, function () {
      const items = [{ color: booksColor, label: "Books read" }];
      if (pageMax) items.push({ color: pagesColor, label: "Pages read" });
      const legendPx = post ? 22 : 26;
      ctx.font = fontTitleExact(theme, legendPx);
      const swatch = post ? 36 : 44;
      const gap = post ? 36 : 48;
      let totalW = 0;
      items.forEach(function (item, i) {
        item.w = swatch + 14 + ctx.measureText(item.label).width;
        totalW += item.w;
        if (i) totalW += gap;
      });
      let x = (STORY.width - totalW) / 2;
      items.forEach(function (item) {
        ctx.strokeStyle = item.color;
        ctx.lineWidth = post ? 4 : 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x, legendY);
        ctx.lineTo(x + swatch, legendY);
        ctx.stroke();
        ctx.fillStyle = theme.ink;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(item.label, x + swatch + 14, legendY + 1);
        x += item.w + gap;
      });
      ctx.textBaseline = "alphabetic";
    });

    ctx.save();
    ctx.lineWidth = post ? 1.5 : 2;
    ctx.font = fontTitleExact(theme, tickPx);
    ctx.textBaseline = "middle";
    const gridYs = [];
    function gridLine(frac) {
      const y = plotY + plotH - frac * plotH;
      for (let i = 0; i < gridYs.length; i += 1) {
        if (Math.abs(gridYs[i] - y) < 1.5) return y;
      }
      gridYs.push(y);
      ctx.strokeStyle = hexToRgba(theme.ink, frac < 0.001 ? 0.55 : 0.16);
      ctx.beginPath();
      ctx.moveTo(plotX, y);
      ctx.lineTo(plotX + plotW, y);
      ctx.stroke();
      return y;
    }
    bookTicks.forEach(function (tick) {
      const y = gridLine(bookMax ? tick / bookMax : 0);
      ctx.fillStyle = theme.muted;
      ctx.textAlign = "right";
      ctx.fillText(formatTick(tick), plotX - 12, y);
    });
    pageTicks.forEach(function (tick) {
      const y = gridLine(pageMax ? tick / pageMax : 0);
      ctx.fillStyle = theme.muted;
      ctx.textAlign = "left";
      ctx.fillText(formatTick(tick), plotX + plotW + 12, y);
    });
    ctx.restore();

    function yFor(value, max) {
      if (!max) return plotY + plotH;
      return plotY + plotH - (value / max) * plotH;
    }
    function pointsFor(values, max) {
      return values.map(function (value, i) {
        return { x: plotX + (i / 11) * plotW, y: yFor(value, max) };
      });
    }
    function trace(pts) {
      ctx.beginPath();
      if (pts.length < 2) {
        if (pts.length) ctx.moveTo(pts[0].x, pts[0].y);
        return;
      }
      const n = pts.length - 1;
      const slope = [];
      for (let i = 0; i < n; i += 1) {
        const dx = pts[i + 1].x - pts[i].x;
        slope.push(dx ? (pts[i + 1].y - pts[i].y) / dx : 0);
      }
      const tangent = new Array(pts.length);
      tangent[0] = slope[0];
      tangent[n] = slope[n - 1];
      for (let i = 1; i < n; i += 1) {
        if (slope[i - 1] * slope[i] <= 0) tangent[i] = 0;
        else tangent[i] = (slope[i - 1] + slope[i]) / 2;
      }
      for (let i = 0; i < n; i += 1) {
        if (Math.abs(slope[i]) < 1e-6) {
          tangent[i] = 0;
          tangent[i + 1] = 0;
        } else {
          const a = tangent[i] / slope[i];
          const b = tangent[i + 1] / slope[i];
          const h = a * a + b * b;
          if (h > 9) {
            const t = 3 / Math.sqrt(h);
            tangent[i] = t * a * slope[i];
            tangent[i + 1] = t * b * slope[i];
          }
        }
      }
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < n; i += 1) {
        const dx = (pts[i + 1].x - pts[i].x) / 3;
        ctx.bezierCurveTo(
          pts[i].x + dx,
          pts[i].y + tangent[i] * dx,
          pts[i + 1].x - dx,
          pts[i + 1].y - tangent[i + 1] * dx,
          pts[i + 1].x,
          pts[i + 1].y
        );
      }
    }
    function strokeSeries(pts, color) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(plotX - 8, plotY - 12, (plotW + 16) * chartP(), plotH + 24);
      ctx.clip();
      trace(pts);
      ctx.strokeStyle = color;
      ctx.lineWidth = post ? 4 : 4.5;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();
    }

    const bookPts = pointsFor(series.books, bookMax);
    const pagePts = pageMax ? pointsFor(series.pages, pageMax) : null;
    if (pagePts) strokeSeries(pagePts, pagesColor);
    strokeSeries(bookPts, booksColor);

    ctx.fillStyle = theme.muted;
    ctx.font = fontTitleExact(theme, post ? 18 : 22);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    bookPts.forEach(function (pt, i) {
      ctx.fillText(months[i], pt.x, monthsY);
    });
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "center";
  }

  function readingGoal() {
    if (!els.readingGoal) return 0;
    const n = parseInt(els.readingGoal.value, 10);
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.min(n, 9999);
  }

  function goalFill(count, goal) {
    const target = Math.max(0, Math.min(1, count / goal));
    return target * animP();
  }

  function drawCountCluster(ctx, theme, count, goal, heroY) {
    const post = isPost();
    const captionPx = post ? 28 : 34;
    const captionSize = uiCanvas(theme, captionPx);
    const barH = post ? 16 : 20;
    const barW = post ? 440 : 560;
    const words = (count === 1 ? "book" : "books") + (goal ? " of " + goal : "");
    const captionY = heroY + Math.round(captionSize * 0.92) + (post ? 16 : 28);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, captionPx);
    fadeUp(ctx, delayedP(0.22), 14, function () {
      ctx.fillText(words, STORY.width / 2, captionY);
    });
    if (!goal) return;
    const barTop = captionY + (post ? 22 : 30);
    const x = (STORY.width - barW) / 2;
    const ratio = goalFill(count, goal);
    roundRect(ctx, x, barTop, barW, barH, barH / 2);
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = theme.ink;
    ctx.fill();
    ctx.restore();
    let fillW = barW * ratio;
    if (ratio > 0 && animP() >= 1) fillW = Math.max(barH, fillW);
    if (fillW > 0.5) {
      ctx.save();
      roundRect(ctx, x, barTop, barW, barH, barH / 2);
      ctx.clip();
      ctx.fillStyle = theme.accent;
      ctx.fillRect(x, barTop, fillW, barH);
      ctx.restore();
    }
  }

  function drawTitleSlide(ctx, title, count, theme, page, total) {
    paintBase(ctx, theme, 1);
    const goal = readingGoal();
    beginTitleMotion(count, goal);
    ctx.textAlign = "center";
    const post = isPost();
    const titlePx = post ? 120 : 108;
    const heroPx = post ? 188 : 240;
    ctx.font = fontTitle(theme, titlePx);
    const lines = wrapText(ctx, title, post ? 920 : 900).slice(0, 3);
    const titleSize = titleCanvas(theme, titlePx);
    const heroSize = titleCanvas(theme, heroPx);
    const kickerSize = uiCanvas(theme, 22);
    const captionSize = uiCanvas(theme, post ? 28 : 34);
    const barH = post ? 16 : 20;
    const kickerAscent = Math.round(kickerSize * 0.75);
    const titleAscent = Math.round(titleSize * 0.78);
    const heroAscent = Math.round(heroSize * 0.76);
    const kickerToTitle = Math.round(kickerSize * 0.3) + titleAscent + (post ? 14 : 26);
    const titleToTitle = Math.round(titleSize * 1.05);
    const titleToHero = Math.round(titleSize * 0.16) + heroAscent + (post ? 6 : 12);
    const afterHero =
      Math.round(captionSize * 0.92) + (post ? 16 : 28) + (goal ? (post ? 22 : 30) + barH : 0);
    const stack =
      kickerAscent +
      kickerToTitle +
      Math.max(0, lines.length - 1) * titleToTitle +
      titleToHero +
      afterHero;
    let kickerY = (STORY.height - stack) / 2 + kickerAscent;
    const minKicker = post ? 56 : 120;
    if (kickerY < minKicker) kickerY = minKicker;

    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    fadeUp(ctx, animP(), 18, function () {
      ctx.fillText("shelfreview.net", STORY.width / 2, kickerY);
    });

    let titleY = kickerY + kickerToTitle;
    const firstTitleY = titleY;
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, titlePx);
    fadeUp(ctx, delayedP(0.06), 22, function () {
      let y = firstTitleY;
      lines.forEach(function (line, index) {
        ctx.fillText(line, STORY.width / 2, y);
        if (index < lines.length - 1) y += titleToTitle;
      });
    });
    if (lines.length > 1) titleY += (lines.length - 1) * titleToTitle;

    const heroY = titleY + titleToHero;
    ctx.fillStyle = theme.accent;
    ctx.font = fontTitle(theme, heroPx);
    fadeUp(ctx, delayedP(0.14), 28, function () {
      ctx.fillText(String(shownInt(count)), STORY.width / 2, heroY);
    });
    drawCountCluster(ctx, theme, count, goal, heroY);
    drawPageMark(ctx, page, total, theme);
  }

  function drawCoverSlide(ctx, images, grid, theme, page, total) {
    paintBase(ctx, theme, page);
    images.forEach(function (entry, i) {
      const pos = coverCellOrigin(i, images.length, grid);
      drawCoverRevealed(ctx, entry, pos.x, pos.y, grid.cellW, grid.cellH, theme, revealAt(i, images.length));
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawCoverRevealed(ctx, entry, x, y, w, h, theme, t) {
    if (t <= 0.001) return;
    if (t >= 0.999) {
      drawCover(ctx, entry, x, y, w, h, theme);
      return;
    }
    ctx.save();
    ctx.globalAlpha *= t;
    const scale = 0.9 + 0.1 * t;
    const cx = x + w / 2;
    const cy = y + h / 2;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    drawCover(ctx, entry, x, y, w, h, theme);
    ctx.restore();
  }

  function drawCover(ctx, entry, x, y, w, h, theme) {
    if (!entry) return;
    roundRect(ctx, x, y, w, h, Math.min(10, w / 10));
    ctx.save();
    ctx.clip();
    ctx.fillStyle = theme.bg;
    ctx.fillRect(x, y, w, h);
    const img = entry.image;
    const imgW = img ? img.naturalWidth || img.width : 0;
    const imgH = img ? img.naturalHeight || img.height : 0;
    if (img && imgW >= 8 && imgH >= 8) {
      const scale = Math.min(w / imgW, h / imgH);
      const dw = imgW * scale;
      const dh = imgH * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      drawMissingCover(ctx, entry.book.title, x, y, w, h, theme);
    }
    ctx.restore();
  }

  function paintTexture(ctx, theme, seed) {
    let s = (seed || 1) * 1103515245 + 12345;
    function rnd() {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    }
    ctx.save();
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = theme.ink;
    for (let i = 0; i < 1800; i += 1) {
      ctx.fillRect(rnd() * STORY.width, rnd() * STORY.height, 2, 2);
    }
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawMissingCover(ctx, title, x, y, w, h, theme) {
    const pad = Math.max(10, Math.round(Math.min(w, h) * 0.08));
    const maxW = Math.max(20, w - pad * 2);
    const maxH = Math.max(20, h - pad * 2);
    let size = Math.max(16, Math.min(48, Math.round(w * 0.13)));
    let lines = [String(title || "")];
    let lineH = size;
    while (size >= 14) {
      ctx.font = fontTitleExact(theme, size);
      lines = wrapText(ctx, title, maxW);
      lineH = Math.round(size * 1.12);
      const wide = lines.some(function (line) {
        return ctx.measureText(line).width > maxW + 1;
      });
      if (!wide && lines.length * lineH <= maxH) break;
      size -= 2;
    }
    ctx.fillStyle = theme.accent;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = inkOn(theme.accent, theme);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const blockH = lines.length * lineH;
    let cy = y + h / 2 - blockH / 2 + lineH / 2;
    lines.forEach(function (line) {
      ctx.fillText(line, x + w / 2, cy);
      cy += lineH;
    });
  }

  function wrapText(ctx, text, maxWidth) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let current = "";
    words.forEach(function (word) {
      const next = current ? current + " " + word : word;
      if (ctx.measureText(next).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else current = next;
    });
    if (current) lines.push(current);
    return lines;
  }

  const drawnCovers = new Map();

  function loadCoverImage(book) {
    return new Promise(function (resolve) {
      if (!book.coverUrl) {
        resolve({ book: book, image: null });
        return;
      }
      const cached = drawnCovers.get(book.coverUrl);
      if (cached) {
        resolve({ book: book, image: cached });
        return;
      }
      let done = false;
      const finish = function (image) {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        if (image) drawnCovers.set(book.coverUrl, image);
        resolve({ book: book, image: image || null });
      };
      const timer = window.setTimeout(function () {
        finish(null);
      }, 6000);
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = function () {
        finish(image);
      };
      image.onerror = function () {
        const fallback = new Image();
        fallback.crossOrigin = "anonymous";
        fallback.onload = function () {
          finish(fallback);
        };
        fallback.onerror = function () {
          finish(null);
        };
        fallback.src = book.coverUrl;
      };
      image.src = proxiedCover(book.coverUrl);
    });
  }

  function maybeAutotitle() {
    if (els.title.dataset.touched === "1") return;
    const year = els.year.value;
    const month = els.month.value;
    const monthName = els.month.selectedOptions[0] ? els.month.selectedOptions[0].text : "";
    if (month && year) els.title.value = "My " + monthName + " " + year + " Reads";
    else if (year) els.title.value = "My " + year + " Reads";
    else els.title.value = "My 2026 Reads";
  }

  function storySlug() {
    return (els.title.value || "storygraph-stories").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "storygraph-stories";
  }

  function sleep(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function muxerScriptUrl() {
    const scripts = document.getElementsByTagName("script");
    for (let i = 0; i < scripts.length; i += 1) {
      if (scripts[i].src && scripts[i].src.indexOf("app.js") !== -1) {
        return new URL("mp4-muxer.mjs", scripts[i].src).href;
      }
    }
    return new URL("js/mp4-muxer.mjs", window.location.href).href;
  }

  function avcCandidates(width, height) {
    const bitrate = width * height >= 1080 * 1600 ? 8000000 : 4000000;
    const codecs = ["avc1.4D0028", "avc1.42E01F", "avc1.4D0033", "avc1.640028"];
    const accel = ["prefer-hardware", "prefer-software"];
    const list = [];
    accel.forEach(function (hardwareAcceleration) {
      codecs.forEach(function (codec) {
        list.push({
          codec: codec,
          width: width,
          height: height,
          bitrate: bitrate,
          framerate: VIDEO_FPS,
          latencyMode: "realtime",
          hardwareAcceleration: hardwareAcceleration,
          avc: { format: "avc" },
        });
      });
    });
    return list;
  }

  function pickAvcConfig(width, height) {
    if (typeof VideoEncoder === "undefined" || !VideoEncoder.isConfigSupported) return Promise.resolve(null);
    const candidates = avcCandidates(width, height);
    function next(i) {
      if (i >= candidates.length) return Promise.resolve(null);
      return VideoEncoder.isConfigSupported(candidates[i]).then(function (support) {
        if (support && support.supported) {
          const config = Object.assign({}, support.config || candidates[i]);
          config.avc = { format: "avc" };
          config.latencyMode = "realtime";
          return config;
        }
        return next(i + 1);
      }, function () {
        return next(i + 1);
      });
    }
    return next(0);
  }

  function paintStoryFrame(draws, ctx, index, elapsed, done) {
    motion = { index: index, start: 0, duration: MOTION_MS, done: !!done };
    motionNow = done ? MOTION_MS : elapsed;
    drawingIndex = index;
    draws[index](ctx);
    drawingIndex = -1;
  }

  function markVideoProgress(slide, total) {
    setStatus("Recording story " + slide + " of " + total + "…");
    if (els.downloadVideo) els.downloadVideo.textContent = "Recording " + slide + " / " + total + "…";
  }

  function waitForEncoder(encoder, failed) {
    if (failed()) return Promise.reject(failed());
    if (encoder.encodeQueueSize < 24) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      function onDequeue() {
        if (failed()) {
          encoder.removeEventListener("dequeue", onDequeue);
          reject(failed());
          return;
        }
        if (encoder.encodeQueueSize < 12) {
          encoder.removeEventListener("dequeue", onDequeue);
          resolve();
        }
      }
      encoder.addEventListener("dequeue", onDequeue);
    });
  }

  async function recordMp4(draws, canvas, ctx, config, width, height) {
    const mux = await import(muxerScriptUrl());
    const target = new mux.ArrayBufferTarget();
    const muxer = new mux.Muxer({
      target: target,
      video: { codec: "avc", width: width, height: height, frameRate: 1000 },
      fastStart: "in-memory",
      firstTimestampBehavior: "offset",
    });
    let encoderError = null;
    const durations = Object.create(null);
    const encoder = new VideoEncoder({
      output: function (chunk, meta) {
        const duration = durations[chunk.timestamp] || chunk.duration || Math.round(VIDEO_FRAME_MS * 1000);
        delete durations[chunk.timestamp];
        const data = new Uint8Array(chunk.byteLength);
        chunk.copyTo(data);
        muxer.addVideoChunkRaw(data, chunk.type, chunk.timestamp, duration, meta);
      },
      error: function (error) {
        encoderError = error || new Error("Could not encode the video.");
      },
    });
    try {
      encoder.configure(config);
      const animFrames = Math.max(8, Math.round(MOTION_MS / VIDEO_FRAME_MS));
      const animDur = Math.round(VIDEO_FRAME_MS * 1000);
      let timestamp = 0;
      async function encodeCanvas(duration, key) {
        if (encoderError) throw encoderError;
        await waitForEncoder(encoder, function () { return encoderError; });
        durations[timestamp] = duration;
        const frame = new VideoFrame(canvas, { timestamp: timestamp, duration: duration });
        encoder.encode(frame, { keyFrame: !!key });
        frame.close();
        timestamp += duration;
      }
      for (let s = 0; s < draws.length; s += 1) {
        if (STORY.width !== width || STORY.height !== height) {
          throw new Error("The story size changed while the video was recording. Try again.");
        }
        markVideoProgress(s + 1, draws.length);
        for (let i = 0; i < animFrames; i += 1) {
          paintStoryFrame(draws, ctx, s, (i / animFrames) * MOTION_MS, false);
          await encodeCanvas(animDur, i === 0);
        }
        paintStoryFrame(draws, ctx, s, MOTION_MS, true);
        const holdFrames = Math.max(1, Math.round(holdMs(s, draws.length) / VIDEO_FRAME_MS));
        for (let h = 0; h < holdFrames; h += 1) {
          await encodeCanvas(animDur, false);
        }
        await sleep(0);
      }
      // One more copy of the last frame so a player that clips the final sample still shows the end hold.
      if (draws.length) {
        paintStoryFrame(draws, ctx, draws.length - 1, MOTION_MS, true);
        await encodeCanvas(animDur, false);
      }
      await encoder.flush();
      if (encoderError) throw encoderError;
      muxer.finalize();
      return new Blob([target.buffer], { type: "video/mp4" });
    } finally {
      if (encoder.state !== "closed") encoder.close();
    }
  }

  async function recordWebm(draws, canvas, ctx, width, height) {
    if (typeof MediaRecorder === "undefined" || !canvas.captureStream) {
      throw new Error("This browser can't record video. Try Chrome or Edge.");
    }
    const stream = canvas.captureStream(0);
    const track = stream.getVideoTracks()[0];
    let mime = "video/webm";
    if (MediaRecorder.isTypeSupported("video/webm;codecs=vp8")) mime = "video/webm;codecs=vp8";
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 3500000 });
    const chunks = [];
    rec.ondataavailable = function (event) {
      if (event.data && event.data.size) chunks.push(event.data);
    };
    const stopped = new Promise(function (resolve, reject) {
      rec.addEventListener("stop", function () { resolve(); });
      rec.addEventListener("error", function () { reject(new Error("Could not record the video.")); });
    });
    rec.start();
    const animFrames = Math.max(8, Math.round(MOTION_MS / VIDEO_FRAME_MS));
    try {
      for (let s = 0; s < draws.length; s += 1) {
        if (STORY.width !== width || STORY.height !== height) {
          throw new Error("The story size changed while the video was recording. Try again.");
        }
        markVideoProgress(s + 1, draws.length);
        const start = performance.now();
        for (let i = 0; i < animFrames; i += 1) {
          paintStoryFrame(draws, ctx, s, (i / animFrames) * MOTION_MS, false);
          if (track.requestFrame) track.requestFrame();
          const wait = start + (i + 1) * VIDEO_FRAME_MS - performance.now();
          if (wait > 0) await sleep(wait);
        }
        paintStoryFrame(draws, ctx, s, MOTION_MS, true);
        const holdFrames = Math.max(1, Math.round(holdMs(s, draws.length) / VIDEO_FRAME_MS));
        const holdStart = performance.now();
        for (let h = 0; h < holdFrames; h += 1) {
          if (track.requestFrame) track.requestFrame();
          const wait = holdStart + (h + 1) * VIDEO_FRAME_MS - performance.now();
          if (wait > 0) await sleep(wait);
        }
      }
      // Stopping drops the last captured frame. Capture it once more so the end hold survives.
      if (draws.length && track.requestFrame) {
        track.requestFrame();
        await sleep(VIDEO_FRAME_MS * 2);
      }
      rec.stop();
      await stopped;
      return new Blob(chunks, { type: mime });
    } catch (error) {
      if (rec.state !== "inactive") rec.stop();
      throw error;
    }
  }

  function saveVideoBlob(blob) {
    const ext = blob.type.indexOf("mp4") !== -1 ? "mp4" : "webm";
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = storySlug() + "." + ext;
    link.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 4000);
    return ext;
  }

  function downloadVideo() {
    if (videoRecording) return;
    if (!slideDraws.length) return;
    if (els.storyLoading && !els.storyLoading.hidden) {
      setStatus("Wait for the covers to finish loading, then download the video.");
      return;
    }
    const draws = slideDraws.slice();
    const width = STORY.width;
    const height = STORY.height;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { alpha: false }) || canvas.getContext("2d");
    if (!ctx) {
      setStatus("Could not record the video.");
      return;
    }
    settleMotion();
    videoRecording = true;
    if (els.downloadVideo) els.downloadVideo.disabled = true;
    showSlide(state.slideIndex, true);
    setStatus("Recording story 1 of " + draws.length + "…");
    function finishRecording() {
      motionNow = null;
      videoRecording = false;
      motion = { index: state.slideIndex, start: 0, duration: MOTION_MS, done: true };
      paintSlide(state.slideIndex);
      if (els.downloadVideo) {
        els.downloadVideo.disabled = false;
        els.downloadVideo.textContent = "Download video";
      }
      showSlide(state.slideIndex, true);
    }
    pickAvcConfig(width, height).then(function (config) {
      if (config) return recordMp4(draws, canvas, ctx, config, width, height);
      return recordWebm(draws, canvas, ctx, width, height);
    }).then(function (blob) {
      const ext = saveVideoBlob(blob);
      let timeline = 0;
      for (let i = 0; i < draws.length; i += 1) timeline += MOTION_MS + holdMs(i, draws.length);
      const seconds = Math.round(timeline / 1000);
      setStatus("Video downloaded (" + seconds + "s, ." + ext + ").");
    }).then(finishRecording, function (error) {
      setStatus(error && error.message ? error.message : "Could not record the video.");
      finishRecording();
    });
  }

  function setStatus(message) {
    els.status.hidden = !message;
    els.status.textContent = message;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function debounce(fn, wait) {
    let timer;
    return function () {
      const args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(null, args);
      }, wait);
    };
  }
})();
