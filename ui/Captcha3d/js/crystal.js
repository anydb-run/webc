import { HP, RADIUS } from './rules.js'

// Faceted crystal sphere shaded with shared GGX point lights.
export default /* wgsl */ `
fn hpTint(hp:f32) -> vec3f {
  let damaged = select(vec3f(1.,.82,.08),vec3f(1.,.2,.12),hp<=1.);
  return select(damaged,vec3f(.14,1.,.42),hp==${HP}.);
}
fn crystal(bg:vec3f, p:vec2f, r2:f32, ship:Ship, tint:vec3f) -> vec3f {
  let edge = abs(r2-1.);
  let aura = bg+tint*.25*peak(edge,25.)*(1.-smoothstep(.61,1.33,edge));
  if (r2>1.04) { return aura; }
  let n = vec3f(p,sqrt(max(0.,1.-r2)));
  let point = vec3f(ship.body.xy,0.)+${RADIUS}.*ship.body.w*n;
  let spin = ship.spin;
  // Transform the visible hemisphere to object space. The facets and
  // etched arcs rotate with the glass, while the three lamps stay in world space.
  let yaw = mat2x2f(spin.x,-spin.y,spin.y,spin.x);
  let tilt = mat2x2f(spin.z,spin.w,-spin.w,spin.z);
  let yz = n.yz*tilt;
  let xz = vec2f(n.x,yz.y)*yaw;
  let local = vec3f(xz.x,yz.x,xz.y);
  let facet = round(local*2.35);
  let world = yaw*facet.xz;
  let normal = normalize(n+.34*vec3f(world.x,tilt*vec2f(facet.y,world.y)));
  let main = lamp(normalize(n+.6*normal),vec3f(scene.key,350.)-point,.165);
  let spot = lamp(n,vec3f(1250.,-410.,135.)-point,.095);
  let fill = lamp(normal,vec3f(scene.gun.xy,-75.)-point,.27);
  let rim = 1.-n.z;
  let band = abs(local.y+.22*local.x)+.21*(abs(local.z)-abs(local.x));
  let cut = abs(band-.69);
  let seam = edgeMask(cut,.023,.02)*smoothstep(.23,.68,r2);
  let bevel = smoothstep(.34,.82,r2)*step(.69,band);
  let reflection = reflect(vec3f(0.,0.,-1.),normal);
  let shade = tint*vec3f(.82,.55,.53);
  let glaze = mix(shade,tint,smoothstep(-.76,.84,reflection.x-reflection.y));
  let glint = smoothstep(.58,.99,reflection.y-.27*reflection.x);
  let ray = refract(vec3f(0.,0.,-1.),normal,.69);
  let dust = stars(4.*(p+1.45*ray.xy)+scene.clock.y,scene.clock.z);
  var glass = vec3f(.011,.022,.055)+.075*tint+.19*bg+.32*dust;
  let caustic = smoothstep(.45,.98,reflection.y)*disc(r2,.90);
  glass += tint*caustic*(.23+.46*bevel);
  glass += glaze*(.52*rim+1.4*rim*rim+.18*bevel+.33*glint+.15*fill);
  glass += vec3f(.81,.95,1.)*(main+.68*spot+.38*seam+.52*disc(abs(r2-.94),.017));
  glass += tint*(.22+.21*scene.clock.x)*fill;
  // Increase transmission at the center while preserving the green rim.
  if(ship.hp.x==${HP}.) { glass = mix(glass,bg,.34*n.z); }
  return mix(aura,glass,disc(r2,1.));
}
`
