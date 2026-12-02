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

const MAX_COMMISSION_EUR = 50;

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Gallery & Lightbox (runs on index.html)
const grid = document.getElementById("gallery-grid");
const countEl = document.getElementById("piece-count");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeBtn = document.getElementById("lightbox-close");

if (grid && countEl) {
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
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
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
}

if (closeBtn && lightbox) {
  closeBtn.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}

// Commission Calculator & Order Copy (runs on commissions.html)
const bundleInputs = Array.from(document.querySelectorAll('input[name="bundle"]'));
const addonInputs = Array.from(document.querySelectorAll('.addon-row input[type="checkbox"]'));
const totalEl = document.getElementById("calc-total");
const capNoteEl = document.getElementById("cap-note");
const summaryEl = document.getElementById("calc-summary");
const copyOrderBtn = document.getElementById("copy-order-btn");
const copyStatusEl = document.getElementById("copy-status");

if (bundleInputs.length && totalEl) {
  let currentOrderText = "";

  function updateCalculator() {
    const selectedBundle = bundleInputs.find((input) => input.checked) || bundleInputs[0];
    const basePrice = Number(selectedBundle?.value) || 0;
    const selectedAddons = addonInputs.filter((input) => input.checked);
    const addonSum = selectedAddons.reduce((acc, item) => acc + (Number(item.value) || 0), 0);

    const rawTotal = basePrice + addonSum;
    const finalTotal = Math.min(rawTotal, MAX_COMMISSION_EUR);

    totalEl.textContent = `€${finalTotal}`;

    const addonLabels = selectedAddons.map((a) => a.dataset.label).join(", ");
    const bundleName = selectedBundle?.dataset.name || "Commission Bundle";

    if (summaryEl) {
      summaryEl.textContent =
        selectedAddons.length > 0 ? `${bundleName} + ${addonLabels}` : `Bundle: ${bundleName}`;
    }

    if (capNoteEl) {
      capNoteEl.textContent =
        rawTotal > MAX_COMMISSION_EUR
          ? `Capped at €${MAX_COMMISSION_EUR} max (subtotal before cap was €${rawTotal}).`
          : `Within €${MAX_COMMISSION_EUR} cap • PayPal Goods & Services only.`;
    }

    currentOrderText = `@beezz Commission Request — ${bundleName}${
      selectedAddons.length > 0 ? ` (+ ${addonLabels})` : ""
    } | Total: €${finalTotal} (Max €50 cap, PayPal Goods & Services)`;
  }

  bundleInputs.forEach((input) => input.addEventListener("change", updateCalculator));
  addonInputs.forEach((input) => input.addEventListener("change", updateCalculator));
  updateCalculator();

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(currentOrderText);
        if (copyStatusEl) copyStatusEl.textContent = "Copied order summary to clipboard!";
      } catch {
        if (copyStatusEl) copyStatusEl.textContent = currentOrderText;
      }
    });
  }
}
