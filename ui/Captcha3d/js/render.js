import { bufferMake, canvasSize, contextInit, DEPTH } from '../../wgpu/gpu.js'
import { quadPipeline } from '../../wgpu/pipeline.js'
import scopeMake from '../../wgpu/scope.js'
import targetMake from '../../wgpu/target.js'
import { POINTS } from './field.js'
import { COUNT, TICK_MS, rays } from './motion.js'
import { orbitWrite, WARP } from './orbit.js'
import code from './shader.wgsl.js'

// Pack the shell rotation and trail velocity together. Trig runs once per ball.
const shipWrite = (pose, k, ship, start, game, t, phase) => {
  const turn = t * (1.18 + 0.12 * Math.sin(start)),
    yaw = turn - 0.3 * (Math.sin(2 * (start + turn)) - Math.sin(2 * start)),
    pitch = 0.24 * Math.sin(t * 1.25 - start) - 0.13,
    shell = start + t * 0.95
  pose[k] = ship.x
  pose[k + 1] = ship.y
  pose[k + 2] = Math.max(
    0,
    1 - (game.tick - ship.flash) / 4,
    game.beam === ship ? 0.5 + 0.4 * game.progress : 0
  )
  pose[k + 3] = Number(ship.hp > 0)
  pose[k + 4] = pose[k + 5] = 0
  if (game.turn) orbitWrite(pose, k, ship, game.turn, phase)
  pose[k + 6] = Math.cos(shell)
  pose[k + 7] = Math.sin(shell)
  pose[k + 8] = Math.cos(yaw)
  pose[k + 9] = Math.sin(yaw)
  pose[k + 10] = Math.cos(pitch)
  pose[k + 11] = Math.sin(pitch)
}

export const poseMake = () => ({
    uniform: new Float32Array(12 + 12 * COUNT),
    angles: new Float32Array(COUNT),
    points: null
  }),
  poseWrite = ({ uniform: pose, angles }, game, seed, fraction = 0) => {
    const { tick, fleet, commands } = game,
      t = ((tick - 1 + fraction) * TICK_MS) / 1000,
      { x, y, angle } = rays[commands[tick - 1] & 127],
      pan = (x - 625) / 235,
      phase = game.phase + fraction / WARP
    pose[0] = Number(game.firing)
    pose[1] = seed
    pose[2] = t
    pose[3] = pan
    pose[4] = x
    pose[5] = y
    pose[6] = Math.cos(angle)
    pose[7] = Math.sin(angle)
    pose[8] = -190 + 240 * Math.sin(t * 0.54 + seed) + 135 * pan
    pose[9] = -220 + 130 * Math.cos(t * 0.62)
    pose[10] = 350
    pose[11] = game.reach / pose[6]
    for (let i = 0; i < COUNT; ++i)
      shipWrite(pose, 12 + i * 12, fleet[i], angles[i], game, t, phase)
  }

export default async (device, canvas, pose) => {
  const [context, format, unconfigure] = contextInit(device, canvas),
    [begin, drop] = targetMake(device, context, format, 1),
    [own, , stop, guard] = scopeMake(),
    { queue } = device,
    submit_li = [null]
  own(unconfigure)
  own(drop)
  return guard(async () => {
    let uploaded
    const buffer = own(
        bufferMake(device, pose.uniform, GPUBufferUsage.UNIFORM)
      ),
      dots = own(
        device.createBuffer({
          size: POINTS * 4,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      ),
      module = device.createShaderModule({ code }),
      scene = { binding: 0, resource: { buffer } },
      [bind, particles] = await Promise.all([
        quadPipeline(
          device,
          format,
          module,
          [scene],
          undefined,
          'vertex',
          'fragment',
          { format: DEPTH, depthWriteEnabled: false, depthCompare: 'always' }
        ),
        quadPipeline(
          device,
          format,
          module,
          [scene, { binding: 1, resource: { buffer: dots } }],
          undefined,
          'cloudVertex',
          'cloudFragment',
          { format: DEPTH, depthWriteEnabled: true, depthCompare: 'less' }
        )
      ]),
      draw = (force, rect) => {
        if (force || rect) {
          const { width, height } = rect ?? canvas.getBoundingClientRect()
          if (!width || !height) return false
          canvasSize(
            canvas,
            device,
            width,
            height,
            Math.min(1.5, window.devicePixelRatio)
          )
        }
        if (pose.points && pose.points !== uploaded) {
          queue.writeBuffer(dots, 0, pose.points)
          uploaded = pose.points
        }
        queue.writeBuffer(buffer, 0, pose.uniform)
        const encoder = device.createCommandEncoder(),
          pass = begin(encoder)
        bind(pass)
        pass.draw(4)
        particles(pass)
        pass.draw(4, POINTS)
        pass.end()
        submit_li[0] = encoder.finish()
        queue.submit(submit_li)
      }
    return [draw, stop, drop]
  })
}
