import './flow.styl'
import './bar.styl'
import { $add, $attr, $join, $new, $toggle, $unRoot } from '../dom/_.js'

// CSS owns the completion transition, including interrupted/restarted loads.
export default (dom, cls = '') => {
  const el = $new('progress', $join('LoadBar', cls)),
    set = (ratio) => {
      const value = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0
      $attr(el, 'value', value)
      $toggle(el, 'Done', value === 1)
    }
  set(0)
  $add(dom, el)
  return [set, el, $unRoot(el, [])]
}
