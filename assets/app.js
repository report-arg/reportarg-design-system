/* Sitio de documentación del design system de ReportARG: navegación por hash y vistas. */
(function () {
  var R = window.ReportARG;
  var h = React.createElement;
  var main = document.getElementById('ds-main');
  var nav = document.getElementById('ds-nav');
  var reactRoots = [];
  var tokensPromise = fetch('tokens.json').then(function (r) { return r.json(); });

  var SECTIONS = [
    { title: 'Guía', items: [['inicio', 'Inicio'], ['colores', 'Colores'], ['tipografia', 'Tipografía'], ['forma', 'Espaciado y forma'], ['logos', 'Logos'], ['componentes', 'Componentes']] },
    { title: 'Componentes', items: (window.RA_PREVIEWS || []).map(function (p) { return ['componentes/' + p.name, p.name]; }) },
    { title: 'Propuesta', items: [['auditoria', 'Auditoría'], ['modo-oscuro', 'Modo oscuro'], ['hoja-de-ruta', 'Hoja de ruta'], ['decisiones', 'Decisiones']] }
  ];
  var MARKDOWN = { 'inicio': 'content/00-inicio.md', 'auditoria': 'content/auditoria.md', 'modo-oscuro': 'content/modo-oscuro.md', 'hoja-de-ruta': 'content/hoja-de-ruta.md', 'decisiones': 'content/decisiones.md' };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function header(eyebrow, title, lead) {
    return '<p class="ds-eyebrow">' + esc(eyebrow) + '</p><h1 class="ds-h1">' + esc(title) + '</h1>' + (lead ? '<p class="ds-lead">' + esc(lead) + '</p>' : '');
  }
  function mount(node, element) { var root = ReactDOM.createRoot(node); root.render(element); reactRoots.push(root); }
  function clearRoots() { reactRoots.forEach(function (r) { r.unmount(); }); reactRoots = []; }

  /* Navegación */
  nav.innerHTML = SECTIONS.map(function (s) {
    return '<h2>' + esc(s.title) + '</h2>' + s.items.map(function (i) { return '<a href="#/' + i[0] + '" data-route="' + i[0] + '">' + esc(i[1]) + '</a>'; }).join('');
  }).join('');
  var menuBtn = document.querySelector('.ds-menu-btn');
  var scrim = document.querySelector('.ds-scrim');
  function setMenu(open) { nav.classList.toggle('is-open', open); scrim.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  scrim.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Tema del sitio: Claro / Oscuro / Sistema, persistido. */
  function SiteTheme() {
    var st = React.useState(localStorage.getItem('ds-theme') || 'system');
    var mode = st[0], setMode = st[1];
    function apply(m) {
      localStorage.setItem('ds-theme', m);
      var dark = m === 'dark' || (m === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      setMode(m);
    }
    var opts = [['light', 'Claro', 'sun'], ['dark', 'Oscuro', 'moon'], ['system', 'Sistema', 'monitor']];
    return h('div', { role: 'radiogroup', 'aria-label': 'Tema', className: 'ra-seg' }, opts.map(function (o) {
      return h('button', { key: o[0], type: 'button', role: 'radio', 'aria-checked': mode === o[0], className: 'ra-seg-opt', title: o[1], onClick: function () { apply(o[0]); } },
        h(R.Icon, { name: o[2] }), h('span', { className: 'ds-seg-label' }, o[1]));
    }));
  }
  ReactDOM.createRoot(document.getElementById('ds-theme')).render(h(SiteTheme));
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if ((localStorage.getItem('ds-theme') || 'system') === 'system') document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
  });

  /* Markdown */
  function renderMarkdown(target, path) {
    target.innerHTML = '<p class="ds-loading">Cargando…</p>';
    return fetch(path).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (md) {
      target.innerHTML = '<div class="ds-prose">' + marked.parse(md) + '</div>';
      target.querySelectorAll('table').forEach(function (t) { var w = document.createElement('div'); w.className = 'ds-table-wrap'; t.parentNode.insertBefore(w, t); w.appendChild(t); });
    }).catch(function () {
      target.innerHTML = '';
      mount(target, h(R.Alert, { tone: 'danger', title: 'No se pudo cargar esta sección' }, 'Recargá la página. Si abriste index.html directo desde el disco, serví la carpeta con un servidor local (ver README).'));
    });
  }

  /* Colores */
  var COLOR_GROUPS = [
    ['Primitivos de marca', /^(brand-|accent-)/, 'Iguales en ambos temas. Las vistas no los usan directamente: los consumen los tokens semánticos.'],
    ['Superficies', /^(bg|surface|overlay)/, 'Niveles de fondo y elevación.'],
    ['Texto', /^(fg|placeholder|on-primary)/, 'Todos con ≥ 4.5:1 sobre sus fondos, salvo fg-disabled (solo controles deshabilitados).'],
    ['Bordes', /^(border|divider)/, 'border-input cumple 3:1 para el límite de los controles.'],
    ['Acción', /^(primary|focus-ring)/, 'El botón primario es #005CE6 en ambos temas.'],
    ['Feedback', /^(success|warning|danger|info)/, 'Reemplazan la paleta cruda (rose, amber, emerald, sky) y casi todos los dark:.'],
    ['Estados de reclamo', /^estado-/, 'Única fuente para badge, marcador de mapa y gráficos.'],
    ['Navegación', /^nav-/, 'Sidebar: contexto de marca oscuro en ambos temas.']
  ];
  function resolveColor(map, value, theme) {
    var v = typeof value === 'string' ? value : (value[theme] || value.light);
    var m = /^\{(.+)\}$/.exec(v);
    return m && map[m[1]] ? resolveColor(map, map[m[1]].value, theme) : v;
  }
  function textOn(hex) {
    var m = /^#([0-9a-f]{6})$/i.exec(hex); if (!m) return '#0F172A';
    var n = parseInt(m[1], 16), lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.6 ? '#0F172A' : '#FFFFFF';
  }
  function renderColors(target) {
    tokensPromise.then(function (t) {
      var map = {}; t.color.tokens.forEach(function (tok) { map[tok.name] = tok; });
      var html = header('Fundamentos', 'Colores', 'Dos capas: primitivos de marca y tokens semánticos. Cada muestra enseña el valor en tema claro (izquierda) y oscuro (derecha). Las vistas usan solo los semánticos.');
      COLOR_GROUPS.forEach(function (g) {
        var list = t.color.tokens.filter(function (tok) { return g[1].test(tok.name); });
        html += '<h2 class="ds-h2">' + esc(g[0]) + '</h2><p class="ds-note">' + esc(g[2]) + '</p><div class="ds-swatches">';
        list.forEach(function (tok) {
          var l = resolveColor(map, tok.value, 'light'), d = resolveColor(map, tok.value, 'dark');
          html += '<div class="ds-swatch"><div class="ds-chip">' +
            '<span style="background:' + esc(l) + ';color:' + textOn(l) + '">' + esc(l.length > 9 ? 'rgba' : l) + '</span>' +
            '<span style="background:' + esc(d) + ';color:' + textOn(d) + '">' + esc(d.length > 9 ? 'rgba' : d) + '</span></div>' +
            '<div class="ds-swatch-body"><p class="ds-swatch-name">' + esc(tok.name) + '</p><p class="ds-swatch-usage">' + esc(tok.usage || '') + '</p></div></div>';
        });
        html += '</div>';
      });
      target.innerHTML = html;
    });
  }

  /* Tipografía */
  function renderType(target) {
    tokensPromise.then(function (t) {
      var html = header('Fundamentos', 'Tipografía', 'Manrope, pesos 400–800. Diez estilos con nombre: cada clase define tamaño, interlineado, peso y tracking. Nada por debajo de 12px.');
      t.type.groups.forEach(function (g) {
        html += '<h2 class="ds-h2">' + esc(g.name) + '</h2>';
        g.styles.forEach(function (s) {
          html += '<div class="ds-type-row"><div class="ds-type-meta"><strong>.' + esc(s.name) + '</strong>' + esc(s.fontSize) + ' / ' + esc(s.lineHeight) + ' · ' + esc(s.fontWeight) + (s.letterSpacing ? ' · ' + esc(s.letterSpacing) : '') + '</div>' +
            '<div><div class="ds-type-sample ' + esc(s.name) + '">' + esc(s.sample || 'ReportARG') + '</div><p class="ds-type-usage">' + esc(s.usage || '') + '</p></div></div>';
        });
      });
      target.innerHTML = html;
    });
  }

  /* Espaciado y forma */
  function renderShape(target) {
    tokensPromise.then(function (t) {
      var html = header('Fundamentos', 'Espaciado y forma', 'Escalas cerradas: si un valor no está acá, no se usa.');
      html += '<h2 class="ds-h2">Espaciado</h2><p class="ds-note">' + esc(t.spacing.note) + '</p><div class="ds-scale">';
      t.spacing.tokens.forEach(function (s) { html += '<div class="ds-scale-row"><code>' + esc(s.name) + '</code><span>' + esc(s.value) + '</span><div><div class="ds-bar" style="width:' + esc(s.value) + '"></div></div></div>'; });
      html += '</div><h2 class="ds-h2">Radios</h2><p class="ds-note">' + esc(t.radius.note) + '</p><div class="ds-boxes">';
      t.radius.tokens.forEach(function (s) { html += '<div class="ds-box" style="border-radius:var(--' + esc(s.name) + ')"><code>' + esc(s.name) + '</code>' + esc(s.value) + '<span>' + esc(s.usage) + '</span></div>'; });
      html += '</div><h2 class="ds-h2">Elevación</h2><p class="ds-note">' + esc(t.shadow.note) + '</p><div class="ds-boxes">';
      t.shadow.tokens.forEach(function (s) { html += '<div class="ds-box" style="border-radius:var(--radius-card);box-shadow:var(--' + esc(s.name) + ')"><code>' + esc(s.name) + '</code><span>' + esc(s.usage) + '</span></div>'; });
      html += '</div>';
      [['size', 'Alturas y medidas'], ['zIndex', 'Capas (z-index)'], ['duration', 'Duraciones']].forEach(function (f) {
        var fam = t[f[0]];
        html += '<h2 class="ds-h2">' + f[1] + '</h2><p class="ds-note">' + esc(fam.note || '') + '</p><div class="ds-prose"><div class="ds-table-wrap"><table><thead><tr><th>Token</th><th>Valor</th><th>Uso</th></tr></thead><tbody>' +
          fam.tokens.map(function (s) { return '<tr><td><code>' + esc(s.name) + '</code></td><td>' + esc(s.value) + '</td><td>' + esc(s.usage) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
      });
      target.innerHTML = html;
    });
  }

  /* Logos */
  function renderLogos(target) {
    var logos = [['reportarg-logo.svg', 'on-light', 'Fondos claros'], ['reportarg-logo-dark.svg', 'on-dark', 'Fondos oscuros y sidebar'], ['reportarg-isotipo.svg', 'on-light', 'Isotipo']];
    var html = header('Identidad', 'Logos', 'Archivos oficiales del repositorio del frontend.') + '<div class="ds-logos">' +
      logos.map(function (l) { return '<figure class="ds-logo-tile" style="margin:0"><div class="ds-logo-stage ' + l[1] + '"><img src="logos/' + l[0] + '" alt="' + esc(l[2]) + '"></div><figcaption class="ds-logo-cap"><code>' + l[0] + '</code> · ' + esc(l[2]) + '</figcaption></figure>'; }).join('') +
      '</div><div id="ds-logos-md" style="margin-top:32px"></div>';
    target.innerHTML = html;
    renderMarkdown(document.getElementById('ds-logos-md'), 'logos/README.md');
  }

  /* Componentes */
  function renderComponentIndex(target) {
    target.innerHTML = header('Componentes', 'Componentes', 'Primitivas propuestas, con vista previa en vivo. Los datos de los ejemplos son muestras ilustrativas.') + '<div class="ds-comp-grid" id="ds-comp-grid"></div>';
    mount(document.getElementById('ds-comp-grid'), h(React.Fragment, null, window.RA_PREVIEWS.map(function (p) {
      return h(R.Card, { key: p.name, href: '#/componentes/' + p.name, title: p.name, description: p.group });
    })));
  }
  function renderComponent(target, name) {
    var p = window.RA_PREVIEWS.filter(function (x) { return x.name === name; })[0];
    if (!p) return renderNotFound(target);
    target.innerHTML = '<p class="ds-eyebrow">' + esc(p.group) + '</p>' +
      '<section class="ds-preview" aria-label="Vista previa de ' + esc(p.name) + '"><div class="ds-preview-bar"><span>Vista previa</span><span>Muestra</span></div><div id="ds-preview-root"></div></section>' +
      '<div id="ds-comp-md"></div>';
    mount(document.getElementById('ds-preview-root'), p.render(R, h));
    renderMarkdown(document.getElementById('ds-comp-md'), 'components/' + p.name + '/README.md').then(function () {
      var md = document.getElementById('ds-comp-md'), h1 = md && md.querySelector('h1');
      if (h1) { md.parentNode.insertBefore(h1, md.parentNode.firstChild.nextSibling); h1.className = 'ds-h1'; h1.style.marginBottom = '24px'; }
    });
  }
  function renderNotFound(target) {
    target.innerHTML = '';
    mount(target, h(R.EmptyState, { title: 'No encontramos esta sección', description: 'Elegí una opción del menú.', action: h(R.Button, { href: '#/inicio', onClick: function () { location.hash = '#/inicio'; } }, 'Ir al inicio') }));
  }

  /* Router */
  function route() {
    var path = (location.hash.replace(/^#\/?/, '') || 'inicio');
    clearRoots();
    setMenu(false);
    nav.querySelectorAll('a').forEach(function (a) {
      var r = a.getAttribute('data-route');
      if (r === path || (r === 'componentes' && path === 'componentes')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var page = document.createElement('div');
    page.className = 'ds-page';
    main.innerHTML = '';
    main.appendChild(page);
    if (MARKDOWN[path]) renderMarkdown(page, MARKDOWN[path]);
    else if (path === 'colores') renderColors(page);
    else if (path === 'tipografia') renderType(page);
    else if (path === 'forma') renderShape(page);
    else if (path === 'logos') renderLogos(page);
    else if (path === 'componentes') renderComponentIndex(page);
    else if (path.indexOf('componentes/') === 0) renderComponent(page, path.split('/')[1]);
    else renderNotFound(page);
    var label = nav.querySelector('a[aria-current="page"]');
    document.title = (label ? label.textContent + ' · ' : '') + 'ReportARG — Design System';
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  route();
})();
