// ---------- My pins ----------
// Photo pin: [image, width, height, title, section]. To add one, put the image in images/
// and add a line to the right board below (width/height just set its shape).
const ART = [
  ["friends/f1.jpg", 974, 1000, "Phoebe", "Portraits for my friends"],
  ["design/d10.jpg", 946, 1200, "Zebra screening poster", "Graphic design · student film"],
  ["hs/h1.jpg", 1400, 1108, "Leaping fish", "High school art"],
  ["photos/p1.jpg", 1320, 1063, "Oh baby!", "Photos + colorgrading"],
  ["friends/f2.jpg", 1000, 941, "Noah", "Portraits for my friends"],
  ["hs/h3.jpg", 1355, 1400, "Crushed cans", "High school art"],
  ["design/d6.jpg", 900, 1200, "Inertia film poster", "Graphic design · student film"],
  ["photos/p2.jpg", 1320, 898, "Dandelions under the cherry tree", "Photos + colorgrading"],
  ["hs/h4.jpg", 1326, 1400, "Sunset window", "High school art"],
  ["friends/f3.jpg", 1000, 988, "Ryan", "Portraits for my friends"],
  ["design/d4.jpg", 807, 1200, "It’s never too late", "Graphic design · for friends"],
  ["photos/p3.jpg", 1320, 968, "Warm window light", "Photos + colorgrading"],
  ["hs/h2.jpg", 1400, 933, "Two dolls from below", "High school art"],
  ["hs/h5.jpg", 1400, 1055, "Still life with a plaster bust", "High school art"],
  ["friends/f4.jpg", 906, 1000, "Micah", "Portraits for my friends"],
  ["photos/p4.jpg", 1320, 865, "Hugs in white dresses", "Photos + colorgrading"],
  ["design/d9.jpg", 900, 1200, "New York Knicks", "Graphic design · for friends"],
  ["hs/h9.jpg", 1400, 926, "Tangled", "High school art"],
  ["hs/h8.jpg", 1013, 1400, "Wave-patterned fabric on a bridge", "High school art · collage"],
  ["photos/p5.jpg", 1320, 868, "Peace sign at the party", "Photos + colorgrading"],
  ["hs/h10.jpg", 1013, 867, "Cap by the car", "High school art · digital"],
  ["hs/h6.jpg", 1400, 1197, "Plastic bag", "High school art · collage"],
  ["photos/p6.jpg", 1297, 824, "Birthday sparklers", "Photos + colorgrading"],
  ["hs/h7.jpg", 1400, 1005, "By the pond", "High school art · digital"],
];
const JAPAN = [
  ["japan/j18.jpg", 750, 1000, "Shibuya billboard", "Japan vibes", "Shibuya"],
  ["japan/j29.jpg", 787, 1400, "Melon & cherry cream sodas", "Japan vibes", "Manga cafe"],
  ["japan/j3.jpg", 749, 1000, "Cherry blossom vending machine", "Japan vibes", "Vending machine"],
  ["japan/j5.jpg", 1000, 536, "Seaside road", "Japan vibes", "Seaside town"],
  ["japan/j20.jpg", 750, 1000, "Blue seawall", "Japan vibes", "Seaside town"],
  ["japan/j6.jpg", 750, 1000, "Doraemon shelf", "Japan vibes", "Manga cafe"],
  ["japan/j30.jpg", 1308, 1400, "Pink cream soda & cakes", "Japan vibes", "Manga cafe"],
  ["japan/j19.jpg", 750, 1000, "Figures in the window", "Japan vibes", "Manga cafe"],
  ["japan/j7.jpg", 1000, 862, "Little gyoza shop", "Japan vibes", "Tiny shops"],
  ["japan/j31.jpg", 1050, 1400, "Reading manga under spring trees", "Japan vibes", "Manga time"],
  ["japan/j23.jpg", 750, 1000, "Okonomiyaki & yakisoba", "Japan vibes", "Yakisoba"],
  ["japan/j21.jpg", 1000, 750, "Heart tea cup", "Japan vibes", "Tea time"],
  ["japan/j26.jpg", 562, 1000, "Boba at night", "Japan vibes", "Boba"],
  ["japan/j9.jpg", 644, 1000, "Giant teddy bears", "Japan vibes", "Teddy bears"],
  ["japan/j15.jpg", 750, 1000, "Pigtails in yellow flowers", "Japan vibes", "Pigtails"],
  ["japan/j34.jpg", 1050, 1400, "Karaoke night", "Japan vibes", "Karaoke"],
  ["japan/j14.jpg", 750, 1000, "Cat pose", "Japan vibes", "Neko pose"],
  ["japan/j32.jpg", 1100, 1400, "Ramen shop at night", "Japan vibes", "Ramen"],
  ["japan/j2.jpg", 1000, 1000, "Fluffy pomeranian", "Japan vibes", "Kawaii inu"],
  ["japan/j10.jpg", 682, 1000, "Stone steps at night", "Japan vibes", "Mini skirt"],
  ["japan/j27.jpg", 747, 1000, "School uniforms", "Japan vibes", "School uniform"],
  ["japan/j33.jpg", 1400, 1210, "Sparklers by the river", "Japan vibes", "Hanabi"],
  ["japan/j17.jpg", 1000, 750, "Manga café", "Japan vibes", "Manga cafe"],
];

// Text pins (no photo). kind sets the colour.
const T = {
  hello: { kind: "pink", html: `<span class="t-kicker">hi, I’m</span><h3 class="t-big">Seoyeong Beck ♡</h3><p>With a background in fine arts and a deep desire to help others, I want to use my visual eye to design things that make people’s lives better.</p>` },
  why: { kind: "grey", html: `<h3>I love art. But why not art major?</h3><p>When I made art, I was only thinking about myself.</p><p>In college, I realized that a humble mindset means wanting to learn, and wanting to use my abilities to help others. So I challenged myself to step into a world I didn't know yet. <mark>Design keeps me curious</mark>, keeps me learning, and <mark>shifts my focus from myself to the people</mark> I'm designing for.</p>` },
  aboutHi: { kind: "pink", html: `<span class="t-kicker">about me</span><h3 class="t-big">Hi, I’m Grace (Soyoung) ♡</h3><p>I’ve always lived on inspiration. A K-drama scene can change how I see an ordinary walk home. Pinterest is where I keep all of it: <mark>the colors, the outfits, the visions.</mark></p>` },
  aboutStudy: { kind: "white", html: `<h3>Today</h3><p>I’m currently a sophomore at <mark>Cornell</mark> studying <mark>Information Science</mark> with a <mark>UX concentration</mark> and a minor in <mark>Cognitive Science</mark>.</p><p>I come to design from fine arts, and I want to make things that <mark>inspire people</mark> the way my favorite stories inspire me.</p>` },
  aboutHome: { kind: "grey", html: `<h3>Between Korea &amp; California</h3><p>I grew up between Korea and California, and I’ve been collecting little stories from both ever since.</p><p>When I’m not designing, I’m probably <mark>filming a vlog</mark>, <mark>watching a K-drama</mark>, or <mark>daydreaming about a small seaside town in Japan</mark>.</p>` },
  today: { kind: "white", html: `<h3>Today</h3><p>I'm an <mark>Information Science major</mark> with a concentration in <mark>UX Design</mark> and a minor in <mark>Cognitive Science</mark> at Cornell University.</p><p>I also design for CampusCares, a platform that connects the Cornell community with service opportunities.</p>` },
  facts: { kind: "white", html: `<ul class="t-facts"><li><span>Studying</span>Information Science · UX Design</li><li><span>School</span>Cornell University</li><li><span>Minor</span>Cognitive Science</li><li><span>Designing for</span>CampusCares</li><li><span>Loves</span>manga cafés, ponytails, seaside towns, yakisoba ♡</li></ul>` },
  japan: { kind: "pink", html: `<span class="t-kicker">my aesthetic</span><p class="t-hand">Japan, manga cafes, pony tails, seaside town, yakisoba, and all cute things!</p>` },
  art: { kind: "grey", html: `<span class="t-kicker">art work</span><p>Portraits for my friends, posters for student films and friends, high school art, and photos I take and colorgrade for my church ministry.</p>` },
  resume: { kind: "red", html: `<span class="t-kicker">resume</span><h3 class="t-big">Skills, experience and education, all in one page.</h3><a class="t-btn" href="resume.pdf" target="_blank" rel="noopener">open my resume ↗</a>` },
  hi: { kind: "red", html: `<span class="t-kicker">say hi!</span><h3 class="t-big">I’d love to hear from you ♡</h3><a class="t-btn" href="mailto:sb2764@cornell.edu">sb2764@cornell.edu</a>` },
  playlist: { kind: "dark", html: `<span class="t-kicker">on repeat</span><h3>my playlist ♫</h3><button class="t-btn" data-play>play it here</button>` },
};
const ME = ["about/me3.jpg", 477, 526, "By the sea", "About me"];

const photo = (p, board) => ({ src: "images/" + p[0], w: p[1], h: p[2], title: p[3], sub: p[5] || p[4], cap: p[5], board });
const text = (key, board) => ({ ...T[key], key, board });
const art = ART.map((p) => photo(p, "Art work"));
const japan = JAPAN.map((p) => photo(p, "Japan vibes"));
const me = photo(ME, "About me");

// ---------- Case studies (the Work board) ----------
// Each one is a pin that opens its own page. To add a case study: copy case-template.html,
// rename it (case2.html), then add a line here. cover: an image in images/work/, or leave it
// out to get a coloured cover with the title on it.
const CASES = [
  { link: "case2.html", title: "CampusCares", sub: "Volunteer platform redesign · in progress", tag: "case study", cover: "images/work/campuscares/home.jpg", w: 1368, h: 1012, wip: true },
  { link: "case1.html", title: "Braindump", sub: "Pinterest concept · save now, sort later", tag: "case study", cover: "images/work/braindump/hero-phones.jpg", w: 740, h: 840 },
  // { link: "case2.html", title: "Second project", sub: "Product design", cover: "images/work/case2.jpg", w: 1200, h: 1500 },
];
const SOON = { link: "", title: "Coming soon", sub: "More case studies on the way", tag: "case study", color: "#fbe3e8", soon: true };
const work = CASES.map((c) => ({ ...c, board: "Work" }));

// ---------- Art work: Pinterest-style boards ----------
// Each board collects the art pins whose section starts with "from". The first three are the cover.
const ART_BOARDS = [
  { key: "community", name: "Drawings for my community", from: "Portraits" },
  { key: "design", name: "Graphic design", from: "Graphic design" },
  { key: "fine", name: "Fine art", from: "High school art" },
  { key: "photo", name: "Photography", from: "Photos" },
].map((b) => ({ ...b, pins: art.filter((p) => p.sub.startsWith(b.from)) }));

const BOARDS = {
  work: [...work],
  art: [text("art"), ...art],
  japan: [...japan],
  about: [text("aboutHi"), me, text("aboutStudy"), text("aboutHome"), text("playlist"), japan[22], text("hi")],
};
ART_BOARDS.forEach((b) => { BOARDS["art/" + b.key] = b.pins; });

// ---------- Board: masonry columns, each pin goes in the shortest column ----------
const board = document.getElementById("board");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const head = document.createElement("div"); // title over an art board
head.className = "board-head";
board.before(head);
let current = "work";
let shown = []; // photo pins on screen, for the viewer's arrows

function pinEl(p) {
  const el = document.createElement("article");
  if (p.tag) { // case study: a cover that opens the case study page
    el.className = "pin case" + (p.soon ? " soon" : "");
    const cover = p.cover
      ? `<img src="${p.cover}" width="${p.w}" height="${p.h}" alt="" loading="lazy">`
      : `<div class="case-cover" style="--c:${p.color}"><span>${p.tag}</span><h3>${p.title}</h3></div>`;
    el.innerHTML = `
      <${p.soon ? "div" : `a href="${p.link}"`} class="pin-img">${cover}${p.wip ? `<span class="wip">● In progress</span>` : ""}${p.soon ? "" : `<span class="pin-hover"><b>read ↗</b></span>`}</${p.soon ? "div" : "a"}>
      <div class="pin-cap"><b>${p.title}</b><span>${p.sub}</span></div>`;
  } else if (p.html) {
    el.className = "pin text " + p.kind;
    el.innerHTML = p.html;
  } else {
    el.className = "pin" + (p.cap ? " capd" : "");
    el.innerHTML = `
      <button class="pin-img" aria-label="Open ${p.title}">
        <img src="${p.src}" width="${p.w}" height="${p.h}" alt="${p.title}" loading="lazy">
        ${p.cap ? `<span class="pin-over"><b>${p.cap}</b></span>` : ""}
        <span class="pin-hover"><b>open ↗</b></span>
      </button>
      ${p.cap ? "" : `<div class="pin-cap"><b>${p.title}</b><span>${p.sub}</span></div>`}`;
    el.querySelector("button").addEventListener("click", () => openViewer(p));
  }
  return el;
}

// The Art work tab: a grid of board covers (one big picture, two small), like Pinterest's Boards
function renderCovers() {
  shown = [];
  empty.hidden = true;
  board.innerHTML = `<div class="covers">${ART_BOARDS.map((b) => `
    <a class="cover" href="#art/${b.key}">
      <span class="cover-imgs">${b.pins.slice(0, 3).map((p) => `<img src="${p.src}" alt="" loading="lazy">`).join("")}</span>
      <b>${b.name}</b><span>${b.pins.length} Pins</span>
    </a>`).join("")}</div>`;
}

// The About me tab: one centered page (photo card, title, a few paragraphs)
function expRow(cls, mark, org, role, when, where) {
  return `<div class="exp-row">
    <span class="exp-logo ${cls}">${mark}</span>
    <div class="exp-text"><b>${org}</b><span>${role}</span>${where ? `<small>${where}</small>` : ""}</div>
    <time>${when}</time>
  </div>`;
}

function renderAbout() {
  shown = [];
  empty.hidden = true;
  board.innerHTML = `
    <article class="about-page">
      <figure class="polaroid">
        <span class="polaroid-note">by<br>the<br>sea</span>
        <img src="images/${ME[0]}" width="${ME[1]}" height="${ME[2]}" alt="Grace (Soyoung) by the sea">
      </figure>
      <h2>Hi, I’m Grace (Soyoung)</h2>
      <p class="about-sub">Information Science · UX · Cognitive Science at Cornell</p>
      <p><b>I’ve always lived on inspiration.</b> A K-drama scene can change how I see an ordinary walk home. Pinterest is where I keep all of it: <b>the colors, the outfits, the visions.</b></p>
      <p>I’m currently a sophomore at Cornell studying Information Science with a UX concentration and a minor in Cognitive Science. <b>I come to design from fine arts, and I want to make things that inspire people the way my favorite stories inspire me.</b></p>
      <p>I grew up between Korea and California, and I’ve been collecting little stories from both ever since. When I’m not designing, I’m probably <b>filming a vlog, watching a K-drama, or daydreaming about a small seaside town in Japan.</b></p>
      <section class="exp">
        <h3>Experience</h3>
        <div class="exp-cols">
          <div>
            <h4>Professional</h4>
            ${expRow("cc", "♡", "CampusCares", "Product Designer", "Oct 2026 - Present")}
            ${expRow("sm", "M", "SureM Co., Ltd", "Marketing Intern", "Jun - Aug 2026", "Seoul, South Korea")}
          </div>
          <div>
            <h4>On Campus</h4>
            ${expRow("cs", "C", "CSalt Project Team at Cornell", "Community Connections", "Sep 2026 - Present", "Ithaca, NY")}
          </div>
        </div>
      </section>
      <section class="collab">
        <svg class="collab-line" viewBox="0 0 600 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path pathLength="1" d="M-700 100 C -200 98, 200 92, 300 72 C 330 62, 372 36, 360 18 C 350 4, 326 8, 300 30 C 274 8, 250 4, 240 18 C 228 36, 270 62, 300 72 C 370 90, 480 92, 1300 76"/></svg>
        <p class="collab-note">psst, one more pin ↓</p>
        <h3>Let’s make something<br>worth saving.</h3>
        <p class="collab-sub">Got an idea, a team, or a messy first draft? I’d love to sketch it out with you.</p>
        <div class="collab-btns">
          <a class="about-btn" href="https://www.linkedin.com/in/seoyeong-beck-3600ab377/" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="about-btn red" href="mailto:sb2764@cornell.edu">Email me ♡</a>
        </div>
        <p class="collab-mail">sb2764@cornell.edu</p>
      </section>
      <div class="about-btns">
        <a class="about-btn" href="#work">See my work</a>
        <button class="about-btn" data-play>My playlist ♫</button>
      </div>
    </article>`;
}

function render() {
  const q = search.value.trim().toLowerCase();
  document.body.classList.toggle("on-about", current === "about" && !q);
  if (current === "about" && !q) { head.hidden = true; return renderAbout(); }
  const sub = ART_BOARDS.find((b) => "art/" + b.key === current);
  const jp = current === "japan" && !q;
  head.hidden = !sub && !jp;
  head.classList.toggle("jp", jp);
  if (jp) head.innerHTML = `<h2 lang="ja">かわいい</h2><p>My aesthetic is Japan ♡</p>`;
  if (sub) head.innerHTML = `<a href="#art">← Art work</a><h2>${sub.name}</h2><span>${sub.pins.length} Pins</span>`;
  if (current === "art" && !q) return renderCovers();
  const pins = BOARDS[current].filter((p) =>
    !q || (p.title + " " + p.sub + " " + p.board + " " + (p.html || "").replace(/<[^>]+>/g, " ")).toLowerCase().includes(q));
  shown = pins.filter((p) => p.src);
  empty.hidden = pins.length > 0;

  const gap = parseFloat(getComputedStyle(board).getPropertyValue("--gap"));
  const min = parseFloat(getComputedStyle(board).getPropertyValue("--pin"));
  const count = Math.max(2, Math.floor((board.clientWidth + gap) / (min + gap)) || 0);
  board.innerHTML = "";
  const cols = Array.from({ length: count }, () => {
    const c = document.createElement("div");
    c.className = "col";
    board.append(c);
    return c;
  });
  pins.forEach((p, i) => {
    const el = pinEl(p);
    el.style.setProperty("--i", Math.min(i, 20));
    cols.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).append(el);
  });
}

function setBoard() {
  const key = decodeURIComponent(location.hash.slice(1));
  current = BOARDS[key] ? key : "work";
  document.querySelectorAll("[data-board]").forEach((a) =>
    a.classList.toggle("active", a.dataset.board === current.split("/")[0]));
  render();
}
window.addEventListener("hashchange", () => { setBoard(); scrollTo({ top: 0 }); });
search.addEventListener("input", render);
let lastW = 0;
new ResizeObserver(() => {
  if (Math.abs(board.clientWidth - lastW) < 20) return;
  lastW = board.clientWidth;
  render();
}).observe(board);
setBoard();

// ---------- Pin viewer ----------
const viewer = document.getElementById("viewer");
const vImg = document.getElementById("vImg");
let vAt = 0;
function showPin(i) {
  vAt = (i + shown.length) % shown.length;
  const p = shown[vAt];
  vImg.src = p.src;
  vImg.alt = p.title;
  vImg.style.aspectRatio = p.w + " / " + p.h;
  document.getElementById("vTitle").textContent = p.title;
  document.getElementById("vSub").textContent = p.sub;
  document.getElementById("vBoard").textContent = p.board;
  document.getElementById("vCount").textContent = `${vAt + 1} / ${shown.length}`;
}
function openViewer(p) {
  showPin(shown.indexOf(p));
  viewer.showModal();
}
document.getElementById("vPrev").addEventListener("click", () => showPin(vAt - 1));
document.getElementById("vNext").addEventListener("click", () => showPin(vAt + 1));
document.getElementById("vClose").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showPin(vAt - 1);
  if (e.key === "ArrowRight") showPin(vAt + 1);
});
let touchX = null; // swipe on phones
viewer.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
viewer.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) showPin(vAt + (dx < 0 ? 1 : -1));
});

// ---------- Playlist: load Spotify only when first opened; hiding keeps the music going ----------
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
board.addEventListener("click", (e) => { if (e.target.closest("[data-play]")) setPlayer(true); });

document.getElementById("year").textContent = new Date().getFullYear();

// Replay the pins popping in once the loading intro lifts
addEventListener("introdone", () => render());

// "Let's work together" on About me: draw the heart line when it scrolls into view
const collabIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); collabIO.unobserve(e.target); }
}), { threshold: 0.35 });
const watchCollab = () => document.querySelectorAll(".collab:not(.in)").forEach((el) => collabIO.observe(el));
new MutationObserver(watchCollab).observe(document.body, { childList: true, subtree: true });
watchCollab();
