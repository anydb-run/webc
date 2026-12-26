// Clockwise around the board. Replay needs only the final permutation.
export const RING = [0, 2, 4, 3, 1],
  WARP = 14
const STEP = (2 * Math.PI) / RING.length

export const rotate = (slots, shift) => {
  const order = RING.map((i) => slots[i])
  for (let i = 0; i < RING.length; ++i) {
    const ship = order[i],
      lane = RING[(i + shift) % RING.length],
      dest = slots[lane]
    ship.arc = i
    ship.tx = dest.x
    ship.ty = dest.y
    ship.lane = lane
    slots[lane] = ship
  }
}

// Ease onto a shared ellipse, advance one turn plus the random step, land exactly.
export const orbitWrite = (out, k, ship, turn, phase) => {
  const u = phase * phase * (3 - 2 * phase),
    spread = 4 * u * (1 - u),
    a = (ship.arc - 1 + turn * u) * STEP,
    x = Math.sin(a),
    y = -Math.cos(a),
    blend = Math.min(1, 2.4 * spread),
    dx = ship.x + (ship.tx - ship.x) * u,
    dy = ship.y + (ship.ty - ship.y) * u
  out[k] = dx + (500 + 352 * x - dx) * blend
  out[k + 1] = dy + (446 + 224 * y - dy) * blend
  out[k + 3] *= 1 - spread * (0.31 - 0.14 * y)
  out[k + 4] = -y * spread * Math.sign(turn)
  out[k + 5] = x * spread * Math.sign(turn)
}
