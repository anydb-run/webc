export const PROBE = `<script>
window.__audit_err = []
addEventListener('error', e => __audit_err.push('err:' + (e.message || e.error)))
addEventListener('unhandledrejection', e => __audit_err.push('rej:' + e.reason))
if (globalThis.GPUAdapter) {
  const req = GPUAdapter.prototype.requestDevice
  GPUAdapter.prototype.requestDevice = async function (...args) {
    const dev = await req.apply(this, args)
    dev.addEventListener('uncapturederror', e => __audit_err.push('gpu:' + e.error.message))
    const lost = async () => {
      const info = await dev.lost
      if (info.reason !== 'destroyed') __audit_err.push('lost:' + info.reason + ':' + info.message)
    }
    void lost()
    return dev
  }
}
</script>`
// Scope checks to the hero, or to all live 3D stages on standalone demo pages.
const STAGE_HELPERS = `
    const canvas = el => el?.querySelector('canvas'),
      liveGpu = root => Array.from(root.querySelectorAll('.Stage3d, [data-3d="gpu"]'))
        .filter(el => canvas(el) || !el.querySelector('img.StageFallback')),
      gpuReady = el => {
        const c = canvas(el)
        return !!(el?.classList.contains('Ready') && c?.width && c.height &&
          c.getBoundingClientRect().width && getComputedStyle(c).visibility === 'visible' &&
          !el.querySelector('img.StageFallback'))
      },
      svgReady = el => {
        const r = el.getBoundingClientRect(),
          st = getComputedStyle(el)
        return !!(r.width > 0 && r.height > 0 && st.visibility !== 'hidden' &&
          parseFloat(st.opacity) > 0 && el.children.length > 0)
      }
  `

export const WAIT = `(async () => {
    ${STAGE_HELPERS}
    const start = performance.now()
    do {
      if (window.__audit_err?.length || !navigator.gpu || matchMedia('(prefers-reduced-motion: reduce)').matches) break
      const demo = document.querySelector('#DemoMount')
      if (!demo || (demo.children.length > 0 && !demo.querySelector('.Load'))) {
        const root = document.querySelector('.Hero') || document,
          gpu_li = liveGpu(root),
          svg_li = Array.from(root.querySelectorAll('[data-3d="svg"]')),
          ready = (!gpu_li.length || gpu_li.every(gpuReady)) &&
            (!svg_li.length || svg_li.every(svgReady))
        if (ready) break
      }
      await new Promise(resolve => setTimeout(resolve, 50))
    } while (performance.now() - start < 6000)
    return Math.round(performance.now() - start)
  })()`,
  INSPECT = `(() => {
    ${STAGE_HELPERS}
    const rect = el => {
      if (!el) return null
      const r = el.getBoundingClientRect()
      return [r.x, r.y, r.width, r.height].map(Math.round)
    }
    const hero = document.querySelector('.Hero'),
      root = hero || document,
      gpu_li = liveGpu(root),
      svg_li = Array.from(root.querySelectorAll('[data-3d="svg"]')),
      mark = hero ? hero.querySelector('.HeroMark') : gpu_li[0] ?? null,
      word = hero?.querySelector('.Word3d'),
      mr = rect(mark), wr = rect(word),
      brief = hero?.querySelector('.Brief'), br = rect(brief),
      cr = rect(mark?.closest('#DemoMount') ?? document.querySelector('article.Md')),
      size = el => el && [el.width, el.height]
    return {
      path: location.pathname, actual: [innerWidth, innerHeight],
      agent: navigator.userAgent, visibility: document.visibilityState,
      is_hero: !!hero,
      mark_class: mark?.className, word_class: word?.className,
      reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
      gpu: !!navigator.gpu, instrumented: !!window.__audit_err,
      errors: window.__audit_err || [],
      overflow_x: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      mark_ready: hero ? gpuReady(mark) : gpu_li.length ? gpu_li.every(gpuReady) : null,
      word_ready: word || hero?.classList.contains('Branded') ? gpuReady(word) : null,
      svg_ready: svg_li.length ? svg_li.every(svgReady) : null,
      gpu_stages: gpu_li.map(el => ({
        cls: el.className,
        ready: gpuReady(el),
        canvas: size(canvas(el)),
        rect: rect(el)
      })),
      svg_stages: svg_li.map(el => ({
        cls: el.getAttribute('class') || '',
        ready: svgReady(el),
        rect: rect(el)
      })),
      brief_canvas: size(canvas(brief)),
      mark_canvas: size(canvas(mark)), word_canvas: size(canvas(word)),
      mark_rect: mr, word_rect: wr, brief_rect: br, card_rect: cr
    }
  })()`

// Poll from the driver. A background tab can suspend page timers longer
// than Safari permits for a single script, especially during long builds.
const SETTLED = `!document.hidden && !document.querySelector('.Hero .Stage3d:not(.Ready), .Hero .Word3d > svg, .Hero .Logo3d > canvas.Flight')`

export const titleWait = async (evaluate) => {
  const end = performance.now() + 40000
  do {
    if (await evaluate(SETTLED)) return true
    await Bun.sleep(400)
  } while (performance.now() < end)
  return false
}
