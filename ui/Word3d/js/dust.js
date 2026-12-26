// Reuse the indexed pass for a few flecks escaping the edge nearest the lens.
export default /* wgsl */ `
fn dustVertex(part: u32, id: u32) -> Vertex {
  let n = f32(part - 1u);
  let t = fract(n * 0.618034 + pose.stack.w * 1.5);
  let side = -pose.surface.w;
  let height = fract(n * 0.414214);
  let origin = select(0.65 + height * 0.21, 0.18 + height * 0.6, side > 0.);
  let x = side * (0.469 + 0.076 * t * t);
  let y = (origin - 0.5) * (1. - 0.4 * t) + 0.05 * t * sin(n + t * 4.);
  let corner = 2. * vec2f(f32(id & 1u), f32(id >> 1u)) - 1.;
  let size = vec2f((0.017 + 0.023 * t) / pose.shape.x, 0.013) * (0.6 + height * 0.6);
  var v: Vertex;
  v.clip = vec4f((vec2f(x, y) + corner * size) * pose.shape.zw, 0.24, 1.);
  v.uv = corner;
  v.effect = vec4f(-1., pose.stack.z * smoothstep(0., 0.28, t) * (1. - smoothstep(0.64, 1., t)), height, 0.);
  return v;
}
`
