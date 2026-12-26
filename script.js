const root = document.documentElement, $ = id => document.getElementById(id);

// Projects
const el = (tag, text, parent) => { const n = document.createElement(tag); if (text) n.textContent = text; parent.append(n); return n; };
PROJECTS.forEach(p => {
  const a = el('article', '', $('list')), head = el('div', '', a), body = el('div', '', a);
  el('h3', p.title, head); el('p', p.status, head).className = 'status';
  el('p', p.summary, body);
  const ul = el('ul', '', body); (p.points || []).forEach(t => el('li', t, ul));
  if (p.note) el('p', p.note, body).className = 'note';
  if (p.url) Object.assign(el('a', 'View repository', body), { href: p.url, className: 'link', target: '_blank', rel: 'noopener' });
});

// Theme
const label = () => { const dark = root.dataset.theme === 'dark'; $('theme').textContent = dark ? 'Light' : 'Dark'; $('theme').setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`); };
$('theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} label(); };
label();

// Mobile menu
const setMenu = open => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); $('menu').textContent = open ? 'Close' : 'Menu'; };
$('menu').onclick = () => setMenu(!$('nav').classList.contains('open'));
$('nav').onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && $('nav').classList.contains('open')) { setMenu(false); $('menu').focus(); } });

// Scroll progress
const progress = () => { const max = root.scrollHeight - innerHeight; $('progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
addEventListener('scroll', progress, { passive: true }); addEventListener('resize', progress); progress();

// Reveal
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
  reveals.forEach(n => io.observe(n));
} else reveals.forEach(n => n.classList.add('in'));
