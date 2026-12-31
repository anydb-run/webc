import { TURN } from '../../ease/_.js'
import pointOn from '../../dom/point.js'
import {
  $add,
  $attr,
  $div,
  $join,
  $on,
  $rm,
  $root,
  $style,
  $toggle,
  $un
} from '../../dom/_.js'
import {
  LOOK_FOCUS,
  escapeMove,
  eyeDrop,
  eyeReset,
  eyeStateMake,
  eyeStep,
  look,
  polar,
  rollUpdate,
  styleVar,
  track,
  writeEye
} from './eye.js'
import {
  TYPE_FIRE,
  burnCursor,
  canvasMount,
  explode,
  flow,
  laserMount,
  recycle,
  spawn
} from './fx.js'

const C_BURN = 'Http404Burn',
  C_NO_CUR = 'Http404NoCur',
  C_ANGRY = 'angry',
  C_FURIOUS = 'furious',
  ANGRY_MS = 2500,
  LASER_MS = 1500,
  SLEEP_MS = 1500,
  EYE_RESTORE_MS = 2200,
  RESPAWN_MS = 3500

export default (root, ghost_area, ghost, shadow, eye_box, eyes, pupils) => {
  const body_host = $root(),
    view = document.defaultView,
    [laser_layer, laserDraw] = laserMount(body_host, pupils),
    [canvas_el, ctx] = canvasMount(body_host),
    eye_state_li = eyes.map(eyeStateMake),
    particle_li = [],
    target_l_li = [0, 0, 0, 0, 0, 0, 0],
    target_r_li = [0, 0, 0, 0, 0, 0, 0],
    escape_res_li = [0, 0],
    eye_cache = {},
    ghost_cache = {},
    area_cache = {},
    look_state = {
      next_time: 0,
      end_time: 0,
      x: 0,
      y: 0,
      s: 1,
      mode: LOOK_FOCUS,
      start_time: 0,
      r: 0,
      dir: 1,
      speed: 0,
      start_angle: 0
    }

  let active = true,
    raf_id = 0,
    was_shaking = false,
    mouse_x = 0,
    mouse_y = 0,
    last_move = 0,
    s = 1,
    gr_x = 0,
    gr_y = 0,
    escape_x = 0,
    escape_y = 0,
    target_escape_x = 0,
    target_escape_y = 0,
    angry_start_time = 0,
    has_exploded = false,
    shake_intensity = 0,
    last_time = 0,
    look_timer = null,
    base_cx = 0,
    base_cy = 0,
    respawn_timer = null,
    restore_timer = null,
    burnt_cursor = null,
    temp_ghost = null,
    eye_drop = false

  const setAngry = (el, on) => {
      $toggle(el, C_ANGRY, on)
      $toggle(el, C_FURIOUS, on)
    },
    toggleCursor = (cls = '') => {
      for (const el of [body_host, root]) {
        $toggle(el, C_BURN, cls === C_BURN)
        $toggle(el, C_NO_CUR, cls === C_NO_CUR)
      }
    },
    resizeCanvas = () => {
      if (canvas_el) {
        canvas_el.width = view.innerWidth
        canvas_el.height = view.innerHeight
      }
      const { left, top, width, height } = eye_box.getBoundingClientRect()
      base_cx = left + width / 2 - escape_x
      base_cy = top + height / 2 - escape_y
      if (!last_move) {
        mouse_x = base_cx
        mouse_y = base_cy
      }
    },
    wake = () => {
      if (!active || look_timer === null) return
      clearTimeout(look_timer)
      look_timer = null
      last_time = performance.now()
      raf_id = requestAnimationFrame(loop)
    },
    updateMouse = (x, y) => {
      mouse_x = x
      mouse_y = y
      last_move = performance.now()
      wake()
    },
    handleExplosionPhase = (dx, dy) => {
      if (has_exploded) return
      $toggle(ghost, C_FURIOUS, false)
      has_exploded = true
      shake_intensity = 15
      if (!ctx) return
      explode(particle_li, mouse_x, mouse_y, 60)
      toggleCursor(C_NO_CUR)
      const dist = Math.hypot(dx, dy) || 1,
        speed = 18 + Math.random() * 6
      burnt_cursor = {
        x: mouse_x,
        y: mouse_y,
        vx: (dx / dist) * speed,
        vy: (dy / dist) * speed,
        va: (Math.random() - 0.5) * 0.6,
        angle: Math.atan2(dy, dx) - Math.PI / 2,
        life: 2000
      }
    },
    loop = (now) => {
      if (!active) return
      if (!last_time) last_time = now
      const dt = Math.min(33.3, now - last_time),
        step = dt / 16.7,
        lerp_f = Math.min(1, 0.1 * step),
        curr_cx = base_cx + escape_x,
        curr_cy = base_cy + escape_y,
        dx = mouse_x - curr_cx,
        dy = mouse_y - curr_cy
      last_time = now

      let target_s = 1,
        target_rx = 0,
        target_ry = 0,
        is_angry = false,
        is_laser = false

      if (angry_start_time > 0) {
        const elapsed = now - angry_start_time
        if (elapsed < ANGRY_MS) {
          is_angry = true
          if (elapsed < LASER_MS) {
            is_laser = true
            shake_intensity = 1 + (elapsed / LASER_MS) * 3
            escapeMove(
              escape_res_li,
              dx,
              dy,
              step,
              target_escape_x,
              target_escape_y,
              base_cx,
              base_cy
            )
            ;[target_escape_x, target_escape_y] = escape_res_li
          } else {
            handleExplosionPhase(dx, dy)
          }
        } else {
          angry_start_time = target_escape_x = target_escape_y = 0
          setAngry(ghost, false)
          toggleCursor()
        }
      }

      // Batch pupil rect reads before any style writes in this frame to avoid layout thrashing.
      const pupil_rect_li = is_laser
        ? pupils.map((el) => el.getBoundingClientRect())
        : null

      if (shake_intensity > 0.05) {
        const sx = (Math.random() - 0.5) * shake_intensity,
          sy = (Math.random() - 0.5) * shake_intensity
        $style(root, { transform: 'translate(' + sx + 'px, ' + sy + 'px)' })
        shake_intensity *= Math.max(0, 1 - 0.12 * step)
        was_shaking = true
      } else if (was_shaking) {
        $style(root, { transform: '' })
        was_shaking = false
      }

      if (now - last_move > SLEEP_MS && !is_angry) {
        rollUpdate(look_state, now)
        target_s = look_state.s
        look(target_l_li, look_state.x, look_state.y)
        look(target_r_li, look_state.x, look_state.y)
      } else {
        const noise_x = Math.sin(now / 100) * 1.3 + Math.cos(now / 60) * 0.7,
          noise_y = Math.cos(now / 100) * 1.3 + Math.sin(now / 60) * 0.7
        track(target_l_li, dx + 17, dy, noise_x, noise_y)
        track(target_r_li, dx - 17, dy, noise_x, noise_y)
        target_s =
          1 +
          Math.max(
            0,
            0.3 * (1 - ((target_l_li[6] + target_r_li[6]) * 0.5) / 400)
          )
        target_rx = Math.max(-8, Math.min(8, -dy / 25))
        target_ry = Math.max(-10, Math.min(10, dx / 25))
      }

      s += (target_s - s) * lerp_f
      gr_x += (target_rx - gr_x) * lerp_f
      gr_y += (target_ry - gr_y) * lerp_f
      escape_x += (target_escape_x - escape_x) * lerp_f
      escape_y += (target_escape_y - escape_y) * lerp_f

      const [eye_l_st, eye_r_st] = eye_state_li
      let eyes_still = false
      if (eye_drop) {
        for (const state of eye_state_li) {
          eyeDrop(state, step)
          writeEye(state.el, state)
        }
      } else {
        // Both eyes must advance even when the first one is still moving.
        const left = eyeStep(eye_l_st, target_l_li, s, lerp_f),
          right = eyeStep(eye_r_st, target_r_li, s, lerp_f)
        eyes_still = left && right
      }

      styleVar(eye_box, eye_cache, '--bx', (eye_l_st.bx + eye_r_st.bx) * 0.5)
      styleVar(eye_box, eye_cache, '--by', (eye_l_st.by + eye_r_st.by) * 0.5)
      styleVar(ghost, ghost_cache, '--rx', gr_x)
      styleVar(ghost, ghost_cache, '--ry', gr_y)
      styleVar(ghost_area, area_cache, '--ex', escape_x)
      styleVar(ghost_area, area_cache, '--ey', escape_y)

      laserDraw(is_laser, mouse_x, mouse_y, pupil_rect_li)
      if (ctx) {
        ctx.clearRect(0, 0, canvas_el.width, canvas_el.height)
        if (is_laser) {
          const fire_cnt = Math.round(3 * step)
          for (let i = 0; i < fire_cnt; ++i) {
            particle_li.push(
              spawn(
                TYPE_FIRE,
                mouse_x + (Math.random() - 0.5) * 8,
                mouse_y + (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 2,
                -1.5 - Math.random() * 2.5,
                500 + Math.random() * 500,
                3 + Math.random() * 4,
                'hsl(' +
                  (15 + Math.random() * 25) +
                  ', 100%, ' +
                  (50 + Math.random() * 20) +
                  '%)'
              )
            )
          }
        }
        flow(particle_li, dt, step, ctx)
        ctx.globalAlpha = 1
        if (burnt_cursor) {
          burnt_cursor = burnCursor(
            burnt_cursor,
            dt,
            step,
            canvas_el.height,
            particle_li,
            ctx
          )
          if (!burnt_cursor) toggleCursor()
        }
      }

      const is_still =
        eyes_still &&
        Math.abs(target_s - s) < 0.001 &&
        Math.abs(target_rx - gr_x) < 0.001 &&
        Math.abs(target_ry - gr_y) < 0.001 &&
        Math.abs(target_escape_x - escape_x) < 0.001 &&
        Math.abs(target_escape_y - escape_y) < 0.001

      if (!is_angry && particle_li.length === 0 && !burnt_cursor && is_still) {
        const under_delay = now - last_move < SLEEP_MS
        if (under_delay || now > look_state.end_time) {
          look_timer = setTimeout(
            wake,
            under_delay
              ? SLEEP_MS - (now - last_move)
              : Math.max(0, look_state.next_time - now)
          )
          return
        }
      }

      raf_id = requestAnimationFrame(loop)
    },
    explodeGhost = () => {
      angry_start_time = 0
      toggleCursor()
      if (ctx) explode(particle_li, base_cx + escape_x, base_cy + escape_y, 120)
      shake_intensity = 35

      temp_ghost = $div($join('ghost', C_ANGRY, C_FURIOUS))
      $attr(
        temp_ghost,
        'style',
        'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;background-image:none;animation:none'
      )
      $add(temp_ghost, eye_box)
      $add(ghost_area, temp_ghost)
      $style(ghost, { opacity: '0', pointerEvents: 'none' })
      $style(shadow, { opacity: '0' })

      eye_drop = true
      for (const state of eye_state_li) {
        const speed = 6 + Math.random() * 4,
          angle = Math.PI * (0.15 + Math.random() * 0.7),
          [vx, vy] = polar(angle, speed)
        state.vx = vx
        state.vy = -vy
      }
      target_escape_x = target_escape_y = 0

      restore_timer = setTimeout(() => {
        if (!active) return
        setAngry(temp_ghost, false)
        setAngry(ghost, false)
      }, EYE_RESTORE_MS)

      respawn_timer = setTimeout(() => {
        if (!active) return
        eye_drop = false
        for (const st of eye_state_li) {
          eyeReset(st)
          writeEye(st.el, st)
        }
        $rm(temp_ghost)
        temp_ghost = null
        $add(ghost, eye_box)
        $style(ghost, { opacity: '1', pointerEvents: 'auto' })
        $style(shadow, { opacity: '1' })
        shake_intensity = 5
        wake()
      }, RESPAWN_MS)
    },
    onGhostTap = (e) => {
      if (eye_drop) return
      updateMouse(e.clientX, e.clientY)
      if (angry_start_time) return explodeGhost()
      setAngry(ghost, true)
      toggleCursor(C_BURN)
      const angle = Math.random() * TURN,
        dist = 100 + Math.random() * 120
      ;[target_escape_x, target_escape_y] = polar(angle, dist)
      angry_start_time = last_move
      has_exploded = false
    },
    un_li = [
      pointOn(document, (e) => {
        if (!e.isPrimary || e.pointerType === 'touch') return
        if (mouse_x === e.clientX && mouse_y === e.clientY) return
        updateMouse(e.clientX, e.clientY)
      }),
      $on(view, 'resize', resizeCanvas),
      $on(ghost, 'tap', onGhostTap)
    ]

  resizeCanvas()
  const resize_timer = setTimeout(resizeCanvas, 100)
  if (globalThis.requestAnimationFrame) raf_id = requestAnimationFrame(loop)

  return $un(un_li, () => {
    active = false
    toggleCursor()
    if (raf_id) cancelAnimationFrame(raf_id)
    clearTimeout(resize_timer)
    clearTimeout(look_timer)
    clearTimeout(restore_timer)
    clearTimeout(respawn_timer)
    for (const p of particle_li) recycle(p)
    particle_li.length = 0
    $rm(laser_layer)
    if (temp_ghost) {
      $rm(temp_ghost)
      temp_ghost = null
    }
    if (canvas_el) $rm(canvas_el)
  })
}
