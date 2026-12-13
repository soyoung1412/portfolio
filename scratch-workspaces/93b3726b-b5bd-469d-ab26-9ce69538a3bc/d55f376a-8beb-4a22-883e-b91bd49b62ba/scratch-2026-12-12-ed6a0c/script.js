// My pixel avatar (images/avatar.png): header, favicon and the books' title pages.
const svg = `<img src="images/avatar.png" alt="" class="pix">`;
document.querySelectorAll("[data-pixel]").forEach((el) => (el.innerHTML = svg));
document.getElementById("favicon").href = "images/avatar.png";
document.getElementById("year").textContent = new Date().getFullYear();

// Manga café shelf: fill each row with plain manga spines around the "about me" books.
const cafe = document.getElementById("cafe");
const SPINE_COLORS = ["#E60023", "#c4001d", "#ff4d6a", "#a30019", "#fbf7f2", "#ffffff", "#efe7de", "#f6eeee"]; // red & white shelf
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); // same shelf every visit

function spine() {
  const el = document.createElement("span");
  el.className = "spine";
  el.style.setProperty("--c", SPINE_COLORS[Math.floor(rand() * SPINE_COLORS.length)]);
  el.style.setProperty("--w", 22 + Math.floor(rand() * 16) + "px");
  el.style.setProperty("--h", 78 + Math.floor(rand() * 18) + "%");
  return el;
}
cafe.querySelectorAll(".row").forEach((row) => {
  const books = [...row.children];
  books.forEach((book, i) => {
    book.style.setProperty("--d", (rand() * 1.5).toFixed(2) + "s");
    const before = i === 0 ? 16 : 1 + Math.floor(rand() * 2); // lots before the first book
    for (let n = 0; n < before; n++) {
      const el = spine();
      if (n >= before - 2) el.classList.add("near"); // kept on phones
      row.insertBefore(el, book);
    }
  });
  for (let n = 0; n < 16; n++) { // and after the last
    const el = spine();
    if (n < 2) el.classList.add("near");
    row.append(el); // extra books get clipped at the edge
  }
});

// Click a book -> it slides out -> it opens as a two-page book.
const win = document.getElementById("win");
const winBody = document.getElementById("winBody");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let pulled = null;

function openBook(book) {
  const key = book.dataset.open;
  const color = book.style.getPropertyValue("--c");
  const content = document.getElementById("w-" + key).content.cloneNode(true);
  const spread = document.createElement("div");
  win.style.setProperty("--bc", color);
  win.style.setProperty("--bt", book.style.getPropertyValue("--t") || color); // title ink
  win.classList.toggle("light-cover", !!book.style.getPropertyValue("--t"));
  const album = key === "japan" || key === "art";
  win.classList.toggle("wide", album);
  flip = null;

  if (key === "art" || key === "japan" || key === "about") {
    // flip books: the art book has cream pages, the Japan polaroid book black ones
    const theme = key === "japan" ? " dark" : "";
    content.querySelectorAll(".avatar").forEach((a) => (a.innerHTML = svg));
    const pages = [...content.querySelectorAll(".fpage")];
    if (matchMedia("(max-width: 760px)").matches) {
      // phones: too narrow for two pages, so the pages stack and scroll
      spread.className = "spread album sketchbook stacked" + theme;
      spread.append(...pages);
    } else {
      spread.className = "flipbook" + theme;
      buildFlipbook(spread, pages);
    }
  } else {
    // title page on the left, the section on the right
    spread.className = "spread";
    spread.innerHTML = `
      <section class="page left">
        <span class="vol">${book.querySelector("i").textContent.toUpperCase()}</span>
        <p class="book-title">${book.querySelector("b").textContent}</p>
        <span class="avatar">${svg}</span>
        <p class="by">by Seoyeong Beck</p>
      </section>
      <section class="page right"></section>`;
    spread.querySelector(".page.right").append(content);
  }
  winBody.replaceChildren(spread);
  win.showModal();
}

// A real flip book. Page 1 lies on the left, the last page on the right, and every
// page in between is printed on a "leaf" (front = right-hand page, back = next
// left-hand page) that turns over the spine.
let flip = null;

function buildFlipbook(el, pages) {
  pages.forEach((p, i) => p.insertAdjacentHTML("beforeend", `<span class="pnum">${i + 1}</span>`));
  const total = pages.length;
  const first = pages.shift();
  const last = pages.length % 2 === 1 ? pages.pop() : null; // even page count: last page lies on the right
  const face = (page, side) => {
    const f = document.createElement("div");
    f.className = "face " + side;
    if (page) f.append(page);
    return f;
  };
  el.append(face(first, "left base"), face(last, "right base"));
  const leaves = [];
  for (let i = 0; i < pages.length; i += 2) {
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.append(face(pages[i], "front right"), face(pages[i + 1], "back left"));
    el.append(leaf);
    leaves.push(leaf);
  }
  el.insertAdjacentHTML("beforeend", `
    <div class="fb-nav">
      <button class="fb-prev" aria-label="Previous page">‹</button>
      <span class="fb-count"></span>
      <button class="fb-next" aria-label="Next page">›</button>
    </div>`);
  flip = { el, leaves, total, at: 0 };
  if (!leaves.length) el.classList.add("no-turn"); // a single spread: nothing to flip
  el.querySelector(".fb-prev").addEventListener("click", () => turn(-1));
  el.querySelector(".fb-next").addEventListener("click", () => turn(1));
  el.addEventListener("click", (e) => {
    if (e.target.closest("figure, button")) return; // photos open big instead
    const f = e.target.closest(".face");
    if (f) turn(f.classList.contains("right") ? 1 : -1);
  });

  // Mac trackpad: a two-finger swipe left/right turns the page
  // (instead of the browser going back a page).
  let swipe = 0, resting = false;
  el.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (resting) return;
    swipe += e.deltaX;
    if (Math.abs(swipe) > 40) {
      turn(swipe > 0 ? 1 : -1);
      swipe = 0; resting = true;
      setTimeout(() => (resting = false), 750);
    }
  }, { passive: false });

  // Mouse or finger: drag a page sideways to turn it
  let startX = null;
  el.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  el.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) {
      turn(dx < 0 ? 1 : -1);
      // the click that ends a drag shouldn't also turn a page or open a photo
      const eat = (ev) => ev.stopPropagation();
      el.addEventListener("click", eat, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", eat, { capture: true }), 0);
    }
  });
  layout();
}

function layout() {
  const { el, leaves, total, at } = flip;
  const n = leaves.length;
  leaves.forEach((leaf, i) => {
    leaf.classList.toggle("flipped", i < at);
    // turned leaves pile up on the left, the rest on the right
    leaf.style.zIndex = i < at ? i + 1 : 2 * n - i;
  });
  const left = at * 2 + 1;
  el.querySelector(".fb-count").textContent = left < total ? `pages ${left}–${left + 1} of ${total}` : `page ${left} of ${total}`;
  el.querySelector(".fb-prev").disabled = at === 0;
  el.querySelector(".fb-next").disabled = at === n;
}

function turn(dir) {
  if (!flip) return;
  const at = flip.at + dir;
  if (at < 0 || at > flip.leaves.length) return;
  const moving = flip.leaves[dir > 0 ? flip.at : at];
  flip.at = at;
  layout();
  moving.style.zIndex = 100; // stay on top while it turns
  setTimeout(() => flip && layout(), calm ? 0 : 700);
}

cafe.addEventListener("click", (e) => {
  const book = e.target.closest(".book");
  if (!book) return;
  pulled = book;
  book.classList.add("pulled");
  setTimeout(() => openBook(book), calm ? 0 : 380);
});

document.getElementById("winClose").addEventListener("click", () => win.close());
win.addEventListener("click", (e) => {
  if (e.target === win) win.close(); // click outside the window
  if (e.target.closest('a[href^="#"]')) win.close(); // "see all" links scroll the page
});
win.addEventListener("close", () => { if (pulled) pulled.classList.remove("pulled"); pulled = null; });

// Photo viewer: click a polaroid to see it big; arrows / ← → keys to flip through.
const lb = document.getElementById("lb");
const lbImg = document.getElementById("lbImg");
const lbCount = document.getElementById("lbCount");
let photos = [];
let at = 0;

function show(i) {
  at = (i + photos.length) % photos.length;
  lbImg.src = photos[at].src;
  lbImg.alt = photos[at].alt;
  lbCount.textContent = `${at + 1} / ${photos.length}`;
}

winBody.addEventListener("click", (e) => {
  const fig = e.target.closest(".polaroids figure, .fb-grid figure");
  if (!fig) return;
  photos = [...winBody.querySelectorAll(".polaroids img, .fb-grid img")];
  show(photos.indexOf(fig.querySelector("img")));
  lb.showModal();
});
document.getElementById("lbPrev").addEventListener("click", () => show(at - 1));
document.getElementById("lbNext").addEventListener("click", () => show(at + 1));
document.getElementById("lbClose").addEventListener("click", () => lb.close());
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(at - 1);
  if (e.key === "ArrowRight") show(at + 1);
  if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); lb.close(); }
});
// While a photo is open, Escape should only close the photo, not the Japan window too.
win.addEventListener("cancel", (e) => { if (lb.open) e.preventDefault(); });
win.addEventListener("keydown", (e) => {
  if (lb.open || !flip) return;
  if (e.key === "ArrowRight") turn(1);
  if (e.key === "ArrowLeft") turn(-1);
});

// Café radio: load Spotify only when first opened; hiding keeps the music going.
const radioBtn = document.getElementById("radioBtn");
const player = document.getElementById("player");
const playerFrame = document.getElementById("playerFrame");
function setPlayer(show) {
  if (show && !playerFrame.src) playerFrame.src = playerFrame.dataset.src;
  player.hidden = !show;
  radioBtn.setAttribute("aria-expanded", String(show));
}
radioBtn.addEventListener("click", () => setPlayer(player.hidden));
document.getElementById("playerHide").addEventListener("click", () => setPlayer(false));

// Light up the side dot and top link for the section on screen.
const sections = [...document.querySelectorAll("main section")];
const dots = [...document.querySelectorAll(".dots a")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      dots.forEach((d) => d.classList.toggle("on", d.getAttribute("href") === "#" + id));
      navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));
