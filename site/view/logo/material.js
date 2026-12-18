export default /* wgsl */ `
fn afterimage(d: f32, age: f32) -> vec4f {
  let wake = strip(d, 12. - 9. * age);
  let fade = smoothstep(0., 28., pose.tail) * (1. - 0.94 * age);
  let alpha = fade * (0.04 + 0.32 * wake + 0.28 * strip(d - 7.2, 0.6));
  let glow = strip(d, 1.3) * (1. - age);
  return vec4f(1, 0.06 + 0.74 * glow, 0.08 + 0.42 * glow, 1) * alpha;
}

@fragment fn fragment(v: Vertex) -> @location(0) vec4f {
  let p = v.world;
  let face = cross(dpdy(p), dpdx(p));
  let axis = basis * v.local;
  if (v.trail > 0.) { return afterimage(abs(axis.y), v.trail); }
  let uv = v.local / 32.;
  let blade = v.cut < 0.;
  let eye = normalize(vec3f(0, 0, 210) - p);
  let n = normalize(normalize(face) + vec3f(uv * select(0.17, 0.055, blade), 0));
  let r = reflect(-eye, n);
  let diffuse = dot(n, normalize(vec3f(-0.55, 0.8, 0.65)));
  let edge = pow(1. - saturate(dot(n, eye)), 2.);
  let shade = 0.4 + 0.46 * diffuse + dot(uv, vec2f(-0.11, 0.24));
  var red = mix(vec3f(0.34, 0., 0.08), vec3f(1, 0.035, 0.07), smoothstep(0., 0.76, shade));
  red += vec3f(0.08, 0.23, 0.12) * smoothstep(0.63, 1., shade);

  let gloss = r.y - 0.64 * r.x + p.y * 0.014;
  let glint = 0.23 * strip(gloss - 1.11, 0.4) + 0.28 * strip(gloss - 1.29, 0.07);
  let rim = strip(r.x + 0.6 * r.y + 0.92, 0.19);
  let seam = select(length(v.local - 2.) - 26.4, axis.y, blade);
  let cut = strip(v.cut - 0.5, 0.88) * smoothstep(-0.07, 0.03, pose.strike);
  let slice = strip(axis.x - 19. + 166. * pose.strike, 22.);
  let sweep = axis.x + 54. - 94. * smoothstep(0.32, 1.29, pose.strike);
  let gleam = strip(seam, 0.54) * (0.24 + 0.76 * strip(sweep, 14.));
  let shine = glint + gleam + 0.3 * rim + 0.19 * edge
    + cut * (0.16 + 0.9 * slice) + 0.16 * strip(sweep + r.x * 8., 12.);
  return vec4f(red + vec3f(1., 0.88, 0.85) * shine, 1);
}
`
