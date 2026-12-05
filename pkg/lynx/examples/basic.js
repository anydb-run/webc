import { $add, $b, $cls, $div, $on, $txt, eventDispatch } from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Mount a cross-platform counter view onto Lynx page root
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount

// Stub Lynx Element PAPI globals when executed outside Lynx runtime
if (import.meta.main) {
  let seq = 1,
    last_token = ''
  const makeNode = (tag, props = {}) => ({
      id: seq++,
      tag,
      classes: '',
      attrs: { ...props },
      children: []
    }),
    page = makeNode('page')

  globalThis.__GetElementUniqueID = (el) => el.id
  globalThis.__CreateView = () => makeNode('view')
  globalThis.__CreateText = () => makeNode('text')
  globalThis.__CreateRawText = (text) => makeNode('raw-text', { text })
  globalThis.__SetClasses = (el, cls) => {
    el.classes = cls
  }
  globalThis.__SetAttribute = (el, k, v) => {
    el.attrs[k] = v
  }
  globalThis.__AppendElement = (parent, child) => {
    parent.children.push(child)
  }
  globalThis.__AddEvent = (_el, _type, _name, token) => {
    if (token) last_token = token
  }
  globalThis.__FlushElementTree = () => {}

  renderFlagSet(true)
  pageInit(page)
  const unmount = mount(page)
  renderFlagSet(false)

  eventDispatch(last_token, { type: 'tap' })
  const box = page.children[0],
    label_raw = box.children[1].children[0].children[0]
  console.log('classes:', box.classes, 'text:', label_raw.attrs.text)
  unmount()
}
