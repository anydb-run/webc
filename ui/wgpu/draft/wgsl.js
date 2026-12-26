// Shared WGSL helper snippets concatenated into *.wgsl.js modules.
export const TAU = /* wgsl */ `const TAU = 6.28318530718;`,
  CLOCK_ARC = /* wgsl */ `fn clockTurn(p: vec2f, start: f32) -> f32 {
  return fract(start - atan2(p.y, p.x) / TAU);
}`,
  ROTATE = /* wgsl */ `fn rotate(p: vec2f, a: f32) -> vec2f {
  return p * cos(a) + vec2f(-p.y, p.x) * sin(a);
}`,
  BAND = /* wgsl */ `fn band(x: f32, width: f32) -> f32 {
  return 1. - smoothstep(0., width, abs(x));
}`
