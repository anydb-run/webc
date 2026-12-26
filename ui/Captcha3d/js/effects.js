// Stretched afterimages follow the projected tangent. No history texture.
export default /* wgsl */ `
fn trail(p:vec2f, velocity:vec2f) -> vec3f {
  let v = velocity*vec2f(1.,.636);
  let speed = length(v);
  if (speed<.012) { return vec3f(0.); }
  let d = v/speed;
  let x = -dot(p,d);
  let y = dot(p,vec2f(-d.y,d.x));
  let u = x/(.1+3.8*speed);
  let fade = speed*smoothstep(-.2,.32,x)*(1.-smoothstep(.0,1.,u));
  let edge = abs(y)-.91+.35*u;
  let echo = abs(fract(2.9*u+.42*y*y)-.5);
  let light = .76/(1.+125.*edge*edge)+.34/(1.+90.*echo*echo)+.12;
  return mix(vec3f(.14,.87,1.),vec3f(.64,.11,1.),u)*fade*light*disc(abs(y),1.13);
}
fn burn(c:vec3f,p:vec2f,heat:f32,t:f32) -> vec3f {
  let r = length(p);
  let plume = field(p*4.8+vec2f(0.,t*5.)).z;
  let edge = r-1.-(.42-.29*p.y)*(plume-.28);
  let flame = heat/(1.+54.*edge*edge);
  let hot = vec3f(1.,.055,.014);
  let red = c*vec3f(1.,.21,.24)+hot*(.21+.52*r);
  return mix(c,red,heat*disc(r,1.04))+flame*(hot+vec3f(.48,.64,.16)*flame);
}
// A stream of ion bolts bounded by the first intersection with the glass.
fn volley(pos:vec2f,t:f32) -> vec3f {
  let a = scene.jet.zw;
  let delta = pos-scene.jet.xy;
  let s = dot(delta,vec2f(a.y,-a.x));
  let x = dot(delta,a);
  let gap = scene.key.w-s;
  if(s<91. || gap<0. || abs(x)>78.) { return vec3f(0.); }
  let bolt = fract((s-t*1250.)/157.);
  let beam = 1./(1.+.024*x*x);
  let hot = vec3f(1.,.18,.055);
  let white = vec3f(1.,.93,.63);
  let pulse = pearl(vec2f(x/12.,(bolt-.63)*3.1));
  let cell = vec2f(floor(x/26.),floor((s-t*950.)/92.));
  let rnd = hash(cell);
  let spark = pearl(vec2f((fract(x/26.)-.22-.56*rnd)*8.,(fract((s-t*950.)/92.)-rnd)*5.));
  let flash = 1./(1.+.0017*(x*x+gap*gap));
  return hot*(beam+spark+.42/(1.+.002*x*x))+white*(pulse+beam*beam+flash*2.+spark*rnd);
}
`
