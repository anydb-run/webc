import {
  BOARD_MS,
  MIN_ELAPSED_MS,
  TRACE_LIMIT,
  HEADER,
  COUNT_AT,
  ELAPSED_AT,
  TAG_AT,
  TICK_MS,
  BITMAP,
  VERSION,
  VERSION_MASK,
  PEN,
  OTHER,
  ID_SIZE,
  MIN_ANSWER_SIZE,
  MAX_ANSWER_SIZE
} from '../../Captcha3d/js/rules.js'
import { commandSize, commandRead, commandWrite } from './packet/command.js'
import { samplePlan, sampleRead, sampleWrite } from './packet/sample.js'

const ticksAt = (ms) => 1 + Math.floor(ms / TICK_MS),
  invalid = () => {
    throw new RangeError('Invalid flight record')
  }

export const answerWrite = (id, commands, [kind, elapsed, points]) => {
    const ms = Math.floor(elapsed)
    if (
      !(id instanceof Uint8Array) ||
      id.length !== ID_SIZE ||
      !(commands instanceof Uint8Array) ||
      ms < MIN_ELAPSED_MS ||
      ms >= BOARD_MS ||
      !Number.isInteger(kind) ||
      kind < OTHER ||
      kind > PEN ||
      commands.length !== ticksAt(ms) ||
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
    bytes[COUNT_AT] = points.length | (kind << 6)
    view.setUint16(ELAPSED_AT, ms, true)
    bytes[TAG_AT] = VERSION | (bitmap ? BITMAP : 0) | shift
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
      meta = bytes[COUNT_AT],
      count = meta & TRACE_LIMIT,
      elapsed = view.getUint16(ELAPSED_AT, true),
      tag = bytes[TAG_AT],
      ticks = ticksAt(elapsed)
    if (
      elapsed < MIN_ELAPSED_MS ||
      elapsed >= BOARD_MS ||
      (tag & VERSION_MASK) !== VERSION
    )
      return
    const data = commandRead(bytes, HEADER, ticks, tag & BITMAP)
    if (!data) return
    const [commands, pos] = data,
      points = sampleRead(view, pos, count, elapsed, tag & 7)
    if (points)
      return [
        bytes.subarray(0, ID_SIZE),
        commands,
        [meta >> 6, elapsed, points]
      ]
  }
