import { SH_CIRCLE, SH_CYL, SH_DIAM, SH_STADIUM } from './const.js'

export const fmt = (v) => String(Math.round(v * 10) / 10),
  point = (x, y) => fmt(x) + ',' + fmt(y),
  // Project the port onto the actual outline, including off-centre arrows.
  port = (node, horiz, sign, frac) => {
    const { x, y, w, h, shape, ry } = node,
      half = (horiz ? h : w) / 2,
      offset = half * frac
    let reach = (horiz ? w : h) / 2
    if (shape === SH_DIAM) reach *= 1 - Math.abs(frac)
    else if (shape === SH_CIRCLE || (shape === SH_CYL && !horiz)) {
      reach -=
        (shape === SH_CIRCLE ? reach : ry) * (1 - Math.sqrt(1 - frac * frac))
    } else if (shape === SH_STADIUM) {
      const r = Math.min(w, h) / 2,
        delta = Math.max(0, Math.abs(offset) - half + r)
      reach -= r - Math.sqrt(Math.max(0, r * r - delta * delta))
    }
    return horiz
      ? [x + w / 2 + sign * reach, y + h / 2 + offset]
      : [x + w / 2 + offset, y + h / 2 + sign * reach]
  },
  // Keep curve handles on the flow axis to prevent folds on wide fans.
  curve = (x0, y0, x1, y1, meta, sample) => {
    const { horiz, enter, exit } = meta,
      sx = horiz ? enter : x0,
      sy = horiz ? y0 : enter,
      ex = horiz ? exit : x1,
      ey = horiz ? y1 : exit,
      dx = ex - sx,
      dy = ey - sy,
      cx = horiz ? dx * 0.5 : 0,
      cy = horiz ? 0 : dy * 0.5
    if (sample) {
      const sample_li = [
        [x0, y0],
        [sx, sy]
      ]
      for (let i = 1; i < 16; ++i) {
        const t = i / 16,
          u = 1 - t,
          k = t * t * (3 - 2 * t),
          b = 3 * u * t * (u - t)
        sample_li.push([sx + dx * k + cx * b, sy + dy * k + cy * b])
      }
      sample_li.push([ex, ey], [x1, y1])
      meta.sample_li = sample_li
    }
    return (
      'M' +
      point(x0, y0) +
      'L' +
      point(sx, sy) +
      'C' +
      point(sx + cx, sy + cy) +
      ' ' +
      point(ex - cx, ey - cy) +
      ' ' +
      point(ex, ey) +
      'L' +
      point(x1, y1)
    )
  },
  // Round the corners of a bypass without overshooting short legs.
  bypass = (sx, sy, ex, ey, meta, sample) => {
    const { horiz, track, enter, exit } = meta,
      start = horiz ? sy : sx,
      end = horiz ? ey : ex,
      xy = (a, b) => (horiz ? [a, b] : [b, a]),
      turn_li = [
        [sx, sy],
        xy(enter, start),
        xy(enter, track),
        xy(exit, track),
        xy(exit, end),
        [ex, ey]
      ],
      sample_li = sample ? [[sx, sy]] : null
    let d = 'M' + point(sx, sy)
    for (let i = 1; i < turn_li.length - 1; ++i) {
      const [x, y] = turn_li[i],
        [ax, ay] = turn_li[i - 1],
        [bx, by] = turn_li[i + 1],
        r = Math.min(
          12,
          Math.hypot(ax - x, ay - y) / 2,
          Math.hypot(bx - x, by - y) / 2
        ),
        p = [x + Math.sign(ax - x) * r, y + Math.sign(ay - y) * r],
        q = [x + Math.sign(bx - x) * r, y + Math.sign(by - y) * r]
      d += 'L' + point(...p) + 'Q' + point(x, y) + ' ' + point(...q)
      sample_li?.push(
        p,
        [(p[0] + 2 * x + q[0]) / 4, (p[1] + 2 * y + q[1]) / 4],
        q
      )
    }
    sample_li?.push([ex, ey])
    meta.sample_li = sample_li
    return d + 'L' + point(ex, ey)
  }
