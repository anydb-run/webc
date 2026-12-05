import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Mount a clickable copy action bar into dom and return unmount
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount

// Provide a minimal DOM shim when executed directly under Bun CLI
if (import.meta.main) {
  if (!globalThis.document) {
    const makeNode = (tag) => {
        const listener_map = new Map(),
          el = {
            tagName: tag.toUpperCase(),
            className: '',
            textContent: '',
            style: {},
            attrs: new Map(),
            children: [],
            parentNode: null,
            append: (...child_li) => {
              for (let i = 0; i < child_li.length; ++i) {
                child_li[i].parentNode = el
                el.children.push(child_li[i])
              }
            },
            removeChild: (child) => {
              const idx = el.children.indexOf(child)
              if (idx !== -1) {
                el.children.splice(idx, 1)
                child.parentNode = null
              }
            },
            setAttribute: (k, v) => el.attrs.set(k, v),
            removeAttribute: (k) => el.attrs.delete(k),
            addEventListener: (evt, fn) => {
              if (!listener_map.has(evt)) listener_map.set(evt, new Set())
              listener_map.get(evt).add(fn)
            },
            removeEventListener: (evt, fn) => listener_map.get(evt)?.delete(fn),
            emit: async (evt) => {
              const fn_set = listener_map.get(evt)
              if (!fn_set) return
              for (const fn of fn_set) await fn()
            }
          }
        return el
      },
      body = makeNode('body')
    globalThis.document = { body, createElement: makeNode }
  }

  const unmount = mount(globalThis.document.body),
    root = globalThis.document.body.children[0]
  await root.children[0].emit('click')
  console.log('class:', root.className, 'status:', root.children[1].textContent)
  unmount()
}
