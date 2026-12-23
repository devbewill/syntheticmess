import { PROJECTS } from './projects.js';

function escapeHtml(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// ——— Render archivio progetti ———
const root = document.getElementById('projects-root');
const countStr = String(PROJECTS.length).padStart(2, '0');
document.getElementById('archive-count').textContent = `ARCHIVE // ${countStr}`;
document.getElementById('hero-count').textContent = countStr;
document.getElementById('next-num').textContent = String(PROJECTS.length + 1).padStart(2, '0');
document.getElementById('year').textContent = String(new Date().getFullYear());

if (PROJECTS.length > 0) {
  const sorted = [...PROJECTS].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  document.getElementById('hero-latest').textContent = sorted[0].dateLabel;

  root.innerHTML = sorted
    .map((p, i) => {
      const idx = String(i + 1).padStart(2, '0');
      const tagsHtml = (p.tags || [])
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join('');
      return `
        <a class="project-entry" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">
          <div class="project-info">
            <div class="project-top">
              <span class="project-num">${idx}</span>
              <div class="project-meta-col">
                <time class="project-date" datetime="${escapeHtml(p.createdAt)}">
                  <span class="sq" aria-hidden="true"></span>
                  ${escapeHtml(p.dateLabel)}
                </time>
                <span class="project-host">${escapeHtml(p.displayUrl || p.url)}</span>
              </div>
            </div>

            <h2 class="project-title">
              <span class="project-title-span">${escapeHtml(p.name)}</span>
            </h2>

            <p class="project-desc">${escapeHtml(p.description)}</p>

            <div class="project-tags">${tagsHtml}</div>

            <span class="project-cta">APRI PROGETTO ↗</span>
          </div>

          <div class="project-stage">
            <div class="project-shot-frame">
              <img
                class="project-shot"
                src="${escapeHtml(p.screenshot)}"
                alt="${escapeHtml(p.screenshotAlt || p.name)}"
                loading="lazy"
              />
              <span class="shot-badge">OPEN LIVE ↗</span>
            </div>
          </div>
        </a>
      `;
    })
    .join('');
}

// ——— Theme toggle (Dark / Light) ———
const docEl = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');

function syncThemeBtn() {
  const isDark = docEl.getAttribute('data-theme') !== 'light';
  themeBtn.textContent = isDark ? 'LIGHT' : 'DARK';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0b0b0a' : '#f3f3ee');
}
syncThemeBtn();

themeBtn.addEventListener('click', () => {
  const next = docEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  docEl.setAttribute('data-theme', next);
  try {
    localStorage.setItem('sm-theme', next);
  } catch {}
  syncThemeBtn();
});

// ——— Accent palette switcher ———
const swatches = document.querySelectorAll('[data-set-accent]');
function syncSwatches() {
  const cur = docEl.getAttribute('data-accent') || 'violet';
  swatches.forEach((b) => b.classList.toggle('active', b.dataset.setAccent === cur));
}
syncSwatches();

swatches.forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.setAccent;
    docEl.setAttribute('data-accent', val);
    try {
      localStorage.setItem('sm-accent', val);
    } catch {}
    syncSwatches();
  });
});

// ——— Dettaglio WOW 1: Kinetic scramble sul titolo hero al passaggio ———
const heroTitle = document.getElementById('hero-title');
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+';
let scrambling = false;

function scrambleText(el, target) {
  let frame = 0;
  const total = target.length * 2;
  const timer = setInterval(() => {
    frame++;
    const resolved = Math.floor(frame / 2);
    el.textContent = target
      .split('')
      .map((ch, i) => (i < resolved ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
      .join('');
    if (frame >= total) {
      el.textContent = target;
      clearInterval(timer);
    }
  }, 26);
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroTitle.addEventListener('mouseenter', () => {
    if (scrambling) return;
    scrambling = true;
    const lines = heroTitle.querySelectorAll('.display-line');
    scrambleText(lines[0], 'SYNTHETIC');
    const messSpan = lines[1].querySelector('span');
    if (messSpan) scrambleText(messSpan, 'MESS');
    setTimeout(() => {
      scrambling = false;
    }, 650);
  });
}

// ——— Dettaglio WOW 2: Cursore magnetico flat sulle card (solo desktop) ———
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const pill = document.getElementById('cursor-pill');
  let tx = -200;
  let ty = -200;
  let cx = -200;
  let cy = -200;
  let active = false;

  document.addEventListener('mousemove', (e) => {
    tx = e.clientX + 16;
    ty = e.clientY + 16;
  });

  root.addEventListener('pointerover', (e) => {
    if (e.target.closest('.project-entry')) {
      active = true;
      pill.classList.add('visible');
    }
  });

  root.addEventListener('pointerout', (e) => {
    if (!e.relatedTarget || !e.relatedTarget.closest?.('.project-entry')) {
      active = false;
      pill.classList.remove('visible');
    }
  });

  function tick() {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    if (active) {
      pill.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(1)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
