export const FLIGHT = 0.7

export default /* wgsl */ `
fn shock(p:vec2f,u:f32) -> vec3f {
  let r = length(p);
  let f = 1.-u;
  let rim = peak(r-64.-178.*(1.-f*f),.027);
  let flash = peak(r,.00013)+peak(p.y,.025)*peak(p.x,.000034);
  return f*(vec3f(.45,.9,1.)*rim+vec3f(1.,.57,.18)*flash*(2.*f));
}
fn burn(c:vec3f,p:vec2f,heat:f32,t:f32) -> vec3f {
  let r = length(p);
  if(r<=.52 || r>=1.9) { return c; }
  let plume = field(p*4.8+vec2f(0.,t*5.)).z;
  // Leave the space below the health cells clear, including at peak heat.
  let crown = smoothstep(-1.25,-.68,p.y);
  let edge = r-1.-(.13+crown*(.32-.19*p.y))*(plume-.28);
  let flame = heat*smoothstep(-1.26,-1.09,p.y)*(1.-smoothstep(1.55,1.9,r))*peak(edge,54.);
  let hot = vec3f(1.,.055,.014);
  let red = c*vec3f(1.,.21,.24)+hot*(.21+.52*r);
  let glow = mix(c,red,heat*disc(r,1.04))+flame*(hot+vec3f(.48,.64,.16)*flame);
  return mix(c,glow,smoothstep(.52,.94,r));
}
// Advect a single jittered spark per cell. The cell moves with its particle,
// so no per-frame history or particle buffers are needed.
fn embers(p:vec2f) -> vec3f {
  let row = p.y/17.;
  let grid = vec2f(p.x/14.+fract(floor(row)*.618),row);
  let seed = hash(floor(grid)+scene.clock.y);
  let offset = .48*(fract(seed*vec2f(13.,37.))-.5);
  let d = (fract(grid)-.5-offset)*vec2f(3.8,3.2);
  let core = pearl(d*(1.62-.74*seed));
  return vec3f(1.,.04+.28*seed,.085)*core*(.34+seed+core);
}
// Project two opposing helices. Depth sets their brightness as they cross.
fn ribbons(x:f32,d:f32,age:f32) -> vec3f {
  let phase = d*.055-13.*age;
  let width = 10.+.085*d;
  let offset = sin(phase)*width;
  let depth = .5+.5*cos(phase);
  let edge = vec2f(x-offset,x+offset);
  let strand = vec2f(.24+.76*depth,1.-.76*depth)/(1.+.15*edge*edge);
  let fade = smoothstep(9.,36.,d)*(1.-smoothstep(50.,148.,d));
  return fade*(strand.x*vec3f(1.,.29,.11)+strand.y*vec3f(1.,.065,.21));
}
// One swept, faceted crystal per recoil. At contact only light crosses the rim.
fn projectile(bg:vec3f,pos:vec2f) -> vec3f {
  let a = scene.shot.zw;
  let delta = pos-scene.shot.xy;
  let s = dot(delta,vec2f(a.y,-a.x));
  let x = dot(delta,a);
  let gap = abs(scene.reach)-s;
  if(s< -13. || gap< -62. || abs(x)>72.) { return bg; }
  let age = 1.-scene.clock.x;
  let travel = min(age/${FLIGHT},1.);
  let behind = abs(scene.reach)*travel-s;
  if(behind< -68. || behind>172.) { return bg; }
  let ruby = vec3f(1.,.018,.08);
  let garnet = vec3f(.55,.003,.082);
  let hot = vec3f(1.,.70,.49);
  // Intersect the two front faces of a spinning octahedron. The nearer
  // plane supplies both the visible silhouette and its lighting normal.
  let h = (behind-31.)/31.;
  let across = x/21.;
  let angle = .79+.48*sin(age*11.);
  let sc = vec2f(sin(angle),cos(angle));
  let height = 1.-abs(h);
  let depths = (vec2f(height)+vec2f(-sc.y,sc.x)*across)/sc;
  let face = select(vec2f(-sc.x,sc.y),sc.yx,depths.x<depths.y);
  let normal = normalize(vec3f(face.x*a+sign(h)*.68*vec2f(-a.y,a.x),face.y));
  let spec = lamp(normal,vec3f(scene.key-pos,410.),.28);
  let ridge = 1.-smoothstep(.0,.21,abs(depths.x-depths.y));
  let core = mix(garnet,ruby,.48-.51*normal.x)+hot*(.19-.4*normal.y+spec+.59*ridge);
  let crystalMask = smoothstep(-.10,.10,height*max(sc.x,sc.y)-abs(across));
  let mist = (1.-smoothstep(46.,96.,abs(behind-28.)))/(1.+.0024*x*x+.00055*(behind-29.)*(behind-29.));
  let trailLength = clamp((behind-14.)/122.,0.,1.);
  let tail = (1.-trailLength)*peak(x,.021)*smoothstep(12.,42.,behind);
  let dissolve = 1.-smoothstep(${FLIGHT},.87,age);
  let clip = smoothstep(-13.,3.,s)*smoothstep(-3.,2.,gap)*edgeMask(abs(x),56.,16.);
  let scatter = 1.-smoothstep(8.,21.+28.*trailLength,abs(x));
  let fade = smoothstep(21.,50.,behind)*(1.-smoothstep(78.,164.,behind));
  let spread = 1.+.63*trailLength;
  let sparks = embers(vec2f(x/spread,behind-134.*age+.26*x))*scatter*fade;
  let glint = 1./(1.+.002*x*x+.094*(behind-31.)*(behind-31.));
  let plume = .54*mist*ruby+tail*(ruby+.31*hot)+sparks+ribbons(x,behind,age)+.39*hot*glint;
  let glow = bg+plume*clip*dissolve;
  var color = mix(glow,core+.21*ruby,crystalMask*clip*dissolve);
  if(scene.reach>0. && gap<65. && age>.62) {
    let time = clamp((age-${FLIGHT})/(1.-${FLIGHT}),0.,1.);
    let burst = smoothstep(.62,${FLIGHT},age)*(1.-time);
    let arc = pearl(vec2f(x/44.,(gap-.006*x*x)/9.));
    let flash = 1./(1.+.0016*(x*x+gap*gap));
    let drift = vec2f(x,gap)-time*vec2f(sign(x)*39.,28.);
    let above = smoothstep(-4.,4.,gap);
    let dust = embers(drift)*pearl(drift/vec2f(37.,32.))*above;
    let radius = length(vec2f(x,gap*1.6));
    let ripple = disc(abs(radius-54.*time),3.5)*above;
    color += burst*(ruby*(arc+flash)+hot*(flash*flash*2.+.73*ripple)+1.7*dust);
  }
  return color;
}
`
