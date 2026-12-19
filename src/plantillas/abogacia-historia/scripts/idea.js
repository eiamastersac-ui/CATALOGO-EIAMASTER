// @ts-nocheck
import { $, $$, gsap, pon, reduce, ScrollTrigger, vida } from './base.js';
const ban = $('[data-ban]');
if (ban && !reduce) {
  // El punto recorre la atención. Al llegar al vacío se enciende y el hueco se ensancha.
  const s = { x: -.02 }, va = () => { ban.style.setProperty('--x', s.x); const p = $('.pt', ban).getBoundingClientRect(), v = $('.vac', ban).getBoundingClientRect(), c = p.left + p.width / 2; ban.classList.toggle('hueco', c > v.left && c < v.right); };
  const movil = innerWidth < 821, ancho = movil ? 0 : 1;
  const tl = gsap.timeline({ repeat: -1, repeatDelay: .4, onUpdate: va }).to(s, { x: .47, duration: 4.4, ease: 'none' }).to(s, { x: movil ? .7 : .55, duration: 3.4, ease: 'none' }).to(s, { x: 1.03, duration: 3.8, ease: 'none' });
  if (ancho) tl.fromTo(ban, { '--v': 1 }, { '--v': 1.5, duration: 1.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 4.5);
  vida(ban, tl);
  gsap.from('.hero .t > *', { y: 44, autoAlpha: 0, duration: .8, stagger: .12, ease: 'power3.out' });
  gsap.from($$('figure', ban), { clipPath: (i) => (i ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)'), duration: 1.2, delay: .2, ease: 'power4.inOut' });
  const hs = $$('.ho'), ab = $('[data-abn]'), N = hs.length;
  gsap.set(hs, { rotation: (i) => (i - 2.5) * 2.2, y: (i) => i * -3 });
  gsap.matchMedia().add({ g: '(min-width: 821px)', m: '(max-width: 820px)' }, (c) => {
    const g = c.conditions.g; gsap.to(hs, { x: (i) => (g ? (i - (N - 1) / 2) * Math.min(innerWidth * .152, 250) : (i % 2 ? 92 : -92)), y: (i) => (g ? Math.abs(i - 2.5) * 16 - 10 : (Math.floor(i / 2) - 1) * 178 + 20), rotation: (i) => (g ? (i - 2.5) * 2.6 : (i % 2 ? 2 : -2)), scale: g ? 1 : .82, stagger: .05, ease: 'power2.inOut', scrollTrigger: { trigger: ab, start: 'top 12%', end: 'bottom 125%', scrub: .5 } });
  });
  gsap.fromTo('.pas video', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-pas]', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.pas .q', { yPercent: 100, duration: .9, ease: 'power4.out', scrollTrigger: { trigger: '[data-pas]', start: 'top 35%' } });
  $$('.anos b').forEach((b) => { const c = { v: 0 }, n = +b.dataset.n; gsap.to(c, { v: n, duration: 1.1, ease: 'power2.out', onUpdate: () => { b.textContent = Math.round(c.v); }, scrollTrigger: { trigger: b, start: 'top 85%' } }); });
}
if (!reduce && $('[data-doc]')) gsap.from($$('[data-doc] li'), { x: -40, autoAlpha: 0, duration: .6, stagger: .1, ease: 'power3.out' });
const mon = $('[data-mon]');
if (mon) {
  const ol = $('[data-ol]'), tr = $('[data-tr]'), hu = $('[data-hu]'), min = (h) => { const [a, b] = h.split(':'); return +a * 60 + +b; }, dice = (m) => `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
  let ev = JSON.parse(mon.dataset.ini);
  const va = () => {
    const ls = ev.filter(([h]) => h).map(([h, t]) => [min(h), t || 'Sin nombre', h]).sort((a, b) => a[0] - b[0]); $$('.nn', tr).forEach((n) => n.remove());
    if (ls.length < 2) { hu.style.width = '0'; hu.textContent = ''; $('[data-t]').textContent = 'Faltan horas'; $('[data-d]').textContent = 'Anota al menos dos momentos.'; return; }
    const a = ls[0][0], z = Math.max(1, ls.at(-1)[0] - a), x = (m) => 4 + (m - a) / z * 92; let k = 1; ls.forEach((l, i) => { if (i && l[0] - ls[i - 1][0] > ls[k][0] - ls[k - 1][0]) k = i; const n = document.createElement('i'); n.className = 'nn'; n.style.left = x(l[0]) + '%'; tr.append(n); });
    const g = ls[k][0] - ls[k - 1][0]; hu.style.left = x(ls[k - 1][0]) + '%'; hu.style.width = x(ls[k][0]) - x(ls[k - 1][0]) + '%'; hu.textContent = dice(g);
    $('[data-t]').textContent = dice(g); $('[data-d]').textContent = `Entre ${ls[k - 1][1].toLowerCase()} (${ls[k - 1][2]}) y ${ls[k][1].toLowerCase()} (${ls[k][2]}). Pide las notas de enfermería de esas horas.`;
    pon('consulta', 'Línea de tiempo:\n' + ls.map((l) => `${l[2]} ${l[1]}`).join('\n') + `\nVacío más largo: ${dice(g)}.`);
  };
  const pinta = () => { ol.replaceChildren(...ev.map((e, i) => { const l = document.createElement('li'), h = document.createElement('input'), t = document.createElement('input'), b = document.createElement('button'); h.type = 'time'; h.value = e[0]; h.setAttribute('aria-label', 'Hora'); t.value = e[1]; t.maxLength = 40; t.placeholder = 'Qué pasó'; t.setAttribute('aria-label', 'Qué pasó'); b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', `Quitar ${e[1] || 'momento'}`); h.addEventListener('input', () => { e[0] = h.value; va(); }); t.addEventListener('input', () => { e[1] = t.value; va(); }); b.addEventListener('click', () => { ev.splice(i, 1); pinta(); $('[data-mas]').focus(); }); l.append(h, t, b); return l; })); va(); };
  $('[data-mas]').addEventListener('click', () => { const u = ev.at(-1)?.[0] || '08:00', m = Math.min(1439, min(u) + 45); ev.push([`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, '']); pinta(); $$('input', ol.lastElementChild)[1].focus({ preventScroll: true }); }); pinta();
}
