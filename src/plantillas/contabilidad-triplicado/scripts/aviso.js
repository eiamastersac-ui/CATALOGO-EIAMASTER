// @ts-nocheck
import { cap, due, faltan, daysTo, fLong, grupo, MESL, nextPeriod } from '../datos/sunat.js';
import { $ } from './util.js';

const aviso = $('[data-aviso]');
const ver = $('.aviso-ver');
const CLAVE = 'triplicado-aviso';
const leer = () => { try { return sessionStorage.getItem(CLAVE); } catch { return null; } };
const guardar = () => { try { sessionStorage.setItem(CLAVE, 'visto'); } catch {   } };

const abrir = () => { aviso.classList.remove('fuera'); ver.hidden = true; };
const cerrar = () => { guardar(); aviso.classList.add('fuera'); ver.hidden = false; };

$('.aviso-x').addEventListener('click', () => { cerrar(); ver.focus(); });
ver.addEventListener('click', () => { abrir(); $('.aviso-x').focus(); });
document.addEventListener('keydown', (e) => e.key === 'Escape' && !aviso.classList.contains('fuera') && cerrar());

aviso.addEventListener('change', (e) => {
  const g = grupo(+e.target.value);
  const p = nextPeriod(g);
  const caja = $('.aviso-res');
  caja.hidden = false;
  if (p < 0) { caja.textContent = 'SUNAT aún no tiene fechas cargadas para el siguiente año en este sitio.'; return; }
  const f = due(p, g);
  caja.innerHTML = `<strong>${cap(fLong(f))}</strong>Declaración de ${MESL[p]}. ${faltan(daysTo(f))}.`;
});

if (performance.getEntriesByType('navigation')[0]?.type === 'reload' || !document.referrer.includes('contabilidad-triplicado')) { try { sessionStorage.removeItem(CLAVE); } catch { /* */ } }

if (leer()) ver.hidden = false;
else {
   
  const ocupado = () => [...document.querySelectorAll('[data-almanaque], [data-guia], .mesa-in, .cierre, [data-clasificar], [data-tira], [data-mes-trabajo]')].some((x) => {
    const c = x.getBoundingClientRect();
    return c.top < innerHeight * 0.85 && c.bottom > innerHeight * 0.25;
  });
  let listo = false;
  const una = () => { listo = true; if (ocupado()) return; clearTimeout(reloj); removeEventListener('scroll', mirar); if (aviso.classList.contains('fuera') && !leer()) abrir(); };
  const mirar = () => (listo || scrollY > (document.documentElement.scrollHeight - innerHeight) * 0.5) && una();
  const reloj = setTimeout(una, 3500);
  addEventListener('scroll', mirar, { passive: true });
}
