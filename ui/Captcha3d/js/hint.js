import { COUNT, POINT_COUNT, HINT_POINT_COUNT, ROUND_COUNT } from './rule.js'

const MAIN = 14,
  PAIRS = 3,
  TAIL = MAIN + PAIRS * 2

// Share the arrow's sRGB stops with both WebGPU ink and paper.
export const HINT_INK = '234,88,12',
  HINT_GLOW = '255,138,53',
  // The first instance draws the backdrop behind the particles.
  HINT_INSTANCES = 1 + TAIL + 3

// One second per lap. The moving stroke and its drifting echoes span half a lap.
export default /* wgsl */ `
const hintInk = vec3f(${HINT_INK})/255.;
const hintGlow = vec3f(${HINT_GLOW})/255.;
const hintBase = ${COUNT * POINT_COUNT}u;
const echoLife = .125;
const strokeSpan = .5-echoLife;
fn hintPoint(i:u32) -> vec2f {
  let q = point16(hintBase+i);
  return vec2f(vec2u(q,q>>8u)&vec2u(255u))*.25-32.;
}
fn alongHint(t:f32,base:u32,count:u32) -> vec2f {
  let u = fract(t)*f32(count);
  let i = u32(u);
  return mix(hintPoint(base+i),hintPoint(base+(i+1u)%count),fract(u));
}
fn darkRound() -> bool { return (u32(scene.board)&1u)!=0u; }
// Keep the previous palette until the new reel rolls in, then invert once.
fn paper(p:vec2f,phase:f32) -> f32 {
  let wipe = smoothstep(-.16,.16,p.x-.34*p.y+9.*phase-1.62);
  return select(wipe,1.-wipe,darkRound());
}
@fragment fn hintFragment(s:Spark) -> @location(0) vec4f {
  if(s.tint.w>=0.) { return sparkColor(s); }
  let p = s.uv;
  let alpha = paper(p,scene.sky.w);
  // Follow the rounded inset with a deeper shadow under the upper lip.
  let q = max(abs(p+vec2f(0.,.055))-.48,vec2f(0.));
  let shade = smoothstep(.19,.59,length(q));
  let ember = mix(hintInk,hintGlow,.5+.5*p.x)*(1.-.4*shade*shade);
  // The narrow highlight travels with the wipe and vanishes on either side.
  let flash = 4.*alpha*(1.-alpha);
  let color = mix(ember,vec3f(1.,.91,.66),flash);
  return vec4f(color*alpha,alpha);
}
fn roll(phase:f32) -> vec3f {
  if(phase==0.) { return vec3f(1.,1.,0.); }
  // Foreshorten the dots near the edge of the drum.
  let travel = 1.-sqrt(max(0.,1.-abs(phase)));
  let shift = select(-travel*travel,travel,phase<0.);
  return vec3f(1.-vec2f(.14,.55)*abs(shift),1.46*shift);
}
@vertex fn hintVertex(@builtin(vertex_index) i:u32,@builtin(instance_index) instance:u32) -> Spark {
  let t = scene.clock.z;
  let uv = quadCorner(i);
  let last = scene.board==${ROUND_COUNT - 1}. && scene.sky.w<0.;
  let phase = select(scene.sky.w,0.,last);
  if(instance==0u) {
    let size = select(0.,1.,phase>0. || darkRound());
    return Spark(vec4f(uv*size,0.,1.),uv,vec4f(-1.));
  }
  let j = instance-1u;
  // Interleave the two particle streams without adding a second draw call.
  let dual = point16(hintBase)==65535u;
  let track = select(0u,j&1u,dual);
  let halfPath = ${HINT_POINT_COUNT / 2}u;
  let base = select(0u,select(1u,halfPath,track==1u),dual);
  let count = select(${HINT_POINT_COUNT}u,halfPath-1u+track,dual);
  let key = vec2f(scene.clock.y,f32(j));
  let seed = hash(key);
  var p:vec2f;
  if(j<${MAIN}u) {
    let wave = t*7.+seed*6.283;
    let index = select(j,j>>1u,dual);
    let steps = select(${MAIN - 1}.,${MAIN / 2 - 1}.,dual);
    p = alongHint(t-f32(index)*strokeSpan/steps,base,count)+1.1*vec2f(sin(wave),cos(wave*1.17));
    // Keep alternate points continuous so the silhouette survives blinking.
    if((index&1u)!=0u && hash(key+floor(t*6.+seed))<.43) { p.x = 100.; }
  } else if(j<${TAIL}u) {
    let pair = (j-${MAIN}u)/2u;
    let pulse = t/echoLife+f32(pair)/${PAIRS}.;
    let age = fract(pulse);
    let launch = vec2f(scene.clock.y+floor(pulse),f32(pair));
    let spin = hash(launch)*6.283;
    let spread = select(2.,4.,(j&1u)!=0u)+2.*hash(launch+1.);
    let side = select(1.,-1.,(j&1u)!=0u);
    p = alongHint(t-strokeSpan-age*echoLife,base,count)+vec2f(cos(spin),sin(spin))*side*age*spread;
  } else {
    let frame = floor(t/.45+seed);
    p = (vec2f(hash(key+frame),hash(key-frame-1.))-.5)*56.;
  }
  let scale = .925-.125*cos(t*(6.283/1.35));
  let size = scale/41.;
  let drum = roll(phase);
  let center = p*vec2f(1.,-1.)*size*drum.xy+vec2f(0.,drum.z);
  let pos = center+1.7*size*uv*drum.xy;
  let ink = mix(hintInk,vec3f(1.),paper(center,phase));
  return Spark(vec4f(pos,0.,1.),uv,vec4f(ink,0.));
}
`
