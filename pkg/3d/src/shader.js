import pack from './pack.js'

export default ({ default: source, ...rest }) => {
  const line_li = ['export default ' + JSON.stringify(pack(source))]
  for (const [key, val] of Object.entries(rest))
    line_li.push('export const ' + key + ' = ' + JSON.stringify(val))
  return line_li.join('\n')
}
