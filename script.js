// Theme: respect saved choice, else system preference
const root = document.documentElement;
const saved = localStorage.getItem('theme');
root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
});

document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal + count-up for stats
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || '';
  if (reduce) return;
  const start = performance.now(), dur = 900;
  (function tick(t) {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.round(target * p) + (p === 1 ? suffix : '');
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(countUp);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('section:not(.hero)').forEach(s => { s.classList.add('reveal'); io.observe(s); });
