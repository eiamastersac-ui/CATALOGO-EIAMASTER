// @ts-nocheck
import gsap from 'gsap';
import { MESL, cap, daysTo, due, faltan, grupo, habil, today } from '../datos/sunat.js';
import { proximas } from '../datos/fechas.js';
import { $, $$, reduce } from './util.js';
import { componer, guardar, largo, leer, noticia } from './titular.js';

const caja = $('[data-mercado]');
const botones = $$('[data-digito]', caja);
const clave = (f) => `${f.getFullYear()}-${f.getMonth()}-${f.getDate()}`;
let lista = [];

const mes = (a, m, marcas) => {
  const n = new Date(a, m + 1, 0).getDate();
  const ini = (new Date(a, m, 1).getDay() + 6) % 7;
  let h = '<i></i>'.repeat(ini);
  for (let d = 1; d <= n; d++) {
    const f = new Date(a, m, d);
    const q = marcas.get(clave(f));
    h += `<span class="${[q && 'vence', clave(f) === clave(today) && 'hoy', f < today && 'ido', !habil(f) && 'libre'].filter(Boolean).join(' ')}"${q ? ` title="${q.join(', ')}"` : ''}>${d}${q ? `<em>${q.length > 1 ? `${q.length} pagos` : q[0]}</em>` : ''}</span>`;
  }
  return `<div class="mes"><h2>${cap(MESL[m])} <span>${a}</span></h2><div class="sem" aria-hidden="true"><b>L</b><b>M</b><b>M</b><b>J</b><b>V</b><b>S</b><b>D</b></div><div class="dias">${h}</div></div>`;
};
const pintar = (d, mueve) => {
  const con = d !== null;
  botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.digito === String(d))));
  const x = proximas(con ? +d : 0);
  lista = [
    ...(con && x.igv ? [{ c: 'IGV', n: 'IGV y renta, FV 621', f: x.igv }, { c: 'PLAME', n: 'Planilla, PLAME', f: x.plame }] : []),
    { c: 'Grati.', n: 'Gratificación', f: x.grati }, { c: 'AFP', n: 'Aportes a la AFP', f: x.afp },
  ];
   
  if (con) { const n = noticia(d); if (n && n.periodo < 11) lista.push({ c: 'IGV', n: `IGV y renta de ${MESL[n.periodo + 1]}`, f: due(n.periodo + 1, grupo(+d)) }); }
  lista.sort((a, b) => a.f - b.f);
  const marcas = new Map();
  lista.forEach((o) => marcas.set(clave(o.f), [...(marcas.get(clave(o.f)) ?? []), o.c]));
  const sig = new Date(today.getFullYear(), today.getMonth() + 1, 1);
  $('[data-meses]').innerHTML = mes(today.getFullYear(), today.getMonth(), marcas) + mes(sig.getFullYear(), sig.getMonth(), marcas);
  $('[data-proximas]').innerHTML = lista.slice(0, 5).map((o) => `<li><b>${o.n}</b><span>${cap(largo(o.f))}</span><span>${faltan(daysTo(o.f))}</span></li>`).join('');
  $$('[data-g]').forEach((t) => t.classList.toggle('tuya', con && +t.dataset.g === grupo(+d)));
  if (!reduce && mueve) {
    gsap.from('.dias .vence', { scale: 0.3, rotation: -20, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' });
    gsap.from('[data-proximas] li', { x: 24, opacity: 0, stagger: 0.05, duration: 0.35 });
  }
  if (!con) return;
  guardar(String(d));
  const n = noticia(d);
  const t = $('[data-plana-t]');
  const texto = n ? n.titulo : 'Falta el cronograma del próximo año';
  if (mueve) componer(t, texto); else t.textContent = texto;
  $('[data-plana-b]').textContent = n ? n.bajada : 'SUNAT lo publica a fines de diciembre.';
};
botones.forEach((b) => b.addEventListener('click', () => pintar(b.dataset.digito, true)));
$$('[data-tabla] tbody tr').forEach((tr) => $$('td', tr).forEach((td) => td.classList.toggle('ido', due(+tr.dataset.p, +td.dataset.g) < today)));
const q = new URLSearchParams(location.search).get('d');
pintar(q && /^\d$/.test(q) ? q : leer(), false);

$('[data-ics]').addEventListener('click', () => {
  const z = (f) => `${f.getFullYear()}${String(f.getMonth() + 1).padStart(2, '0')}${String(f.getDate()).padStart(2, '0')}`;
  const ev = lista.map((o, i) => { const fin = new Date(o.f); fin.setDate(fin.getDate() + 1); return ['BEGIN:VEVENT', `UID:${z(o.f)}-${i}@elcierre.example`, `DTSTAMP:${z(today)}T120000Z`, `DTSTART;VALUE=DATE:${z(o.f)}`, `DTEND;VALUE=DATE:${z(fin)}`, `SUMMARY:Vence ${o.n.replace(/,/g, '\\,')}`, 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', 'DESCRIPTION:Faltan 3 días', 'END:VALARM', 'END:VEVENT'].join('\r\n'); });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//El Cierre//ES', ...ev, 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar' }));
  a.download = 'vencimientos.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  $('[data-ics-n]').textContent = `Listo: ${lista.length} fechas con aviso tres días antes. Abre el archivo para agregarlas.`;
});
