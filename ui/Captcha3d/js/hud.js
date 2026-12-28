import { HP, RADIUS } from './rules.js'
import { NECK } from './rail.js'

const HALF_SWEEP = (54 * Math.PI) / 180,
  ARC_R = RADIUS + 32,
  ARC_RIM = ARC_R + 8.6,
  CELL_STEP = 100,
  CELL_LEN = 88,
  CELL_GAP = CELL_STEP - CELL_LEN,
  ARC_LEN = HP * CELL_STEP - CELL_GAP

// WebGPU aiming dashes and concentric floating three-cell arc HP bars.
export default /* wgsl */ `
fn aimBeam(bg:vec3f,pos:vec2f,aa:f32) -> vec3f {
  let reach = scene.aim;
  let dir = vec2f(scene.joint.y,-scene.joint.x);
  let delta = pos-scene.gun.xy-dir*${NECK}.;
  if(reach<=0. || delta.y>8.) { return bg; }
  let s = dot(delta,dir);
  let x = dot(delta,vec2f(-dir.y,dir.x));
  if(s<4. || s>reach+18. || abs(x)>18.) { return bg; }
  let u = (fract(s/44.-scene.clock.z*2.1)-.5)*44.;
  let d = length(vec2f(x,max(abs(u)-8.5,0.)));
  let rim = edgeMask(abs(d-5.1),1.35,aa);
  let core = .18*edgeMask(d,4.2,aa);
  let halo = .34*peak(d-5.1,.16);
  let fade = smoothstep(4.,28.,s)*(1.-smoothstep(reach-2.,reach+4.,s));
  let pulse = .78+.22*sin(s*.08-scene.clock.z*6.);
  var glow = (vec3f(.32,.92,1.)*(rim+core)+vec3f(.18,.68,1.)*halo)*fade*pulse;
  let tip = length(vec2f(x,s-reach));
  glow += vec3f(.55,.97,1.)*(.52*peak(tip,.022)+.3*edgeMask(tip,7.5,aa))*(1.-smoothstep(reach-18.,reach,s-.1));
  return bg+glow;
}
fn hpArc(bg:vec3f,p:vec2f,hp:vec2f,aa:f32) -> vec3f {
  if(p.y> -46. || p.y< -134. || abs(p.x)>112.) { return bg; }
  let r = length(p);
  if(r<96. || r>128.) { return bg; }
  let ang = atan2(p.x,-p.y);
  let clamped = clamp(ang,-${(HALF_SWEEP - 0.035).toFixed(6)},${(HALF_SWEEP - 0.035).toFixed(6)});
  let arcDist = length(p-vec2f(sin(clamped),-cos(clamped))*${ARC_R}.);
  if(arcDist>14.) { return bg; }
  let soft = max(aa,.85);
  let housing = edgeMask(arcDist,8.8,soft);
  let outerRim = edgeMask(abs(r-${ARC_RIM}),.85,soft)*edgeMask(abs(ang),${(HALF_SWEEP + 0.01).toFixed(6)},.035);
  var c = mix(bg,vec3f(.028,.062,.16),housing*.78);
  c += vec3f(.48,.88,1.)*outerRim*.42;
  let u = (ang+${HALF_SWEEP.toFixed(6)})/${(2 * HALF_SWEEP).toFixed(6)};
  let posLen = u*${ARC_LEN}.;
  let cell = clamp(floor(posLen/${CELL_STEP}.),0.,${HP - 1}.);
  let local = posLen-cell*${CELL_STEP}.;
  let inCell = edgeMask(abs(local-${CELL_LEN / 2}.),${CELL_LEN / 2 - 0.8},2.0);
  let band = edgeMask(abs(r-${ARC_R}.),6.1,soft)*inCell;
  if(band>0.) {
    let radial = (r-${ARC_R}.)/6.8;
    let tube = sqrt(max(0.,1.-radial*radial));
    let glass = .35+.65*tube+.55*peak(r-${(ARC_R + 3.1).toFixed(1)},.48);
    let slot = select(vec3f(.12,.20,.38),hpTint(hp.x)*(glass+.14),cell<hp.x);
    c = mix(c,slot,band);
  }
  return mix(bg,c,hp.y);
}
`
