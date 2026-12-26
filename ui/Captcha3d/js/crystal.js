// A point light in board units, with inverse-square falloff and a GGX highlight.
export default /* wgsl */ `
fn disc(d:f32, r:f32) -> f32 { return 1.-smoothstep(r-.036,r+.036,d); }
fn pearl(p:vec2f) -> f32 { return max(0.,1.-dot(p,p)); }
fn lamp(n:vec3f, delta:vec3f, rough:f32) -> f32 {
  let r2 = max(dot(delta,delta),10000.);
  let l = delta*inverseSqrt(r2);
  let h = normalize(l+vec3f(0.,0.,1.));
  let nh = max(0.,dot(n,h));
  let a2 = rough*rough;
  let d = 1.+(a2-1.)*nh*nh;
  return max(0.,dot(n,l))*430000./(r2+140000.)*(.08+.068*a2/(d*d));
}
fn crystal(bg:vec3f, p:vec2f, center:vec2f, radius:f32, spin:vec4f) -> vec3f {
  let r2 = dot(p,p);
  let edge = abs(r2-1.);
  let aura = bg+vec3f(.14,.45,.97)*.34/(1.+25.*edge*edge)*(1.-smoothstep(.61,1.33,edge));
  if (r2>1.04) { return aura; }
  let n = vec3f(p,sqrt(max(0.,1.-r2)));
  let point = vec3f(center,0.)+radius*n;
  // Transform the visible hemisphere to object space. The facets and
  // etched arcs rotate with the glass, while both lamps stay in world space.
  let yaw = mat2x2f(spin.x,-spin.y,spin.y,spin.x);
  let tilt = mat2x2f(spin.z,spin.w,-spin.w,spin.z);
  let yz = n.yz*tilt;
  let xz = vec2f(n.x,yz.y)*yaw;
  let local = vec3f(xz.x,yz.x,xz.y);
  let facet = round(local*2.35);
  let world = yaw*facet.xz;
  let normal = normalize(n+.34*vec3f(world.x,tilt*vec2f(facet.y,world.y)));
  let main = lamp(normalize(n+.6*normal),scene.key.xyz-point,.165);
  let spot = lamp(n,vec3f(1250.,-410.,135.)-point,.095);
  let fill = lamp(normal,vec3f(scene.jet.xy,-75.)-point,.27);
  let rim = 1.-n.z;
  let band = abs(local.y+.22*local.x)+.21*(abs(local.z)-abs(local.x));
  let cut = abs(band-.69);
  let seam = (1.-smoothstep(.003,.043,cut))*smoothstep(.23,.68,r2);
  let bevel = smoothstep(.34,.82,r2)*step(.69,band);
  let reflection = reflect(vec3f(0.,0.,-1.),normal);
  let ice = vec3f(.31,.86,1.);
  let violet = vec3f(.46,.30,.97);
  let glaze = mix(violet,ice,smoothstep(-.76,.84,reflection.x-reflection.y));
  let glint = smoothstep(.58,.99,reflection.y-.27*reflection.x);
  let ray = refract(vec3f(0.,0.,-1.),normal,.69);
  let dust = stars(4.*(p+1.45*ray.xy)+scene.clock.y,scene.clock.z);
  var glass = vec3f(.011,.033,.125)+.19*bg+.32*dust;
  let caustic = smoothstep(.45,.98,reflection.y)*disc(r2,.90);
  glass += ice*caustic*(.23+.46*bevel);
  glass += glaze*(.52*rim+1.4*rim*rim+.18*bevel+.33*glint+.15*fill);
  glass += vec3f(.81,.95,1.)*(main+.68*spot+.38*seam+.52*disc(abs(r2-.94),.017));
  glass += ice*(.22+.21*scene.clock.x)*fill;
  return mix(aura,glass,disc(r2,1.));
}
`
