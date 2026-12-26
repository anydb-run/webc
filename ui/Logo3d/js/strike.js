import { RADIUS } from './mesh.js'

// WGSL folds the chord geometry into constants at compile time.
export default /* wgsl */ `
const basis = mat2x2f(1,1,1,-1) * inverseSqrt(2.);
const R = ${RADIUS}.;
const A = basis * vec2f(-8,-23);
const B = basis * vec2f(29,3);
const D = B - A;
const offset = sqrt(R*R - dot(D,D)/4.);
const centre = (A+B)*0.5 + normalize(vec2f(D.y,-D.x))*offset;
const angle = atan2(D.y,D.x);

fn disc(v: vec3f, side: f32, is_spacer: bool) -> vec4f {
  let t = pose.strike;
  let cut = pose.cut;
  let kick = pose.kick;
  let chord = (offset + v.y) * cut;
  var arc = vec2f(0, chord);
  var edge = v.y * cut;
  var depth = v.z * select(extrusion(pose.draft.z), 0.38, is_spacer);
  if (v.x == 2.) {
    let hole = smoothstep(0., 0.09, t) - smoothstep(0.09, 0.24, t);
    arc.y += 4.4 * hole;
    depth += 2.3 * hole - 2.7 * band(t, 0.08);
  } else {
    let radius = R - v.y;
    let a = v.x * acos(chord / radius);
    arc = vec2f(sin(a), cos(a)) * radius;
    edge = arc.y - offset * cut;
  }
  arc.y -= 0.1 * (1. - smoothstep(0., 0.05, t)) * (1. - cut);
  arc = rotate(arc, angle * cut);
  let flap = rotate(vec2f(arc.y - 26., depth), -0.3 * kick) + vec2f(3.2,-2) * kick;
  return vec4f(arc.x + centre.x, (flap.x + 26. + centre.y * cut) * side, flap.y, edge);
}
`
