import nebula from './nebula.js'
import crystal from './crystal.js'
import effects from './effects.js'
import fighter from './fighter.js'

export default /* wgsl */ `
struct Ship { body: vec4f, warp: vec4f, spin: vec4f, }
struct Scene {
  clock: vec4f,
  jet: vec4f,
  key: vec4f,
  fleet: array<Ship,5>,
}
@group(0) @binding(0) var<uniform> scene: Scene;
struct VertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
}
@vertex fn vertex(@builtin(vertex_index) i: u32) -> VertexOut {
  let p = 2.0 * vec2f(f32(i & 1u), f32(i >> 1u)) - 1.0;
  return VertexOut(vec4f(p, 0.0, 1.0), p * vec2f(0.5,-0.5) + 0.5);
}
${nebula}
${crystal}
${fighter}
${effects}
@fragment fn fragment(v: VertexOut) -> @location(0) vec4f {
  let t = scene.clock.z;
  let pos = v.uv*vec2f(1000.,1200.);
  var c = space(v.uv,t);
  for(var i=0;i<5;i=i+1){
    let ship = scene.fleet[i].body;
    let fx = scene.fleet[i].warp;
    let p = (pos-ship.xy)/95.;
    if(any(fx.xy!=vec2f(0.))) { c += trail(p,fx.xy); }
    if(ship.w>0. && max(abs(p.x),abs(p.y))<1.94) {
      let q = p/ship.w;
      if(dot(q,q)<2.35) {
        c = crystal(c,q,ship.xy,95.*ship.w,vec4f(fx.zw,scene.fleet[i].spin.zw));
      }
      if(ship.z>0.) { c = burn(c,q,ship.z,t); }
    }
  }
  if(scene.clock.x>0.) { c += volley(pos,t); }
  if(pos.y>740.) { c = fighter(rail(c,pos),pos); }
  return vec4f(c,1.);
}
// Points are shuffled per ship, then interleaved by identity, never by slot.
@group(0) @binding(1) var<storage,read> cloud: array<u32>;
struct Spark {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
  @location(1) tint: vec3f,
}
@vertex fn cloudVertex(@builtin(vertex_index) i: u32, @builtin(instance_index) j: u32) -> Spark {
  let id = j%5u;
  let ship = scene.fleet[id];
  let dot4 = unpack4x8unorm(cloud[j]);
  let p = (dot4.xyz*255.-128.)/96.;
  let t = scene.clock.z;
  let rot = ship.spin;
  let x = rot.x*p.x+rot.y*p.z;
  let z = rot.x*p.z-rot.y*p.x;
  let y = rot.z*p.y-rot.w*z;
  let depth = rot.w*p.y+rot.z*z;
  let zoom = ship.body.w*3.6/(3.6-depth);
  let uv = 2.*vec2f(f32(i&1u),f32(i>>1u))-1.;
  let twinkle = .87+.13*sin(t*3.2+f32(j)*1.74);
  let key = smoothstep(-.53,.64,depth-.42*y-.27*x);
  let hue = mix(vec3f(.19,.26,.94),vec3f(.29,1.,1.),key);
  let tint = hue*twinkle*(.49+.66*dot4.w)+.38*max(depth,0.);
  let pos = ship.body.xy+zoom*(vec2f(x,y)*58.+uv*(2.4+4.1*dot4.w));
  return Spark(vec4f(pos/vec2f(500.,-600.)+vec2f(-1.,1.),.5-.36*depth,1.),uv,tint);
}
// Round splats shade as tiny pearls. Only their visible cores occlude the far side.
@fragment fn cloudFragment(s: Spark) -> @location(0) vec4f {
  let r = dot(s.uv,s.uv);
  if (r>=1.) { discard; }
  let n = vec3f(s.uv,sqrt(1.-r));
  let shine = max(0.,dot(n,vec3f(-.32,-.43,.84)));
  let light = .48+.59*n.z-.30*n.y;
  let alpha = 1.-smoothstep(.40,1.,r);
  return vec4f((light*s.tint + .88*pow(shine,9.))*alpha,alpha);
}`
