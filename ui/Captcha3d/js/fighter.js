// The wing and engine profiles are evaluated only inside the fighter bounds.
export default /* wgsl */ `
fn rail(bg:vec3f,pos:vec2f) -> vec3f {
  let x = abs(pos.x-625.);
  let d = pos.y-957.-x*x*.000923;
  let line = (1.-smoothstep(232.,238.,x))/(1.+.15*d*d);
  let halo = .5/(1.+.003*(d*d+max(x-235.,0.)*max(x-235.,0.)));
  let tick = max(0.,1.-abs(fract((x+17.)/34.)-.5)*11.)*step(x,205.)*step(abs(d-21.),7.);
  let end = vec2f(x-235.,pos.y-1008.)/11.;
  return bg+vec3f(.34,.91,1.)*(line+halo+tick)+vec3f(.7,1.,1.)*disc(length(end),1.);
}
fn fighter(bg:vec3f,pos:vec2f) -> vec3f {
  let axis = mat2x2f(scene.jet.z,scene.jet.w,-scene.jet.w,scene.jet.z);
  let p = (pos-scene.jet.xy)*axis/100.;
  if (max(abs(p.x),abs(p.y))>1.55) { return bg; }
  let x = abs(p.x);
  let t = scene.clock.z;
  let fire = scene.clock.x;
  let ice = vec3f(.23,.91,1.);
  let indigo = vec3f(.062,.115,.42);
  let white = vec3f(.9,.98,1.);
  let motor = vec2f(x-.49,p.y-.46);
  let exhaust = vec2f(motor.x*5.,motor.y/(.69+.14*fire+.036*sin(t*18.)));
  let jet = pearl(exhaust*vec2f(1.+.94*abs(exhaust.y),1.));
  var color = bg+ice*jet*jet+white*jet*jet*jet;
  let w = x*.735;
  let top = -.64+.90*w*w;
  let bottom = .27+.34*w*w;
  let wing = vec2f(w,(2.*p.y-top-bottom)/(bottom-top));
  let d = dot(wing,wing);
  let shine = sqrt(max(0.,1.-d));
  let stripe = disc(abs(wing.y+.065),.045);
  let ridge = smoothstep(.02,.49,-wing.y);
  var foil = mix(indigo,ice,.39*shine+.41*ridge);
  foil += white*(.49*ridge+stripe*smoothstep(.53,.9,w)+.65*disc(abs(d-.93),.058));
  foil += vec3f(.33,.19,.63)*smoothstep(.22,.91,wing.y);
  color = mix(color,foil,disc(d,1.));
  let hull = vec2f(p.x*(1.9-.45*p.y), (p.y+.25)*1.21);
  let h = dot(hull,hull);
  let body = mix(indigo,white,1.-.85*abs(hull.x+.13));
  let trim = disc(abs(h-.84),.055)+disc(abs(p.y-.36+.35*x),.044);
  color = mix(color,body+.68*trim*ice,disc(h,1.));
  let engine = vec2f(motor.x*4.5,(motor.y+.34)*2.32);
  let rr = dot(engine,engine);
  let base = mix(indigo,ice,.35+.55*pearl(engine)-.32*engine.x);
  color = mix(color,base+white*(disc(abs(rr-.86),.066)+.48*pearl(engine+vec2f(.24,.56))),disc(rr,1.));
  let nozzle = length(motor*vec2f(4.6,6.3));
  color = mix(color,indigo+ice*disc(nozzle,.7)+white*disc(nozzle,.42),disc(nozzle,1.));
  let cockpit = (p+vec2f(0.,.34))*vec2f(2.72,2.21);
  let center = scene.jet.xy-34.*axis[1];
  return crystal(color,cockpit,center,40.,vec4f(axis[0],1.,0.));
}
`
