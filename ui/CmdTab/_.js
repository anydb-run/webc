import './_.styl'
import { $add, $div, $rm, $span, $txt } from '@webc.site/web'
import Code from '../Code/_.js'
import Select from '../Select/_.js'
import { storeRead, storeWrite } from '../store/_.js'
import Tab from '../Tab/_.js'

const C_ROOT = 'CmdTab',
  optValOf = (item) => (Array.isArray(item) ? item[0] : item),
  findSavedOpt = (opt_li, store_key) => {
    if (!opt_li?.length) return ''
    const saved = store_key ? storeRead(store_key) : ''
    if (saved && opt_li.some((item) => optValOf(item) === saved)) return saved
    return optValOf(opt_li[0]) ?? ''
  }

// Mount persistent command-switcher tabs combining Tab, Select, Code, and store
export default (dom, tab_li = [], active_val = '', store_key = '') => {
  const root = $div(C_ROOT),
    slot_li = []

  $add(dom, root)

  const built_li = tab_li.map(
      ([
        val,
        label = '',
        opt_li = [],
        renderCmd = () => '',
        code_lang = 'sh',
        opt_store_key = ''
      ]) => {
        let cur_opt = findSavedOpt(opt_li, opt_store_key),
          lbl_el = null,
          setCodeFn = null
        const entry = {
          val,
          getLbl: () => lbl_el,
          updateCode: () => setCodeFn?.(renderCmd(cur_opt))
        }
        slot_li.push(entry)

        return [
          val,
          (btn) => {
            lbl_el = $span('CmdLbl')
            $txt(lbl_el, label)
            $add(btn, lbl_el)
            if (!opt_li?.length) return undefined
            const { unmount: un_sel } = Select(
              btn,
              opt_li,
              cur_opt,
              (next_opt) => {
                cur_opt = next_opt
                if (opt_store_key) storeWrite(opt_store_key, next_opt)
                setCodeFn?.(renderCmd(next_opt))
              }
            )
            return un_sel
          },
          (panel) => {
            const [setCode, un_code] = Code(
              panel,
              () => renderCmd(cur_opt),
              code_lang,
              true
            )
            setCodeFn = setCode
            return un_code
          }
        ]
      }
    ),
    [, un_tab] = Tab(
      root,
      built_li,
      active_val || tab_li[0]?.[0] || '',
      null,
      store_key
    ),
    setLabels = (label_li = []) => {
      if (!label_li.length) return
      if (Array.isArray(label_li[0])) {
        const map = new Map(label_li)
        slot_li.forEach(({ val, getLbl }) => {
          const el = getLbl()
          if (el && map.has(val)) $txt(el, map.get(val))
        })
        return
      }
      slot_li.forEach(({ getLbl }, idx) => {
        const el = getLbl()
        if (el && label_li[idx] !== undefined) $txt(el, label_li[idx])
      })
    },
    refresh = () => {
      slot_li.forEach((item) => item.updateCode())
    }

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_tab()
    $rm(dom, root)
  }

  return [setLabels, refresh, unmount]
}
