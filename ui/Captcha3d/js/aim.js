import { CENTER_X, CENTER_Y, NECK, RADIUS as RAIL_RADIUS } from './rail.js'
import {
  GUN_X,
  GUN_Y,
  GUN_PITCH,
  GUN_CURVE,
  SIGHT_X,
  SIGHT_Y,
  SIGHT_SPAN,
  RADIUS,
  TRIGGER,
  AIM_CENTER,
  AIM_MASK
} from './rules.js'

// Project each integer ray back to the circular rail once. Along that ray,
// the distance from the mouth is affine in the contact numerator.
export const ray_li = /*#__PURE__*/ Array.from({ length: TRIGGER }, (_, a) => {
    const x = GUN_X + Math.floor((a * GUN_PITCH) / 10),
      y = GUN_Y + Math.floor((a - AIM_CENTER) ** 2 / GUN_CURVE),
      dx = SIGHT_X + Math.floor((SIGHT_SPAN * a) / AIM_MASK) - x,
      dy = y - SIGHT_Y,
      norm = dx * dx + dy * dy,
      length = Math.sqrt(norm),
      cos = dy / length,
      sin = dx / length,
      rx = x - CENTER_X,
      ry = CENTER_Y - y,
      cross = rx * dy - ry * dx,
      offset =
        (rx * dx + ry * dy - Math.sqrt(RAIL_RADIUS ** 2 * norm - cross ** 2)) /
        norm,
      mount_x = x - offset * dx,
      mount_y = y + offset * dy,
      origin = offset * length - NECK,
      sky = (y - 100) / cos + origin
    return {
      x,
      y,
      dx,
      dy,
      mount_x,
      mount_y,
      tip_x: mount_x + NECK * sin,
      tip_y: mount_y - NECK * cos,
      cos,
      sin,
      sky,
      origin,
      length,
      radius2: RADIUS ** 2 * norm
    }
  }),
  aimAt = (fleet, ray, sight) => {
    const { x: gx, y: gy, dx, dy, radius2 } = ray
    let nearest = Infinity,
      hit
    for (const ship of fleet) {
      const x = ship.x - gx,
        y = gy - ship.y,
        cross = x * dy - y * dx,
        det = radius2 - cross * cross
      if (det < 0) continue
      const edge = x * dx + y * dy - Math.sqrt(det)
      if (edge < nearest) {
        nearest = edge
        hit = ship
      }
    }
    sight.reach = hit ? nearest / ray.length + ray.origin : ray.sky
    return hit
  },
  // The projected positions are monotone but not evenly spaced.
  aimNearest = (x) => {
    let lo = 0,
      hi = ray_li.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (2 * x < ray_li[mid].mount_x + ray_li[mid + 1].mount_x) hi = mid
      else lo = mid + 1
    }
    return lo
  },
  // Only the displayed intersection moves when the aimed sphere grows.
  reachVisible = (ray, ship, reach, scale) => {
    const center =
        (ship.x - ray.tip_x) * ray.sin + (ray.tip_y - ship.y) * ray.cos,
      half = center - reach
    return (
      center - Math.sqrt(half * half + (scale * scale - 1) * RADIUS * RADIUS)
    )
  }
