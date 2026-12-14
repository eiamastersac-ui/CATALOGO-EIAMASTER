// @ts-nocheck

import gsap from 'gsap';
import { cifras, ALTO } from '../datos/cifras.js';
import { $, $$, reduce } from './util.js';
const PATRON = [-1, 0.62, -0.36, 0.9, -0.7, 0.42, -0.95, 0.74, -0.48, 1, -0.6, 0.3];
const todas = [];
class Cifra {
  constructor(el) {
    this.el = el; this.v = $('video', el); this.c = $('canvas', el); this.x = this.c.getContext('2d');
    this.k = +el.dataset.columnas; this.der = el.dataset.ancla === 'der';
    this.o = Array.from({ length: this.k }, (_, i) => (reduce ? 0 : PATRON[i % 12] * 1.1)); this.m = null; this.ver = false;
    this.pon(el.dataset.cifra); this.foto = new Image(); this.foto.onload = () => this.pinta(); this.foto.src = this.v.poster;
    this.panel = el.closest('[data-panel]');
    new ResizeObserver(() => this.mide()).observe(el); this.mide();
    new IntersectionObserver(([e]) => { this.ver = e.isIntersecting; }, { rootMargin: '80px' }).observe(el);
    const zona = el.closest('section') ?? el;
    if (!reduce) {
      zona.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const r = el.getBoundingClientRect(); this.m = (e.clientX - r.left) / r.width; } });
      zona.addEventListener('pointerleave', () => { this.m = null; });
    }
  }
  pon(t) {
    let x = 0; const p = new Path2D();
    for (const d of t) { p.addPath(new Path2D(cifras[d].d), new DOMMatrix().translate(x, 0)); x += cifras[d].w + 46; }
    this.p = p; this.w = x - 46;
  }
  cambia(t) { if (t === this.el.dataset.cifra) return; this.el.dataset.cifra = t; this.pon(t); if (!reduce) this.o = this.o.map((_, i) => PATRON[i % 12] * 0.7); this.pinta(); }
  mide() { const d = Math.min(2, devicePixelRatio || 1), r = this.el; this.c.width = Math.max(1, r.clientWidth * d); this.c.height = Math.max(1, r.clientHeight * d); this.pinta(); }
  paso() {
    if (!this.ver) return;
    const hor = this.panel && document.documentElement.classList.contains('cuadra-h'), r = (hor ? this.panel : this.el).getBoundingClientRect();
    const d = hor ? (r.left + r.width / 2 - innerWidth / 2 - 80) / innerWidth : (r.top + r.height / 2) / innerHeight - 0.5;
    const e = hor ? Math.sign(d) * Math.max(0, Math.abs(d) - 0.14) : Math.max(0, d - 0.3);
    this.o = this.o.map((o, i) => {
      let t = PATRON[i % 12] * e * 1.15;
      if (this.m !== null) t += PATRON[i % 12] * 0.16 * Math.exp(-(((i + 0.5) / this.k - this.m) ** 2) * 26);
      return o + (t - o) * 0.12;
    });
    this.pinta();
  }
  pinta() {
    const { x, c, v } = this, W = c.width, H = c.height; if (W < 4 || H < 4) return;
    const s = Math.min(W / this.w, H / ALTO), ox = this.der ? W - this.w * s : 0, oy = H - ALTO * s, a = W / this.k;
    const f = v.readyState >= 2 ? v : this.foto.complete && this.foto.naturalWidth ? this.foto : null;
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
    for (let i = 0; i < this.k; i++) {
      x.save(); x.beginPath(); x.rect(Math.round(i * a), 0, Math.ceil(a), H); x.clip();
      x.translate(ox, oy + this.o[i] * H); x.scale(s, s); x.clip(this.p); x.setTransform(1, 0, 0, 1, 0, 0);
      x.fillStyle = '#1b22c9'; x.fillRect(0, 0, W, H);
      if (f) { const fw = f.videoWidth || f.naturalWidth, fh = f.videoHeight || f.naturalHeight, b = this.w * s, z = Math.max(b / fw, H / fh); x.drawImage(f, ox + (b - fw * z) / 2, (H - fh * z) / 2, fw * z, fh * z); }
      x.restore();
    }
  }
}
$$('[data-cifra]').forEach((el) => { el._cifra = new Cifra(el); todas.push(el._cifra); });
let par = 0;
if (!reduce) gsap.ticker.add(() => { if (par++ % 2) todas.forEach((c) => c.paso()); });
else $$('[data-cifra] video').forEach((v) => v.addEventListener('timeupdate', () => v.parentElement._cifra.pinta()));
