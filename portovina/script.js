// Nav, progress bar
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (scrollY / h * 100) + '%';
}, { passive: true });

// Mobile menu
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 90 + 'ms';
  io.observe(el);
});

// Lightbox gallery with prev/next
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbCap = lb.querySelector('figcaption');
let gallery = [], gi = 0;
function show(i) {
  gi = (i + gallery.length) % gallery.length;
  lbImg.src = gallery[gi].src; lbCap.textContent = gallery[gi].title;
  lb.classList.toggle('single', gallery.length < 2);
}
function openGallery(items, i) { gallery = items; show(i); lb.classList.add('open'); }
document.querySelectorAll('.cert').forEach(c => c.addEventListener('click', () => {
  const list = [...document.querySelectorAll('.cert:not(.hide)')];
  openGallery(list.map(x => ({ src: x.dataset.full, title: x.dataset.title })), list.indexOf(c));
}));
document.querySelectorAll('[data-zoom]').forEach(img => img.addEventListener('click', () => {
  const group = [...img.parentElement.querySelectorAll('[data-zoom]')];
  openGallery(group.map(x => ({ src: x.src, title: x.alt })), group.indexOf(img));
}));
lb.addEventListener('click', e => {
  if (e.target.closest('.prev')) show(gi - 1);
  else if (e.target.closest('.next')) show(gi + 1);
  else if (!e.target.closest('img')) lb.classList.remove('open');
});
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') lb.classList.remove('open');
  if (e.key === 'ArrowLeft') show(gi - 1);
  if (e.key === 'ArrowRight') show(gi + 1);
});

// Certificate filters
document.querySelectorAll('#filters button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.cert').forEach(c => {
    c.classList.toggle('hide', !(btn.dataset.f === 'all' || c.dataset.cat === btn.dataset.f));
  });
}));

// 3D tilt + glare on cards
const canHover = matchMedia('(hover:hover)').matches;
if (canHover) document.querySelectorAll('.cert, .card, .why-card, .contact-card').forEach(el => {
  el.classList.add('tilt');
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', ((.5 - y) * 10).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((x - .5) * 12).toFixed(2) + 'deg');
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
  });
  el.addEventListener('mouseleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
});

// Cursor glow + magnetic buttons
const glow = document.getElementById('glow');
if (canHover) {
  addEventListener('mousemove', e => { glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; glow.style.opacity = 1; });
  document.querySelectorAll('.btn, .nav-cta').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('mouseleave', () => b.style.transform = '');
  });
}

// Typed roles
const roles = ['cyber security student', 'penetration testing enthusiast', 'problem solver', 'lifelong learner'];
const typed = document.getElementById('typed');
let ri = 0, ci = 0, del = false;
(function type() {
  const w = roles[ri];
  ci += del ? -1 : 1;
  typed.textContent = w.slice(0, ci);
  let t = del ? 35 : 75;
  if (!del && ci === w.length) { del = true; t = 1600; }
  else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 400; }
  setTimeout(type, t);
})();

// Counters
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, n = +el.dataset.count; let v = 0;
  const id = setInterval(() => { el.textContent = ++v; if (v >= n) clearInterval(id); }, 280);
  co.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

// Active nav link
const links = [...document.querySelectorAll('#menu a')];
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => so.observe(s));

// Matrix-style code rain (subtle hero background)
const cv = document.getElementById('matrix');
const ctx = cv.getContext('2d');
const chars = '01{}<>/;$#&*+=ABCDEF'.split('');
let cols, drops;
function size() {
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  cols = Math.floor(cv.width / 22);
  drops = Array.from({ length: cols }, () => Math.random() * -50);
}
size(); addEventListener('resize', size);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    ctx.fillStyle = 'rgba(10,13,20,.12)';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.font = '14px JetBrains Mono, monospace';
    drops.forEach((y, i) => {
      ctx.fillStyle = Math.random() > .96 ? '#f0d9ac' : '#2c6b5b';
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 22, y * 18);
      drops[i] = y * 18 > cv.height && Math.random() > .975 ? 0 : y + 1;
    });
  }, 70);
}

document.getElementById('year').textContent = new Date().getFullYear();

// Contact: copy buttons + message form
const toast = document.getElementById('toast');
function say(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('show'), 1800); }
document.querySelectorAll('.c-copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); say('Copied: ' + b.dataset.copy); }
  catch { say('Copy not supported — select the text instead'); }
}));
