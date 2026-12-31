// Shared SDF edge masks, falloff and GGX point-light primitives.
export default /* wgsl */ `
fn edgeMask(d:f32,r:f32,aa:f32) -> f32 { return 1.-smoothstep(r-aa,r+aa,d); }
fn peak(x:f32,k:f32) -> f32 { return 1./(1.+k*x*x); }
fn disc(d:f32,r:f32) -> f32 { return edgeMask(d,r,.036); }
fn pearl(p:vec2f) -> f32 { return max(0.,1.-dot(p,p)); }
fn lamp(n:vec3f,delta:vec3f,rough:f32) -> f32 {
  let r2 = max(dot(delta,delta),10000.);
  let l = delta*inverseSqrt(r2);
  let h = normalize(l+vec3f(0.,0.,1.));
  let nh = max(0.,dot(n,h));
  let a2 = rough*rough;
  let d = 1.+(a2-1.)*nh*nh;
  return max(0.,dot(n,l))*430000./(r2+140000.)*(.08+.068*a2/(d*d));
}
`
