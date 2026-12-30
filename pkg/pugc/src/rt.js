// Minimal fine-grained compiled DOM runtime (<1.5KB, zero VDOM, array-first)
const nodeLiRm = (node_li) => {
    for (let i = 0; i < node_li.length; ++i) node_li[i].remove()
  },
  nodeLiIns = (anchor, node_li) => {
    for (let i = 0; i < node_li.length; ++i) anchor.before(node_li[i])
  },
  nodeSpanIns = (anchor, first, last) => {
    let cur = first
    while (cur) {
      const next = cur === last ? null : cur.nextSibling
      anchor.before(cur)
      cur = next
    }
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
      const s = p?.constructor === Array ? $cls(...p) : String(p).trim()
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
  $if = (anchor, branch_li) => {
    let cur_idx = -1,
      cur_inst = null

    const update = (next_idx) => {
        if (next_idx === cur_idx) {
          if (cur_inst) cur_inst[2]()
          return
        }
        if (cur_inst) {
          cur_inst[3]()
          cur_inst = null
        }
        cur_idx = next_idx
        if (next_idx >= 0 && branch_li[next_idx]) {
          const inst = branch_li[next_idx]()
          inst[2]()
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
  $each = (anchor, itemMake, keyFn) => {
    let cur_li = [],
      cur_map = new Map()

    const recRm = (rec) => {
        rec[3]()
        if (rec[5]) rec[5].remove()
      },
      update = (raw_li) => {
        const list = raw_li?.constructor === Array ? raw_li : [],
          next_li = [],
          next_map = new Map()

        for (let i = 0; i < list.length; ++i) {
          const item = list[i],
            raw_key = keyFn ? keyFn(item, i) : i,
            key = next_map.has(raw_key) ? raw_key + ':' + i : raw_key,
            old = cur_map.get(key)
          if (old) {
            cur_map.delete(key)
            old[2](item, i)
            next_li.push(old)
            next_map.set(key, old)
          } else {
            const [frag, node_li, patch, un] = itemMake()
            let start = null
            // Comment-anchored items (root $if / nested $each) insert dynamic nodes before
            // node_li[0], so keep a leading marker to track the item's true start boundary.
            if (node_li.length > 0 && node_li[0].nodeType === 8) {
              start = node_li[0].cloneNode(false)
              node_li[0].before(start)
            }
            patch(item, i)
            const rec = [key, node_li, patch, un, frag, start]
            next_li.push(rec)
            next_map.set(key, rec)
          }
        }

        cur_map.forEach(recRm)

        let ref = anchor
        for (let i = next_li.length - 1; i >= 0; --i) {
          const rec = next_li[i],
            node_li = rec[1],
            first_node = rec[5] || node_li[0],
            last_node = node_li[node_li.length - 1]
          if (rec[4]) {
            ref.before(rec[4])
            rec[4] = null
          } else if (last_node && last_node.nextSibling !== ref) {
            if (rec[5]) nodeSpanIns(ref, first_node, last_node)
            else nodeLiIns(ref, node_li)
          }
          if (first_node) ref = first_node
        }

        cur_li = next_li
        cur_map = next_map
      },
      unmount = () => {
        for (let i = 0; i < cur_li.length; ++i) recRm(cur_li[i])
        cur_li = []
        cur_map.clear()
      }

    return [update, unmount]
  },
  // Remove block root node list and invoke nested cleanups
  $rmBlock = (node_li, un_li) => {
    for (let i = 0; i < un_li.length; ++i) un_li[i]()
    nodeLiRm(node_li)
  }
