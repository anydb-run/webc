import { NECK, TONGUE_SCALE } from './rail.js'

// Recoil and the tongue share the ray direction, so the lateral offset is zero.
const CYCLE = 2.6,
  pulse = (u) => Math.max(0, 1 - u * u) ** 2
export const tongueLength = (reach, firing, t) => {
  const u = t % CYCLE,
    length =
      44 +
      2 * Math.sin(t * 4) -
      15 * pulse((u - 0.37) / 0.22) +
      16 * pulse((u - 0.69) / 0.19) +
      12 * pulse((u - 0.97) / 0.16)
  return 0.01 * Math.min(firing ? TONGUE_SCALE * length : length, reach)
}

export default /* wgsl */ `
const tongueRadius = .09;
// A section stores the shared centreline (x, z), tube radius and fork offset (dx, dz).
// Both tips level out parallel to the sight at the end of their stroke.
struct TongueSpan { x:f32, z:f32, r:f32, dx:f32, dz:f32, }
fn tongueSpan(v:f32,lick:f32,width:f32) -> TongueSpan {
  let t = scene.clock.z;
  let lift = 4.*v*(1.-v);
  let bend = lift*lift;
  let wave = sin(v*5.6-4.8*t);
  let curl = lick*sin(17.*t-3.*v);
  let fork = smoothstep(.43,.94,v);
  let x = bend*(.041*wave+.137*curl-.067*scene.gun.z);
  let z = .084*bend*wave;
  let dx = fork*width*(.072+.036*lick);
  let dz = fork*.06*curl;
  let r = (tongueRadius-.051*v-.037*smoothstep(.67,1.,v))*width;
  return TongueSpan(x,z,r,dx,dz);
}

fn tongueWidth() -> f32 {
  return 1.+.7*smoothstep(.65,1.08,scene.tongue);
}
fn tongueSkin(pos:vec2f,n:vec3f,depth:f32,v:f32) -> vec3f {
  let key = max(0.,dot(n,vec3f(-.46,-.34,.82)));
  let gloss = pow(max(0.,dot(n,vec3f(-.34,-.18,.923))),28.);
  let wet = lamp(n,vec3f(scene.key-pos,325.-100.*depth),.19);
  let plum = vec3f(.28,.009,.094);
  let red = vec3f(.98,.045,.175);
  let flesh = mix(plum,red,.17+.65*key+.16*v)+vec3f(.18,.03,.1)*(1.-n.z);
  let shine = vec3f(1.,.74,.85)*(.61*gloss+wet);
  return flesh+shine;
}

// The unforked root sits behind the glass and follows the recoiling barrel.
fn tongueRoot(bg:vec3f,pos:vec2f,x:f32,v:f32,aa:f32) -> vec3f {
  let radius = tongueRadius*tongueWidth()*(1.-.24*v);
  let cover = edgeMask(abs(x),radius,aa)*(1.-smoothstep(.56,1.,v));
  if(cover<=0.) { return bg; }
  let u = clamp(x/radius,-1.,1.);
  let n = vec3f(scene.joint.xy*u,sqrt(1.-u*u));
  return mix(bg,tongueSkin(pos,n,0.,0.),cover);
}

fn forkedTongue(bg:vec3f,pos:vec2f,aa:f32) -> vec3f {
  let a = scene.joint.xy;
  let origin = scene.gun.xy+vec2f(scene.joint.y,-scene.joint.x)*(${NECK}.-scene.gun.w);
  let offset = (pos-origin)*.01;
  let p = vec2f(dot(offset,a),dot(offset,vec2f(a.y,-a.x)));
  let h = scene.tongue;
  if(p.y< -tongueRadius || p.y>h+aa || abs(p.x)>.6) {return bg;}
  let t = scene.clock.z;
  let cycle = fract(t/${CYCLE})*${CYCLE};
  let lick = smoothstep(.42,.66,cycle)*(1.-smoothstep(.98,1.29,cycle));
  let width = tongueWidth();
  let v = clamp(p.y/h,0.,1.);
  let span = tongueSpan(v,lick,width);
  let lx = span.x-span.dx;
  let rx = span.x+span.dx;
  let lz = span.z-span.dz;
  let rz = span.z+span.dz;
  let dx = p.x-vec2f(lx,rx);
  let d = abs(dx)-span.r;
  if(min(d.x,d.y)>aa) {return bg;}
  // Intersect both rounded lobes and shade the frontmost one at the fork.
  let z = sqrt(max(vec2f(0.),span.r*span.r-dx*dx));
  let front = d.x>0. || (d.y<=0. && rz+z.y>lz+z.x);
  let side = select(-1.,1.,front);
  let section = vec3f(select(lx,rx,front),select(lz,rz,front),span.r);
  let x = clamp((p.x-section.x)/section.z,-1.,1.);
  let nz = sqrt(max(0.,1.-x*x));
  let nspan = tongueSpan(min(1.,v+.012),lick,width);
  let next = vec3f(nspan.x+side*nspan.dx,nspan.z+side*nspan.dz,nspan.r);
  let slope = (next-section)/(.012*h);
  let ny = slope.z+x*slope.x+nz*slope.y;
  let n = normalize(vec3f(a*x+vec2f(-a.y,a.x)*ny,nz));
  let cover = edgeMask(min(d.x,d.y),0.,aa)*edgeMask(p.y,h,aa)*smoothstep(-tongueRadius,-.014,p.y);
  return mix(bg,tongueSkin(pos,n,section.y,v),cover);
}
`
