import pack from './pack.js'

// Rspack supplies the loader context as the dynamic receiver.
export default async function () {
  const { default: source, ...rest } = await this.importModule(
      this.resourcePath + '?wgsl-raw'
    ),
    line_li = ['export default ' + JSON.stringify(pack(source))]
  for (const [key, val] of Object.entries(rest)) {
    line_li.push('export const ' + key + ' = ' + JSON.stringify(val))
  }
  return line_li.join('\n')
}
