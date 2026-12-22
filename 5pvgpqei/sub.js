/* Unterseiten: nur Menü und Cursor, dieselbe Bedienung wie auf der Startseite */
(() => {
  const b = document.querySelector('.hamburger'), n = document.querySelector('nav#menu');
  const set = o => { n.classList.toggle('show', o); b.classList.toggle('is-active', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); };
  b.addEventListener('click', () => set(!n.classList.contains('show')));
  addEventListener('keydown', e => e.key === 'Escape' && set(false));
  n.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && CSS.supports('mix-blend-mode', 'difference')) {
    document.body.classList.add('custom-cursor');
    const c = document.querySelector('.cursor'); let x = -100, y = -100, tx = -100, ty = -100;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    const loop = () => { x += (tx - x) / 9; y += (ty - y) / 9; c.style.left = x + 'px'; c.style.top = y + 'px'; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', e => c.classList.toggle('active', !!e.target.closest('a,button,summary')));
  }
})();
