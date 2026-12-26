import { expect, test } from 'bun:test'
import pack, { packWith } from '@webc.site/3d/pack.js'
import shader from '../ui/Logo3d/js/shader.wgsl.js'

test('the most frequent name gets the shortest free key', () => {
  const source =
    'fn main() -> f32 { let A = 2.; let other = A; let frequent = 1.; return other + frequent * frequent; }'
  expect(pack(source)).toBe(
    'fn a()->f32{let b=2.;let c=b;let a=1.;return c+a*a;}'
  )
})

test('packing keeps operators, attributes, decimals and vector components distinct', () => {
  const source = `
    // Keep the position attribute.
    @vertex fn vertex() -> @builtin(position) vec4f {
      let position = vec4f(0.25, -1., 2., 1.);
      let channel = position.xyz;
      return vec4f(channel, 1. - -0.5);
    }
    fn half() -> f32 { return 0.5; }`
  expect(packWith(source, { stripDeadFns: false })).toBe(
    '@vertex fn vertex()->@builtin(position)vec4f{let a=vec4f(.25,-1.,2.,1.);let b=a.xyz;return vec4f(b,1.- -.5);}fn a()->f32{return .5;}'
  )
  expect(pack(source)).toBe(
    '@vertex fn vertex()->@builtin(position)vec4f{let a=vec4f(.25,-1.,2.,1.);let b=a.xyz;return vec4f(b,1.- -.5);}'
  )
})

test('a local cannot change a built-in used in another scope', () => {
  const source =
    'fn first(){let distance = 1.;} fn second(){let normal = distance(a, b);}'
  expect(pack(source)).toContain('=distance(a,b)')
  expect(() => pack('/* hidden */')).toThrow()
})

test('locals reuse shortest names independently across functions', () => {
  const source = `
    fn alpha(first: f32, second: f32) -> f32 { return first + first + second; }
    fn beta(third: f32, fourth: f32) -> f32 { return third * fourth * fourth; }
  `
  const out = pack(source)
  expect(out).toContain('(a:f32,b:f32)->f32{return a+a+b;}')
  expect(out).toContain('(b:f32,a:f32)->f32{return b*a*a;}')
})

test('float shortening preserves f32 value and folds zero constructors', () => {
  const source =
    'fn f() -> vec4f { let a = 0.0004; let b = 6.28318530718; let c = 1.0; return vec4f(vec2f(0.), a + b * c, 0.50); }'
  const out = pack(source)
  expect(out).toContain('4e-4')
  expect(out).toContain('vec2f()')
  expect(out).not.toContain('0.50')
  expect(out).toContain('.5')
  expect(out).toContain('=1.;')
  const match = out.match(/6\.28\d*/)
  expect(match).not.toBeNull()
  expect(Math.fround(Number(match[0]))).toBe(Math.fround(6.28318530718))
})

test('unused and short constants are removed and inlined', () => {
  const source =
    'const UNUSED = 99.; const GAIN = 2.5; fn f(x: f32) -> f32 { return x * GAIN; }'
  const out = pack(source)
  expect(out).not.toContain('99.')
  expect(out).not.toContain('const ')
  expect(out).toBe('fn a(a:f32)->f32{return a*2.5;}')
})

test('trailing commas before closing braces and parens are dropped', () => {
  const source = 'struct Box { width: f32, } fn f(a: f32,) -> f32 { return a; }'
  const out = pack(source)
  expect(out).not.toContain(',}')
  expect(out).not.toContain(',)')
})

test('struct fields rename without duplicating names or touching swizzles', () => {
  const source = `
    struct Data {
      alpha: f32,
      beta: vec3f,
    }
    fn read(d: Data) -> f32 {
      return d.alpha + d.beta.x + d.beta.y;
    }
  `
  const out = pack(source)
  expect(out).toContain('.x+')
  expect(out).toContain('.y;')
  const body = out.match(/struct \w+\{([^}]+)\}/)?.[1] ?? ''
  const fields = body.split(',').map((part) => part.split(':')[0])
  expect(new Set(fields).size).toBe(fields.length)
})

test('type aliases and scalar smoothstep wrapper emit only when profitable', () => {
  const source =
    'fn f(x: f32) -> f32 { return ' +
    Array.from({ length: 10 }, () => 'smoothstep(0., 1., x)').join('+') +
    '; }'
  const out = pack(source)
  expect(out).toMatch(
    /^fn [a-zA-Z]\(a:f32,b:f32,c:f32\)->f32\{return smoothstep\(a,b,c\);\}/
  )
  const vec_src =
    'fn f(x: vec2f) -> f32 { return ' +
    Array.from(
      { length: 10 },
      () => 'smoothstep(vec2f(0.), vec2f(1.), x).x'
    ).join('+') +
    '; }'
  expect(pack(vec_src)).not.toContain('return smoothstep(a,b,c)')
  expect(packWith(source, { smoothstep: false })).not.toContain(
    'return smoothstep(a,b,c)'
  )
})

test('packing the Logo3d shader is deterministic and free of duplicate struct fields', () => {
  const first = pack(shader),
    second = pack(shader)
  expect(first).toBe(second)
  expect(first.length).toBeLessThan(shader.length * 0.7)
  for (const [, body] of first.matchAll(/struct \w+\{([^}]+)\}/g)) {
    const fields = body
      .split(',')
      .map((part) => part.replace(/^@\w+(?:\([^)]*\))*/, '').split(':')[0])
    expect(new Set(fields).size).toBe(fields.length)
  }
})

test('dead function elimination triggers only when an entry point is present', () => {
  const with_entry = `
    fn dead_leaf() -> f32 { return 7.; }
    fn dead_mid() -> f32 { return dead_leaf() + 1.; }
    fn live_helper(v: f32) -> f32 { return v * 2.; }
    @vertex fn vs_main() -> @builtin(position) vec4f { return vec4f(live_helper(1.)); }
  `
  const out = pack(with_entry)
  expect(out).toContain('@vertex fn vs_main()')
  expect(out).not.toContain('7.')
  expect(out).toContain('*2.')
  expect(
    pack('const DROP = 9.; fn frag(x: f32) -> f32 { return x + 1.; }')
  ).toBe('fn a(a:f32)->f32{return a+1.;}')
})

test('struct constructors rename and f32/scalar smoothstep fold safely', () => {
  const struct_src = `
    struct Packet { val: f32, }
    @vertex fn vertex() -> Packet { return Packet(1.); }
  `
  const s_out = pack(struct_src)
  expect(s_out).not.toContain('Packet')
  expect(s_out).toMatch(
    /^struct ([a-zA-Z])\{[a-zA-Z]:f32\}@vertex fn vertex\(\)->\1\{return \1\(1\.\);\}$/
  )

  const mixed =
    'fn f(a: f32, b: f32, c: f32, d: f32, e: f32, g: f32, h: f32, i: f32, v: vec2f) -> f32 { return ' +
    Array.from({ length: 8 }, () => 'smoothstep(0., 1., a)').join('+') +
    '+smoothstep(vec2f(0.), vec2f(1.), v).x; }'
  const m_out = pack(mixed)
  expect(m_out).toMatch(/^alias ([a-zA-Z])=f32;/)
  expect(m_out).toContain('return smoothstep(a,b,c);}')
  expect(m_out).toContain('smoothstep(vec2f(),vec2f(1.),')
  expect(pack('fn h(a: u32) -> u32 { return a ^ 0x9e3779b1u; }')).toContain(
    '^0x9e3779b1u;'
  )

  const swizzle_vec =
    'fn f(a: vec3f, b: vec3f, c: vec3f) -> f32 { return ' +
    Array.from({ length: 8 }, () => 'smoothstep(a.xy, b.xy, c.xy).x').join(
      '+'
    ) +
    '; }'
  expect(pack(swizzle_vec)).not.toContain('return smoothstep(a,b,c)')
})
