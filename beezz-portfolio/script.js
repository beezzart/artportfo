const artworks = [
  {
    title: "Mitya Valeri",
    tag: "Character Art",
    webp: "images/mityavaleri.webp",
    fallback: "images/mityavaleri.jpg",
  },
  {
    title: "Mrs. Neon",
    tag: "Character Study",
    webp: "images/mrsneon.webp",
    fallback: "images/mrsneon.jpg",
  },
  {
    title: "DOOMEED Daahhh",
    tag: "Expression Sketch",
    webp: "images/doomeeddaahhh.webp",
    fallback: "images/doomeeddaahhh.jpg",
  },
  {
    title: "Lost in the Clouds",
    tag: "Lineart",
    webp: "images/girly.webp",
    fallback: "images/girly.jpg",
  },
  {
    title: "Kurapika",
    tag: "Fan Art",
    webp: "images/kurapika.webp",
    fallback: "images/kurapika.jpg",
  },
];

const grid = document.getElementById("gallery-grid");
const countEl = document.getElementById("piece-count");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeBtn = document.getElementById("lightbox-close");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();
countEl.textContent = `${artworks.length} ${artworks.length === 1 ? "work" : "works"}`;

artworks.forEach((piece) => {
  const card = document.createElement("article");
  card.className = "card";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "card-btn";
  btn.setAttribute("aria-label", `View ${piece.title}`);

  const thumbWrap = document.createElement("div");
  thumbWrap.className = "thumb-wrap";

  const picture = document.createElement("picture");
  const source = document.createElement("source");
  source.srcset = piece.webp;
  source.type = "image/webp";

  const img = document.createElement("img");
  img.src = piece.fallback;
  img.alt = piece.title;
  img.loading = "lazy";

  picture.append(source, img);
  thumbWrap.appendChild(picture);

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = piece.title;

  const tag = document.createElement("p");
  tag.className = "card-tag";
  tag.textContent = piece.tag;

  body.append(title, tag);
  btn.append(thumbWrap, body);
  card.appendChild(btn);
  grid.appendChild(card);

  btn.addEventListener("click", () => {
    lightboxImg.src = piece.webp;
    lightboxImg.onerror = () => {
      lightboxImg.onerror = null;
      lightboxImg.src = piece.fallback;
    };
    lightboxImg.alt = piece.title;
    lightboxCaption.textContent = `${piece.title} — ${piece.tag}`;
    lightbox.showModal();
  });
});

closeBtn.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});