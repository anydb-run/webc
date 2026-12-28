import { COUNT, WIDTH, ROUND_SIZE } from './rules.js'

export const MAGNIFY = 0.25

// Interleaved points stay packed in GPU storage, including on mobile.
export default /* wgsl */ `
@group(0) @binding(1) var<storage,read> cloud: array<u32>;
struct Spark {
  @builtin(position) position:vec4f,
  @location(0) uv:vec2f,
  @location(1) @interpolate(flat) tint:vec4f,
}
fn point16(j:u32) -> u32 {
  let i = j+u32(scene.board)*${ROUND_SIZE / 2}u;
  return (cloud[i>>1u]>>((i&1u)*16u))&65535u;
}
fn quadCorner(i:u32) -> vec2f {
  return 2.*vec2f(f32(i&1u),f32(i>>1u))-1.;
}
fn inspectScale(size:f32) -> f32 {
  return clamp((size-1.)/${MAGNIFY},0.,1.);
}
@vertex fn cloudVertex(@builtin(vertex_index) i:u32,@builtin(instance_index) j:u32) -> Spark {
  let ship = scene.fleet[j%${COUNT}u];
  let q = point16(j);
  let xyz = (vec3u(q)>>vec3u(0u,5u,10u))&vec3u(31u);
  let p = (vec3f(xyz)-15.5)/12.;
  let r = ship.spin;
  let x = r.x*p.x+r.y*p.z;
  let z = r.x*p.z-r.y*p.x;
  let y = r.z*p.y-r.w*z;
  let depth = r.w*p.y+r.z*z;
  let focus = inspectScale(ship.body.w);
  let near = smoothstep(-.75,.68,depth);
  let light = f32(q>>15u);
  let uv = quadCorner(i);
  let radius = 3.1+.54*near+.48*light;
  let scale = (54.+6.*focus)/(1.-.14*depth);
  var pos = ship.body.xy+ship.body.w*(vec2f(x,y)*scale+radius*uv);
  // Keep the edges saturated and bring the near facets forward with bright cores.
  let tint = hpTint(ship.hp.x);
  var color = tint*(.6+.31*near+.09*light);
  let gleam = .09+.19*near+.08*light+.08*focus;
  if(ship.burst>0.) {
    let life = ship.burst;
    let f = 1.-life;
    let drift = hash(vec2f(f32(j),scene.clock.y));
    let dir = normalize(vec2f(x,y)+vec2f(.001));
    let spread = (1.-f*f)*(65.+145.*drift);
    pos = ship.body.xy+vec2f(x,y)*scale+dir*spread+vec2f(0.,life*life*58.)+radius*(1.65*f)*uv;
    color = mix(tint,vec3f(1.,.88,.6),light*f);
  }
  let ndc = (pos+vec2f(0.,insetTop))/vec2f(${WIDTH * 0.5}.,-.5*stageHeight)+vec2f(-1.,1.);
  return Spark(vec4f(ndc,.5-.32*depth,1.),uv,vec4f(color,gleam));
}
fn sparkColor(s:Spark) -> vec4f {
  let r = dot(s.uv,s.uv);
  if(r>=1.) { discard; }
  return vec4f(s.tint.rgb+s.tint.w*(1.-r),1.);
}
@fragment fn sparkFragment(s:Spark) -> @location(0) vec4f {
  return sparkColor(s);
}
`
