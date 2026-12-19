// @ts-nocheck
import { $, $$, lee, pon, reduce } from './base.js';
const cab = $('[data-cab]'), b = $('[data-menu]');
const menu = (v) => { cab.classList.toggle('ab', v); b.setAttribute('aria-expanded', v); b.textContent = v ? 'Cerrar' : 'Menú'; document.documentElement.style.overflow = v ? 'hidden' : ''; };
b.addEventListener('click', () => menu(!cab.classList.contains('ab')));
addEventListener('resize', () => innerWidth > 980 && cab.classList.contains('ab') && menu(false));
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (cab.classList.contains('ab')) { menu(false); b.focus(); } else if ($('[data-aviso]')?.classList.contains('on')) aviso(false); });

// El aviso se abre solo una vez; con la X queda como pestaña y sigue así en las demás páginas.
const a = $('[data-aviso]'), m = $('[data-mini]');
function aviso(v, foco) { a.classList.toggle('on', v); m.classList.toggle('on', !v); m.setAttribute('aria-expanded', v); pon('aviso', v ? '' : 'mini'); if (foco) (v ? $('[data-cerrar]', a) : m).focus({ preventScroll: true }); }
if (a) {
  $('[data-cerrar]').addEventListener('click', () => aviso(false, true));
  m.addEventListener('click', () => aviso(true, true));
  addEventListener('pointerdown', (e) => { if (a.classList.contains('on') && !a.contains(e.target) && e.target.closest('[data-util]')) aviso(false); });
  if (lee('aviso') === 'mini') aviso(false); else setTimeout(() => !m.classList.contains('on') && aviso(true), 3500);
}

// Los videos corren solo mientras se ven.
const ojo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !reduce && !document.documentElement.hasAttribute('data-quieto')) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .15 });
$$('video').forEach((v) => ojo.observe(v));

// Cambio de página con cortina.
const t = $('[data-cortina]');
addEventListener('pageshow', () => { t.classList.remove('on'); });
document.addEventListener('click', (e) => {
  const l = e.target.closest('a[href]');
  if (!l || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || l.target || l.origin !== location.origin || l.pathname === location.pathname) return;
  e.preventDefault(); t.classList.add('on'); setTimeout(() => { location.href = l.href; }, 340);
});

// Contacto: arma un resumen; la plantilla no envía datos a ningún servidor.
const f = $('[data-form]');
if (f) {
  const trae = lee('consulta');
  if (trae) { const p = $('[data-trae]'); p.textContent = trae; p.hidden = false; }
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const malo = $$('input, textarea', f).find((i) => !i.checkValidity());
    $('[data-error]', f).textContent = malo ? `Falta completar: ${malo.dataset.n}.` : '';
    if (malo) { malo.focus(); return; }
    const d = new FormData(f), r = [`Nombre: ${d.get('nombre')}`, `Correo: ${d.get('correo')}`, `Asunto: ${d.get('asunto')}`, d.get('mensaje') && `Caso: ${d.get('mensaje')}`, trae].filter(Boolean).join('\n');
    const ok = $('[data-listo]'); $('[data-resumen]', ok).textContent = r;
    const w = $('[data-wa]', ok); w.href = w.href.split('?')[0] + '?text=' + encodeURIComponent(r);
    f.hidden = true; ok.hidden = false; ok.focus();
  });
}
