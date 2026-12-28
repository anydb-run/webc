// Check the generated buffer, not the source text. 0xffff is valid payload
// data in textures but can suppress a whole uint16 strip draw in Safari.
export const meshCheck = (spec) => {
  const [data, index_li, split] = spec.mesh(),
    vertices = data.length / 4,
    name = spec.name + ': '
  if (
    !(index_li instanceof Uint16Array) ||
    !index_li.length ||
    index_li.byteLength % 4
  )
    throw Error(
      name + 'expected a nonempty, four-byte aligned uint16 index buffer'
    )
  if (
    split !== undefined &&
    (!Number.isInteger(split) ||
      split <= 0 ||
      split >= index_li.length ||
      split % 2)
  )
    throw Error(name + 'invalid or misaligned index split')
  for (const [i, index] of index_li.entries()) {
    if (index === 0xffff)
      throw Error(
        name +
          '0xffff at index ' +
          i +
          ' may blank Safari draws. Join strips with wgpu/geo/strip.js'
      )
    if (index >= vertices)
      throw Error(name + 'out-of-bounds vertex at index ' + i)
  }
  return {
    vertices,
    indices: index_li.length,
    split,
    bytes: data.byteLength + index_li.byteLength
  }
}
