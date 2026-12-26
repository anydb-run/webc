import { TICK_MS, TICKS } from '../../Captcha3d/js/motion.js'
import { PEN, OTHER } from '../../Captcha3d/js/device.js'
import { BOARD_MS, TRACE_LIMIT } from './contract.js'
import { commandSize, commandRead, commandWrite } from './packet/command.js'
import {
  pauseLimit,
  samplePlan,
  sampleRead,
  sampleWrite
} from './packet/sample.js'

const HEADER = 21,
  BITMAP = 0x20,
  VERSION = 0xc0,
  timeValid = (ticks, ms) =>
    ms >= 0 && ms <= BOARD_MS && ms >= (ticks - 3) * TICK_MS,
  invalid = () => {
    throw new RangeError('Invalid flight record')
  }

export const ID_SIZE = 16,
  MIN_ANSWER_SIZE = HEADER + 1,
  MAX_ANSWER_SIZE =
    HEADER + TICKS + TRACE_LIMIT * 4 + pauseLimit(BOARD_MS, TRACE_LIMIT),
  answerWrite = (id, commands, [kind, elapsed, points]) => {
    const ms = Math.round(elapsed)
    if (
      id.length !== ID_SIZE ||
      !(commands instanceof Uint8Array) ||
      !commands.length ||
      commands.length > TICKS ||
      !Number.isInteger(kind) ||
      kind < OTHER ||
      kind > PEN ||
      !timeValid(commands.length, ms) ||
      points.length > TRACE_LIMIT
    )
      invalid()
    const plan = samplePlan(points, ms)
    if (!plan) invalid()
    const [size, shift] = plan,
      count = commandSize(commands),
      bitmap = count < commands.length,
      bytes = new Uint8Array(HEADER + count + size),
      view = new DataView(bytes.buffer)
    bytes.set(id)
    view.setUint16(16, commands.length | (points.length << 10), true)
    view.setUint16(18, ms, true)
    bytes[20] = VERSION | (bitmap ? BITMAP : 0) | (shift << 2) | kind
    commandWrite(bytes, HEADER, commands, bitmap)
    sampleWrite(view, HEADER + count, points, ms, shift)
    return bytes
  },
  answerRead = (buffer) => {
    if (
      buffer.byteLength < MIN_ANSWER_SIZE ||
      buffer.byteLength > MAX_ANSWER_SIZE
    )
      return
    const view = new DataView(buffer),
      bytes = new Uint8Array(buffer),
      flags = view.getUint16(16, true),
      ticks = flags & 1023,
      elapsed = view.getUint16(18, true),
      tag = bytes[20]
    if (
      !ticks ||
      ticks > TICKS ||
      !timeValid(ticks, elapsed) ||
      (tag & 192) !== VERSION
    )
      return
    const data = commandRead(bytes, HEADER, ticks, tag & BITMAP)
    if (!data) return
    const [commands, pos] = data,
      points = sampleRead(view, pos, flags >> 10, elapsed, (tag >> 2) & 7)
    if (points)
      return [bytes.subarray(0, ID_SIZE), commands, [tag & 3, elapsed, points]]
  }
