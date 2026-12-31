import { expect, test } from 'bun:test'
import { makeDomShim } from './helper/dom.js'

test('a view owns its right controls and restores the live default menu', async () => {
  const previous = globalThis.document,
    dom = makeDomShim(),
    right = dom.makeNode('div'),
    menu = dom.makeNode('div'),
    btn = dom.makeNode('button')
  right.append(menu)
  dom.getElementById = (id) => (id === 'NavR' ? right : menu)
  globalThis.document = dom
  try {
    const { NAV_MENU, setNavRight } =
        await import('../pkg/site/src/runtime/navRight.js'),
      clear = setNavRight()
    expect(right.children).toHaveLength(0)
    const replace = setNavRight(btn)
    clear()
    expect(right.children[0]).toBe(btn)
    const restore = setNavRight(NAV_MENU, btn)
    replace()
    expect(right.children[0]).toBe(menu)
    expect(right.children[1]).toBe(btn)
    restore()
    restore()
    expect(right.children).toHaveLength(1)
    expect(right.children[0]).toBe(menu)
  } finally {
    globalThis.document = previous
  }
})
