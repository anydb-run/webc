import { isFlowchart } from './detect.js'
import { layoutGraph } from './layout.js'
import { parseFlow } from './parse.js'
import { renderSvg } from './render.js'

export { isFlowchart, layoutGraph, parseFlow, renderSvg }
export default (src = '') => {
  const parsed = parseFlow(src)
  return parsed ? renderSvg(layoutGraph(parsed)) : ''
}
