/* @ds-bundle: {"format":4,"namespace":"ReportARG","components":[{"name":"Button"},{"name":"Input"},{"name":"Select"},{"name":"Badge"},{"name":"ReclamoStatusBadge"},{"name":"Card"},{"name":"KpiCard"},{"name":"Skeleton"},{"name":"FetchingContainer"},{"name":"ErrorStateBanner"},{"name":"DataTable"},{"name":"FilterBar"},{"name":"Alert"},{"name":"Tabs"},{"name":"EmptyState"},{"name":"Avatar"},{"name":"Modal"},{"name":"ThemeToggle"},{"name":"PageHeader"},{"name":"AppShell"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState;
  var useRef = React.useRef;
  var useEffect = React.useEffect;

  function cn() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }

  /* Íconos de acción: trazos de Lucide (ISC). Los íconos de marca viven en brand/icons. */
  var PATHS = {
    search: [['circle', { cx: 11, cy: 11, r: 8 }], ['path', { d: 'm21 21-4.3-4.3' }]],
    plus: [['path', { d: 'M5 12h14' }], ['path', { d: 'M12 5v14' }]],
    x: [['path', { d: 'M18 6 6 18' }], ['path', { d: 'm6 6 12 12' }]],
    check: [['path', { d: 'M20 6 9 17l-5-5' }]],
    chevronDown: [['path', { d: 'm6 9 6 6 6-6' }]],
    sun: [['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' }]],
    moon: [['path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }]],
    monitor: [['rect', { x: 2, y: 3, width: 20, height: 14, rx: 2 }], ['path', { d: 'M8 21h8M12 17v4' }]],
    info: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 16v-4M12 8h.01' }]],
    alert: [['path', { d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3' }], ['path', { d: 'M12 9v4M12 17h.01' }]],
    checkCircle: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'm9 12 2 2 4-4' }]],
    xCircle: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'm15 9-6 6M9 9l6 6' }]],
    inbox: [['path', { d: 'M22 12h-6l-2 3h-4l-2-3H2' }], ['path', { d: 'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z' }]],
    mapPin: [['path', { d: 'M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0' }], ['circle', { cx: 12, cy: 10, r: 3 }]],
    clock: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 6v6l4 2' }]],
    file: [['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }], ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8' }]],
    home: [['path', { d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' }], ['path', { d: 'M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }]],
    bell: [['path', { d: 'M10.27 21a2 2 0 0 0 3.46 0' }], ['path', { d: 'M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33' }]],
    chart: [['path', { d: 'M3 3v16a2 2 0 0 0 2 2h16' }], ['path', { d: 'M18 17V9M13 17V5M8 17v-3' }]],
    reset: [['path', { d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' }], ['path', { d: 'M3 3v5h5' }]],
    users: [['path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }], ['circle', { cx: 9, cy: 7, r: 4 }], ['path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' }]]
  };

  function Icon(props) {
    var parts = PATHS[props.name] || PATHS.info;
    return h('svg', {
      className: cn('ra-icon', props.size === 'lg' && 'ra-icon-lg', props.className),
      viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': props.label ? undefined : true, role: props.label ? 'img' : undefined, 'aria-label': props.label
    }, parts.map(function (p, i) { return h(p[0], Object.assign({ key: i }, p[1])); }));
  }

  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    var isIcon = size === 'icon';
    var rest = Object.assign({}, props);
    ['variant', 'size', 'loading', 'leftIcon', 'rightIcon', 'children', 'className', 'loadingText', 'fullWidth', 'disabled'].forEach(function (k) { delete rest[k]; });
    return h('button', Object.assign({
      type: 'button',
      className: cn('ra-btn', 'ra-btn-' + variant, size === 'sm' && 'ra-btn-sm', size === 'lg' && 'ra-btn-lg', isIcon && 'ra-btn-icon', props.className),
      disabled: props.disabled || props.loading,
      'aria-busy': props.loading ? true : undefined,
      style: props.fullWidth ? { width: '100%' } : undefined
    }, rest),
      props.loading ? h('span', { className: 'ra-spinner', 'aria-hidden': true }) : (props.leftIcon ? h(Icon, { name: props.leftIcon }) : null),
      props.loading && props.loadingText ? props.loadingText : props.children,
      !props.loading && props.rightIcon ? h(Icon, { name: props.rightIcon }) : null);
  }

  var uid = 0;
  function useId(prefix) { var r = useRef(null); if (r.current === null) { uid += 1; r.current = prefix + '-' + uid; } return r.current; }

  function Input(props) {
    var id = useId('ra-input');
    var helpId = id + '-help';
    var described = props.error || props.helper ? helpId : undefined;
    var field = props.leftIcon
      ? h('div', { className: 'ra-control', 'aria-disabled': props.disabled || undefined, 'aria-invalid': props.error ? 'true' : undefined },
          h(Icon, { name: props.leftIcon, className: 'ra-chev' }),
          h('input', { id: id, placeholder: props.placeholder, defaultValue: props.defaultValue, disabled: props.disabled, 'aria-invalid': props.error ? true : undefined, 'aria-describedby': described, type: props.type || 'text' }))
      : h('input', { id: id, className: 'ra-control', placeholder: props.placeholder, defaultValue: props.defaultValue, disabled: props.disabled, 'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': described, required: props.required, type: props.type || 'text' });
    return h('div', { className: cn('ra-field', props.className) },
      props.label ? h('label', { className: 'ra-label', htmlFor: id }, props.label, props.required ? h('span', { className: 'ra-req', 'aria-hidden': true }, '*') : null) : null,
      field,
      props.error ? h('p', { id: helpId, className: 'ra-error' }, props.error) : (props.helper ? h('p', { id: helpId, className: 'ra-help' }, props.helper) : null));
  }

  function Select(props) {
    var options = props.options || [];
    var st = useState(props.defaultValue || '');
    var value = st[0], setValue = st[1];
    var op = useState(!!props.defaultOpen);
    var open = op[0], setOpen = op[1];
    var ac = useState(0);
    var active = ac[0], setActive = ac[1];
    var id = useId('ra-select');
    var root = useRef(null);
    useEffect(function () {
      function onDoc(e) { if (root.current && !root.current.contains(e.target)) setOpen(false); }
      document.addEventListener('mousedown', onDoc);
      return function () { document.removeEventListener('mousedown', onDoc); };
    }, []);
    var current = options.filter(function (o) { return o.value === value; })[0];
    function choose(o) { setValue(o.value); setOpen(false); }
    function onKey(e) {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); setActive(Math.min(active + 1, options.length - 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
      if ((e.key === 'Enter' || e.key === ' ') && open) { e.preventDefault(); choose(options[active]); }
    }
    return h('div', { className: cn('ra-field', props.className), ref: root },
      props.label ? h('span', { className: 'ra-label', id: id + '-label' }, props.label) : null,
      h('div', { className: 'ra-select' },
        h('button', { type: 'button', className: 'ra-control ra-select-btn', 'aria-haspopup': 'listbox', 'aria-expanded': open, 'aria-labelledby': id + '-label', onClick: function () { setOpen(!open); }, onKeyDown: onKey },
          h('span', { style: { color: current ? 'var(--fg)' : 'var(--placeholder)' } }, current ? current.label : (props.placeholder || 'Seleccionar')),
          h(Icon, { name: 'chevronDown', className: 'ra-chev' })),
        open ? h('ul', { className: 'ra-menu', role: 'listbox', 'aria-labelledby': id + '-label' },
          options.map(function (o, i) {
            return h('li', { key: o.value, role: 'option', className: 'ra-option', 'aria-selected': o.value === value, 'data-active': i === active, onMouseEnter: function () { setActive(i); }, onClick: function () { choose(o); } },
              o.label, o.value === value ? h(Icon, { name: 'check' }) : null);
          })) : null));
  }

  function Badge(props) {
    return h('span', { className: cn('ra-badge', 'ra-badge-' + (props.variant || 'neutral'), props.size === 'sm' && 'ra-badge-sm', props.className) },
      props.dot ? h('span', { className: 'ra-dot', 'aria-hidden': true }) : null, props.children);
  }

  var ESTADOS = {
    'Pendiente': 'pendiente', 'En revisión': 'revision', 'En proceso': 'proceso', 'Resuelto': 'resuelto', 'Cancelado': 'cancelado'
  };
  function ReclamoStatusBadge(props) {
    var key = ESTADOS[props.estado] || 'pendiente';
    return h('span', { className: cn('ra-badge', 'ra-estado-' + key, props.size === 'sm' && 'ra-badge-sm') },
      h('span', { className: 'ra-dot', 'aria-hidden': true }), props.estado || 'Pendiente');
  }

  function Card(props) {
    var Tag = props.href ? 'a' : (props.as || 'article');
    return h(Tag, { href: props.href, className: cn('ra-card', (props.interactive || props.href) && 'ra-card-interactive', props.official && 'ra-card-official', props.className) },
      props.title || props.action ? h('div', { className: 'ra-card-head' },
        h('div', { style: { minWidth: 0 } },
          props.title ? h('h3', { className: 'ra-card-title' }, props.title) : null,
          props.description ? h('p', { className: 'ra-card-desc' }, props.description) : null),
        props.action || null) : null,
      props.children);
  }

  /* Misma API que src/components/ui/Skeleton.jsx: variant text | circular | rectangular | rounded. */
  function Skeleton(props) {
    var v = props.variant || 'rounded';
    return h('span', { className: cn('ra-skel', 'ra-skel-' + v, props.className), 'aria-hidden': true,
      style: Object.assign({ width: props.width, height: props.height }, props.style) });
  }

  /* Conserva los datos previos al filtrar o paginar; solo atenúa y muestra la barra de progreso. */
  function FetchingContainer(props) {
    return h('div', { className: 'ra-fetching' },
      props.isFetching ? h('div', { className: 'ra-fetching-bar', role: 'status', 'aria-live': 'polite', 'aria-label': 'Actualizando resultados' }, h('span')) : null,
      h('div', { className: cn('ra-fetching-body', props.isFetching && 'is-fetching'), 'aria-busy': props.isFetching || undefined }, props.children));
  }

  /* Error recuperable: usa Alert danger (tokens), nunca un estado vacío. */
  function ErrorStateBanner(props) {
    return h(Alert, { tone: 'danger', title: props.title || 'No pudimos cargar esta sección',
      action: typeof props.onRetry === 'function' ? h(Button, { variant: 'secondary', size: 'sm', leftIcon: 'reset', onClick: props.onRetry }, 'Reintentar') : null },
      props.message || 'Ocurrió un problema al consultar los datos. Intentá nuevamente.');
  }

  function KpiCard(props) {
    var selectable = typeof props.onSelect === 'function' || props.selectable;
    var Tag = props.href ? 'a' : (selectable ? 'button' : 'article');
    return h(Tag, {
      href: props.href, type: Tag === 'button' ? 'button' : undefined,
      'aria-pressed': selectable ? !!props.selected : undefined,
      onClick: props.onSelect,
      className: cn('ra-card ra-kpi', props.tone && 'ra-tone-' + props.tone, (selectable || props.href) && 'ra-card-interactive')
    },
      h('div', { className: 'ra-kpi-top' },
        h('span', { className: 'ra-kpi-label' }, props.label),
        props.icon ? h('span', { className: 'ra-kpi-icon' }, h(Icon, { name: props.icon })) : null),
      props.loading ? h(Skeleton, { variant: 'text', width: 72, height: 30 }) : h('p', { className: 'ra-kpi-value' }, props.value),
      props.helper ? h('p', { className: 'ra-kpi-helper' }, props.helper) : null);
  }

  function EmptyState(props) {
    return h('div', { className: 'ra-empty', role: props.role },
      h('span', { className: 'ra-empty-icon' }, h(Icon, { name: props.icon || 'inbox', size: 'lg' })),
      h('h3', null, props.title),
      props.description ? h('p', null, props.description) : null,
      props.action || null);
  }

  function Alert(props) {
    var tone = props.tone || 'info';
    var icon = { info: 'info', success: 'checkCircle', warning: 'alert', danger: 'xCircle' }[tone];
    return h('div', { className: cn('ra-alert', 'ra-alert-' + tone), role: tone === 'danger' ? 'alert' : 'status' },
      h(Icon, { name: icon, size: 'lg' }),
      h('div', { style: { flex: 1, minWidth: 0 } },
        props.title ? h('p', { className: 'ra-alert-title' }, props.title) : null,
        props.children ? h('p', { className: 'ra-alert-text' }, props.children) : null),
      props.action || null);
  }

  function DataTable(props) {
    var columns = props.columns || [];
    var rows = props.rows || [];
    var body;
    if (props.loading) {
      body = [0, 1, 2].map(function (r) {
        return h('tr', { key: r }, columns.map(function (c, i) { return h('td', { key: i }, h(Skeleton, { variant: 'text', width: i === 0 ? '70%' : '50%', height: 12 })); }));
      });
    } else if (props.error) {
      body = h('tr', null, h('td', { colSpan: columns.length, className: 'ra-table-state' },
        h(Alert, { tone: 'danger', title: 'No pudimos cargar los datos', action: h(Button, { variant: 'secondary', size: 'sm', leftIcon: 'reset' }, 'Reintentar') }, props.error)));
    } else if (!rows.length) {
      body = h('tr', null, h('td', { colSpan: columns.length }, h(EmptyState, { title: props.emptyTitle || 'Sin resultados', description: props.emptyDescription })));
    } else {
      body = rows.map(function (row, r) {
        return h('tr', { key: r }, columns.map(function (c, i) {
          return h('td', { key: i, className: i === 0 ? 'ra-cell-strong' : undefined, style: { textAlign: c.align || 'left' } }, c.render ? c.render(row) : row[c.key]);
        }));
      });
    }
    if (!props.loading && (props.error || !rows.length)) {
      /* Error y vacío van fuera de la tabla: no heredan su ancho mínimo ni desbordan en mobile. */
      return h('div', { className: 'ra-table-wrap' },
        props.caption ? h('p', { className: 'ra-card-title', style: { padding: '16px 16px 0', margin: 0 } }, props.caption) : null,
        h('div', { className: 'ra-table-state' }, props.error
          ? h(Alert, { tone: 'danger', title: 'No pudimos cargar los datos', action: h(Button, { variant: 'secondary', size: 'sm', leftIcon: 'reset' }, 'Reintentar') }, props.error)
          : h(EmptyState, { title: props.emptyTitle || 'Sin resultados', description: props.emptyDescription })));
    }
    var mobile = !props.loading && rows.length && props.mobileCards !== false;
    return h('div', { className: 'ra-table-wrap' },
      h('div', { className: cn('ra-table-scroll', mobile && 'ra-has-cards') },
        h('table', { className: 'ra-table' },
          props.caption ? h('caption', null, props.caption) : null,
          h('thead', null, h('tr', null, columns.map(function (c, i) { return h('th', { key: i, scope: 'col', style: { textAlign: c.align || 'left' } }, c.header); }))),
          h('tbody', null, body))),
      mobile ? h('div', { className: 'ra-cards-mobile' },
        props.caption ? h('p', { className: 'ra-card-title', style: { padding: '16px 16px 0' } }, props.caption) : null,
        rows.map(function (row, r) {
          return h('div', { key: r, className: 'ra-mcard' },
            h('span', { className: 'ra-cell-strong' }, columns[0].render ? columns[0].render(row) : row[columns[0].key]),
            h('div', { className: 'ra-meta' }, columns.slice(1).map(function (c, i) { return h('span', { key: i }, c.render ? c.render(row) : row[c.key]); })));
        })) : null);
  }

  function FilterBar(props) {
    return h('div', { className: 'ra-filterbar', role: 'search', 'aria-label': props.label || 'Filtros' },
      props.children,
      h('div', { className: 'ra-filterbar-actions' },
        props.onClear !== false ? h(Button, { variant: 'ghost', leftIcon: 'reset' }, 'Limpiar') : null,
        props.actions || null));
  }

  function Tabs(props) {
    var tabs = props.tabs || [];
    var st = useState(props.defaultValue || (tabs[0] && tabs[0].value));
    var value = st[0], setValue = st[1];
    var refs = useRef([]);
    var id = useId('ra-tabs');
    function onKey(e, i) {
      var next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); setValue(tabs[next].value); refs.current[next] && refs.current[next].focus(); }
    }
    var current = tabs.filter(function (t) { return t.value === value; })[0];
    return h('div', null,
      h('div', { role: 'tablist', 'aria-label': props.label, className: 'ra-tablist' },
        tabs.map(function (t, i) {
          var sel = t.value === value;
          return h('button', {
            key: t.value, ref: function (el) { refs.current[i] = el; }, role: 'tab', id: id + '-t-' + i, type: 'button',
            'aria-selected': sel, 'aria-controls': id + '-p', tabIndex: sel ? 0 : -1, className: 'ra-tab',
            onClick: function () { setValue(t.value); }, onKeyDown: function (e) { onKey(e, i); }
          }, t.label, typeof t.count === 'number' ? h('span', { className: 'ra-tab-count' }, t.count) : null);
        })),
      h('div', { role: 'tabpanel', id: id + '-p', className: 'ra-tabpanel', tabIndex: 0 }, current ? current.content : null));
  }

  function initials(name) {
    return (name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join('');
  }
  function Avatar(props) {
    return h('span', { className: cn('ra-avatar', 'ra-avatar-' + (props.size || 'md'), props.kind === 'institucion' && 'ra-avatar-inst'), role: 'img', 'aria-label': props.name },
      props.src ? h('img', { src: props.src, alt: '', style: { width: '100%', height: '100%', objectFit: 'cover' } }) : initials(props.name));
  }

  function Modal(props) {
    var variant = props.variant || 'primary';
    var tone = { primary: ['var(--primary-subtle)', 'var(--primary-fg)', 'info'], danger: ['var(--danger-subtle)', 'var(--danger)', 'alert'], success: ['var(--success-subtle)', 'var(--success)', 'checkCircle'], warning: ['var(--warning-subtle)', 'var(--warning)', 'alert'] }[variant];
    return h('div', { className: 'ra-modal-stage' },
      h('div', { className: 'ra-modal', role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'ra-modal-t' },
        h('div', { className: 'ra-modal-head' },
          h('span', { className: 'ra-modal-ic', style: { background: tone[0], color: tone[1] } }, h(Icon, { name: tone[2], size: 'lg' })),
          h('div', { style: { flex: 1 } },
            h('h2', { className: 'ra-modal-title', id: 'ra-modal-t' }, props.title),
            props.description ? h('p', { className: 'ra-modal-desc' }, props.description) : null),
          h(Button, { variant: 'ghost', size: 'icon', 'aria-label': 'Cerrar' }, h(Icon, { name: 'x' }))),
        props.children || null,
        h('div', { className: 'ra-modal-foot' },
          h(Button, { variant: 'secondary' }, props.cancelText || 'Cancelar'),
          h(Button, { variant: variant === 'danger' ? 'danger' : (variant === 'success' ? 'success' : 'primary'), loading: props.loading, loadingText: props.loadingText }, props.confirmText || 'Confirmar'))));
  }

  function applyTheme(mode) {
    var theme = mode;
    if (mode === 'system') theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }
  function ThemeToggle(props) {
    var initial = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var st = useState(props.defaultValue || initial);
    var mode = st[0], setMode = st[1];
    var opts = [['light', 'Claro', 'sun'], ['dark', 'Oscuro', 'moon'], ['system', 'Sistema', 'monitor']];
    return h('div', { role: 'radiogroup', 'aria-label': 'Tema de la interfaz', className: 'ra-seg' },
      opts.map(function (o) {
        return h('button', { key: o[0], type: 'button', role: 'radio', 'aria-checked': mode === o[0], className: 'ra-seg-opt',
          onClick: function () { setMode(o[0]); applyTheme(o[0]); } }, h(Icon, { name: o[2] }), o[1]);
      }));
  }

  function PageHeader(props) {
    return h('header', { className: 'ra-pagehead' },
      h('div', { style: { minWidth: 0 } }, h('h1', null, props.title), props.description ? h('p', null, props.description) : null),
      props.actions ? h('div', { className: 'ra-pagehead-actions' }, props.actions) : null);
  }

  function AppShell(props) {
    var nav = props.navigation || [];
    return h('div', { className: 'ra-shell' },
      h('nav', { className: 'ra-side', 'aria-label': 'Navegación principal' },
        h('div', { className: 'ra-side-logo' }, h(Icon, { name: 'mapPin', size: 'lg' }), 'ReportARG'),
        nav.map(function (n, i) {
          return h('a', { key: i, href: '#', className: 'ra-side-item', 'aria-current': n.active ? 'page' : undefined, onClick: function (e) { e.preventDefault(); } },
            h(Icon, { name: n.icon }), n.label);
        })),
      h('main', { className: 'ra-shell-main' }, props.children));
  }

  var api = { Button: Button, Input: Input, Select: Select, Badge: Badge, ReclamoStatusBadge: ReclamoStatusBadge, Card: Card, KpiCard: KpiCard, Skeleton: Skeleton, FetchingContainer: FetchingContainer, ErrorStateBanner: ErrorStateBanner,
    DataTable: DataTable, FilterBar: FilterBar, Alert: Alert, Tabs: Tabs, EmptyState: EmptyState, Avatar: Avatar, Modal: Modal, ThemeToggle: ThemeToggle,
    PageHeader: PageHeader, AppShell: AppShell, Icon: Icon };
  window.ReportARG = Object.assign(window.ReportARG || {}, api);
})();
