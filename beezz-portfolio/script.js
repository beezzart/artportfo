
:root {
  --bg: #12091d;
  --surface: rgba(38, 18, 62, 0.58);
  --surface-strong: rgba(54, 24, 88, 0.78);
  --surface-hover: rgba(76, 33, 122, 0.84);
  --text: #fdf7ff;
  --muted: #d5bfe6;
  --pink: #ff6ec7;
  --purple: #b56bff;
  --border: rgba(255, 158, 224, 0.24);
  --radius: 16px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: radial-gradient(circle at 15% 10%, #2d1047 0%, var(--bg) 55%, #090410 100%);
  color: var(--text);
  line-height: 1.55;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
}

.bg-orb {
  position: fixed;
  border-radius: 999px;
  filter: blur(95px);
  pointer-events: none;
  z-index: -1;
}

.orb-1 {
  width: 340px;
  height: 340px;
  top: -80px;
  left: -80px;
  background: rgba(181, 107, 255, 0.28);
}

.orb-2 {
  width: 380px;
  height: 380px;
  bottom: 40px;
  right: -100px;
  background: rgba(255, 110, 199, 0.24);
}

.container {
  width: min(1140px, 92vw);
  margin: 0 auto;
}

.site-header {
  border-bottom: 1px solid var(--border);
  padding: 1.2rem 0;
  position: sticky;
  top: 0;
  background: rgba(22, 10, 36, 0.76);
  backdrop-filter: blur(14px);
  z-index: 10;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.eyebrow {
  margin: 0 0 0.2rem;
  font-size: 0.75rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--pink);
  font-weight: 700;
}

h1 {
  margin: 0;
  font-size: 1.8rem;
  background: linear-gradient(90deg, #ffffff, #ffb3e6, #cfa3ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

nav {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

nav a {
  color: var(--muted);
  text-decoration: none;
  font-weight: 600;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  border: 1px solid transparent;
  transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease;
}

nav a:hover,
nav a:focus-visible {
  color: var(--text);
  background: rgba(255, 110, 199, 0.14);
}

nav a.active {
  color: var(--text);
  background: rgba(255, 110, 199, 0.2);
  border-color: rgba(255, 110, 199, 0.45);
}

main {
  flex: 1;
  padding: 2.2rem 0 3.5rem;
}

.glass-panel,
.card,
.info-card {
  background: var(--surface);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
}

.hero-strip {
  padding: 1.5rem;
  margin-bottom: 2.2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.hero-strip h2 {
  margin: 0.45rem 0 0.35rem;
  font-size: 1.4rem;
}

.hero-strip p,
.lead-copy {
  margin: 0;
  color: var(--muted);
}

.lead-copy {
  font-size: 1rem;
  margin-bottom: 1.4rem;
}

.cta-btn,
.ghost-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.92rem;
  border-radius: 999px;
  padding: 0.65rem 1.2rem;
  cursor: pointer;
  transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
}

.cta-btn {
  background: linear-gradient(135deg, var(--pink), var(--purple));
  color: #12061c;
  border: none;
}

.cta-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

.ghost-btn {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text);
  border: 1px solid var(--border);
}

.ghost-btn:hover {
  border-color: var(--pink);
}

.full-width {
  width: 100%;
  margin-top: 0.35rem;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.35rem;
}

.section-head h2 {
  margin: 0;
  font-size: 1.35rem;
}

.count,
.badge {
  font-size: 0.84rem;
  color: var(--text);
  background: rgba(255, 110, 199, 0.16);
  border: 1px solid rgba(255, 110, 199, 0.35);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  font-weight: 600;
  white-space: nowrap;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.25rem;
}

.card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
}

.card:hover {
  transform: translateY(-4px);
  background: var(--surface-hover);
  border-color: rgba(255, 110, 199, 0.55);
}

.card-btn {
  all: unset;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-btn:focus-visible {
  outline: 2px solid var(--pink);
  outline-offset: -2px;
}

.thumb-wrap {
  aspect-ratio: 3 / 4;
  width: 100%;
  background: rgba(16, 7, 28, 0.7);
  overflow: hidden;
}

.thumb-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-body {
  padding: 0.9rem 1rem;
}

.card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.card-tag {
  margin: 0.25rem 0 0;
  font-size: 0.84rem;
  color: var(--muted);
}

.section-block {
  padding: 1.6rem;
  margin-bottom: 2rem;
}

.commission-layout {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 1.4rem;
}

.bundle-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.bundle-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.15rem;
  border-radius: 14px;
  background: var(--surface-strong);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.bundle-option:hover {
  border-color: var(--pink);
  transform: translateY(-1px);
}

.bundle-option input {
  accent-color: var(--pink);
  transform: scale(1.15);
}

.bundle-info {
  flex: 1;
}

.bundle-info strong {
  display: block;
  font-size: 1rem;
}

.bundle-info small {
  color: var(--muted);
  font-size: 0.85rem;
}

.price {
  font-weight: 800;
  font-size: 1.05rem;
  color: var(--pink);
}

.calc-box {
  padding: 1.2rem;
  border-radius: 14px;
  background: rgba(20, 9, 34, 0.72);
  border: 1px solid rgba(181, 107, 255, 0.32);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.calc-box h3 {
  margin: 0 0 0.2rem;
  font-size: 1.05rem;
}

.addon-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.92rem;
  color: var(--muted);
  cursor: pointer;
}

.addon-row input {
  accent-color: var(--purple);
}

.total-bar {
  margin-top: 0.45rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.total-bar strong {
  font-size: 1.5rem;
  color: var(--pink);
}

.cap-note,
.summary-line,
.status-msg {
  margin: 0;
  font-size: 0.84rem;
  color: var(--muted);
}

.status-msg {
  color: #ffb8e6;
  min-height: 1.1em;
}

.steps-grid,
.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.15rem;
}

.info-card {
  padding: 1.2rem;
}

.step-num {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--pink);
  margin-bottom: 0.35rem;
}

.info-card h3 {
  margin: 0 0 0.45rem;
  font-size: 1.02rem;
  color: #ffb8e6;
}

.info-card p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--muted);
}

.about-actions {
  margin-top: 1.5rem;
  display: flex;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.lightbox {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: #1b0d2c;
  color: var(--text);
  padding: 1.25rem;
  max-width: min(90vw, 760px);
  width: 100%;
}

.lightbox::backdrop {
  background: rgba(6, 2, 12, 0.82);
  backdrop-filter: blur(5px);
}

.lightbox-close {
  position: sticky;
  top: 0;
  float: right;
  border: 1px solid var(--border);
  background: var(--surface-strong);
  color: var(--text);
  border-radius: 999px;
  width: 36px;
  height: 36px;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.lightbox-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.lightbox-figure img {
  max-height: 75vh;
  max-width: 100%;
  object-fit: contain;
  border-radius: 10px;
}

.site-footer {
  border-top: 1px solid var(--border);
  padding: 1.3rem 0;
  color: var(--muted);
  font-size: 0.88rem;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.footer-inner p {
  margin: 0;
}

@media (max-width: 820px) {
  .commission-layout {
    grid-template-columns: 1fr;
  }
}
