// The sight is embedded below the ruby table. Its circular rail, four
// capsules and bead share a plane. The ray through the table is radial,
// so the nearest point on the rail lies in the ray's meridian.
export default /* wgsl */ `
fn sightSection(p:vec2f,ray:vec3f) -> vec3f {
  let r = length(p);
  if(r<.12) { return vec3f(p,.048); }
  let ring = p*(1.-.30/r);
  let axis = select(vec2f(0.,1.),vec2f(1.,0.),abs(p.x)>abs(p.y));
  let along = dot(ray.xy,axis);
  let u = (dot(p,axis)-dot(p,ray.xy)*along)/(1.-along*along);
  let bar = p-sign(u)*clamp(abs(u),.222,.436)*axis;
  return select(vec3f(ring,.027),vec3f(bar,.031),length(bar)<length(ring)+.004);
}
fn sight(body:vec3f,p:vec2f,ray:vec3f,depth:f32,pixel:f32) -> vec3f {
  let q = p+ray.xy*(depth/-ray.z);
  let section = sightSection(q,ray);
  let d = vec3f(section.xy,0.);
  let offset = d-ray*dot(d,ray);
  let dist = length(offset);
  let radius = section.z;
  let dz = sqrt(max(0.,radius*radius-dist*dist));
  let n = (offset-dz*ray)/max(radius,dist);
  let lampDir = normalize(vec3f(-.55+.22*scene.clock.w,-.73,.91));
  let diffuse = max(0.,dot(n,lampDir));
  let spec = max(0.,dot(n,normalize(lampDir-ray)));
  let alloy = mix(vec3f(.68,.31,.40),vec3f(1.,.94,.91),.41+.59*diffuse);
  let silver = alloy+.43*pow(spec,9.)+vec3f(.17,.08,.1)*n.z;
  let back = sightSection(q+.032*lampDir.xy,ray);
  let shade = 1.-smoothstep(.0,.066,length(back.xy)-back.z);
  let aa = .56*pixel;
  return mix(body*(1.-.19*shade),silver,edgeMask(dist,radius,aa));
}
// Project a staggered set of internal cuts through the smooth crown.
// Each facet has straight edges in its local tangent plane.
fn pavilion(p:vec2f,r:f32,light:vec2f,pixel:f32) -> vec3f {
  let a = floor((atan2(p.y,p.x+.00001)+.08)*1.27323954)*.78539816+.3127;
  let axis = vec2f(cos(a),sin(a));
  let x = dot(p,axis);
  let y = dot(p,vec2f(-axis.y,axis.x));
  let u = x-.716+.13*y;
  let v = x-.92+.49*abs(y-.035);
  let w = x-.845-.43*y;
  let f = smoothstep(-pixel,pixel,u);
  let b = smoothstep(-pixel,pixel,v);
  let split = smoothstep(-pixel,pixel,w);
  let k = dot(axis,light);
  let lobe = pow(abs(k),9.);
  let cut = .14*f+.35*b+.36*f*split-.27*b*split;
  let glint = .008/(.008+abs(v))+.004/(.004+abs(w));
  let ruby = vec3f(.80,.042,.18);
  let rose = vec3f(.94,.56,.69);
  let facet = ruby*cut+rose*(.34*glint+.31*f*split*(1.-b));
  return facet*(.21+.89*lobe)*smoothstep(.56,.78,r);
}
fn trigger(pos:vec2f,p:vec2f,pixel:f32,t:f32) -> vec3f {
  let down = select(0.,1.,scene.clock.x>0.);
  let r = length(p);
  let cover = edgeMask(r,1.,.55*pixel);
  if(cover<=0.) { return space(pos,t); }
  let z = sqrt(max(0.,1.-r*r));
  let n = normalize(vec3f(p*(.55-.93*down),max(z,.001)));
  let ray = refract(vec3f(0.,0.,-1.),n,.66);
  let sky = space((pos+ray.xy*z*93.),t);
  let light = normalize(vec2f(-.66+.14*scene.clock.w+.09*sin(.84*t),-.76));
  let k = dot(p,light);
  let ruby = vec3f(.68,.015,.16);
  let heart = vec3f(.205,.005,.079);
  let edge = smoothstep(.36,.99,r);
  var c = mix(heart,ruby,.09+.40*edge+.11*k);
  c += .43*sky*vec3f(1.,.49,.72);
  if(r>.53) { c += pavilion(p,r,light,pixel); }
  if(r<.59) { c = sight(c,p,ray,.29+.075*down,pixel); }
  let gloss = exp(-36.*(r-.828)*(r-.828)-13.*max(0.,r-k));
  let refraction = exp(-96.*(r-.87)*(r-.87)-7.*max(0.,r+k));
  let edgeLight = vec3f(.39,.15,.24)*gloss+vec3f(.32,.04,.14)*refraction;
  let sweep = k-.45-.11*sin(.7*t);
  c += edgeLight+.075*vec3f(1.,.55,.67)*peak(sweep,15.);
  c *= 1.-.41*smoothstep(.936,1.,r);
  c *= 1.-down*(.08+.57*smoothstep(.34,1.12,r-.37*p.y));
  return mix(sky,c,cover);
}
`
