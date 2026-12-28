// Board coordinates shared by the aim rays, glass rail and DOM controls.
export const CENTER_X = 625,
  CENTER_Y = 2057,
  RADIUS = 1075,
  HALF = 235,
  NECK = 103,
  TONGUE_SCALE = 4,
  FIRE_X = 140,
  // Mean height along the circular arc, weighted by arc length.
  FIRE_Y = CENTER_Y - HALF / Math.asin(HALF / RADIUS)
