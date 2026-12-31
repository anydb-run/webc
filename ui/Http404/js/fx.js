import { TURN } from '../../ease/_.js'
import { $add, $b, $div, $new } from '../../dom/_.js'
import { polar } from './eye.js'

const TYPE_SMOKE = 0,
  TYPE_EXPLOSION = 1,
  TYPE_SHOCKWAVE = 3,
  PARTICLE_POOL_LI = [],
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

const COLOR_RED = '#ff453a'

// Particle pool, beam positioning, and canvas explosion/fire effects
export const TYPE_FIRE = 2,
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
        angle = Math.random() * TURN,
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
        ctx.arc(p.x, p.y, p.radius, 0, TURN)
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
          TURN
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
  laserMount = (host, pupil_li) => {
    const layer = $div('Http404Lasers'),
      tip = $b('Tip'),
      beam_li = pupil_li.map(() => $b('Beam')),
      draw = (active, mx, my, rect_li) => {
        if (layer.hidden === active) layer.hidden = !active
        if (!active) return
        for (let idx = 0; idx < rect_li.length; ++idx) {
          const { left, top, width, height } = rect_li[idx],
            x = left + width / 2,
            y = top + height / 2,
            dx = mx - x,
            dy = my - y,
            { style } = beam_li[idx]
          style.width = Math.hypot(dx, dy) + 'px'
          style.transform =
            'translate(' +
            x +
            'px,' +
            y +
            'px) rotate(' +
            Math.atan2(dy, dx) +
            'rad)'
        }
        tip.style.transform = 'translate(' + mx + 'px,' + my + 'px)'
      }
    layer.hidden = true
    $add(layer, ...beam_li, tip)
    $add(host, layer)
    return [layer, draw]
  },
  canvasMount = (host) => {
    const canvas = $new('canvas', 'Http404Fx'),
      ctx = canvas.getContext('2d')
    if (!ctx) return []
    $add(host, canvas)
    return [canvas, ctx]
  }
