import { $pointX, $pointY } from '../../dom/_.js'
import { pointHost } from '../../wgpu/point.js'

const TILT = 0.44

export default (host, aim, wake) =>
  pointHost(
    host,
    (rect, point) =>
      aim(
        TILT * ($pointX(rect, point) - 0.5),
        TILT * ($pointY(rect, point) - 0.5)
      ),
    () => aim(0, 0),
    wake
  )
