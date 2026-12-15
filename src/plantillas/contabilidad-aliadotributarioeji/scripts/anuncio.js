// @ts-nocheck

export function anuncio(aviso, { id, zonas = '[data-herramienta], form', entra, sale, tapado = () => false, espera = 3500 }) {
  if (!aviso) return;
  const CLAVE = `${id}-anuncio`;
  const guardar = (v) => { try { if (v) sessionStorage.setItem(CLAVE, v); else sessionStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ } };
  const cerrado = () => { try { return sessionStorage.getItem(CLAVE); } catch { return null; } };
  const sitio = location.origin + (location.pathname.includes(id) ? location.pathname.split(id)[0] + id : '');
  const recarga = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if (recarga || !document.referrer.startsWith(sitio)) guardar(null);
  if (cerrado()) return;

  let listo = false, abierto = false, usando = null;
  const aLaVista = (x) => { const r = x.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.15; };
  const alFinal = () => scrollY > innerHeight && scrollY + innerHeight > document.documentElement.scrollHeight - 160;
  const revisar = () => {
    if (!listo) return;
    if (usando && !aLaVista(usando)) usando = null;
    const toca = !usando && !tapado() && !alFinal();
    if (toca && !abierto) { abierto = true; aviso.hidden = false; entra(aviso); }
    else if (!toca && abierto) { abierto = false; sale(aviso, () => { if (!abierto) aviso.hidden = true; }); }
  };
  const usar = (e) => { const z = !aviso.contains(e.target) && e.target.closest?.(zonas); if (z) { usando = z; revisar(); } };
  const cerrar = () => { if (!abierto) return; guardar('cerrado'); listo = false; abierto = false; sale(aviso, () => { aviso.hidden = true; }); };
  aviso.querySelector('[data-cerrar], button[aria-label^="Cerrar"]').addEventListener('click', cerrar);
  addEventListener('keydown', (e) => e.key === 'Escape' && !tapado() && cerrar());
  addEventListener('pointerdown', usar);
  addEventListener('focusin', usar);
  addEventListener('scroll', revisar, { passive: true });
  addEventListener('click', () => requestAnimationFrame(revisar));
  setTimeout(() => { listo = true; revisar(); }, espera);
}
