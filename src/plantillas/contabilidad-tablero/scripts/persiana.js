// @ts-nocheck
 
import gsap from 'gsap';
import { $, $$, reduce } from './util.js';
const sec = $('[data-persiana]'), sala = $('[data-sala]'), lz = $('[data-lienzo]'), cx = lz.getContext('2d', { alpha: true });
const fondo = $('[data-fondo]'), port = $('[data-portada]'), cab = $('[data-cab]'), lis = $$('[data-franja]'), N = 12;
 
const ESC = [0.31, 0.29, 0.28, 0.29, 0.32, 0.36, 0.41, 0.47, 0.78, 0.85, 0.91, 0.96], ESM = [0.3, 0.36, 0.44, 0.5, 0.58, 0.62, 0.7, 0.76, 0.82, 0.9, 0.95, 1];
if (!reduce) {
  sec.classList.add('viva');
  const poster = new Image(); poster.src = fondo.poster;
  const ent = Array(N).fill(0), abi = Array(N).fill(0), tin = Array(N).fill(0);
  let W = 1, H = 1, U = 1, movil = false, y0 = 0, min = 44, sobre = -1, act = -1, cerca = true, ultimo = -1, firma = '';
  const mide = () => {
    W = sala.clientWidth; H = sala.clientHeight; movil = W < 821;
     
    U = (sec.offsetHeight / (movil ? 8.6 : 9.4)) * 0.9;
    const d = Math.min(2, devicePixelRatio || 1); lz.width = W * d; lz.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    min = movil ? Math.max(22, Math.min(30, H * 0.033)) : Math.max(44, W * 0.037);
    y0 = movil ? $('.portada-t', port).offsetTop + $('.portada-t', port).offsetHeight + 22 : 0;
    const ab = (movil ? H : W) - 11 * min;
    sala.style.setProperty('--ab', ab + 'px'); sala.style.setProperty('--min', min + 'px'); firma = '';
  };
  const suave = (t) => t * t * (3 - 2 * t), lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const paso = () => U * (movil ? 0.55 : 0.62), antes = () => U * 0.95;
  const marca = (i) => {
    if (i === act) return; act = i;
    lis.forEach((l, k) => { const v = k === i; l.classList.toggle('on', v); $('.rotulo', l).toggleAttribute('aria-current', v); });
    sec.dispatchEvent(new CustomEvent('doce:cambio', { bubbles: true }));
  };
  lis.forEach((l) => l.setAttribute('data-capa', ''));
  const ir = (i, foco) => { scrollTo({ top: scrollY + sec.getBoundingClientRect().top - cab.offsetHeight + antes() + (i + 0.5) * paso(), behavior: 'smooth' }); if (foco) $('.rotulo', lis[i]).focus({ preventScroll: true }); };
  const pinta = (t, dt) => {
    if (!cerca) return;
    const y = cab.offsetHeight - sec.getBoundingClientRect().top, a = suave(lim(y / (U * 0.8)));
    const k = 1 - Math.exp(-Math.min(dt, 60) / 130);
    marca(y < antes() ? -1 : Math.floor(lim((y - antes()) / paso(), 0, 11.99)));
    port.style.setProperty('--fuera', lim(a * 2.6).toFixed(3));
    let S = 0;
    for (let i = 0; i < N; i++) {
      const o = act === i ? 1 : act < 0 && sobre === i && !movil ? 0.27 : 0;
      abi[i] += (o - abi[i]) * k; if (Math.abs(o - abi[i]) < 0.0006) abi[i] = o;
      tin[i] += ((act < 0 && sobre === i ? 1 : 0) - tin[i]) * k * 1.4; S += abi[i];
    }
    const off = y0 * (1 - a), L = (movil ? H : W) - off, B = movil ? W : H, esc = movil ? ESM : ESC, m = Math.min(min, L / 13), libre = L - N * m;
    const img = fondo.readyState >= 2 ? fondo : poster, iw = img.videoWidth || img.naturalWidth, ih = img.videoHeight || img.naturalHeight;
    const f = [a, off, W, H, ...abi, ...ent, ...tin].map((v) => v.toFixed(4)).join() + (fondo.paused ? '' : fondo.currentTime) + iw;
    if (f === firma) return; firma = f;
    cx.clearRect(0, 0, W, H);
    const s = iw ? Math.max(W / iw, H / ih) : 1, ox = (W - iw * s) * (movil ? 0.44 : 0.5), oy = (H - ih * s) * 0.4;
    let p = off;
    for (let i = 0; i < N; i++) {
      const g = m + libre * (Math.max(0, 1 - S) / N + abi[i]), q = B * (esc[i] + (1 - esc[i]) * a) * ent[i], st = lis[i].style;
      const x = movil ? W - q : p, yy = movil ? p : 0, w = movil ? q : g, h = movil ? g : q;
      st.transform = `translate(${x.toFixed(2)}px,${yy.toFixed(2)}px)`; st.width = w.toFixed(2) + 'px'; st.height = h.toFixed(2) + 'px';
      st.setProperty('--o', abi[i].toFixed(3)); st.setProperty('--t', tin[i].toFixed(3));
      if (iw && w > 1 && h > 1) {
         
        const c = off + (i + 0.5) * (L / N), z = (1 - ent[i]) * 0.5;
        const sx = movil ? x : lim(c - w / 2, 0, W - w), sy = movil ? lim(c - h / 2, 0, H - h) : z * h;
        cx.drawImage(img, (sx - ox) / s, (sy - oy) / s, w / s, h / s, x, yy, w + 0.6, h + (movil ? 0.6 : 0));
        if (tin[i] > 0.01) { cx.globalCompositeOperation = 'multiply'; cx.globalAlpha = Math.min(1, tin[i]); cx.fillStyle = '#1b34ff'; cx.fillRect(x, yy, w + 0.6, h); cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over'; }
        const gr = movil ? cx.createLinearGradient(x, 0, x + 130, 0) : cx.createLinearGradient(0, 0, 0, 120);
        gr.addColorStop(0, 'rgba(10,16,51,.78)'); gr.addColorStop(1, 'rgba(10,16,51,0)'); cx.fillStyle = gr; cx.fillRect(x, yy, w + 0.6, movil ? h : Math.min(h, 120));
        cx.fillStyle = 'rgba(255,255,255,.55)'; movil ? cx.fillRect(x, yy, w, 1) : i && cx.fillRect(x, yy, 1, h);
      }
      p += g;
    }
  };
  mide(); new ResizeObserver(mide).observe(sala); addEventListener('resize', mide); document.fonts?.ready.then(mide); poster.onload = () => { firma = ''; };
  ent.forEach((_, i) => gsap.to(ent, { [i]: 1, duration: 1.25, ease: 'expo.out', delay: [0, 3, 1, 5, 2, 6, 4, 8, 7, 10, 9, 11][i] * 0.06, overwrite: false }));
  gsap.from($$('h1 span', port), { yPercent: 22, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' });
  gsap.from($$('.portada-t > *', port), { y: 18, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.3 });
  gsap.ticker.add(pinta);
  new IntersectionObserver(([e]) => { cerca = e.isIntersecting; }, { rootMargin: '10%' }).observe(sec);

  lis.forEach((l, i) => {
    l.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') sobre = i; });
    l.addEventListener('pointerleave', () => { if (sobre === i) sobre = -1; });
    const b = $('.rotulo', l);
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) sobre = i; }); b.addEventListener('blur', () => { if (sobre === i) sobre = -1; });
    b.addEventListener('click', () => ir(i));
  });
  sala.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d || !e.target.closest('.rotulo')) return;
    const i = +e.target.dataset.ir, n = Math.max(0, Math.min(11, i + d)); e.preventDefault();
    if (act < 0) { $('.rotulo', lis[n]).focus({ preventScroll: true }); sobre = n; } else ir(n, true);
  });
  $$('[data-paso]', sala).forEach((b) => b.addEventListener('click', () => {
    const n = act + +b.dataset.paso;
    if (n < 0) scrollTo({ top: 0, behavior: 'smooth' });
    else if (n > 11) $('#vence').scrollIntoView({ behavior: 'smooth' });
    else ir(n);
  }));
}
