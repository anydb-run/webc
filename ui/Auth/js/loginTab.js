import { lazySlot } from '../../lazyMount/_.js'
import preload from '../../preload/_.js'
import {
  CH_LOGIN_LI,
  CH_SUB,
  CH_TEXT,
  CL_MODE,
  P_ID,
  TXT_TAB
} from '../../user/_.js'
import { T_TITLE } from '../text.js'

const [loadTab, cachedTab] = preload(
    async () => (await import('../../TabLine/_.js')).default
  ),
  tabRender = (
    TabLine,
    bar,
    login_ch_li,
    active_ch,
    active_mode,
    change,
    bind,
    un_li
  ) => {
    const id_li = login_ch_li.map((ch) => ch[P_ID]),
      label_li = login_ch_li.map(() => ''),
      [init, , drop] = TabLine(bar, id_li, active_ch[P_ID], (ch_id, kb) => {
        const target_ch = login_ch_li.find((ch) => ch[P_ID] === ch_id)
        if (!target_ch) return
        change(target_ch, null, kb, false)
      })
    let title = ''
    const sync = () => init(title, label_li.slice())
    bind((t) => {
      title = t[T_TITLE]
      sync()
    })
    for (let i = 0; i < login_ch_li.length; ++i) {
      const idx = i
      un_li.push(
        login_ch_li[idx][CH_TEXT]((ch_t) => {
          label_li[idx] = ch_t[TXT_TAB]
          sync()
        })
      )
    }
    un_li.push(drop)
    const sub_loader = active_ch[CH_SUB]
    if (!sub_loader) return
    const sub_res = sub_loader(),
      mountSub = (fn) =>
        fn(
          bar,
          active_ch[P_ID],
          active_mode,
          (next_mode, kb, explicit) => {
            const target_ch = login_ch_li.find((ch) =>
              ch[CH_LOGIN_LI].some((entry) => entry[CL_MODE] === next_mode)
            )
            change(target_ch || active_ch, next_mode, kb, explicit)
          },
          un_li
        )
    if (typeof sub_res === 'function') return mountSub(sub_res)
    lazySlot(bar, un_li, () => sub_res, mountSub)
  }

export default (
  bar,
  login_ch_li,
  active_ch,
  active_mode,
  change,
  bind,
  un_li
) => {
  const apply = (TabLine) =>
      tabRender(
        TabLine,
        bar,
        login_ch_li,
        active_ch,
        active_mode,
        change,
        bind,
        un_li
      ),
    cached = cachedTab()
  if (cached) return apply(cached)
  lazySlot(bar, un_li, loadTab, apply)
}
