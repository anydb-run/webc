import motion, { CHANGE } from './js/motion.js'
import {
  TRIGGER,
  HP,
  ROUND_COUNT,
  ROUND_GAP,
  BOARD_MS,
  FIELD_SIZE,
  TICK_MS,
  WIDTH,
  HEIGHT
} from './js/rule.js'
import { verticesRead } from './js/field.js'
import render from './js/render.js'
import { poseMake, poseWrite } from './js/pose.js'

const CSS_SIZE = 320,
  GAME_HEIGHT = (CSS_SIZE * HEIGHT) / WIDTH,
  SEED = 33n,
  FIRE = 28,
  GAP = 5,
  BREAK = FIRE + (HP - 1) * GAP,
  CYCLE = BREAK + ROUND_GAP,
  seconds = (tick) => (tick * TICK_MS) / 1000,
  wipe = (round) => seconds(round * CYCLE - CHANGE * 0.275),
  advance = (pose, game, time) => {
    const tick = Math.floor(time)
    while (game.tick <= tick) {
      // A single sweep settles on lane 3 before firing.
      const age = game.tick - game.ready,
        u = Math.min(1, Math.max(0, age / FIRE)),
        aim = 75 + Math.round(32 * Math.sin(2 * Math.PI * u) ** 3),
        fire =
          game.round < ROUND_COUNT - 1 &&
          age >= FIRE &&
          age <= BREAK &&
          (age - FIRE) % GAP === 0
      game.step(aim | (fire ? TRIGGER : 0))
    }
    poseWrite(pose, game, time - tick)
    return true
  }

export default {
  name: 'Captcha3d',
  cssSize: CSS_SIZE,
  cssHeight: GAME_HEIGHT + 60,
  shader: './js/shader.wgsl.js',
  async fixture() {
    const url = new URL(
        '../../backend/Captcha/runtime/captcha.wasm',
        import.meta.url
      ),
      {
        instance: { exports: wasm }
      } = await WebAssembly.instantiate(await Bun.file(url).arrayBuffer())
    wasm.__start()
    const ticket = wasm.issue(6885n, 3n, 51n, SEED),
      ptr = wasm.take_field(ticket)
    return new Uint8Array(wasm.memory.buffer, ptr, FIELD_SIZE)
  },
  poseMake(field) {
    const pose = poseMake()
    pose.timer.set([116, 19.65])
    pose.vertices = verticesRead(field)
    return pose
  },
  async render(device, canvas, pose) {
    const hint = document.createElement('canvas')
    canvas.style.top = '60px'
    canvas.style.height = GAME_HEIGHT + 'px'
    hint.style.cssText =
      'top:0;left:0;width:50px;height:50px;background:#fffaf4;border:1px solid #fed7aa;border-radius:14px'
    canvas.parentElement.append(hint)
    try {
      const [draw, stop] = await render(device, canvas, pose, hint)
      return [
        draw,
        () => {
          stop()
          hint.remove()
        }
      ]
    } catch (error) {
      hint.remove()
      throw error
    }
  },
  phases: [
    { name: 'launch', t: 0 },
    { name: 'aim', t: 1.34 },
    { name: 'flight', t: 1.45 },
    { name: 'hit', t: 1.485 },
    { name: 'fill', t: seconds(FIRE + GAP + 2.5) },
    { name: 'burst', t: seconds(BREAK + CHANGE / 2) },
    { name: 'transition', t: seconds(BREAK + CHANGE - 0.5) },
    { name: 'reel', t: seconds(CYCLE - CHANGE * 0.52) },
    { name: 'wipe', t: wipe(1) },
    { name: 'next', t: seconds(CYCLE + 3) },
    { name: 'reverse', t: wipe(2) },
    { name: 'covered', t: seconds(3 * CYCLE + FIRE + 1) },
    { name: 'last', t: seconds((ROUND_COUNT - 1) * CYCLE + FIRE) }
  ],
  apply: (pose, { t }) => advance(pose, motion(SEED), (t * 1000) / TICK_MS),
  play: (wrap, pose) => {
    let game, elapsed
    const reset = () => {
      game = motion(SEED)
      elapsed = 0
      advance(pose, game, 0)
    }
    reset()
    wrap.addEventListener('click', reset)
    return {
      step(dt) {
        elapsed += dt * 1000
        if (elapsed >= BOARD_MS) {
          elapsed %= BOARD_MS
          game = motion(SEED)
        }
        return advance(pose, game, elapsed / TICK_MS)
      },
      stop: () => wrap.removeEventListener('click', reset)
    }
  }
}
