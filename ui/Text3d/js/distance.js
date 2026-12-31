// Write signed distance into red without disturbing the original alpha.
// A one-pixel padded row prevents distances wrapping across line ends.
export const STEP = 32
const DIAGONAL = Math.round(STEP * Math.SQRT2)

export default (rgba, width, height) => {
  const stride = width + 2,
    size = stride * (height + 2),
    field = new Uint8Array(size)
  // Two chamfer sweeps per side. Saturation beyond four pixels is intentional.
  for (const sign of [1, -1]) {
    field.fill(sign > 0 ? 0 : 255)
    for (let y = 1, k = 3; y <= height; ++y) {
      let i = y * stride + 1
      for (let x = 0; x < width; ++x, ++i, k += 4) {
        const a = sign > 0 ? rgba[k] : 255 - rgba[k]
        field[i] = Math.min(
          a === 255 ? 255 : (a * STEP + 127) / 255,
          field[i - 1] + STEP,
          field[i - stride] + STEP,
          field[i - stride - 1] + DIAGONAL,
          field[i - stride + 1] + DIAGONAL
        )
      }
    }
    for (let y = height, k = rgba.length - 4; y; --y) {
      let i = y * stride + width
      for (let x = width; x; --x, --i, k -= 4) {
        const d = (field[i] = Math.min(
          field[i],
          field[i + 1] + STEP,
          field[i + stride] + STEP,
          field[i + stride - 1] + DIAGONAL,
          field[i + stride + 1] + DIAGONAL
        ))
        if (d >= STEP / 2) rgba[k] = 128 + sign * Math.min(127, d - STEP / 2)
      }
    }
  }
}
