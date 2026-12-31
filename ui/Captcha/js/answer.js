import {
  BOARD_MS,
  MIN_ELAPSED_MS,
  TRACE_LIMIT,
  HEADER,
  ELAPSED_AT,
  TAG_AT,
  TICK_MS,
  BITMAP,
  VERSION,
  PEN,
  OTHER,
  ID_SIZE
} from '../../Captcha3d/js/rule.js'
import { commandSize, commandWrite } from './packet/command.js'
import { samplePlan, sampleWrite } from './packet/sample.js'

const invalid = () => {
  throw new RangeError('Invalid flight record')
}

export default (id, command_li, [kind, elapsed, point_li]) => {
  const ms = Math.floor(elapsed)
  if (
    !(id instanceof Uint8Array) ||
    id.length !== ID_SIZE ||
    !(command_li instanceof Uint8Array) ||
    ms < MIN_ELAPSED_MS ||
    ms >= BOARD_MS ||
    !Number.isInteger(kind) ||
    kind < OTHER ||
    kind > PEN ||
    command_li.length !== 1 + Math.floor(ms / TICK_MS) ||
    point_li.length > TRACE_LIMIT
  )
    invalid()
  const plan = samplePlan(point_li, ms)
  if (!plan) invalid()
  const [size, shift] = plan,
    count = commandSize(command_li),
    bitmap = count < command_li.length,
    bytes = new Uint8Array(HEADER + count + size),
    view = new DataView(bytes.buffer)
  bytes.set(id)
  bytes[ID_SIZE] = point_li.length | (kind << 6)
  view.setUint16(ELAPSED_AT, ms, true)
  bytes[TAG_AT] = VERSION | (bitmap ? BITMAP : 0) | shift
  commandWrite(bytes, HEADER, command_li, bitmap)
  sampleWrite(view, HEADER + count, point_li, ms, shift)
  return bytes
}
