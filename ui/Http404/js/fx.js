import { $add, $new, $style } from '../../dom/_.js'
import { polar } from './eye.js'

const PI2 = Math.PI * 2,
  TYPE_SMOKE = 0,
  TYPE_EXPLOSION = 1,
  TYPE_SHOCKWAVE = 3,
  PARTICLE_POOL_LI = [],
  LASER_DEFS =
    '<defs><filter id="http404-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="http404-burn"><stop offset="0%" stop-color="#fff"/><stop offset="35%" stop-color="#ff453a"/><stop offset="100%" stop-color="#ff453a" stop-opacity="0"/></radialGradient></defs><line data-l="lo" stroke="#ff453a" stroke-width="4.5" filter="url(#http404-glow)" style="opacity:0"/><line data-l="ro" stroke="#ff453a" stroke-width="4.5" filter="url(#http404-glow)" style="opacity:0"/><line data-l="li" stroke="#fff" stroke-width="1.5" style="opacity:0"/><line data-l="ri" stroke="#fff" stroke-width="1.5" style="opacity:0"/><circle data-l="burn" fill="url(#http404-burn)" style="opacity:0"/>',
  linePos = (el, x1, y1, x2, y2) => {
    el.setAttribute('x1', String(x1))
    el.setAttribute('y1', String(y1))
    el.setAttribute('x2', String(x2))
    el.setAttribute('y2', String(y2))
  },
  drawCursor = (ctx, x, y, angle) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle)
    ctx.shadowColor = COLOR_RED
    ctx.shadowBlur = 2
    ctx.beginPath()
    ctx.moveTo(0, 0)
    for (const [px, py] of [
      [0, 17],
      [4.5, 13],
      [8.5, 21],
      [11, 20],
      [7, 12],
      [12, 12]
    ]) {
      ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.fillStyle = '#1a1a1a'
    ctx.fill()
    ctx.strokeStyle = COLOR_RED
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.restore()
  }

// Particle pool, laser SVG overlay, and canvas explosion/fire effects
export const COLOR_RED = '#ff453a',
  TYPE_FIRE = 2,
  spawn = (
    type,
    x,
    y,
    vx,
    vy,
    life,
    size,
    color,
    gravity = 0,
    drag = 1,
    max_life = life
  ) =>
    Object.assign(PARTICLE_POOL_LI.pop() || {}, {
      type,
      x,
      y,
      vx,
      vy,
      life,
      max_life,
      size,
      color,
      gravity,
      drag,
      radius: 5,
      speed: 5
    }),
  recycle = (p) => {
    PARTICLE_POOL_LI.push(p)
  },
  explode = (particle_li, x, y, count = 60) => {
    particle_li.push(spawn(TYPE_SHOCKWAVE, x, y, 0, 0, 300, 0, '', 0, 1, 300))
    const smoke_limit = Math.round(count / 4)
    for (let i = 0; i < count; ++i) {
      const is_smoke = i < smoke_limit,
        angle = Math.random() * PI2,
        speed = is_smoke ? 0.5 + Math.random() * 1.5 : 3 + Math.random() * 10,
        [vx, vy] = polar(angle, speed)

      particle_li.push(
        is_smoke
          ? spawn(
              TYPE_SMOKE,
              x,
              y,
              vx,
              vy - 1,
              800 + Math.random() * 600,
              5 + Math.random() * 5,
              'rgba(80, 80, 80, 0.35)',
              -0.04,
              0.94,
              1400
            )
          : spawn(
              TYPE_EXPLOSION,
              x,
              y,
              vx,
              vy - 2,
              500 + Math.random() * 500,
              2 + Math.random() * 4,
              'hsl(' +
                (10 + Math.random() * 35) +
                ', 100%, ' +
                (50 + Math.random() * 30) +
                '%)',
              0.18,
              0.96,
              1000
            )
      )
    }
  },
  flow = (particle_li, dt, step, ctx) => {
    for (let i = particle_li.length - 1; i >= 0; --i) {
      const p = particle_li[i]
      p.life -= dt
      if (p.life <= 0) {
        recycle(p)
        particle_li[i] = particle_li.at(-1)
        particle_li.pop()
        continue
      }
      const ratio = p.life / p.max_life
      if (p.type === TYPE_SHOCKWAVE) {
        p.radius += p.speed * step
        ctx.globalAlpha = ratio
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, PI2)
        ctx.strokeStyle = 'rgba(255, 69, 58, ' + 0.8 * ratio + ')'
        ctx.lineWidth = 2 * ratio + 0.5
        ctx.stroke()
      } else {
        if (p.drag !== 1) {
          const f = 1 - (1 - p.drag) * step
          p.vx *= f
          p.vy *= f
        }
        if (p.gravity) p.vy += p.gravity * step
        p.x += p.vx * step
        p.y += p.vy * step
        ctx.globalAlpha = ratio
        ctx.beginPath()
        ctx.arc(
          p.x,
          p.y,
          p.size * (p.type === TYPE_SMOKE ? 2 - ratio : ratio),
          0,
          PI2
        )
        ctx.fillStyle = p.color
        ctx.fill()
      }
    }
  },
  burnCursor = (burnt, dt, step, canvas_h, particle_li, ctx) => {
    burnt.vy += 0.35 * step
    burnt.x += burnt.vx * step
    burnt.y += burnt.vy * step
    burnt.angle += burnt.va * step
    burnt.life -= dt
    if (burnt.y > canvas_h + 50 || burnt.life <= 0) return null
    if (Math.random() < 0.3 * step) {
      particle_li.push(
        spawn(
          TYPE_FIRE,
          burnt.x,
          burnt.y,
          Math.random() - 0.5,
          -0.5 - Math.random(),
          400 + Math.random() * 400,
          2 + Math.random() * 2,
          'rgba(100, 100, 100, 0.4)'
        )
      )
    }
    drawCursor(ctx, burnt.x, burnt.y, burnt.angle)
    return burnt
  },
  laserMount = (host) => {
    const doc = globalThis.document
    if (!host || typeof doc?.createElementNS !== 'function') return null
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('class', 'Http404Lasers')
    $style(svg, 'display:none')
    svg.innerHTML = LASER_DEFS
    $add(host, svg)
    const q = (k) => svg.querySelector?.('[data-l="' + k + '"]') || null
    return {
      svg,
      lo: q('lo'),
      ro: q('ro'),
      li: q('li'),
      ri: q('ri'),
      burn: q('burn')
    }
  },
  laserDraw = (lay, rect_l, rect_r, mx, my, now) => {
    if (!lay) return
    lay.svg.style.display = ''
    for (const [l_out, l_in, rect] of [
      [lay.lo, lay.li, rect_l],
      [lay.ro, lay.ri, rect_r]
    ]) {
      const x = rect.left + rect.width / 2,
        y = rect.top + rect.height / 2
      if (l_out) {
        linePos(l_out, x, y, mx, my)
        l_out.style.opacity = '0.85'
      }
      if (l_in) {
        linePos(l_in, x, y, mx, my)
        l_in.style.opacity = '1'
      }
    }
    if (lay.burn) {
      lay.burn.setAttribute('cx', String(mx))
      lay.burn.setAttribute('cy', String(my))
      lay.burn.setAttribute('r', String(12 + Math.sin(now / 30) * 3))
      lay.burn.style.opacity = '1'
    }
  },
  laserHide = (lay) => {
    if (!lay) return
    lay.svg.style.display = 'none'
    for (const el of [lay.lo, lay.ro, lay.li, lay.ri, lay.burn]) {
      if (el) el.style.opacity = '0'
    }
  },
  canvasMount = (host) => {
    if (!host) return null
    const canvas = $new('canvas', 'Http404Fx'),
      ctx = canvas?.getContext?.('2d')
    if (!ctx) return null
    $add(host, canvas)
    return [canvas, ctx]
  }
