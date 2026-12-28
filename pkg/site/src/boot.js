// Serialize this standalone loader once per release, never once per page.
const cssJs = async (imports, css_li, js_li) => {
  const add = (tag, props) =>
      document.head.append(Object.assign(document.createElement(tag), props)),
    load = (tag, props) =>
      new Promise((onload, onerror) => add(tag, { ...props, onload, onerror }))
  if (imports) add('script', { type: 'importmap', textContent: imports })
  if (navigator.gpu && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    window._gpu = navigator.gpu.requestAdapter().catch(() => null)
  }
  // A failed resource must not hide the server-rendered page.
  await Promise.allSettled([
    ...css_li.map((href) => load('link', { rel: 'stylesheet', href })),
    ...js_li.map((src) => load('script', { type: 'module', async: false, src }))
  ])
  document.body.classList.remove('W')
}

export default (conf, [js_li, css_li]) => {
  const { imports } = conf,
    map = Object.keys(imports).length ? JSON.stringify({ imports }) : '',
    args = [map, [...conf.css_li, ...css_li], js_li].map((v) =>
      JSON.stringify(v)
    ),
    source = '(' + cssJs.toString() + ')(' + args.join(',') + ')'
  return new Bun.Transpiler({
    loader: 'js',
    minify: { whitespace: true, syntax: true, identifiers: true }
  }).transformSync(source)
}
