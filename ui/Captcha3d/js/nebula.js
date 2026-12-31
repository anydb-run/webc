// The analytic gradient of the coarse noise steers the next layers.
// The two curl components reuse the same four corner samples.
export default /* wgsl */ `
fn hash(p: vec2f) -> f32 {
  var s = fract(p.xyx * vec3f(.1031,.1030,.0973));
  s += dot(s,s.yzx+33.33);
  return fract((s.x+s.y)*s.z);
}
fn field(p: vec2f) -> vec3f {
  let i = floor(p);
  let f = fract(p);
  let u = f*f*(3.-2.*f);
  let a = hash(i);
  let b = hash(i+vec2f(1,0))-a;
  let c = hash(i+vec2f(0,1))-a;
  let d = hash(i+1.)-a-b-c;
  let g = 6.*f*(1.-f)*(vec2f(b,c)+u.yx*d);
  return vec3f(g.y,-g.x,a+b*u.x+(c+d*u.x)*u.y);
}
fn stars(p: vec2f, t: f32) -> vec3f {
  let i = floor(p);
  let r = hash(i);
  let d = abs(fract(p)-.16-.68*vec2f(hash(i+2.),hash(i+3.)));
  let core = max(0.,1.-dot(d,d)*430.);
  let spark = max(0.,1.-min(d.x,d.y)*54.)*max(0.,1.-max(d.x,d.y)*8.);
  let power = (.68+.32*sin(40.*r+t*1.8))*r*r;
  return (core+spark*step(.87,r))*power*mix(vec3f(.55,.78,1.),vec3f(1.,.87,1.),r);
}
fn space(pos: vec2f,t:f32) -> vec3f {
  let pan = scene.clock.w;
  let zoom = abs(scene.sky.w);
  let p = (pos*.001-vec2f(.5,.43))*(1.-.4*zoom)+vec2f(.5+.016*pan,.43);
  let drift = vec2f(.115*t,scene.clock.y*.19-.076*t);
  let rotor = scene.rotor;
  let flow = field(p*3.1+drift);
  let eddy = mat2x2f(rotor,vec2f(-rotor.y,rotor.x))*flow.xy;
  var q = p*6.8+.42*eddy-drift*2.4;
  var density = .42*flow.z;
  var weight = .32;
  for(var i=0;i<4;i=i+1){
    density += weight*field(q).z;
    q = mat2x2f(1.73,-1.23,1.23,1.73)*q+4.1;
    weight *= .51;
  }
  let axis = p.y+.63*p.x-.84+.53*(density-.5);
  let band = abs(axis)-.395;
  let gas = smoothstep(.18,.77,density)*peak(band,48.);
  let filament = peak(band,2400.);
  let dust = field(p*6.7+vec2f(.17*pan-.36*t,.23*t)+eddy*.62).z;
  let hue = mix(scene.sky.rgb,mix(vec3f(.025,.78,1.),scene.sky.brg,.45),smoothstep(.33,.74,flow.z));
  var color = vec3f(.012,.021,.076)+vec3f(.08,.034,.16)*density;
  color += hue*gas*(.51+.65*filament+.36*zoom)*(1.-.75*smoothstep(.38,.81,dust));
  color += .70*stars(p*44.+drift*.45,t)+stars((p+vec2f(.031*pan+.034*t,-.019*t))*21.,-t);
  return color*(1.-.75*smoothstep(.73,1.2,p.y));
}
`
