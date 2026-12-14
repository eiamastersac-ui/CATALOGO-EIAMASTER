// @ts-nocheck
 
(function () {
  'use strict';
  var P = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    audit: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    bank: '<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M12 3l9 5H3z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 9M22 21a7 7 0 0 0-5-6.7"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
    chev: '<path d="m9 6 6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', ok: '<path d="m5 12.5 4.5 4.5L19 7"/>'
  };
  function ic(n, s) { s = s || 18; return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.doc) + '</svg>'; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('es-PE'); }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  var DAYN = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  var VIEWS = [['panel', 'Panel', 'grid'], ['auditorias', 'Procesos', 'audit'], ['automatizaciones', 'Automatizaciones', 'bolt'], ['reportes', 'Reportes', 'chart'], ['documentos', 'Documentos', 'folder']];
   
  var ACC = [['#2F8F6F', '#D3EFE2'], ['#E9804B', '#FFE2D1'], ['#C2902A', '#F5E7C4'], ['#3F7DB0', '#D7E6F3']];
  var GA = 251.33;  
  var TK = 30;      

  function init(root) {
    if (root.getAttribute('data-pc-ready')) return;
    root.setAttribute('data-pc-ready', '1');
    var top = root.querySelector('.pc-top'), ctx = root.querySelector('.pc-ctx'), body = root.querySelector('.pc-body'), toastEl = root.querySelector('.pc-toast');
    var uid = 'pc' + Math.random().toString(36).slice(2, 8);
    var data;
    try { data = JSON.parse(root.querySelector('.pc-datos').textContent); }
    catch (e) { body.innerHTML = '<p class="pc-error">Los datos del panel tienen un error de formato (revise comas y comillas en el bloque de datos).</p>'; return; }
    var st = { svc: 0, view: 'panel', day: -1, sort: 'reciente', list: false, q: '', logTimer: null };
    var toastTimer;

    function toast(msg) {
      toastEl.innerHTML = ic('ok', 16) + '<span>' + esc(msg) + '</span>';
      toastEl.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
    }
    function svc() { return data.servicios[st.svc] || data.servicios[0]; }
    function accent(i) {
      var s = data.servicios[i] || {};
      return s.color ? [s.color, 'color-mix(in srgb,' + s.color + ' 22%,#fff)'] : ACC[i % ACC.length];
    }

    function renderShell() {
      var initials = String(data.cliente || 'C').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
      var h = '<div class="pc-brand"><span class="pc-mark"></span><span>Contabilidad</span></div><nav class="pc-nav" aria-label="Secciones del panel"><span class="pc-ind"></span>';
      VIEWS.forEach(function (v) { h += '<button type="button" data-view="' + v[0] + '">' + ic(v[2], 16) + '<span>' + v[1] + '</span></button>'; });
      h += '</nav><div class="pc-tools">' +
        '<div class="pc-search"><button type="button" data-act="buscar" aria-label="Buscar">' + ic('search', 17) + '</button><input type="search" placeholder="Buscar en el panel" aria-label="Buscar en el panel"></div>' +
        '<div class="pc-rel"><button type="button" class="pc-round" data-act="avisos" aria-label="Alertas">' + ic('bell', 17) + '<span class="pc-badge"></span></button><div class="pc-pop pc-pop-notes"></div></div>' +
        '<button type="button" class="pc-avatar" data-act="ajustes" title="' + esc(data.cliente) + '">' + esc(initials) + '</button></div>';
      top.innerHTML = h;

      var c = '<div class="pc-hello"><h3>Hola, ' + esc(data.cliente) + '</h3><p class="pc-meta"><span class="pc-sync">' + ic('clock', 14) + 'Sincronizado ' + esc(data.sincronizado || 'ahora') + '</span>';
      (data.integraciones || []).forEach(function (g) { c += '<span class="pc-int' + (g[1] ? ' on' : '') + '" title="' + (g[1] ? 'Conectado' : 'Sin conectar') + '"><i></i>' + esc(g[0]) + '</span>'; });
      c += '</p></div><div class="pc-ctx-r"><button type="button" class="pc-create" data-act="solicitud">' + ic('plus', 16) + '<span>Nueva solicitud</span></button></div><div class="pc-svcs" role="tablist" aria-label="Servicios">';
      data.servicios.forEach(function (s, i) {
        var sec = s.resumen && s.resumen.secundario ? s.resumen.secundario : null;
        c += '<button type="button" role="tab" data-svc="' + i + '" style="--c:' + accent(i)[0] + '"><span class="pc-dot"></span>' + esc(s.nombre) + (sec && sec[0] ? '<small title="' + esc(sec[1]) + '">' + sec[0] + '</small>' : '') + '</button>';
      });
      ctx.innerHTML = c + '</div>';
    }

    function moveInd() {
      var on = top.querySelector('[data-view].is-on'), ind = top.querySelector('.pc-ind');
      if (!on || !ind) return;
      ind.style.width = on.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    }

    function syncShell() {
      var s = svc(), a = accent(st.svc);
      root.style.setProperty('--ac', a[0]);
      root.style.setProperty('--ac-soft', a[1]);
      top.querySelectorAll('[data-view]').forEach(function (b) { var on = b.getAttribute('data-view') === st.view; b.classList.toggle('is-on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
      ctx.querySelectorAll('[data-svc]').forEach(function (b) { var on = +b.getAttribute('data-svc') === st.svc; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
      moveInd();
      top.querySelector('.pc-pop-notes').innerHTML = '<h6>Alertas · ' + esc(s.nombre) + '</h6><ul>' + (s.alertas || []).map(function (x) { return '<li><span>' + esc(x[0]) + '</span><small>' + esc(x[1]) + '</small></li>'; }).join('') + '</ul>';
    }

    function weekData(s) {
      var A = s.semana.series[0] || ['', []], B = s.semana.series[1] || null;
      var max = Math.max.apply(null, A[1].concat(B ? B[1] : [])) * 1.3 || 1;
      return { A: A, B: B, max: max };
    }
    function weekHTML(s) {
      var w = weekData(s), u = s.semana.unidad || '';
      return '<div class="pc-bars" role="group" aria-label="' + esc(s.semana.titulo) + '">' + w.A[1].map(function (v, i) {
        var ha = (v / w.max * 100).toFixed(1), hb = w.B ? (w.B[1][i] / w.max * 100).toFixed(1) : 0;
        return '<button type="button" class="pc-col" data-day="' + i + '" style="--k:' + i + '" aria-label="' + DAYN[i] + ': ' + v + u + '">' +
          '<span class="pc-col-b"><em class="pc-flag" style="--h:' + ha + '%">' + v + u + '</em><i class="a" style="--h:' + ha + '%"></i>' + (w.B ? '<i class="b" style="--h:' + hb + '%"></i>' : '') + '</span>' +
          '<small>' + DAYS[i] + '</small></button>';
      }).join('') + '</div>';
    }
    function setDay(card, s, d) {
      if (!card) return;
      var w = weekData(s), u = s.semana.unidad || '', peak = Math.max.apply(null, w.A[1]);
      card.querySelector('.pc-bars').classList.add('has-on');
      card.querySelectorAll('.pc-col').forEach(function (c, i) { c.classList.toggle('is-on', i === d); });
      var txt = '<b>' + DAYN[d] + '</b> · ' + esc(w.A[0]) + ' ' + w.A[1][d] + u + (w.B ? ' · ' + esc(w.B[0]) + ' ' + w.B[1][d] + u : '');
      if (w.A[1][d] === peak && s.semana.pico) txt += '<span class="pc-up">' + esc(s.semana.pico) + '</span>';
      card.querySelector('.pc-read').innerHTML = txt;
    }
    function gauge(v) {
      v = Math.max(0, Math.min(+v || 0, 100));
      var g = uid + 'g';
      return '<div class="pc-gauge"><svg viewBox="0 0 200 112" aria-hidden="true"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient></defs>' +
        '<path class="tr" d="M20 100A80 80 0 0 1 180 100"/><path class="tk" d="M38 100A62 62 0 0 1 162 100"/>' +
        '<path class="v" d="M20 100A80 80 0 0 1 180 100" stroke="url(#' + g + ')" style="stroke-dasharray:' + GA + ';stroke-dashoffset:' + GA + '" data-to="' + (GA * (1 - v / 100)).toFixed(1) + '"/>' +
        '<g class="dot" data-rot="' + (v * 1.8).toFixed(1) + '"><circle cx="20" cy="100" r="9"/><circle class="in" cx="20" cy="100" r="3.5"/></g></svg>' +
        '<b><span data-n="' + v + '" data-suf="%">0</span><small>avance del mes</small></b></div>';
    }
    function when(a) { return a.activa ? esc(a.frecuencia) + ' · Próxima: ' + esc(a.proxima) : 'En pausa'; }
    function taskCard(a, i) {
      return '<article class="pc-card pc-task pc-anim' + (a.activa ? '' : ' is-off') + '" style="--i:' + (7 + i) + '" data-task="' + i + '" data-search="' + esc(a.nombre) + '">' +
        '<div class="pc-task-top"><span class="pc-ico">' + ic(a.icono, 20) + '</span><button type="button" class="pc-sw' + (a.activa ? ' is-on' : '') + '" data-act="toggle" role="switch" aria-checked="' + (a.activa ? 'true' : 'false') + '" aria-label="Activar o pausar"></button></div>' +
        '<h5>' + esc(a.nombre) + '</h5><p class="pc-when">' + when(a) + '</p>' +
        '<div class="pc-task-foot"><div><small>Último resultado</small><strong class="pc-result">' + esc(a.resultado) + '</strong></div><button type="button" class="pc-play" data-act="run" aria-label="Ejecutar ahora" title="Ejecutar ahora">' + ic('play', 14) + '</button></div>' +
        '<div class="pc-run"><i></i></div></article>';
    }
    function auditCard(a, i) {
      var done = a.hecho >= a.total, pct = a.total ? Math.round(a.hecho / a.total * 100) : 0, ph = '';
      for (var k = 0; a.total > k; k++) ph += '<i class="' + (a.hecho > k ? 'on' : '') + '" style="--k:' + k + '"></i>';
      var det = esc(a.detalle).replace(/^(Hecho:)/, '<b>$1</b>');
      return '<article class="pc-card pc-audit pc-anim" style="--i:' + (10 + i) + '" data-search="' + esc(a.nombre) + '">' +
        '<div class="pc-audit-h"><h5>' + esc(a.nombre) + '</h5><span class="pc-chip ' + (done ? 'ok' : 'run') + '">' + (done ? ic('ok', 12) : '<i></i>') + esc(a.estado) + '</span></div>' +
        '<div class="pc-audit-m"><strong class="pc-pct">' + pct + '<small>%</small></strong><span class="pc-phases">' + ph + '</span><small class="pc-ph-l">' + a.hecho + ' de ' + a.total + ' fases</small></div>' +
        '<p>' + det + '</p></article>';
    }
    function sortedAudits(s) {
      var list = (s.procesos || s.auditorias || []).slice();
      if (st.sort === 'avance') list.sort(function (x, y) { return y.hecho / y.total - x.hecho / x.total; });
      return list;
    }
    function activeCount(s) { return s.automatizaciones.filter(function (a) { return a.activa; }).length; }

    function viewPanel(s) {
      var r = s.resumen, pend = s.pendientes.items, doneP = pend.filter(function (p) { return p[1]; }).length, al = s.alertas || [];
      var on = Math.round(Math.min(r.avance, 100) / 100 * TK), ticks = '';
      for (var k = 0; TK > k; k++) ticks += '<i class="' + (on > k ? 'on' : '') + '" style="--k:' + k + '"></i>';
      return '<div class="pc-grid">' +
        '<section class="pc-card pc-hero c-hero pc-anim" style="--i:0"><div class="pc-card-h"><h4>' + esc(r.titulo) + '</h4><div class="pc-acts"><button type="button" class="pc-ib" data-act="compartir" aria-label="Compartir">' + ic('share', 17) + '</button><button type="button" class="pc-ib" data-act="ver" data-to="auditorias" aria-label="Ver procesos">' + ic('chev', 17) + '</button></div></div>' +
        '<div class="pc-hero-main"><div class="pc-num"><strong data-n="' + r.principal[0] + '">0</strong><span>' + esc(r.principal[1]) + '</span></div>' +
        '<button type="button" class="pc-flagbtn" data-act="alertas"><i></i><span><span data-n="' + r.secundario[0] + '">0</span> ' + esc(r.secundario[1]) + '</span></button></div>' +
        '<div class="pc-ticks" role="img" aria-label="Avance del periodo: ' + r.avance + ' %">' + ticks + '</div>' +
        '<div class="pc-ticks-l"><span>Avance del periodo</span><b><span data-n="' + r.avance + '" data-suf=" %">0</span></b></div>' +
        '<div class="pc-trio">' + r.tiles.map(function (t) { return '<div><strong data-n="' + t[0] + '">0</strong><small>' + esc(t[1]) + '</small></div>'; }).join('') + '</div></section>' +

        '<section class="pc-card c-week pc-anim" style="--i:1"><div class="pc-card-h"><h4>' + esc(s.semana.titulo) + '</h4><div class="pc-legend">' + s.semana.series.map(function (x) { return '<span><i></i>' + esc(x[0]) + '</span>'; }).join('') + '</div></div>' +
        '<p class="pc-read"></p>' + weekHTML(s) + '</section>' +

        '<section class="pc-card c-month pc-anim" style="--i:2"><div class="pc-card-h"><h4>' + esc(s.mes.titulo) + '</h4>' + ic('trend', 18) + '</div>' + gauge(s.mes.valor) +
        '<div class="pc-center"><span class="pc-delta">' + ic('trend', 14) + esc(s.mes.comparacion) + '</span></div>' +
        '<div class="pc-tags">' + s.mes.leyenda.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>' +
        '<div class="pc-row"><button type="button" class="pc-btn-ic" data-act="compartir" aria-label="Compartir">' + ic('share', 16) + '</button><button type="button" class="pc-btn" data-act="informe">' + ic('download', 16) + 'Descargar informe</button></div></section>' +

        '<section class="pc-card c-check pc-anim" style="--i:3"><div class="pc-card-h"><h4>' + esc(s.pendientes.titulo) + '</h4><span class="pc-count">' + doneP + '/' + pend.length + '</span></div>' +
        '<div class="pc-pbar"><i data-w="' + (pend.length ? doneP / pend.length * 100 : 0).toFixed(1) + '"></i></div><div class="pc-checks">' +
        pend.map(function (p, i) { return '<button type="button" data-check="' + i + '" class="' + (p[1] ? 'is-on' : '') + '" data-search="' + esc(p[0]) + '"><span class="pc-box"></span><span class="pc-txt">' + esc(p[0]) + '</span></button>'; }).join('') + '</div></section>' +

        '<section class="pc-card c-alerts pc-anim" style="--i:4"><div class="pc-card-h"><h4>Alertas</h4><span class="pc-badge-n">' + al.length + '</span></div><ul class="pc-alerts">' +
        al.map(function (x, i) { return '<li><button type="button" data-alert="' + i + '" data-search="' + esc(x[0]) + '"><i></i><span>' + esc(x[0]) + '</span><small>' + esc(x[1]) + '</small></button></li>'; }).join('') +
        '</ul><p class="pc-note">' + ic('shield', 14) + 'Cada alerta la revisa un contador colegiado antes de llegar aquí.</p></section>' +

        '<section class="c-tasks pc-anim" style="--i:5"><div class="pc-sec-h"><h4>Automatizaciones · <span class="pc-act-n">' + activeCount(s) + '</span> activas</h4><div class="pc-sec-r"><button type="button" class="pc-link" data-act="solicitud">' + ic('plus', 14) + 'Pedir otra</button><button type="button" class="pc-link" data-act="ver" data-to="automatizaciones">Ver registro ' + ic('chev', 14) + '</button></div></div>' +
        '<div class="pc-tasks">' + s.automatizaciones.slice(0, 3).map(taskCard).join('') + '</div></section>' +

        '<section class="c-last pc-anim" style="--i:6"><div class="pc-sec-h"><h4>Últimos procesos</h4><div class="pc-last-tools">' +
        '<button type="button" class="pc-sort" data-act="sort">Ordenar: ' + (st.sort === 'avance' ? 'avance' : 'recientes') + ' ' + ic('down', 14) + '</button>' +
        '<div class="pc-pop pc-sort-pop"><button type="button" data-sort="reciente">Más recientes</button><button type="button" data-sort="avance">Mayor avance</button></div>' +
        '<button type="button" class="pc-lay ' + (st.list ? '' : 'is-on') + '" data-lay="grid" aria-label="Cuadrícula">' + ic('grid', 16) + '</button><button type="button" class="pc-lay ' + (st.list ? 'is-on' : '') + '" data-lay="list" aria-label="Lista">' + ic('list', 16) + '</button></div></div>' +
        '<div class="pc-audits ' + (st.list ? 'is-list' : '') + '">' + sortedAudits(s).map(auditCard).join('') + '</div></section></div>';
    }

    function viewAutomations(s) {
      var h = '<div class="pc-view-h"><div><h4>Automatizaciones</h4><p>Las configura y supervisa tu equipo contable. Aquí ves cuándo se ejecutan y qué encuentran.</p></div><button type="button" class="pc-create" data-act="solicitud">' + ic('plus', 16) + '<span>Pedir otra</span></button></div><div class="pc-list">';
      s.automatizaciones.forEach(function (a, i) {
        h += '<div class="pc-card pc-item pc-anim' + (a.activa ? '' : ' is-off') + '" style="--i:' + i + '" data-task="' + i + '" data-search="' + esc(a.nombre) + '"><span class="pc-ico">' + ic(a.icono, 20) + '</span>' +
          '<div><strong>' + esc(a.nombre) + '</strong><small>' + esc(a.frecuencia) + '</small></div>' +
          '<div class="pc-hide-m"><span class="pc-res pc-result">' + esc(a.resultado) + '</span><small>Último resultado</small></div>' +
          '<div class="pc-hide-m"><span class="pc-res pc-next">' + (a.activa ? esc(a.proxima) : '—') + '</span><small>Próxima ejecución</small></div>' +
          '<div class="pc-actions"><button type="button" class="pc-small-btn pc-hide-m" data-act="run">Ejecutar</button><button type="button" class="pc-sw' + (a.activa ? ' is-on' : '') + '" data-act="toggle" role="switch" aria-checked="' + (a.activa ? 'true' : 'false') + '" aria-label="Activar o pausar"></button></div>' +
          '<div class="pc-run"><i></i></div></div>';
      });
      return h + '</div><pre class="pc-log pc-anim" style="--i:4"><div class="pc-log-h"><i></i>Registro en vivo · ' + esc(s.automatizaciones[0] ? s.automatizaciones[0].nombre : '') + '</div><code></code></pre>';
    }
    function viewAudits(s) {
      return '<div class="pc-view-h"><div><h4>Procesos</h4><p>Estado de cada proceso de ' + esc(s.nombre.toLowerCase()) + '.</p></div></div><div class="pc-list">' +
        (s.procesos || s.auditorias || []).map(function (a, i) {
          var pct = a.total ? Math.round(a.hecho / a.total * 100) : 0;
          return '<div class="pc-card pc-item pc-anim" style="--i:' + i + '" data-search="' + esc(a.nombre) + '"><span class="pc-ico">' + ic('audit', 20) + '</span><div><strong>' + esc(a.nombre) + '</strong><small>' + esc(a.detalle) + '</small></div>' +
            '<div class="pc-hide-m"><div class="pc-meter"><i data-w="' + pct + '"></i></div><small>' + a.hecho + ' de ' + a.total + ' fases</small></div><div class="pc-hide-m"><span class="pc-res">' + pct + ' %</span><small>Avance</small></div>' +
            '<span class="pc-chip ' + (a.hecho >= a.total ? 'ok' : 'run') + '">' + (a.hecho >= a.total ? ic('ok', 12) : '<i></i>') + esc(a.estado) + '</span></div>';
        }).join('') + '</div>';
    }
    function viewReports(s) {
      return '<div class="pc-view-h"><div><h4>Reportes</h4><p>Informes emitidos para ' + esc(data.cliente) + '.</p></div></div><div class="pc-list">' +
        s.reportes.map(function (r, i) {
          return '<div class="pc-card pc-item pc-anim" style="--i:' + i + '" data-search="' + esc(r[0]) + '"><span class="pc-ico">' + ic('doc', 20) + '</span><div><strong>' + esc(r[0]) + '</strong><small>PDF</small></div><div class="pc-hide-m"><span class="pc-res">' + esc(r[1]) + '</span><small>Fecha</small></div><span class="pc-hide-m"></span>' +
            '<button type="button" class="pc-small-btn" data-act="informe">Descargar</button></div>';
        }).join('') + '</div>';
    }
    function viewDocs(s) {
      return '<div class="pc-view-h"><div><h4>Documentos</h4><p>Lo que tu equipo contable necesita de ti.</p></div></div><div class="pc-list">' +
        s.documentos.map(function (d, i) {
          return '<div class="pc-card pc-item pc-anim" style="--i:' + i + '" data-search="' + esc(d[0]) + '"><span class="pc-ico">' + ic('folder', 20) + '</span><div><strong>' + esc(d[0]) + '</strong><small>' + (d[1] ? 'Recibido' : 'Pendiente de envío') + '</small></div><span class="pc-hide-m"></span><span class="pc-hide-m"></span>' +
            (d[1] ? '<span class="pc-chip ok">' + ic('ok', 12) + 'Recibido</span>' : '<button type="button" class="pc-small-btn" data-act="subir">Subir archivo</button>') + '</div>';
        }).join('') + '</div>';
    }

    function countUp(el) {
      var to = parseFloat(el.getAttribute('data-n')), suf = el.getAttribute('data-suf') || '';
      if (reduce) { el.textContent = fmt(to) + suf; return; }
      var t0 = performance.now(), dur = 1500;
      (function f(now) { var t = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - t, 4); el.textContent = fmt(Math.round(to * e)) + suf; if (1 > t) requestAnimationFrame(f); })(t0);
    }
    function animateIn() {
      body.querySelectorAll('[data-n]').forEach(countUp);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          body.querySelectorAll('[data-to]').forEach(function (c) { if (c instanceof SVGElement) c.style.strokeDashoffset = c.getAttribute('data-to'); });
          body.querySelectorAll('[data-rot]').forEach(function (g) { g.style.transform = 'rotate(' + g.getAttribute('data-rot') + 'deg)'; });
          body.querySelectorAll('[data-w]').forEach(function (b) { b.style.width = b.getAttribute('data-w') + '%'; });
        });
      });
      var week = body.querySelector('.c-week');
      if (week) {
        var s = svc(), a = s.semana.series[0][1];
        if (0 > st.day) st.day = a.indexOf(Math.max.apply(null, a));
        setDay(week, s, st.day);
      }
      if (st.view === 'automatizaciones') startLog();
      applySearch();
    }

    function startLog() {
      clearTimeout(st.logTimer);
      var code = body.querySelector('.pc-log code');
      if (!code) return;
      var lines = svc().registro || [], i = 0, sec = 0;
      code.innerHTML = '<span class="pc-caret"></span>';
      (function next() {
        if (!code.isConnected) return;
        if (i >= lines.length) { st.logTimer = setTimeout(function () { i = 0; sec = 0; code.innerHTML = '<span class="pc-caret"></span>'; next(); }, 5000); return; }
        sec += 1 + Math.floor(Math.random() * 3);
        var ts = '07:00:' + (10 > sec ? '0' : '') + sec, line = lines[i++];
        code.querySelector('.pc-caret').insertAdjacentHTML('beforebegin', '<span class="ts">' + ts + '</span>  ' + esc(line).replace('✓', '<span class="ok">✓</span>') + '\n');
        st.logTimer = setTimeout(next, reduce ? 0 : 650 + Math.random() * 500);
      })();
    }

    function render(animate) {
      var s = svc(), v = st.view;
      clearTimeout(st.logTimer);
      body.innerHTML = v === 'automatizaciones' ? viewAutomations(s) : v === 'auditorias' ? viewAudits(s) : v === 'reportes' ? viewReports(s) : v === 'documentos' ? viewDocs(s) : viewPanel(s);
      syncShell();
      if (animate !== false && root.classList.contains('is-in')) {
        root.classList.remove('is-in'); void root.offsetWidth; root.classList.add('is-in');
      }
      if (root.classList.contains('is-in')) animateIn();
    }

    function swap(fn) {
      if (reduce) { fn(); render(); return; }
      body.classList.add('is-out');
      setTimeout(function () { fn(); render(); body.classList.remove('is-out'); }, 220);
    }

    function applySearch() {
      var q = st.q.trim().toLowerCase();
      body.querySelectorAll('[data-search]').forEach(function (el) {
        el.style.display = !q || el.getAttribute('data-search').toLowerCase().indexOf(q) > -1 ? '' : 'none';
      });
    }

    function closePops(except) { root.querySelectorAll('.pc-pop.is-open').forEach(function (p) { if (p !== except) p.classList.remove('is-open'); }); }

    function paintTask(el, a) {
      el.classList.toggle('is-off', !a.activa);
      var sw = el.querySelector('.pc-sw'); if (sw) { sw.classList.toggle('is-on', !!a.activa); sw.setAttribute('aria-checked', a.activa ? 'true' : 'false'); }
      var w = el.querySelector('.pc-when'); if (w) w.innerHTML = when(a);
      var n = el.querySelector('.pc-next'); if (n) n.textContent = a.activa ? a.proxima : '—';
    }

    function runTask(el) {
      if (!el || el.classList.contains('is-running')) return;
      var a = svc().automatizaciones[+el.getAttribute('data-task')];
      el.classList.add('is-running');
      toast('Ejecutando: ' + a.nombre);
      setTimeout(function () {
        el.classList.remove('is-running');
        var bar = el.querySelector('.pc-run i'); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
        var res = el.querySelector('.pc-result'); if (res) res.textContent = a.resultado + ' · ahora';
        toast('Completada: ' + a.resultado);
      }, reduce ? 300 : 2300);
    }

    root.addEventListener('click', function (e) {
      var t = e.target.closest('button,[data-act]');
      if (!t || !root.contains(t)) { closePops(); return; }
      var act = t.getAttribute('data-act');

      if (t.hasAttribute('data-view')) { var v = t.getAttribute('data-view'); if (v !== st.view) swap(function () { st.view = v; }); return; }
      if (t.hasAttribute('data-svc')) { var n = +t.getAttribute('data-svc'); if (n !== st.svc) swap(function () { st.svc = n; st.day = -1; }); return; }
      if (t.hasAttribute('data-day')) { st.day = +t.getAttribute('data-day'); setDay(body.querySelector('.c-week'), svc(), st.day); return; }
      if (t.hasAttribute('data-check')) {
        var it = svc().pendientes.items[+t.getAttribute('data-check')];
        it[1] = !it[1]; t.classList.toggle('is-on', it[1]);
        var all = svc().pendientes.items, d = all.filter(function (p) { return p[1]; }).length;
        body.querySelector('.pc-count').textContent = d + '/' + all.length;
        body.querySelector('.pc-pbar i').style.width = (d / all.length * 100) + '%';
        if (it[1]) toast('Marcado como hecho: ' + it[0]);
        return;
      }
      if (t.hasAttribute('data-alert')) { toast('Revisada por tu contador: ' + svc().alertas[+t.getAttribute('data-alert')][0]); return; }
      if (t.hasAttribute('data-sort')) { st.sort = t.getAttribute('data-sort'); closePops(); flipAudits(); return; }
      if (t.hasAttribute('data-lay')) { st.list = t.getAttribute('data-lay') === 'list'; body.querySelector('.pc-audits').classList.toggle('is-list', st.list); body.querySelectorAll('.pc-lay').forEach(function (b) { b.classList.toggle('is-on', b === t); }); return; }

      switch (act) {
        case 'sort': case 'avisos': {
          var pop = t.parentElement.querySelector('.pc-pop');
          closePops(pop); if (pop) pop.classList.toggle('is-open');
          if (act === 'avisos') { var badge = t.querySelector('.pc-badge'); if (badge) badge.remove(); }
          return;
        }
        case 'run': closePops(); runTask(t.closest('[data-task]')); return;
        case 'toggle': {
          var row = t.closest('[data-task]'), a = svc().automatizaciones[+row.getAttribute('data-task')];
          a.activa = !a.activa;
          paintTask(row, a);
          var cnt = body.querySelector('.pc-act-n'); if (cnt) cnt.textContent = activeCount(svc());
          toast((a.activa ? 'Reanudada: ' : 'En pausa: ') + a.nombre);
          return;
        }
        case 'alertas': {
          var card = body.querySelector('.c-alerts');
          if (card) { card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash'); card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); }
          return;
        }
        case 'ver': swap(function () { st.view = t.getAttribute('data-to'); }); return;
        case 'buscar': {
          var box = t.parentElement; box.classList.toggle('is-open');
          if (box.classList.contains('is-open')) box.querySelector('input').focus(); else { box.querySelector('input').value = ''; st.q = ''; applySearch(); }
          return;
        }
        case 'informe': toast('Descarga de muestra: aquí irá el PDF del informe'); return;
        case 'compartir': toast('Enlace del panel copiado (demostración)'); return;
        case 'solicitud': toast('Solicitud enviada a tu equipo contable (demostración)'); return;
        case 'subir': toast('Aquí se abrirá la subida de archivos (demostración)'); return;
        case 'ajustes': toast('Los ajustes los gestiona el administrador'); return;
      }
    });
    function hoverDay(e) {
      var c = e.target.closest && e.target.closest('.pc-col');
      if (!c || !body.contains(c)) return;
      var d = +c.getAttribute('data-day');
      if (d !== st.day) { st.day = d; setDay(c.closest('.c-week'), svc(), d); }
    }
    body.addEventListener('pointerover', hoverDay);
    body.addEventListener('focusin', hoverDay);
     
    root.addEventListener('pointerover', function (e) {
      var b = e.target.closest && e.target.closest('.pc-create,.pc-btn');
      if (!b) return;
      var r = b.getBoundingClientRect();
      b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    top.addEventListener('input', function (e) { if (e.target.matches('input[type=search]')) { st.q = e.target.value; applySearch(); } });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) closePops(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePops(); });
    window.addEventListener('resize', moveInd);
    if ('ResizeObserver' in window) new ResizeObserver(moveInd).observe(top);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

    function flipAudits() {
      var grid = body.querySelector('.pc-audits'); if (!grid) return;
      var first = {}; grid.querySelectorAll('.pc-audit').forEach(function (c) { first[c.getAttribute('data-search')] = c.getBoundingClientRect(); });
      grid.innerHTML = sortedAudits(svc()).map(auditCard).join('');
      body.querySelector('.pc-sort').innerHTML = 'Ordenar: ' + (st.sort === 'avance' ? 'avance' : 'recientes') + ' ' + ic('down', 14);
      grid.querySelectorAll('.pc-audit').forEach(function (c) {
        c.classList.remove('pc-anim');
        var f = first[c.getAttribute('data-search')], l = c.getBoundingClientRect();
        if (f && !reduce) c.animate([{ transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
      });
      applySearch();
    }

    body.addEventListener('animationend', function (e) { if (e.animationName === 'pc-rise') e.target.classList.remove('pc-anim'); });

    renderShell();
    render(false);
    var go = function () { root.classList.add('is-in'); animateIn(); };
    if (reduce || !('IntersectionObserver' in window)) go();
    else {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); io.disconnect(); } }, { threshold: 0.15 });
      io.observe(root);
    }

    root.pcApi = {
      data: function () { return data; },
      icon: ic,
      toast: toast,
      accent: accent,
      open: function (i) { st.svc = i; st.view = 'panel'; st.day = -1; st.q = ''; root.classList.add('is-in'); render(); }
    };
    root.dispatchEvent(new CustomEvent('pc:ready', { bubbles: true }));

    if (data.fuente) {
      fetch(data.fuente, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.servicios) { data = d; renderShell(); render(); }
      }).catch(function () {   });
    }
  }

  function boot() { document.querySelectorAll('[data-pc]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
