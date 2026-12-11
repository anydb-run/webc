// Minimal fine-grained compiled DOM runtime (<1.5KB, zero VDOM, array-first)
const removeLi = (node_li) => {
    for (let i = 0; i < node_li.length; ++i) node_li[i].remove()
  },
  insertBeforeLi = (anchor, node_li) => {
    for (let i = 0; i < node_li.length; ++i) anchor.before(node_li[i])
  }

// Lazily parse static HTML skeleton into a native <template> and return fragment cloner
export const $tpl = (html) => {
    let tpl = null
    return () => {
      if (!tpl) {
        tpl = document.createElement('template')
        tpl.innerHTML = html
      }
      const frag = tpl.content.cloneNode(true),
        node_li = [...frag.childNodes]
      return [frag, node_li]
    }
  },
  // O(1) static DOM child/sibling walkers
  $f = (node) => node.firstChild,
  $n = (node) => node.nextSibling,
  // Update text content of an element or text node
  $t = (node, val) => {
    const str = val == null ? '' : String(val)
    if (node.nodeType === 3) node.data = str
    else node.textContent = str
  },
  // Update or remove DOM attribute
  $a = (el, key, val) => {
    if (val == null || val === false) {
      el.removeAttribute(key)
      return
    }
    el.setAttribute(key, val === true ? '' : String(val))
  },
  // Join mixed static/dynamic class values into a normalized class string
  $cls = (...part_li) => {
    let out = ''
    for (let i = 0; i < part_li.length; ++i) {
      const p = part_li[i]
      if (!p) continue
      const s = Array.isArray(p) ? $cls(...p) : String(p).trim()
      if (s) out = out ? out + ' ' + s : s
    }
    return out
  },
  // Set element className
  $c = (el, val) => {
    el.className = val || ''
  },
  // Set raw trusted HTML inside a container element
  $h = (el, html) => {
    el.innerHTML = html == null ? '' : String(html)
  },
  // Conditional branch controller: patches active branch in place, swaps only when branch index changes
  // branch_li: [factoryFn, ...], each factoryFn() => [frag, node_li, patch, unmount]
  $if = (anchor, branch_li) => {
    let cur_idx = -1,
      cur_inst = null

    const update = (next_idx, arg_li) => {
        if (next_idx === cur_idx) {
          if (cur_inst) cur_inst[2](arg_li)
          return
        }
        if (cur_inst) {
          cur_inst[3]()
          cur_inst = null
        }
        cur_idx = next_idx
        if (next_idx >= 0 && branch_li[next_idx]) {
          const inst = branch_li[next_idx]()
          inst[2](arg_li)
          anchor.before(inst[0])
          cur_inst = inst
        }
      },
      unmount = () => {
        if (cur_inst) {
          cur_inst[3]()
          cur_inst = null
        }
        cur_idx = -1
      }

    return [update, unmount]
  },
  // Keyed list controller: reuses DOM nodes by key and patches items in place
  // itemMake() => [frag, node_li, patch, unmount]
  $each = (anchor, itemMake, keyFn) => {
    // Entry tuple: [key, node_li, patch, unmount]
    let cur_li = [],
      cur_map = new Map()

    const update = (raw_li, outer_li) => {
        const list = Array.isArray(raw_li) ? raw_li : [],
          next_li = [],
          next_map = new Map()

        for (let i = 0; i < list.length; ++i) {
          const item = list[i],
            raw_key = keyFn ? keyFn(item, i) : i,
            key = next_map.has(raw_key) ? raw_key + ':' + i : raw_key,
            old = cur_map.get(key)
          if (old) {
            cur_map.delete(key)
            old[2](item, i, outer_li)
            next_li.push(old)
            next_map.set(key, old)
          } else {
            const [frag, node_li, patch, un] = itemMake()
            patch(item, i, outer_li)
            const entry = [key, node_li, patch, un, frag]
            next_li.push(entry)
            next_map.set(key, entry)
          }
        }

        // Remove stale entries no longer present
        for (const old of cur_map.values()) old[3]()

        // Align DOM order cleanly from tail to head relative to anchor
        let ref = anchor
        for (let i = next_li.length - 1; i >= 0; --i) {
          const entry = next_li[i],
            node_li = entry[1],
            last_node = node_li[node_li.length - 1]
          if (entry[4]) {
            ref.before(entry[4])
            entry[4] = null
          } else if (last_node && last_node.nextSibling !== ref) {
            insertBeforeLi(ref, node_li)
          }
          if (node_li.length > 0) ref = node_li[0]
        }

        cur_li = next_li
        cur_map = next_map
      },
      unmount = () => {
        for (let i = 0; i < cur_li.length; ++i) cur_li[i][3]()
        cur_li = []
        cur_map.clear()
      }

    return [update, unmount]
  },
  // Helper used by compiled blocks to remove their root node list and run nested cleanups
  $rmBlock = (node_li, un_li) => {
    for (let i = 0; i < un_li.length; ++i) un_li[i]()
    removeLi(node_li)
  }
