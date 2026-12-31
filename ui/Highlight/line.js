// Keep inline runs together. A query must never cross a block boundary.
const BLOCK =
    'address,article,aside,blockquote,br,button,div,dl,dt,dd,figcaption,figure,h1,h2,h3,h4,h5,h6,hr,li,ol,p,pre,section,table,td,th,tr,ul',
  HEADING = 'h1[id],h2[id],h3[id],h4[id],h5[id],h6[id]',
  SKIP =
    'script,style,noscript,template,textarea,option,title,desc,svg,:is(pre,code)[data-lang="mermaid" i],[hidden],[inert],[aria-hidden="true"]'

export default (root, onLine, onHeading) => {
  let index = 0,
    text = ''
  const node_li = [],
    flush = () => {
      if (!text) return
      let from = 0
      while (from < text.length) {
        const end = text.indexOf('\n', from),
          line = end < 0 ? text.slice(from) : text.slice(from, end)
        if (line.trim()) {
          onLine(line, index, node_li, from)
          ++index
        }
        if (end < 0) break
        from = end + 1
      }
      text = ''
      node_li.length = 0
    },
    visit = (parent) => {
      for (const node of parent.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          if (node.nodeValue) {
            node_li.push(node)
            text += node.nodeValue
          }
          continue
        }
        if (node.nodeType !== Node.ELEMENT_NODE || node.matches(SKIP)) continue
        const block = node.matches(BLOCK)
        if (block) flush()
        if (onHeading && node.matches(HEADING)) onHeading(node)
        visit(node)
        if (block) flush()
      }
    }
  visit(root)
  flush()
}
