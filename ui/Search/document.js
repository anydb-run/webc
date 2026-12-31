import lineWalk from '../Highlight/line.js'

// Template contents stay inert, including images and custom elements.
export default (html) => {
  const tpl = document.createElement('template'),
    line_li = []
  tpl.innerHTML = html
  let slug = '',
    heading = '',
    is_heading = false
  lineWalk(
    tpl.content,
    (text, index) => {
      line_li.push({
        text,
        lower: text.toLowerCase(),
        index,
        slug,
        heading,
        is_heading
      })
      is_heading = false
    },
    (node) => {
      slug = node.id
      heading = node.textContent.trim()
      is_heading = true
    }
  )
  return line_li
}
