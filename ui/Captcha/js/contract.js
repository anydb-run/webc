import { ID_SIZE, FIELD_SIZE } from '../../Captcha3d/js/rules.js'

export const PASS = 0,
  RETRY = 1,
  TYPE = 'application/octet-stream',
  challengeRead = (buffer) => {
    if (
      !(buffer instanceof ArrayBuffer) ||
      buffer.byteLength !== ID_SIZE + FIELD_SIZE
    )
      throw new RangeError('Invalid captcha packet')
    return [new Uint8Array(buffer, 0, ID_SIZE), new Uint8Array(buffer, ID_SIZE)]
  }
