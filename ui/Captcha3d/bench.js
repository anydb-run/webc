import motion, { TICK_MS, TRIGGER, WIDTH, HEIGHT } from './js/motion.js'
import { FIELD_SIZE, anglesRead, pointsRead } from './js/field.js'
import render, { poseMake, poseWrite } from './js/render.js'

const SEED = 33,
  FIRE = 36,
  advance = (pose, game, tick) => {
    if (tick < game.tick) return false
    while (game.tick <= tick) game.step(64 | (game.tick >= FIRE ? TRIGGER : 0))
    poseWrite(pose, game, SEED)
    return true
  }

export default {
  name: 'Captcha3d',
  cssSize: 320,
  cssHeight: (320 * HEIGHT) / WIDTH,
  shader: './js/shader.wgsl.js',
  async fixture() {
    const url = new URL(
        '../../public/captcha/captcha_verify_bg.wasm',
        import.meta.url
      ),
      {
        instance: { exports: wasm }
      } = await WebAssembly.instantiate(
        await Bun.file(url).arrayBuffer(),
        {},
        { builtins: ['js-string'], importedStringConstants: "'" }
      )
    wasm.__start()
    const ticket = wasm.issue(21n, 3n, 51n, BigInt(SEED)),
      ptr = wasm.take_field(ticket)
    return new Uint8Array(wasm.memory.buffer, ptr, FIELD_SIZE)
  },
  poseMake(field) {
    const pose = poseMake()
    pose.angles = anglesRead(field)
    pose.points = pointsRead(field)
    return pose
  },
  render,
  phases: [
    { name: 'launch', t: 0 },
    { name: 'flight', t: 1.3 },
    { name: 'hit', t: 2.1 },
    { name: 'warp', t: 2.55 }
  ],
  apply: (pose, { t }) =>
    advance(pose, motion(SEED), Math.round((t * 1000) / TICK_MS)),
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
        if (elapsed >= 4600) {
          reset()
          return true
        }
        return advance(pose, game, Math.floor(elapsed / TICK_MS))
      },
      stop: () => wrap.removeEventListener('click', reset)
    }
  }
}
