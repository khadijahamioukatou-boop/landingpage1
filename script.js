/* ══════════════════════════════════════
   Coin Carrière – script.js v2
══════════════════════════════════════ */

const HTML = document.getElementById('html-root');
let lang = 'fr';

/* ── LANGUE ── */
function toggleLang() {
  lang = lang === 'fr' ? 'ar' : 'fr';
  HTML.lang = lang;
  HTML.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langLabel').textContent = lang === 'fr' ? '🇲🇦 AR' : '🇫🇷 FR';
  applyLang();
}

function applyLang() {
  document.querySelectorAll('[data-fr],[data-ar]').forEach(el => {
    const val = el.dataset[lang];
    if (!val) return;
    const tag = el.tagName;
    if (tag === 'INPUT')  { el.placeholder = val; }
    else if (tag === 'OPTION') { el.textContent = val; }
    else { el.innerHTML = val; }
  });
}

/* ── MODAL ── */
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function closeBg(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

/* ── FORMULAIRE ── */
function submitForm(e) {
  e.preventDefault();
  document.getElementById('leadForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

/* ── TÉMOIGNAGES ── */
let testiIdx = 0;

function getVisible() {
  if (window.innerWidth < 640)  return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function moveTesti(dir) {
  const track  = document.getElementById('testiTrack');
  const cards  = track.querySelectorAll('.tcard');
  const vis    = getVisible();
  const maxIdx = Math.max(0, cards.length - vis);

  testiIdx = Math.min(Math.max(testiIdx + dir, 0), maxIdx);

  const cardW = cards[0].getBoundingClientRect().width + 24;
  track.style.transform = `translateX(-${testiIdx * cardW}px)`;
  buildDots(cards.length, vis);
}

function buildDots(total, vis) {
  const container = document.getElementById('tnDots');
  if (!container) return;
  const steps = Math.max(1, total - vis + 1);
  container.innerHTML = '';
  for (let i = 0; i < steps; i++) {
    const btn = document.createElement('button');
    btn.className = 'tn-dot' + (i === testiIdx ? ' active' : '');
    btn.setAttribute('aria-label', `Témoignage ${i + 1}`);
    const idx = i;
    btn.onclick = () => {
      testiIdx = idx - 1;
      moveTesti(1);
    };
    container.appendChild(btn);
  }
}

/* ── NAVBAR SCROLL & STICKY BAR ── */
function initScroll() {
  const nav = document.getElementById('navbar');
  const bar = document.getElementById('stickyBar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    bar.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ── SCROLL TO SECTION ── */
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── KEYBOARD: fermer modal avec Escape ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initScroll();
  initReveal();

  const cards = document.querySelectorAll('.tcard');
  buildDots(cards.length, getVisible());

  window.addEventListener('resize', () => {
    const track = document.getElementById('testiTrack');
    if (track) track.style.transform = 'translateX(0)';
    testiIdx = 0;
    buildDots(document.querySelectorAll('.tcard').length, getVisible());
  }, { passive: true });
});
