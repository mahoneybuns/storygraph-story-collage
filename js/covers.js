const cache = new Map();

export async function resolveCover(book) {
  const key = book.isbn || `${book.title}|${book.authors}`;
  if (cache.has(key)) {
    book.coverUrl = cache.get(key);
    return book.coverUrl;
  }

  const candidates = [];
  if (book.isbn) {
    candidates.push(await googleBooksCover(`isbn:${book.isbn}`));
    candidates.push(openLibraryIsbn(book.isbn));
  }
  candidates.push(await googleBooksCover(`intitle:${quote(book.title)}+inauthor:${quote(firstAuthor(book.authors))}`));
  candidates.push(await openLibrarySearch(book));

  const url = candidates.find(Boolean) || "";
  cache.set(key, url);
  book.coverUrl = url;
  return url;
}

export function proxiedCover(url) {
  if (!url) return "";
  return `https://wsrv.nl/?url=${encodeURIComponent(stripProtocol(url))}&w=800&h=1200&fit=cover&output=jpg`;
}

function stripProtocol(url) {
  return url.replace(/^https?:\/\//, "");
}

function quote(value) {
  return `"${value.replaceAll('"', "")}"`;
}

function firstAuthor(authors) {
  return (authors || "").split(",")[0].trim();
}

function openLibraryIsbn(isbn) {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;
}

async function googleBooksCover(query) {
  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=1`
    );
    if (!response.ok) return "";
    const data = await response.json();
    const image = data.items?.[0]?.volumeInfo?.imageLinks;
    const raw = image?.extraLarge || image?.large || image?.thumbnail || image?.smallThumbnail || "";
    if (!raw) return "";
    return enlargeGoogle(raw);
  } catch {
    return "";
  }
}

function enlargeGoogle(url) {
  return url
    .replace("http://", "https://")
    .replace("&edge=curl", "")
    .replace("zoom=1", "zoom=2")
    .replace("zoom=5", "zoom=2");
}

async function openLibrarySearch(book) {
  try {
    const params = new URLSearchParams({
      title: book.title,
      author: firstAuthor(book.authors),
      limit: "1",
    });
    const response = await fetch(`https://openlibrary.org/search.json?${params}`);
    if (!response.ok) return "";
    const data = await response.json();
    const coverId = data.docs?.[0]?.cover_i;
    if (!coverId) return "";
    return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
  } catch {
    return "";
  }
}
