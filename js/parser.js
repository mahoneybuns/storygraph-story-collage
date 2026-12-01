const HEADERS = {
  title: "Title",
  authors: "Authors",
  isbn: "ISBN/UID",
  status: "Read Status",
  dateAdded: "Date Added",
  lastRead: "Last Date Read",
  datesRead: "Dates Read",
  rating: "Star Rating",
};

export function parseCsv(text) {
  const rows = splitCsv(text);
  if (!rows.length) return [];
  const header = rows[0].map((cell) => cell.trim());
  const index = Object.fromEntries(
    Object.entries(HEADERS).map(([key, name]) => [key, header.indexOf(name)])
  );

  if (index.title === -1) {
    throw new Error("This CSV does not look like a StoryGraph export (missing Title column).");
  }

  return rows
    .slice(1)
    .filter((row) => row.some((cell) => cell.trim()))
    .map((row, i) => {
      const title = get(row, index.title);
      const authors = get(row, index.authors);
      const isbnRaw = get(row, index.isbn);
      const finished = parseFinishedDate(get(row, index.lastRead), get(row, index.datesRead));
      return {
        id: `${i}-${title}`,
        title,
        authors,
        isbn: normalizeIsbn(isbnRaw),
        isbnRaw,
        status: normalizeStatus(get(row, index.status)),
        lastRead: finished,
        year: finished ? finished.getFullYear() : null,
        month: finished ? finished.getMonth() + 1 : null,
        rating: get(row, index.rating),
        coverUrl: null,
      };
    })
    .filter((book) => book.title);
}

function get(row, index) {
  if (index < 0) return "";
  return unescapeHtml((row[index] || "").trim());
}

function unescapeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function normalizeStatus(status) {
  const value = status.toLowerCase().replaceAll("_", "-").trim();
  if (value === "currently-reading") return "currently reading";
  if (value === "to read") return "to-read";
  if (value === "dnf") return "did-not-finish";
  return value;
}

function normalizeIsbn(value) {
  const compact = value.replaceAll("-", "").replaceAll(" ", "");
  if (/^\d{13}$/.test(compact)) return compact;
  if (/^\d{9}[\dXx]$/.test(compact)) return compact.toUpperCase();
  return "";
}

function parseFinishedDate(lastRead, datesRead) {
  const fromLast = parseLooseDate(lastRead);
  if (fromLast) return fromLast;
  const ranges = datesRead.split(",").map((part) => part.trim()).filter(Boolean);
  const newest = ranges[0] || "";
  const end = newest.includes("-") ? newest.split("-").pop() : newest;
  return parseLooseDate(end);
}

function parseLooseDate(value) {
  const text = (value || "").trim();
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
    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell.length || row.length) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  return rows;
}
