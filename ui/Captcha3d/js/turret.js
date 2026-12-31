import { NECK } from './rail.js'

// A glass reservoir and tapered crystal neck share one pivot on the rail.
export default /* wgsl */ `
fn reservoir(bg:vec3f,pos:vec2f,p:vec2f,aa:f32) -> vec3f {
  let r = length(p);
  if(r>1.+aa) { return bg; }
  let z = sqrt(pearl(p));
  let n = vec3f(p,z);
  let ray = refract(vec3f(0.,0.,-1.),n,.72);
  let t = scene.clock.z;
  let tilt = scene.fluid.x;
  let stir = scene.fluid.y;
  let heat = scene.fluid.z;
  let crest = sin(5.*p.x+3.2*t);
  let ripple = sin(11.*p.x-7.*t+2.*tilt);
  let boil = sin(16.*p.x+13.*t+crest)+.54*sin(25.*p.x-17.*t);
  let plane = .10+.36*tilt*p.x-.19*heat;
  let level = plane+.057*crest+.084*stir*ripple+.083*heat*boil+.004*scene.gun.w;
  let h = p.y-level;
  let liquid = smoothstep(-.09,.10,h);
  let meniscus = edgeMask(abs(h-.128*z),.027,aa);
  let surface = edgeMask(abs(h),.128*z,aa);
  let inside = pos+ray.xy*z*(38.+26.*liquid)+vec2f(tilt*7.,liquid*6.);
  var through = bg;
  // Keep the inlaid round visible through both glass and liquid.
  let window = 1.-smoothstep(.18,.41,abs(p.y));
  if(window<1. && abs(p.y)<.6) { through = rail(mix(inside,pos,window),t); }
  let rim = 1.-z;
  let key = lamp(n,vec3f(scene.key-pos,320.-60.*z),.22);
  let highlight = pearl((p+vec2f(.71,.34))*vec2f(6.5,4.3));
  let caustic = edgeMask(abs(r-.82),.035,aa)*max(0.,p.y+.34*p.x);
  let glint = pearl((p-vec2f(.52,.56))*vec2f(2.55,3.8));
  let depth = max(0.,h)*z;
  // Heat colors the liquid below the moving surface, leaving the glass clear.
  let transmission = .89-.23*liquid-.18*rim;
  var shine = .028+.12*liquid+.17*depth+.34*rim;
  shine += .37*meniscus+.19*surface+.34*caustic+.28*glint;
  if(h>-.08) {
    // Clip bubbles at the moving surface without stretching their circles.
    let q = vec2f(p.x+.12*tilt*p.y,p.y-plane);
    let swirl = sin(7.*q.x+9.*h+4.*t+1.7*ripple);
    let silk = peak(swirl,34.);
    var fizz = bubbles(q,.36*t,aa)*(.38+.5*stir);
    if(heat>0.) {
      let foam = bubbles(q,1.9*t,aa)+.82*bubbles(vec2f(.18-q.x,q.y),2.4*t+.47,aa);
      fizz += heat*foam;
    }
    shine += liquid*(.62*fizz+silk*(.05+.15*stir+.08*heat));
  }
  let hot = heat*liquid;
  let water = mix(glassWhite,vec3f(1.,.18,.09),hot);
  var c = through*transmission*(1.-.62*hot)+water*shine;
  c += vec3f(1.,.028,.045)*hot*(.49+.21*depth);
  c += glassWhite*(key+.64*highlight*highlight+.68*edgeMask(abs(r-.965),.026,aa));
  c = mix(c,through,.75*window*z);
  return mix(bg,c,edgeMask(r,1.,aa));
}

fn turret(bg:vec3f,pos:vec2f,aa:f32) -> vec3f {
  let off = (pos-scene.gun.xy)*.01;
  if(abs(off.x)>1.15 || off.y>.68 || off.y< -1.60) { return bg; }
  var c = reservoir(bg,pos,off/.63,aa/.63);
  let dir = scene.joint.xy;
  let axis = mat2x2f(dir,vec2f(-dir.y,dir.x));
  let p = off*axis;
  let pitch = scene.joint.z;
  let arm = (${NECK}.-scene.gun.w)*.01;
  let h = -p.y;
  if(h<.06 || abs(p.x)>.57) { return c; }
  // Perspective taper with flat bevels cut into the transparent neck.
  let v = clamp((arm-h)/(arm-.24),0.,1.);
  let width = .245+.16*v+.068*v*v;
  let u = clamp(p.x/width,-1.,1.);
  let z = sqrt(max(0.,1.-u*u));
  let foot = h-.38+.155*z;
  let inBody = abs(p.x)<width+aa && h<arm+aa && foot>-aa;
  let q = vec2f(p.x,(h-arm)/pitch);
  let d = length(q);
  let lipMask = edgeMask(d,.25,aa);
  if(inBody || lipMask>0.) {
    let facet = round(u*2.74)*.34;
    let fx = clamp(mix(u,facet,.73),-.99,.99);
    let stripe = peak(fx+.62,67.);
    if(inBody) {
      let fz = sqrt(1.-fx*fx);
      let normal = vec3f(axis*vec2f(fx,pitch*fz),scene.joint.w*fz);
      let spec = lamp(normal,vec3f(scene.key-pos,380.),.20);
      let cut = abs(fract(u*2.74+.5)-.5);
      let seam = smoothstep(.39,.5,cut);
      let base = edgeMask(abs(foot),.018,aa);
      let split = smoothstep(.89,.92,v+.54*cut);
      let band = .5+.5*cos(facet*15.+.86);
      let inside = tongueRoot(c,pos,p.x,v,aa);
      let edge = edgeMask(abs(abs(p.x)-width),.016,aa);
      let shine = .035+.085*band+.22*(1.-z)+.11*split+.19*seam+.28*base;
      let body = inside*(.57+.29*z)+glassWhite*(shine+.37*stripe+spec+.68*edge);
      let mask = edgeMask(abs(p.x),width,aa)*edgeMask(h,arm,aa)*smoothstep(-aa,aa,foot);
      c = mix(c,body,mask);
    }
    // The tongue emerges through a recessed opening in the crystal lip.
    if(lipMask>0.) {
      let rim = edgeMask(abs(d-.222),.022,aa);
      let lip = c*.65+glassWhite*(.06+.89*rim+.16*stripe);
      c = mix(c,lip,lipMask);
    }
  }
  if(scene.clock.x>.63) {
    let tip = vec2f(p.x,h-arm);
    let flare = smoothstep(.63,1.,scene.clock.x)*(1.-smoothstep(.19,.53,length(tip)));
    let flash = 1./(1.+56.*dot(tip,tip));
    let streak = 1./(1.+9.*tip.x*tip.x+530.*tip.y*tip.y);
    return c+flare*glassWhite*(.52*flash+.76*streak);
  }
  return c;
}
`
