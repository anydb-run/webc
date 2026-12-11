import './_.styl'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $b,
  $div,
  $hub,
  $new,
  $on,
  $rm,
  $root,
  $style,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import { $i18n } from '@webc.site/i18n'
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
  styles,
  track,
  writeEye
} from './js/eye.js'
import {
  TYPE_FIRE,
  burnCursor,
  canvasMount,
  explode,
  flow,
  laserDraw,
  laserHide,
  laserMount,
  recycle,
  spawn
} from './js/fx.js'

const C_ROOT = 'Http404',
  C_HOME = 'Btn Main',
  C_BURN = 'Http404Burn',
  C_NO_CUR = 'Http404NoCur',
  C_ANGRY = 'angry',
  C_FURIOUS = 'furious',
  ANGRY_MS = 2500,
  LASER_MS = 1500,
  SLEEP_MS = 1500,
  EYE_RESTORE_MS = 2200,
  RESPAWN_MS = 3500,
  PI2 = Math.PI * 2,
  buildEye = (eye_el) => {
    const [wrap, ball, pupil, glare, sparkle] = [
      'wrap',
      'ball',
      'pupil',
      'glare',
      'sparkle'
    ].map((cls) => $b(cls))
    $add(pupil, glare, sparkle)
    $add(ball, pupil)
    $add(wrap, ball)
    $add(eye_el, wrap)
    return pupil
  }

// Mount interactive liquid-glass 404 ghost scene and return [setHref, unmount]
export default (dom, { home_href = '/', onHome = null } = {}) => {
  const doc = globalThis.document,
    win = globalThis.window,
    body_host = $root() || dom,
    root = $div(C_ROOT),
    btn = $a(C_HOME),
    h1 = $new('h1'),
    ghost_area = $div('ghost-area'),
    ghost = $div('ghost'),
    eye_box = $div('eyes'),
    eye_l = $b('eye'),
    eye_r = $b('eye'),
    shadow = $div('shadow'),
    pupil_l = buildEye(eye_l),
    pupil_r = buildEye(eye_r),
    reduced_motion = Boolean(
      win?.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    )

  let cur_href = home_href
  $attr(btn, 'href', cur_href)
  $add(eye_box, eye_l, eye_r)
  $add(ghost, eye_box)
  $add(ghost_area, ghost, shadow)
  $add(root, btn, h1, ghost_area)
  $add(dom, root)

  const laser_lay = reduced_motion ? null : laserMount(body_host),
    canvas_pair = reduced_motion ? null : canvasMount(body_host),
    [canvas_el, ctx] = canvas_pair || [null, null],
    eye_state_li = [eyeStateMake(eye_l), eyeStateMake(eye_r)],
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
    is_sleeping = false,
    base_cx = 0,
    base_cy = 0,
    click_count = 0,
    is_dead = false,
    respawn_timer = null,
    restore_timer = null,
    temp_ghost = null,
    burnt_cursor = null,
    eye_drop = false

  const perfNow = () => globalThis.performance?.now?.() ?? Date.now(),
    toggleCursor = (cls = '') => {
      for (const el of [body_host, root]) {
        if (!el) continue
        $toggle(el, C_BURN, cls === C_BURN)
        $toggle(el, C_NO_CUR, cls === C_NO_CUR)
      }
    },
    resizeCanvas = () => {
      const w = win?.innerWidth || 0,
        h = win?.innerHeight || 0
      if (canvas_el) {
        canvas_el.width = w
        canvas_el.height = h
      }
      if (laser_lay) {
        laser_lay.svg.setAttribute('width', String(w))
        laser_lay.svg.setAttribute('height', String(h))
      }
      const rect = eye_box.getBoundingClientRect?.()
      if (rect) {
        base_cx = rect.left + rect.width / 2 - escape_x
        base_cy = rect.top + rect.height / 2 - escape_y
        if (last_move === 0) {
          mouse_x = base_cx
          mouse_y = base_cy
        }
      }
    },
    wake = () => {
      if (
        !active ||
        reduced_motion ||
        typeof globalThis.requestAnimationFrame !== 'function'
      ) {
        return
      }
      if (look_timer) {
        clearTimeout(look_timer)
        look_timer = null
      }
      if (is_sleeping) {
        is_sleeping = false
        last_time = perfNow()
        raf_id = globalThis.requestAnimationFrame(loop)
      }
    },
    updateMouse = (x, y) => {
      mouse_x = x
      mouse_y = y
      last_move = perfNow()
      wake()
    },
    handleExplosionPhase = (now, dx, dy) => {
      $toggle(ghost, C_FURIOUS, false)
      if (!has_exploded) {
        has_exploded = true
        explode(particle_li, mouse_x, mouse_y, 60)
        shake_intensity = 15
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
      }
      void now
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
            handleExplosionPhase(now, dx, dy)
          }
        } else {
          angry_start_time = target_escape_x = target_escape_y = 0
          $toggle(ghost, C_ANGRY, false)
          $toggle(ghost, C_FURIOUS, false)
          toggleCursor()
          eye_drop = false
          click_count = 0
        }
      }

      if (shake_intensity > 0.05) {
        const sx = (Math.random() - 0.5) * shake_intensity,
          sy = (Math.random() - 0.5) * shake_intensity
        $style(root, { transform: 'translate(' + sx + 'px, ' + sy + 'px)' })
        shake_intensity *= Math.max(0, 1 - 0.12 * step)
      } else {
        $style(root, { transform: '' })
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

      let eyes_still = false
      if (eye_drop) {
        for (const state of eye_state_li) {
          eyeDrop(state, step)
          writeEye(state.el, state)
        }
      } else {
        eyes_still = eye_state_li
          .map((state, i) =>
            eyeStep(state, i ? target_r_li : target_l_li, s, lerp_f)
          )
          .every(Boolean)
      }

      const [eye_l_st, eye_r_st] = eye_state_li
      styles(
        eye_box,
        [
          ['--bx', (eye_l_st.bx + eye_r_st.bx) * 0.5],
          ['--by', (eye_l_st.by + eye_r_st.by) * 0.5]
        ],
        eye_cache
      )
      styles(
        ghost,
        [
          ['--rx', gr_x],
          ['--ry', gr_y]
        ],
        ghost_cache
      )
      styles(
        ghost_area,
        [
          ['--ex', escape_x],
          ['--ey', escape_y]
        ],
        area_cache
      )

      if (is_laser && laser_lay && pupil_l && pupil_r) {
        laserDraw(
          laser_lay,
          pupil_l.getBoundingClientRect(),
          pupil_r.getBoundingClientRect(),
          mouse_x,
          mouse_y,
          now
        )
      } else {
        laserHide(laser_lay)
      }

      if (ctx && canvas_el) {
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
        !eye_drop &&
        eyes_still &&
        Math.abs(target_s - s) < 0.001 &&
        Math.abs(target_rx - gr_x) < 0.001 &&
        Math.abs(target_ry - gr_y) < 0.001 &&
        Math.abs(target_escape_x - escape_x) < 0.001 &&
        Math.abs(target_escape_y - escape_y) < 0.001

      if (!is_angry && particle_li.length === 0 && !burnt_cursor && is_still) {
        const under_delay = now - last_move < SLEEP_MS
        if (under_delay || now > look_state.end_time) {
          is_sleeping = true
          clearTimeout(look_timer)
          look_timer = setTimeout(
            wake,
            under_delay
              ? SLEEP_MS - (now - last_move)
              : Math.max(0, look_state.next_time - now)
          )
          return
        }
      }

      raf_id = globalThis.requestAnimationFrame(loop)
    },
    explodeGhost = () => {
      click_count = 0
      is_dead = true
      angry_start_time = 0
      toggleCursor()
      explode(particle_li, base_cx + escape_x, base_cy + escape_y, 120)
      shake_intensity = 35

      temp_ghost = $div('ghost ' + C_ANGRY + ' ' + C_FURIOUS)
      $style(
        temp_ghost,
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
        $toggle(temp_ghost, C_ANGRY, false)
        $toggle(temp_ghost, C_FURIOUS, false)
        $toggle(ghost, C_ANGRY, false)
        $toggle(ghost, C_FURIOUS, false)
      }, EYE_RESTORE_MS)

      respawn_timer = setTimeout(() => {
        if (!active) return
        is_dead = false
        eye_drop = false
        click_count = 0
        for (const st of eye_state_li) {
          eyeReset(st)
          writeEye(st.el, st)
        }
        $rm(ghost_area, temp_ghost)
        temp_ghost = null
        $add(ghost, eye_box)
        $style(ghost, { opacity: '1', pointerEvents: 'auto' })
        $style(shadow, { opacity: '1' })
        shake_intensity = 5
        wake()
      }, RESPAWN_MS)
    },
    onGhostTap = (e) => {
      if (is_dead) return
      if (e?.clientX !== undefined) updateMouse(e.clientX, e.clientY)
      else wake()
      ++click_count
      if (click_count < 2) {
        eye_drop = false
        $toggle(ghost, C_ANGRY, false)
        $toggle(ghost, C_FURIOUS, false)
        void ghost.offsetWidth
        $toggle(ghost, C_ANGRY, true)
        $toggle(ghost, C_FURIOUS, true)
        toggleCursor(C_BURN)
        const angle = Math.random() * PI2,
          dist = 100 + Math.random() * 120
        ;[target_escape_x, target_escape_y] = polar(angle, dist)
        angry_start_time = perfNow()
        has_exploded = false
        wake()
      } else {
        explodeGhost()
      }
    },
    setHref = (next_href = '/') => {
      cur_href = next_href
      $attr(btn, 'href', cur_href)
    },
    un_li = [
      $i18n((msg, home) => {
        $txt(h1, msg)
        $txt(btn, home)
      }),
      $hub(doc, 'mousemove', (e) => {
        if (mouse_x === e.clientX && mouse_y === e.clientY) return
        updateMouse(e.clientX, e.clientY)
      }),
      $on(win, 'resize', resizeCanvas),
      $on(ghost, 'tap', onGhostTap)
    ]

  if (onHome) {
    un_li.push(
      $on(btn, 'tap', (e) => {
        e?.preventDefault?.()
        onHome(cur_href, e)
      })
    )
  }

  resizeCanvas()
  const resize_timer = setTimeout(resizeCanvas, 100)
  if (
    !reduced_motion &&
    typeof globalThis.requestAnimationFrame === 'function'
  ) {
    raf_id = globalThis.requestAnimationFrame(loop)
  }

  return [
    setHref,
    $un(un_li, () => {
      active = false
      toggleCursor()
      if (raf_id) globalThis.cancelAnimationFrame?.(raf_id)
      clearTimeout(resize_timer)
      clearTimeout(look_timer)
      clearTimeout(restore_timer)
      clearTimeout(respawn_timer)
      for (const p of particle_li) recycle(p)
      particle_li.length = 0
      if (laser_lay) $rm(body_host, laser_lay.svg)
      if (canvas_el) $rm(body_host, canvas_el)
      if (temp_ghost) $rm(ghost_area, temp_ghost)
      $rm(dom, root)
    })
  ]
}
