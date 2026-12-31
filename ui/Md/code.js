import { $add, $div, $get, $rm, $toggle, $unPush } from '../dom/_.js'
import preload from '../preload/_.js'
import enhance from './enhance.js'

const copy = /*#__PURE__*/ preload(
    async () => (await import('../Code/_.js')).codeCopy
  ),
  diagram = /*#__PURE__*/ preload(
    async () => (await import('../mermaid/_.js')).default
  ),
  diagramMount = (host, pre, code, render) => {
    let svg
    try {
      svg = render(code.textContent)
    } catch (err) {
      // A malformed diagram must not prevent other blocks from mounting.
      console.error(err)
      return
    }
    if (!svg) return
    const stage = $div('MdMermaidSvg')
    stage.innerHTML = svg
    pre.hidden = true
    $add(host, stage)
    return () => {
      $rm(stage)
      pre.hidden = false
    }
  }

// Both pre-rendered articles and client Markdown use one slot per code fence.
export const C_SLOT = 'MdCodeSlot',
  codeEnhance = (host, pre, code, un_li) => {
    const lang = $get(pre, 'data-lang') || $get(code, 'data-lang'),
      flow = lang.toLowerCase() === 'mermaid'
    $toggle(host, flow ? 'MdMermaid' : 'MdCodeWrap', true)
    $unPush(
      un_li,
      flow
        ? enhance(host, diagram, diagramMount.bind(null, host, pre, code), pre)
        : enhance(host, copy, (codeCopy) => {
            $toggle(host, 'Code', true)
            return codeCopy(host, code)
          })
    )
  }
