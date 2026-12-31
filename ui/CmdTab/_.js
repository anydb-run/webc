import './_.styl'
import { $add, $cls, $div, $unRoot } from '../dom/_.js'
import Code from '../Code/_.js'
import Select from '../Select/_.js'
import { storeRead, storeWrite } from '../store/_.js'
import Tab from '../Tab/_.js'

const commandTab = (
  [val, label, opt_li, renderCmd, lang = 'sh', opt_key],
  refresh_li
) => {
  let read = () => '',
    setCode
  const command = () => renderCmd(read()),
    refresh = () => setCode(command()),
    renderLabel = (btn, label_el) => {
      $cls(label_el, 'CmdLbl')
      if (!opt_li.length) return
      const { init, getVal, unmount } = Select(btn, (next) => {
        storeWrite(opt_key, next)
        refresh()
      })
      init(opt_li, storeRead(opt_key))
      read = getVal
      return unmount
    },
    renderPanel = (panel) => {
      const [update, unmount] = Code(panel, command(), lang, true)
      setCode = update
      refresh_li.push(refresh)
      return unmount
    }
  return [val, label, renderPanel, renderLabel]
}

export default (dom, tab_li, active_val, store_key) => {
  const root = $div('CmdTab'),
    refresh_li = [],
    item_li = tab_li.map((item) => commandTab(item, refresh_li)),
    [, setLabels, un_tab] = Tab(root, item_li, active_val, null, store_key),
    refresh = () => refresh_li.forEach((update) => update())

  $add(dom, root)
  return [setLabels, refresh, $unRoot(root, [un_tab])]
}
