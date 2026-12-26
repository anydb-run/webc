import { ID_SIZE } from '../Captcha/js/answer.js'
import { FIELD_SIZE } from '../Captcha3d/js/field.js'

const HEADER = ID_SIZE + 2,
  invalid = () => {
    throw new RangeError('Invalid captcha packet')
  }

export const TYPE = 'application/octet-stream',
  challengeWrite = ([id, hint, field]) => {
    if (
      id.length !== ID_SIZE ||
      !hint.size ||
      hint.size > 65535 ||
      field.length !== FIELD_SIZE
    )
      invalid()
    const head = new Uint8Array(HEADER)
    head.set(id)
    new DataView(head.buffer).setUint16(ID_SIZE, hint.size, true)
    return new Blob([head, hint, field], { type: TYPE })
  },
  challengeRead = (buffer) => {
    if (buffer.byteLength <= HEADER + FIELD_SIZE) invalid()
    const size = new DataView(buffer).getUint16(ID_SIZE, true)
    if (HEADER + size + FIELD_SIZE !== buffer.byteLength) invalid()
    return [
      new Uint8Array(buffer, 0, ID_SIZE),
      new Blob([new Uint8Array(buffer, HEADER, size)], {
        type: 'image/svg+xml'
      }),
      new Uint8Array(buffer, HEADER + size)
    ]
  }
