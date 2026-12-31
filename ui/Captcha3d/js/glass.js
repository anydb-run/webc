import { ROUND_COUNT } from './rule.js'
import { CENTER_X, CENTER_Y, HALF, RADIUS } from './rail.js'

// Analytic front surface of a tube or rounded lens. Each fragment samples
// the procedural sky once, through the thickness along the refracted ray.
export default /* wgsl */ `
const glassWhite = vec3f(.97,.985,1.);
// Each fragment samples one lane. A bubble grows, rises, breaks at the
// meniscus and fades completely before its phase wraps.
fn bubbles(p:vec2f,t:f32,aa:f32) -> f32 {
  let lane = floor(p.x*2.5+.5);
  let seed = fract(lane*.38197+.39);
  let u = fract(t*(.8+.45*seed)+seed);
  let radius = (.073+.044*seed)*(.63+.52*u);
  let drift = .067*sin(6.*u+17.*seed);
  let q = vec2f(p.x-.4*lane-drift,p.y-.85+.93*u);
  let ring = edgeMask(abs(length(q)-radius),.023,aa);
  let shine = pearl((q+.36*radius)/(.6*radius));
  return (.56*ring+.87*shine)*smoothstep(0.,.2,u)*(1.-smoothstep(.86,1.,u));
}

struct Glass {
  sky: vec3f,
  n: vec3f,
  light: f32,
  cover: f32,
}
fn lens(pos:vec2f,off:vec2f,r:f32,t:f32) -> Glass {
  let d = length(off);
  let cover = edgeMask(d,r,1.65);
  if(cover<=0.) { return Glass(space(pos,t),vec3f(0.),0.,0.); }
  let z = sqrt(max(0.,r*r-dot(off,off)));
  let n = vec3f(off,z)/max(d,r);
  let ray = refract(vec3f(0.,0.,-1.),n,.69);
  let sky = space((pos+ray.xy*z*2.),t);
  let key = lamp(n,vec3f(scene.key-pos,350.-z),.25);
  return Glass(sky,n,key,cover);
}
// The turntable travels between the two ends of this circular arc.
const railCenter = vec2f(${CENTER_X}.,${CENTER_Y}.);
const railRadius = ${RADIUS}.;
const railHalf = ${HALF}.;
const railRise = sqrt(railRadius*railRadius-railHalf*railHalf);
const railWidth = 18.;
const railPad = railWidth+2.;
const railTop = railCenter.y-railRadius-railPad;
const railBottom = railCenter.y-railRise+railPad;
const cellWidth = 2.*(railHalf+railWidth)/${ROUND_COUNT}.;
fn rail(pos:vec2f,t:f32) -> vec3f {
  let x = pos.x-railCenter.x;
  let end = railCenter+vec2f(sign(x)*railHalf,-railRise);
  let v = pos-railCenter;
  let axis = select(railCenter+railRadius*normalize(v),end,railRise*abs(x)> -railHalf*v.y);
  let g = lens(pos,pos-axis,railWidth,t);
  if(g.cover<=0.) { return g.sky; }
  // The crystal joints follow the arc. One continuous liquid column runs inside.
  let u = (x+railHalf+railWidth)/cellWidth;
  let y = g.n.y;
  let z = g.n.z;
  let edge = abs(u-clamp(round(u),1.,${ROUND_COUNT - 1}.));
  let joint = smoothstep(.008,.063,edge);
  let bevel = peak(edge-.06,980.);
  let clear = .80*g.sky+glassWhite*(.08+.16*y*y+.07*y);
  var body = clear;
  let gap = (u-scene.fluid.w)*cellWidth;
  if(scene.fluid.w>0. && gap<10.) {
    let front = gap+5.*(1.-z)+1.9*sin(4.*y+6.*t);
    let liquid = edgeMask(front,0.,2.);
    let sheen = .5+.5*sin(11.*u-4.*t+2.*y);
    let foam = bubbles(vec2f(x*.018,y*.59+.48),.54*t,.08);
    let water = .58*g.sky+glassWhite*(.27+.21*z+.11*sheen+.39*foam);
    body = mix(clear,water,liquid)+glassWhite*peak(front,.22)*z;
  }
  let crest = peak(y+.52,72.);
  let rim = 1.-z;
  let shine = .76*crest+.84*rim+.24*g.light+.32*bevel;
  let glass = body*(.32+.68*joint)+glassWhite*shine*(.54+.46*joint);
  return mix(g.sky,glass,g.cover);
}
`
