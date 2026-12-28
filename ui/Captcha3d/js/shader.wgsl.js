import { FIRE_X, FIRE_Y } from './rail.js'
import { COUNT, RADIUS, WIDTH, TOP, HEIGHT } from './rules.js'
import nebula from './nebula.js'
import light from './light.js'
import crystal from './crystal.js'
import effect from './effect.js'
import glass from './glass.js'
import trigger from './trigger.js'
import timer from './timer.js'
import tongue from './tongue.js'
import turret from './turret.js'
import hud from './hud.js'
import cloud from './cloud.js'
import hint from './hint.js'

export default /* wgsl */ `
const insetTop = ${TOP}.;
const stageHeight = ${HEIGHT}.;
const timerTop = 50.-insetTop;
struct Ship { body: vec4f, burst: f32, hp: vec2f, spin: vec4f, }
struct Scene {
  clock: vec4f,
  gun: vec4f,
  key: vec2f,
  board: f32,
  reach: f32,
  fleet: array<Ship,${COUNT}>,
  fluid: vec4f,
  rotor: vec2f,
  tongue: f32,
  aim: f32,
  joint: vec4f,
  shot: vec4f,
  timer: vec4f,
  sky: vec4f,
}
@group(0) @binding(0) var<uniform> scene: Scene;
struct VertexOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
}
@vertex fn vertex(@builtin(vertex_index) i: u32) -> VertexOut {
  let p = quadCorner(i);
  return VertexOut(vec4f(p, 0.0, 1.0), p * vec2f(0.5,-0.5) + 0.5);
}
${nebula}
${light}
${cloud}
${hint}
${crystal}
${effect}
${glass}
${tongue}
${turret}
${trigger}
${timer}
${hud}
@fragment fn fragment(v: VertexOut) -> @location(0) vec4f {
  let t = scene.clock.z;
  let pos = v.uv*vec2f(${WIDTH}.,stageHeight)-vec2f(0.,insetTop);
  let pixel = fwidth(pos.x)/90.;
  let soft = pixel*.56;
  let aa = max(pixel*90.,.7);
  if(pos.y<timerTop+18.+2.*scene.timer.y) { return vec4f(countdown(pos,t),1.); }
  let pad = pos-vec2f(${FIRE_X}.,${FIRE_Y.toFixed(4)});
  if(dot(pad,pad)<8464.) { return vec4f(trigger(pos,pad/90.,pixel,t),1.); }
  if(pos.y>805.) {
    var base:vec3f;
    if(abs(pos.x-railCenter.x)<railHalf+railPad && pos.y>railTop && pos.y<railBottom) {
      base = rail(pos,t);
    } else {
      base = space(pos,t);
    }
    base = turret(base,pos,soft);
    base = aimBeam(base,pos,aa);
    base = forkedTongue(base,pos,soft);
    if(scene.clock.x>0.) { base = projectile(base,pos); }
    return vec4f(base,1.);
  }
  var c = space(pos,t);
  c = aimBeam(c,pos,aa);
  if(scene.tongue>.65 && pos.y>600.) { c = forkedTongue(c,pos,soft); }
  for(var i=0;i<${COUNT};i=i+1){
    let ship = scene.fleet[i];
    let size = ship.body.w;
    let delta = pos-ship.body.xy;
    if(ship.burst>0.) { c+=shock(delta,ship.burst); continue; }
    if(size<=0.) { continue; }
    if(max(abs(delta.x),abs(delta.y))<1.9*${RADIUS}.*size) {
      let q = delta/(${RADIUS}.*size);
      let r2 = dot(q,q);
      if(r2<2.35) {
        let tint = hpTint(ship.hp.x);
        let glass = crystal(c,q,r2,ship,tint);
        // Keep the shell color visible around the clear inspection window.
        let rim = edgeMask(abs(r2-1.),.03,.038);
        let clear = mix(c,c*.46+vec3f(.004,.014,.045),disc(r2,1.));
        c = mix(glass,clear+tint*rim,.89*inspectScale(size));
      }
      if(ship.body.z>0.) { c = burn(c,q,ship.body.z,t); }
    }
    if(ship.hp.y>0.) { c = hpArc(c,delta/size,ship.hp,aa); }
  }
  if(scene.clock.x>0.) { c = projectile(c,pos); }
  return vec4f(c,1.);
}
`
