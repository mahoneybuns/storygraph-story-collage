import { proxiedCover } from "./covers.js";

const STORY = { width: 1080, height: 1920 };

const THEMES = {
  parchment: { bg: "#f3e6d4", ink: "#2b1c16", muted: "#7a5c4d", accent: "#8f2d2a" },
  midnight: { bg: "#151a24", ink: "#f4efe6", muted: "#b7c0ce", accent: "#d4b483" },
  sage: { bg: "#dce6d8", ink: "#1e2a22", muted: "#4f6556", accent: "#3f5c4b" },
  blush: { bg: "#f4ddd6", ink: "#3a1f24", muted: "#8a5b63", accent: "#9c3d4a" },
};

export function layoutCapacity(layout, count) {
  if (layout === "grid-2x2") return 4;
  if (layout === "grid-2x3") return 6;
  if (layout === "grid-3x3") return 9;
  if (layout === "featured") return 5;
  if (count <= 4) return 4;
  if (count <= 6) return 6;
  if (count === 5) return 5;
  return 9;
}

export async function drawStory(canvas, { books, title, layout, themeName }) {
  const ctx = canvas.getContext("2d");
  const theme = THEMES[themeName] || THEMES.parchment;
  const capacity = layoutCapacity(layout, Math.max(books.length, 1));
  const chosen = books.slice(0, capacity);
  const images = await Promise.all(chosen.map((book) => loadCover(book)));

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, STORY.width, STORY.height);
  paintTexture(ctx, theme);

  const resolvedLayout = layout === "auto" ? autoLayout(chosen.length) : layout;
  drawTitle(ctx, title, theme);
  drawFooter(ctx, theme);

  if (resolvedLayout === "featured") {
    drawFeatured(ctx, images, theme);
  } else {
    const cols = resolvedLayout === "grid-3x3" ? 3 : 2;
    const rows = resolvedLayout === "grid-2x2" ? 2 : resolvedLayout === "grid-2x3" ? 3 : 3;
    drawGrid(ctx, images, cols, rows, theme);
  }
}

function autoLayout(count) {
  if (count <= 4) return "grid-2x2";
  if (count === 5) return "featured";
  if (count <= 6) return "grid-2x3";
  return "grid-3x3";
}

function drawTitle(ctx, title, theme) {
  ctx.fillStyle = theme.ink;
  ctx.textAlign = "center";
  ctx.font = "italic 64px 'Cormorant Garamond', Georgia, serif";
  const lines = wrapText(ctx, title || "recently read", 820);
  let y = 220;
  for (const line of lines.slice(0, 3)) {
    ctx.fillText(line, STORY.width / 2, y);
    y += 74;
  }
}

function drawFooter(ctx, theme) {
  ctx.fillStyle = theme.muted;
  ctx.font = "28px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("from my StoryGraph", STORY.width / 2, STORY.height - 160);
}

function gridBox() {
  return { x: 90, y: 430, width: 900, height: 1180 };
}

function drawGrid(ctx, images, cols, rows, theme) {
  const box = gridBox();
  const gap = 22;
  const cellW = (box.width - gap * (cols - 1)) / cols;
  const cellH = (box.height - gap * (rows - 1)) / rows;
  images.forEach((entry, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    if (row >= rows) return;
    const x = box.x + col * (cellW + gap);
    const y = box.y + row * (cellH + gap);
    drawCover(ctx, entry, x, y, cellW, cellH, theme);
  });
}

function drawFeatured(ctx, images, theme) {
  const box = gridBox();
  const gap = 22;
  const featured = images[0];
  const rest = images.slice(1, 5);
  const featW = (box.width - gap) * 0.58;
  drawCover(ctx, featured, box.x, box.y, featW, box.height, theme);
  const sideX = box.x + featW + gap;
  const sideW = box.width - featW - gap;
  const cellH = (box.height - gap * 3) / 4;
  rest.forEach((entry, i) => {
    drawCover(ctx, entry, sideX, box.y + i * (cellH + gap), sideW, cellH, theme);
  });
}

function drawCover(ctx, entry, x, y, w, h, theme) {
  roundRect(ctx, x, y, w, h, 18);
  ctx.save();
  ctx.clip();
  if (entry.image) {
    const img = entry.image;
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = theme.accent;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = theme.bg;
    ctx.font = "28px Outfit, sans-serif";
    ctx.textAlign = "center";
    wrapText(ctx, entry.book.title, w - 40).slice(0, 4).forEach((line, i) => {
      ctx.fillText(line, x + w / 2, y + h / 2 - 30 + i * 34);
    });
  }
  ctx.restore();
}

function paintTexture(ctx, theme) {
  const dots = 1800;
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = theme.ink;
  for (let i = 0; i < dots; i += 1) {
    ctx.fillRect(Math.random() * STORY.width, Math.random() * STORY.height, 2, 2);
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadCover(book) {
  return new Promise((resolve) => {
    if (!book.coverUrl) {
      resolve({ book, image: null });
      return;
    }
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve({ book, image });
    image.onerror = () => {
      const fallback = new Image();
      fallback.crossOrigin = "anonymous";
      fallback.onload = () => resolve({ book, image: fallback });
      fallback.onerror = () => resolve({ book, image: null });
      fallback.src = book.coverUrl;
    };
    image.src = proxiedCover(book.coverUrl);
  });
}
