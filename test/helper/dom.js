// Shared lightweight DOM shim for headless component, runtime, and distribution tests
export const makeDomShim = () => {
  const makeClassList = (el) => {
      const words = () => (el.className || '').split(/\s+/).filter(Boolean)
      return {
        add: (...cls_li) => {
          const set = new Set(words())
          for (const c of cls_li) set.add(c)
          el.className = [...set].join(' ')
        },
        remove: (...cls_li) => {
          const set = new Set(words())
          for (const c of cls_li) set.delete(c)
          el.className = [...set].join(' ')
        },
        toggle: (cls, force) => {
          const set = new Set(words()),
            on = force === undefined ? !set.has(cls) : Boolean(force)
          if (on) set.add(cls)
          else set.delete(cls)
          el.className = [...set].join(' ')
          return on
        },
        contains: (cls) => words().includes(cls)
      }
    },
    makeEvents = () => {
      const listeners = new Map()
      return {
        addEventListener: (evt, fn, opt) => {
          if (!listeners.has(evt)) listeners.set(evt, new Set())
          listeners.get(evt).add(fn)
          opt?.signal?.addEventListener?.(
            'abort',
            () => listeners.get(evt)?.delete(fn),
            { once: true }
          )
        },
        removeEventListener: (evt, fn) => listeners.get(evt)?.delete(fn),
        emit: (evt, payload = {}) => {
          listeners.get(evt)?.forEach((fn) =>
            fn({
              preventDefault: () => {},
              stopPropagation: () => {},
              ...payload
            })
          )
        }
      }
    },
    makeNode = (tag) => {
      let text = ''
      const el = {
        tagName: tag.toUpperCase(),
        className: '',
        get textContent() {
          return el.children.length
            ? el.children.map((child) => child.textContent).join('')
            : text
        },
        set textContent(v) {
          for (const child of [...el.children]) el.removeChild(child)
          text = String(v ?? '')
        },
        value: '',
        select: () => {
          el.selectionStart = 0
          el.selectionEnd = el.value.length
        },
        dispatchEvent: (event) => {
          el.emit(event.type)
          return !event.defaultPrevented
        },
        validity: { customError: false },
        validationMessage: '',
        setCustomValidity: (message) => {
          el.validity.customError = Boolean(message)
          el.validationMessage = message
        },
        showPopover: () => {
          el.popoverOpen = true
        },
        hidePopover: () => {
          el.popoverOpen = false
        },
        scrollIntoView: (opt) => {
          el.scroll_opt = opt
        },
        style: {},
        attrs: new Map(),
        children: [],
        parentNode: null,
        ownerDocument: null,
        rel: '',
        href: '',
        clientHeight: 0,
        scrollHeight: 0,
        scrollTop: 0,
        clientWidth: 0,
        scrollWidth: 0,
        scrollLeft: 0,
        blurred: false,
        rect: {
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          get right() {
            return this.left + this.width
          },
          get bottom() {
            return this.top + this.height
          }
        },
        append: (...child_li) => {
          for (const child of child_li) el.appendChild(child)
        },
        appendChild: (child) => {
          if (child.parentNode) child.parentNode.removeChild(child)
          child.parentNode = el
          child.ownerDocument = doc
          el.children.push(child)
          return child
        },
        insertBefore: (child, ref) => {
          if (child.parentNode) child.parentNode.removeChild(child)
          const idx = ref ? el.children.indexOf(ref) : -1
          child.parentNode = el
          child.ownerDocument = doc
          if (idx === -1) el.children.push(child)
          else el.children.splice(idx, 0, child)
        },
        removeChild: (child) => {
          const idx = el.children.indexOf(child)
          if (idx !== -1) {
            el.children.splice(idx, 1)
            child.parentNode = null
          }
        },
        remove: () => el.parentNode?.removeChild(el),
        replaceChildren: (...child_li) => {
          for (const child of [...el.children]) el.removeChild(child)
          text = ''
          el.append(...child_li)
        },
        cloneNode: (deep = false) => {
          const copy = makeNode(tag)
          copy.className = el.className
          copy.textContent = el.textContent
          for (const [k, v] of el.attrs) copy.setAttribute(k, v)
          if (deep)
            for (const child of el.children) copy.append(child.cloneNode(true))
          return copy
        },
        setAttribute: (k, v) => el.attrs.set(k, v),
        removeAttribute: (k) => el.attrs.delete(k),
        getAttribute: (k) => el.attrs.get(k),
        hasAttribute: (k) => el.attrs.has(k),
        contains: (node) => {
          while (node) {
            if (node === el) return true
            node = node.parentNode
          }
          return false
        },
        getElementsByClassName: (cls) => {
          const match_li = [],
            visit = (node) => {
              if (node.classList.contains(cls)) match_li.push(node)
              node.children.forEach(visit)
            }
          el.children.forEach(visit)
          return match_li
        },
        querySelector: () => null,
        querySelectorAll: () => [],
        ...makeEvents(),
        getBoundingClientRect: () => el.rect,
        getContext: () => null,
        animate: () => ({ cancel: () => {} }),
        setPointerCapture: () => {},
        hasPointerCapture: () => false,
        focus: () => {
          el.focused = true
        },
        blur: () => {
          el.blurred = true
        }
      }
      el.classList = makeClassList(el)
      el.style.setProperty = (key, val) => {
        el.style[key] = val
      }
      const raw_emit = el.emit
      el.emit = (evt, payload = {}) => raw_emit(evt, { target: el, ...payload })
      return el
    },
    doc = {
      hasFocus: () => true,
      onpointerrawupdate: null,
      defaultView: {
        ...makeEvents(),
        innerWidth: 1024,
        innerHeight: 768,
        ResizeObserver: function (notify) {
          const controller = new AbortController(),
            resize = ({ target }) =>
              notify([{ target, contentRect: target.getBoundingClientRect() }])
          this.observe = (el) =>
            el.addEventListener('resize', resize, { signal: controller.signal })
          this.disconnect = () => controller.abort()
        }
      },
      head: null,
      body: null,
      ...makeEvents(),
      createElement: (tag) => makeNode(tag),
      createElementNS: (_ns, tag) => makeNode(tag),
      makeNode
    }

  doc.head = makeNode('head')
  doc.body = makeNode('body')
  doc.documentElement = makeNode('html')
  doc.head.ownerDocument = doc
  doc.body.ownerDocument = doc
  doc.documentElement.ownerDocument = doc
  return doc
}
