(function () {
  const STORY = { width: 1080, height: 1920 };
  const THEMES = {
    parchment: { bg: "#f3e6d4", ink: "#2b1c16", muted: "#7a5c4d", accent: "#8f2d2a" },
    midnight: { bg: "#151a24", ink: "#f4efe6", muted: "#b7c0ce", accent: "#d4b483" },
    sage: { bg: "#dce6d8", ink: "#1e2a22", muted: "#4f6556", accent: "#3f5c4b" },
    blush: { bg: "#f4ddd6", ink: "#3a1f24", muted: "#8a5b63", accent: "#9c3d4a" },
  };

  const els = {
    dropzone: document.getElementById("dropzone"),
    file: document.getElementById("file-input"),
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
    fontFamily: document.getElementById("font-family"),
    textSize: document.getElementById("text-size"),
    textColor: document.getElementById("text-color"),
    solidColor: document.getElementById("solid-color"),
    bgColorLabel: document.getElementById("bg-color-label"),
    accentColor: document.getElementById("accent-color"),
    bgOpacity: document.getElementById("bg-opacity"),
    bgPicks: document.getElementById("bg-picks"),
    bgCredit: document.getElementById("bg-credit"),
    download: document.getElementById("download-btn"),
    strip: document.getElementById("story-strip"),
    viewport: document.getElementById("story-viewport"),
    prevStory: document.getElementById("prev-story"),
    nextStory: document.getElementById("next-story"),
    slideSummary: document.getElementById("slide-summary"),
    slideCaption: document.getElementById("slide-caption"),
  };

  const state = { books: [], selectedIds: [], slideIndex: 0, bgPhoto: null, bgImage: null, source: "storygraph" };

  const UNSPLASH_PHOTOS = [
    { id: "solid", label: "Solid", url: "", credit: "Solid color (no photo)." },
    {
      id: "library",
      url: "https://images.unsplash.com/photo-1605530361220-9553c71a0ec1?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Daniel J. Schwarz on Unsplash",
      creditUrl: "https://unsplash.com/photos/brown-trees-on-snow-covered-ground-during-daytime-JUKqr-nhjzw",
    },
    {
      id: "stacks",
      url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Susan Q Yin on Unsplash",
      creditUrl: "https://unsplash.com/photos/583bb7270b66",
    },
    {
      id: "old-books",
      url: "https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Gülfer ERGİN on Unsplash",
      creditUrl: "https://unsplash.com/photos/pile-of-open-paperback-books-LUGuCtvlk1Q",
    },
    {
      id: "bookstore",
      url: "https://images.unsplash.com/photo-1561316441-2ab442340b55?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Olesia Bahrii on Unsplash",
      creditUrl: "https://unsplash.com/photos/white-and-brown-bed-comforter-O26_pLuR0Is",
    },
    {
      id: "pages",
      url: "https://images.unsplash.com/photo-1741461500711-59b03bceb2ce?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Giorgio Trovato on Unsplash",
      creditUrl: "https://unsplash.com/photos/a-heart-shaped-latte-art-kySM9sW9OdA",
    },
    {
      id: "paper",
      url: "https://images.unsplash.com/photo-1516541196182-6bdb0512cdc2?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Olga Thelavart on Unsplash",
      creditUrl: "https://unsplash.com/photos/6bdb0512cdc2",
    },
    {
      id: "forest",
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Casey Horner on Unsplash",
      creditUrl: "https://unsplash.com/photos/c6227db76b6e",
    },
    {
      id: "night",
      url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Vincentiu Solomon on Unsplash",
      creditUrl: "https://unsplash.com/photos/272b3f66ee7a",
    },
    {
      id: "flowers",
      url: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Joyce G on Unsplash",
      creditUrl: "https://unsplash.com/photos/white-candle-on-clear-glass-holder-K_qZdxtsyrs",
    },
    {
      id: "coffee",
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Nathan Dumlao on Unsplash",
      creditUrl: "https://unsplash.com/photos/4d71bcdd2085",
    },
    {
      id: "ocean",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1080&h=1920&q=80",
      credit: "Photo by Sean Oulashin on Unsplash",
      creditUrl: "https://unsplash.com/photos/b723cf961d3e",
    },
  ];
  const coverCache = new Map();
  const COVER_CACHE_VER = "v6";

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
      loadCovers(visibleBooks());
    });
  });
  els.sort.addEventListener("change", function () {
    reorderSelection();
    renderLibrary();
    renderStory();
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
    els.accentColor.addEventListener("input", rerenderSoon);
  }
  if (els.bgOpacity) {
    els.bgOpacity.addEventListener("input", rerenderSoon);
  }
  [els.fontFamily, els.textSize].forEach(function (el) {
    el.addEventListener("change", renderStory);
  });
  els.title.addEventListener("input", debounce(renderStory, 250));
  els.title.addEventListener("focus", function () {
    els.title.dataset.touched = "1";
  });
  els.selectVisible.addEventListener("click", addVisible);
  els.clear.addEventListener("click", function () {
    state.selectedIds = [];
    renderLibrary();
    renderStory();
  });
  els.download.addEventListener("click", downloadStory);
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
    if (!els.workspace || els.workspace.hidden) return;
    if (event.key === "ArrowLeft") showSlide(state.slideIndex - 1);
    if (event.key === "ArrowRight") showSlide(state.slideIndex + 1);
  });

  initBgPicks();
  if (els.file.files && els.file.files[0]) readFile(els.file.files[0]);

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
      fillYearFilter();
      maybeAutotitle();
      els.workspace.hidden = false;
      addVisible();
      const sourceLabel = state.source === "goodreads" ? "Goodreads" : "StoryGraph";
      setStatus("Loaded " + state.books.length + " books from " + sourceLabel + " (" + label + "). Covers fill in across as many stories as needed.");
      loadCovers(visibleBooks());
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
    const paceI = findCol(header, "pace");
    const formatI = findCol(header, "format");
    const tagsI = findCol(header, "tags");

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
        book.isbn = normalizeIsbn(get(row, isbnI));
        book.status = normalizeStatus(get(row, statusI));
        book.lastRead = finished;
        book.dateAdded = added;
        book.year = finished ? finished.getFullYear() : null;
        book.month = finished ? finished.getMonth() + 1 : null;
        book.rating = ratingText;
        book.ratingValue = isNaN(rating) || rating === 0 ? null : rating;
        book.moods = splitList(get(row, moodsI));
        book.pace = get(row, paceI);
        book.format = get(row, formatI);
        book.tags = splitList(get(row, tagsI));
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
        book.isbn = normalizeIsbn(cleanGoodreadsIsbn(get(row, isbn13I))) || normalizeIsbn(cleanGoodreadsIsbn(get(row, isbnI)));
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
    const compact = value.replace(/-/g, "").replace(/ /g, "");
    if (/^\d{13}$/.test(compact)) return compact;
    if (/^\d{9}[\dXx]$/.test(compact)) return compact.toUpperCase();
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
      card.innerHTML =
        '<div class="cover">' +
        (book.coverUrl ? '<img alt="" src="' + book.coverUrl + '">' : "looking up cover") +
        "</div><div class=\"meta\"><div class=\"title\">" +
        escapeHtml(book.title) +
        '</div><div class="author">' +
        escapeHtml(book.authors) +
        "</div></div>";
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
    renderStory();
  }

  function addVisible() {
    state.selectedIds = visibleBooks().map(function (book) {
      return book.id;
    });
    renderLibrary();
    maybeAutotitle();
    renderStory();
  }

  function loadCovers(books) {
    const queue = books.filter(function (book) {
      return !book.metaLoaded;
    });
    let i = 0;
    function nextBatch() {
      if (i >= queue.length) return;
      const batch = queue.slice(i, i + 4);
      i += 4;
      Promise.all(
        batch.map(function (book) {
          return resolveCover(book);
        })
      ).then(function () {
        renderLibrary();
        renderStory();
        nextBatch();
      });
    }
    nextBatch();
  }

  function resolveCover(book) {
    const key = COVER_CACHE_VER + ":" + (book.isbn || book.title + "|" + book.authors);
    if (coverCache.has(key)) {
      applyCachedMeta(book, coverCache.get(key));
      return Promise.resolve(book.coverUrl);
    }
    const query = book.isbn
      ? "isbn:" + book.isbn
      : 'intitle:"' + book.title.replace(/"/g, "") + '"+inauthor:"' + firstAuthor(book.authors).replace(/"/g, "") + '"';
    return Promise.all([fetchGoogleVolume(query + " -audiobook -audible"), openLibrarySearch(book)])
      .then(function (results) {
        const google = results[0] || {};
        const openLib = results[1] || {};
        applyVolume(book, google);
        applyVolume(book, openLib);
        const googleIds = google.ids || (google.id ? [google.id] : []);
        const isbns = (google.isbns || []).concat(book.isbn ? [book.isbn] : []);
        const isbnCovers = isbns.map(openLibraryIsbn);
        const amazonCovers = isbns.map(amazonCover);
        const googleCovers = googleIds.map(googleFlatCover);
        return pickBestCover(
          uniqueUrls(
            (openLib.covers || [])
              .concat([openLib.cover])
              .concat(isbnCovers)
              .concat(amazonCovers)
              .concat(googleCovers)
          )
        );
      })
      .then(function (url) {
        book.coverUrl = url || book.coverUrl || "";
        coverCache.set(key, {
          url: book.coverUrl,
          pages: book.pages,
          genres: book.genres || [],
        });
        book.metaLoaded = true;
        return book.coverUrl;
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
    if ((!book.genres || !book.genres.length) && volume.genres && volume.genres.length) book.genres = volume.genres;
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
      }, 6000);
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
      let sum = 0;
      let sum2 = 0;
      let pale = 0;
      const n = size * size;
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
          }
        }
      }
      const mean = sum / n;
      const stdev = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
      const paleRatio = pale / n;
      if (edgeN && edge / edgeN > 200) score -= 80;
      if (paleRatio > 0.7 || (paleRatio > 0.55 && stdev < 32) || (mean > 228 && stdev < 28)) {
        score -= 160;
      }
    } catch (error) {}
    return score;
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

  function amazonCover(isbn) {
    const isbn10 = toIsbn10(isbn);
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
    return fetch(
      "https://www.googleapis.com/books/v1/volumes?q=" + encodeURIComponent(query) + "&printType=books&maxResults=5"
    )
      .then(function (response) {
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
        return null;
      });
  }

  function normalizeGenres(categories) {
    const found = [];
    categories.forEach(function (category) {
      String(category)
        .split("/")
        .forEach(function (part) {
          const label = part.trim().replace(/\s+/g, " ");
          if (!label || /^fiction$/i.test(label) || /^general$/i.test(label)) return;
          const pretty = label.replace(/\b\w/g, function (ch) {
            return ch.toUpperCase();
          });
          if (found.indexOf(pretty) === -1) found.push(pretty);
        });
    });
    return found.slice(0, 4);
  }

  function openLibrarySearch(book) {
    const author = firstAuthor(book.authors);
    const last = author.split(/\s+/).filter(Boolean).pop() || "";
    return openLibraryQuery(book.title, author).then(function (result) {
      if (result && result.covers && result.covers.length) return result;
      if (last && last.toLowerCase() !== author.toLowerCase()) {
        return openLibraryQuery(book.title, last);
      }
      return result || {};
    });
  }

  function openLibraryQuery(title, author) {
    const params = new URLSearchParams({
      title: title,
      author: author,
      language: "eng",
      limit: "8",
    });
    return fetch("https://openlibrary.org/search.json?" + params)
      .then(function (response) {
        if (!response.ok) return {};
        return response.json();
      })
      .then(function (data) {
        const want = String(title || "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, " ")
          .trim();
        const docs = ((data && data.docs) || [])
          .filter(function (doc) {
            const hay = ((doc.title || "") + " " + (doc.subtitle || "")).toLowerCase();
            if (/audiobook|audible/.test(hay)) return false;
            const got = hay.replace(/[^a-z0-9]+/g, " ").trim();
            if (want && got.indexOf(want.slice(0, 24)) === -1) return false;
            const width = doc.cover_width || 0;
            const height = doc.cover_height || 0;
            if (height && height < 400) return false;
            if (width && height && width / height > 0.82) return false;
            return !!doc.cover_i;
          })
          .sort(function (a, b) {
            return (b.cover_height || 0) - (a.cover_height || 0);
          });
        const covers = [];
        docs.forEach(function (doc) {
          const url = "https://covers.openlibrary.org/b/id/" + doc.cover_i + "-L.jpg";
          if (covers.indexOf(url) === -1) covers.push(url);
        });
        const doc = docs[0];
        if (!doc) return { covers: covers };
        return {
          cover: covers[0] || "",
          covers: covers,
          pages: doc.number_of_pages_median || null,
          genres: normalizeGenres(doc.subject ? doc.subject.slice(0, 6) : []),
        };
      })
      .catch(function () {
        return {};
      });
  }

  function proxiedCover(url) {
    if (!url) return "";
    return "https://wsrv.nl/?url=" + encodeURIComponent(url.replace(/^https?:\/\//, "")) + "&w=800&we=1&output=jpg";
  }

  let renderToken = 0;

  function coverAspect() {
    return 2 / 3;
  }

  function booksPerPage() {
    const value = els.perPage ? els.perPage.value : "auto";
    if (value !== "auto") return Number(value);
    const options = [30, 24, 20, 16, 12, 9, 6, 4];
    for (let i = 0; i < options.length; i += 1) {
      const grid = packGrid(options[i], 250);
      if (grid && grid.cellH >= 250) return options[i];
    }
    return 12;
  }

  function packGrid(count, minCellH, bounds) {
    const pad = bounds && bounds.pad != null ? bounds.pad : 32;
    const bottom = bounds && bounds.bottom != null ? bounds.bottom : 56;
    const top = bounds && bounds.top != null ? bounds.top : pad;
    const gap = count && count <= 9 ? 22 : 12;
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

    const genreCounts = countTags(
      books,
      function (book) {
        return book.genres || [];
      }
    );
    if (genreCounts.length >= 2) {
      slides.push({
        kind: "genres",
        label: "Genres",
        books: [],
        draw: function (ctx, images, theme, page, total) {
          drawBarsSlide(ctx, "Genre mix", genreCounts.slice(0, 6), theme, page, total);
        },
      });
    }

    if (state.source === "storygraph") {
      const moodCounts = countTags(books, function (book) {
        return book.moods || [];
      });
      if (moodCounts.length >= 2) {
        slides.push({
          kind: "moods",
          label: "Moods",
          books: [],
          draw: function (ctx, images, theme, page, total) {
            drawPieSlide(ctx, "The mood", moodCounts.slice(0, 6), theme, page, total);
          },
        });
      }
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
    let best = null;
    Object.keys(counts).forEach(function (month) {
      if (!best || counts[month] > best.count) best = { month: Number(month), count: counts[month] };
    });
    return best;
  }

  function topAuthor(books) {
    const counts = {};
    books.forEach(function (book) {
      const name = firstAuthor(book.authors);
      if (!name) return;
      counts[name] = (counts[name] || 0) + 1;
    });
    let best = null;
    Object.keys(counts).forEach(function (name) {
      if (!best || counts[name] > best.count) best = { name: name, count: counts[name] };
    });
    return best && best.count >= 2 ? best : null;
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

  function renderStory() {
    const token = (renderToken += 1);
    const books = selectedBooks();
    const perPage = booksPerPage();
    const pages = books.length ? chunkBooks(books, perPage) : [];
    const stats = els.includeStats && els.includeStats.checked ? buildStatSlides(books) : [];
    const totalSlides = 1 + pages.length + stats.length;
    const theme = currentTheme();
    const title = els.title.value || "2026 Reads";
    const sampleGrid = packGrid(Math.min(perPage, books.length || perPage));

    els.slideSummary.textContent =
      totalSlides +
      " stories · title" +
      (pages.length ? " + " + books.length + " covers (" + perPage + "/page, " + sampleGrid.cols + "×" + sampleGrid.rows + ")" : "") +
      (stats.length ? " + " + stats.length + " stats" : "");

    const keepIndex = state.slideIndex;

    return Promise.all([loadBackground(), ensureThemeFont(theme)]).then(function () {
      if (token !== renderToken) return;
    els.strip.innerHTML = "";
    const titlePhone = makePhone(1, totalSlides, "Title");
    drawTitleSlide(titlePhone.canvas.getContext("2d"), title, books.length, theme, 1, totalSlides);
    els.strip.appendChild(titlePhone.wrap);
    showSlide(keepIndex, true);

    let chain = Promise.resolve();
    let pageNum = 2;
    pages.forEach(function (pageBooks, index) {
      const coverPage = pageNum;
      pageNum += 1;
      chain = chain.then(function () {
        if (token !== renderToken) return;
        return Promise.all(
          pageBooks.map(function (book) {
            return loadCoverImage(book);
          })
        ).then(function (images) {
          if (token !== renderToken) return;
          const phone = makePhone(coverPage, totalSlides, "Covers " + (index + 1));
          drawCoverSlide(phone.canvas.getContext("2d"), images, packGrid(pageBooks.length), theme, coverPage, totalSlides);
          els.strip.appendChild(phone.wrap);
          showSlide(keepIndex, true);
        });
      });
    });
    stats.forEach(function (stat) {
      const statPage = pageNum;
      pageNum += 1;
      chain = chain.then(function () {
        if (token !== renderToken) return;
        return Promise.all(
          (stat.books || []).map(function (book) {
            return loadCoverImage(book);
          })
        ).then(function (images) {
          if (token !== renderToken) return;
          const phone = makePhone(statPage, totalSlides, stat.label);
          stat.draw(phone.canvas.getContext("2d"), images, theme, statPage, totalSlides);
          els.strip.appendChild(phone.wrap);
          showSlide(keepIndex, true);
        });
      });
    });
    return chain;
    });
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

  function fontTitle(theme, px) {
    const display = theme.font === "Bebas Neue" || theme.font === "Outfit";
    const style = display ? "" : "italic ";
    const fallback = display ? "Outfit, sans-serif" : "Georgia, serif";
    return style + Math.round(px * (theme.size || 1)) + "px '" + theme.font + "', " + fallback;
  }

  function fontUi(theme, px, weight) {
    const size = Math.round(Math.max(px, 30) * (theme.size || 1) * 1.55);
    return (weight ? weight + " " : "") + size + "px '" + theme.font + "', Outfit, sans-serif";
  }

  function ensureThemeFont(theme) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return document.fonts.load(fontTitle(theme, 80)).catch(function () {
      return null;
    });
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

  function initBgPicks() {
    els.bgPicks.innerHTML = "";
    UNSPLASH_PHOTOS.forEach(function (photo) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bg-swatch" + (photo.url ? "" : " solid") + (photo.id === "solid" ? " selected" : "");
      btn.title = photo.credit;
      if (photo.url) btn.style.backgroundImage = "url('" + photo.url.replace("w=1080&h=1920", "w=180&h=320") + "')";
      else {
        btn.textContent = "Solid";
        btn.style.backgroundColor = els.solidColor ? els.solidColor.value : THEMES.blush.bg;
      }
      btn.addEventListener("click", function () {
        state.bgPhoto = photo.url ? photo : null;
        state.bgImage = null;
        Array.prototype.forEach.call(els.bgPicks.children, function (child) {
          child.classList.toggle("selected", child === btn);
        });
        els.bgCredit.innerHTML = photo.creditUrl
          ? photo.credit.replace("Unsplash", '<a href="' + photo.creditUrl + '" target="_blank" rel="noreferrer">Unsplash</a>')
          : photo.credit;
        if (els.textColor && els.textColor.dataset.touched !== "1") {
          els.textColor.value = photo.url ? THEMES.midnight.ink : THEMES.blush.ink;
        }
        syncBgColorVisibility();
        renderStory();
      });
      els.bgPicks.appendChild(btn);
    });
    syncBgColorVisibility();
  }

  function syncBgColorVisibility() {
    if (!els.bgColorLabel) return;
    els.bgColorLabel.hidden = !!state.bgPhoto;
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
    return new Promise(function (resolve) {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = function () {
        image._src = url;
        state.bgImage = image;
        resolve();
      };
      image.onerror = function () {
        state.bgImage = null;
        resolve();
      };
      image.src = proxiedCover(url);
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
    state.slideIndex = Math.max(0, Math.min(index, total - 1));
    sizeSlides();
    if (instant) els.strip.classList.add("no-anim");
    else els.strip.classList.remove("no-anim");
    els.strip.style.transform = "translateX(-" + state.slideIndex * slideWidth() + "px)";
    els.prevStory.disabled = state.slideIndex === 0;
    els.nextStory.disabled = state.slideIndex >= total - 1;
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
  }

  function bindSwipe(viewport) {
    let startX = 0;
    let delta = 0;
    let dragging = false;
    viewport.addEventListener("pointerdown", function (event) {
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
      const scale = Math.max(STORY.width / img.width, STORY.height / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.save();
      ctx.globalAlpha = els.bgOpacity ? Number(els.bgOpacity.value) / 100 : 0.55;
      ctx.drawImage(img, (STORY.width - dw) / 2, (STORY.height - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      paintTexture(ctx, theme, seed);
    }
  }

  function drawPageMark(ctx, page, total, theme) {
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, 24);
    ctx.textAlign = "center";
    ctx.fillText(page + " / " + total, STORY.width / 2, STORY.height - 22);
  }

  function drawRecapSlide(ctx, books, theme, page, total) {
    paintBase(ctx, theme, 2);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText("THE RECAP", STORY.width / 2, 280);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 140);
    ctx.fillText(String(books.length), STORY.width / 2, 480);
    ctx.font = fontUi(theme, 36);
    ctx.fillStyle = theme.muted;
    ctx.fillText(books.length === 1 ? "book" : "books", STORY.width / 2, 540);

    const avg = averageRating(books);
    const busy = busiestMonth(books);
    const author = topAuthor(books);
    const lines = [];
    if (avg != null) lines.push("Average rating  " + avg + " ★");
    if (busy) lines.push(MONTH_NAMES[busy.month - 1] + " was busiest · " + busy.count);
    if (author) lines.push("Most-read author  " + author.name + " (" + author.count + ")");
    const pagesKnown = books.filter(function (book) {
      return book.pages;
    });
    if (pagesKnown.length) {
      const totalPages = pagesKnown.reduce(function (sum, book) {
        return sum + book.pages;
      }, 0);
      lines.push("About " + totalPages.toLocaleString() + " pages logged");
    }

    ctx.fillStyle = theme.ink;
    ctx.font = fontUi(theme, 34);
    let y = 760;
    lines.forEach(function (line) {
      ctx.fillText(line, STORY.width / 2, y);
      y += 92;
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawFiveStarSlide(ctx, images, totalFive, theme, page, total) {
    paintBase(ctx, theme, 3);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText("THE PERFECT SCORES", STORY.width / 2, 220);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 72);
    ctx.fillText("5-star books", STORY.width / 2, 310);
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, 28);
    ctx.fillText(totalFive === 1 ? "1 perfect rating" : totalFive + " books you rated 4.75+", STORY.width / 2, 370);
    const grid = packGrid(Math.max(images.length, 1), 0, { top: 420, bottom: 70, pad: 48 });
    images.forEach(function (entry, i) {
      if (i >= images.length) return;
      const pos = coverCellOrigin(i, images.length, grid);
      drawCover(ctx, entry, pos.x, pos.y, grid.cellW, grid.cellH, theme);
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawSpotlightSlide(ctx, entry, theme, page, total, copy) {
    paintBase(ctx, theme, 4);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText(copy.kicker, STORY.width / 2, 240);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 78);
    ctx.fillText(copy.headline, STORY.width / 2, 340);
    const coverW = 420;
    const coverH = 630;
    const coverX = (STORY.width - coverW) / 2;
    drawCover(ctx, entry, coverX, 400, coverW, coverH, theme);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 44);
    const titleLines = wrapText(ctx, entry && entry.book ? entry.book.title : "", 860);
    let y = 1100;
    titleLines.slice(0, 3).forEach(function (line) {
      ctx.fillText(line, STORY.width / 2, y);
      y += 54;
    });
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, 30);
    ctx.fillText(copy.detail, STORY.width / 2, y + 16);
    if (copy.sub) ctx.fillText(copy.sub, STORY.width / 2, y + 60);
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
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText(opts.kicker, STORY.width / 2, 220);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 70);
    ctx.fillText(opts.headline, STORY.width / 2, 310);
    drawPair(ctx, longEntry, longest, 90, 400, opts.leftLabel, theme, opts.detail);
    drawPair(ctx, shortEntry, shortest, 560, 400, opts.rightLabel, theme, opts.detail);
    drawPageMark(ctx, page, total, theme);
  }

  function drawPair(ctx, entry, book, x, y, label, theme, detailFn) {
    const w = 430;
    const h = 640;
    ctx.textAlign = "center";
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, 26);
    ctx.fillText(label, x + w / 2, y - 18);
    drawCover(ctx, entry, x, y, w, h, theme);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 34);
    wrapText(ctx, book.title, w).slice(0, 2).forEach(function (line, i) {
      ctx.fillText(line, x + w / 2, y + h + 50 + i * 40);
    });
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 28);
    const detail = detailFn ? detailFn(book) : book.pages + " pages";
    ctx.fillText(detail, x + w / 2, y + h + 140);
  }

  function pieSliceColors(theme, count) {
    const light = mixHex(theme.bg, "#ffffff", 0.35);
    const palette = [
      theme.accent,
      mixHex(theme.accent, theme.ink, 0.35),
      mixHex(theme.ink, theme.accent, 0.45),
      mixHex(theme.accent, light, 0.4),
      mixHex(theme.ink, light, 0.55),
      mixHex(theme.accent, theme.ink, 0.7),
    ];
    const colors = [];
    for (let i = 0; i < count; i += 1) colors.push(palette[i % palette.length]);
    return colors;
  }

  function drawPieSlide(ctx, headline, items, theme, page, total) {
    paintBase(ctx, theme, 7);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText("THE BREAKDOWN", STORY.width / 2, 220);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 76);
    ctx.fillText(headline, STORY.width / 2, 320);

    const sum = items.reduce(function (n, item) {
      return n + item.count;
    }, 0) || 1;
    const colors = pieSliceColors(theme, items.length);
    const cx = STORY.width / 2;
    const cy = 620;
    const radius = 240;
    let angle = -Math.PI / 2;
    items.forEach(function (item, i) {
      const slice = (item.count / sum) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, angle, angle + slice);
      ctx.closePath();
      ctx.fillStyle = colors[i];
      ctx.fill();
      ctx.strokeStyle = theme.bg;
      ctx.lineWidth = 10;
      ctx.stroke();
      angle += slice;
    });

    const rows = [];
    let remaining = items.length;
    while (remaining > 3) {
      rows.push(2);
      remaining -= 2;
    }
    if (remaining === 3) {
      rows.push(2);
      rows.push(1);
    } else if (remaining === 2) {
      if (rows.length) {
        rows.push(1);
        rows.push(1);
      } else rows.push(2);
    } else if (remaining === 1) rows.push(1);

    const gap = 64;
    const rowH = 168;
    const namePx = 52;
    const metaPx = 28;
    let index = 0;
    let y = 940;
    rows.forEach(function (count) {
      const cellW = count === 1 ? 520 : Math.min(440, Math.floor((960 - gap) / 2));
      const rowW = count * cellW + gap * (count - 1);
      const startX = (STORY.width - rowW) / 2;
      for (let c = 0; c < count; c += 1) {
        const item = items[index];
        const color = colors[index];
        index += 1;
        const x = startX + c * (cellW + gap) + cellW / 2;
        roundRect(ctx, x - 18, y, 36, 36, 10);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.textAlign = "center";
        ctx.fillStyle = theme.ink;
        let px = namePx;
        ctx.font = fontTitle(theme, px);
        const maxNameW = cellW - 12;
        while (px > 36 && ctx.measureText(item.name).width > maxNameW) {
          px -= 2;
          ctx.font = fontTitle(theme, px);
        }
        ctx.fillText(item.name, x, y + 88);
        ctx.fillStyle = theme.muted;
        ctx.font = fontTitle(theme, metaPx);
        const pct = Math.round((item.count / sum) * 100);
        const countLabel = item.count === 1 ? "1 book" : item.count + " books";
        ctx.fillText(countLabel + "  ·  " + pct + "%", x, y + 132);
      }
      y += rowH;
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawBarsSlide(ctx, headline, items, theme, page, total) {
    paintBase(ctx, theme, 6);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText("THE BREAKDOWN", STORY.width / 2, 240);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 76);
    ctx.fillText(headline, STORY.width / 2, 340);
    const max = items[0] ? items[0].count : 1;
    let y = 460;
    items.forEach(function (item) {
      const barW = 180 + (700 * item.count) / max;
      roundRect(ctx, 140, y, barW, 112, 18);
      ctx.fillStyle = theme.accent;
      ctx.fill();
      ctx.fillStyle = theme.bg;
      ctx.textAlign = "left";
      ctx.font = fontUi(theme, 30);
      ctx.fillText(item.name, 164, y + 46);
      ctx.font = fontUi(theme, 24);
      ctx.fillText(item.count === 1 ? "1 book" : item.count + " books", 164, y + 86);
      y += 142;
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawTitleSlide(ctx, title, count, theme, page, total) {
    paintBase(ctx, theme, 1);
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = fontUi(theme, 22, "500");
    ctx.fillText(state.source === "goodreads" ? "FROM GOODREADS" : "FROM STORYGRAPH", STORY.width / 2, 760);
    ctx.fillStyle = theme.ink;
    ctx.font = fontTitle(theme, 108);
    const lines = wrapText(ctx, title, 900);
    let y = 900;
    lines.slice(0, 3).forEach(function (line) {
      ctx.fillText(line, STORY.width / 2, y);
      y += 120;
    });
    ctx.fillStyle = theme.muted;
    ctx.font = fontUi(theme, 32);
    ctx.fillText(count === 1 ? "1 book" : count + " books", STORY.width / 2, y + 20);
    drawPageMark(ctx, page, total, theme);
  }

  function drawCoverSlide(ctx, images, grid, theme, page, total) {
    paintBase(ctx, theme, page);
    images.forEach(function (entry, i) {
      const pos = coverCellOrigin(i, images.length, grid);
      drawCover(ctx, entry, pos.x, pos.y, grid.cellW, grid.cellH, theme);
    });
    drawPageMark(ctx, page, total, theme);
  }

  function drawCover(ctx, entry, x, y, w, h, theme) {
    if (!entry) return;
    roundRect(ctx, x, y, w, h, Math.min(10, w / 10));
    ctx.save();
    ctx.clip();
    ctx.fillStyle = theme.bg;
    ctx.fillRect(x, y, w, h);
    if (entry.image) {
      const img = entry.image;
      const scale = Math.min(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = theme.accent;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = theme.bg;
      ctx.font = fontUi(theme, 28);
      ctx.textAlign = "center";
      wrapText(ctx, entry.book.title, w - 40).slice(0, 4).forEach(function (line, i) {
        ctx.fillText(line, x + w / 2, y + h / 2 - 30 + i * 34);
      });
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

  function loadCoverImage(book) {
    return new Promise(function (resolve) {
      if (!book.coverUrl) {
        resolve({ book: book, image: null });
        return;
      }
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = function () {
        resolve({ book: book, image: image });
      };
      image.onerror = function () {
        const fallback = new Image();
        fallback.crossOrigin = "anonymous";
        fallback.onload = function () {
          resolve({ book: book, image: fallback });
        };
        fallback.onerror = function () {
          resolve({ book: book, image: null });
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
    if (month && year) els.title.value = monthName + " " + year + " Reads";
    else if (year) els.title.value = year + " Reads";
    else els.title.value = "2026 Reads";
  }

  function downloadStory() {
    const canvases = els.strip.querySelectorAll("canvas");
    if (!canvases.length) return;
    const slug = (els.title.value || "storygraph-stories").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "storygraph-stories";
    canvases.forEach(function (canvas, i) {
      window.setTimeout(function () {
        const link = document.createElement("a");
        const n = String(i + 1).padStart(2, "0");
        const phone = canvas.parentNode;
        const kind = (phone && phone.dataset && phone.dataset.kind) || (i === 0 ? "title" : "slide-" + (i + 1));
        link.download = n + "-" + slug + "-" + kind + ".png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      }, i * 450);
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
