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
)

// Keep a warm tab bar interactive while the next channel is loading.
export default (bar, channel_li, active, mode, change, bind, un_li) => {
  const id = active[P_ID],
    render = (TabLine) => {
      const id_li = channel_li.map((ch) => ch[P_ID]),
        label_li = channel_li.map(() => ''),
        [init, , drop] = TabLine(bar, id_li, id, (next, kb) =>
          change(channel_li[id_li.indexOf(next)], null, kb, false)
        )
      let title = ''
      const sync = () => init(title, label_li)
      bind((t) => {
        title = t[T_TITLE]
        sync()
      })
      channel_li.forEach((ch, i) => {
        un_li.push(
          ch[CH_TEXT]((text) => {
            label_li[i] = text[TXT_TAB]
            sync()
          })
        )
      })
      un_li.push(drop)
    },
    select = (next, kb, explicit) => {
      const target = channel_li.find((ch) =>
        ch[CH_LOGIN_LI].some((entry) => entry[CL_MODE] === next)
      )
      change(target || active, next, kb, explicit)
    },
    cached = cachedTab()
  if (cached) render(cached)
  return {
    loadTab: cached ? null : loadTab,
    loadSub: active[CH_SUB],
    mount: (tab, sub) => {
      if (tab) render(tab)
      if (sub) sub(bar, id, mode, select, un_li)
    }
  }
}
