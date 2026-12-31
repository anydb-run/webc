// Serialize this standalone loader once per release, never once per page.
const cssJs = async (imports, css_li, js_li, view_map) => {
  const add = (tag, props) =>
      document.head.append(Object.assign(document.createElement(tag), props)),
    load = (tag, props) =>
      new Promise((onload, onerror) => add(tag, { ...props, onload, onerror }))
  if (imports) add('script', { type: 'importmap', textContent: imports })
  if (
    navigator.gpu &&
    document.querySelector('.HeroMark') &&
    !matchMedia('(prefers-reduced-motion:reduce)').matches
  ) {
    window._gpu = navigator.gpu.requestAdapter().catch(() => null)
  }
  const view_id = document.querySelector('main')?.dataset.v,
    [v_js = [], v_css = []] = view_map[view_id] || []
  for (const href of v_js) add('link', { rel: 'preload', as: 'script', href })
  // A failed resource must not hide the server-rendered page.
  await Promise.allSettled([
    ...[...new Set([...css_li, ...v_css])].map((href) =>
      load('link', { rel: 'stylesheet', href })
    ),
    ...js_li.map((src) => load('script', { type: 'module', async: false, src }))
  ])
  document.body.classList.remove('W')
}

export default (conf, [js_li, css_li, view_map = {}]) => {
  const { imports } = conf,
    map = Object.keys(imports).length ? JSON.stringify({ imports }) : '',
    args = [map, [...conf.css_li, ...css_li], js_li, view_map].map((v) =>
      JSON.stringify(v)
    ),
    source = '(' + cssJs.toString() + ')(' + args.join(',') + ')'
  return new Bun.Transpiler({
    loader: 'js',
    minify: { whitespace: true, syntax: true, identifiers: true }
  }).transformSync(source)
}
