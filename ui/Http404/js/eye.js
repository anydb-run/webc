const PI2 = Math.PI * 2,
  MAX_DROP_Y = 100,
  EYE_KEY_LI = ['bx', 'by', 'px', 'py', 'gx', 'gy'],
  VAR_LI = ['--bx', '--by', '--px', '--py', '--gx', '--gy']

// Eye tracking, random gaze, gravity drop, and evasion physics for Http404 ghost
export const LOOK_FOCUS = 0,
  LOOK_ROLL = 1,
  polar = (angle, dist) => [Math.cos(angle) * dist, Math.sin(angle) * dist],
  styles = (el, pair_li, cache) => {
    const { style } = el
    if (!style?.setProperty) return
    for (const [name, val] of pair_li) {
      const rounded = Math.round(val * 100) / 100
      if (cache[name] !== rounded) {
        cache[name] = rounded
        style.setProperty(name, String(rounded))
      }
    }
  },
  writeEye = (el, state, s = 1) => {
    styles(
      el,
      [
        ['--bx', state.bx],
        ['--by', state.by],
        ['--px', state.px],
        ['--py', state.py],
        ['--s', s],
        ['--gx', state.gx],
        ['--gy', state.gy]
      ],
      state.cache
    )
  },
  track = (out_li, m_x, m_y, noise_x, noise_y) => {
    const dist = Math.hypot(m_x, m_y),
      f_8 = 8 / (dist + 8),
      f_5 = 5 / (dist + 5),
      f_4 = 4 / (dist + 4)
    out_li.splice(
      0,
      7,
      m_x * f_8 + noise_x,
      m_y * f_8 + noise_y,
      m_x * f_5 + noise_x * 0.6,
      m_y * f_5 + noise_y * 0.6,
      m_x * f_4,
      m_y * f_4,
      dist
    )
  },
  look = (out_li, lx, ly) => {
    out_li.splice(0, 7, lx, ly, lx * 0.625, ly * 0.625, lx * 0.5, ly * 0.5, 0)
  },
  eyeStep = (state, target_li, s, lerp_f) => {
    let dist_sq = 0
    for (let i = 0; i < 6; ++i) {
      const key = EYE_KEY_LI[i],
        diff = (target_li[i] - state[key]) * lerp_f
      state[key] += diff
      dist_sq += diff * diff
    }
    writeEye(state.el, state, s)
    return dist_sq < 1e-6
  },
  eyeDrop = (state, step) => {
    state.vy += 0.4 * step
    state.by += state.vy * step
    state.bx += state.vx * step
    if (state.by > MAX_DROP_Y) {
      state.by = MAX_DROP_Y
      state.vy = -state.vy * 0.7
      state.bx += state.vx * 0.5 * step
      state.vx *= 0.85
    }
  },
  eyeReset = (state) => {
    for (const k of EYE_KEY_LI) state[k] = 0
    state.vx = state.vy = 0
    for (const k of VAR_LI) delete state.cache[k]
  },
  escapeMove = (res_li, dx, dy, step, tx, ty, cx, cy) => {
    const d = Math.hypot(dx, dy) || 1
    let nx = tx - (dx / d) * 3.5 * step,
      ny = ty - (dy / d) * 3.5 * step
    if (d < 220) {
      const factor = ((220 - d) / (220 * d)) * 10 * step
      nx -= dx * factor
      ny -= dy * factor
    }
    const mx = 80,
      my = 100,
      w = globalThis.window?.innerWidth || 800,
      h = globalThis.window?.innerHeight || 600,
      ax = cx + nx,
      ay = cy + ny
    if (ax < mx) nx += (mx - ax) * 0.25 * step
    else if (ax > w - mx) nx -= (ax - (w - mx)) * 0.25 * step
    if (ay < my) ny += (my - ay) * 0.25 * step
    else if (ay > h - my) ny -= (ay - (h - my)) * 0.25 * step
    res_li[0] = Math.max(60, Math.min(w - 60, cx + nx)) - cx
    res_li[1] = Math.max(85, Math.min(h - 85, cy + ny)) - cy
  },
  rollUpdate = (state, now) => {
    if (now > state.next_time && now > state.end_time) {
      state.mode = Math.random() > 0.5 ? LOOK_ROLL : LOOK_FOCUS
      state.s = 1 + Math.random() * 0.16
      state.end_time = now + 600 + Math.random() * 800
      state.next_time = state.end_time + 1500 + Math.random() * 2500

      if (state.mode === LOOK_ROLL) {
        state.start_time = now
        state.r = 2.5 + Math.random() * 3.5
        state.dir = Math.random() > 0.5 ? 1 : -1
        state.start_angle = Math.random() * PI2
        state.speed = (PI2 * (1 + Math.random() * 0.5)) / (state.end_time - now)
      } else {
        const angle = Math.random() * PI2,
          dist = 4 + Math.random() * 6.5
        ;[state.x, state.y] = polar(angle, dist)
      }
    } else if (now > state.end_time) {
      state.x = state.y = 0
      state.s = 1
    } else if (state.mode === LOOK_ROLL) {
      const elapsed = now - state.start_time,
        curr_angle = state.start_angle + state.dir * elapsed * state.speed
      ;[state.x, state.y] = polar(curr_angle, state.r)
    }
  },
  eyeStateMake = (el) => ({
    bx: 0,
    by: 0,
    px: 0,
    py: 0,
    gx: 0,
    gy: 0,
    vx: 0,
    vy: 0,
    el,
    cache: {}
  })
