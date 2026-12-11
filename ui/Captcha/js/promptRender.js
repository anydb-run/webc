import {
  $add,
  $b,
  $btn,
  $div,
  $on,
  $rm,
  $span,
  $style,
  $txt
} from '../../dom/_.js'
import { KIND_ICON, KIND_TRACE } from './const.js'
import { tipUri } from './tipUri.js'
import {
  C_ARR,
  C_BD,
  C_END,
  C_PAIR,
  C_RETRY,
  C_SEQ,
  C_SKEL,
  C_TIP_BOX,
  C_TIP_ICO,
  C_TIP_NUM,
  ST_NET,
  urlRevoke
} from './uiConst.js'

const VIS_NONE = 0,
  VIS_SKEL = 1,
  VIS_NET = 2,
  VIS_ROUND = 3

// Prompt header visual strip & stage click badge factories
export const promptBind = (visual) => {
    let tip_el_li = [],
      tip_url_li = [],
      vis_mode = VIS_NONE,
      vis_val = null

    const visualClear = () => {
        tip_url_li.forEach(urlRevoke)
        tip_el_li.forEach((el) => $rm(visual, el))
        tip_url_li = []
        tip_el_li = []
        vis_mode = VIS_NONE
        vis_val = null
      },
      visualPush = (el) => {
        $add(visual, el)
        tip_el_li.push(el)
      },
      visualRender = (state, round, retry_text) => {
        if (state === ST_NET) {
          if (vis_mode === VIS_NET && vis_val === retry_text) return
          visualClear()
          vis_mode = VIS_NET
          vis_val = retry_text
          const el = $span(C_RETRY)
          $txt(el, retry_text)
          visualPush(el)
          return
        }
        if (!round) {
          if (vis_mode === VIS_SKEL) return
          visualClear()
          vis_mode = VIS_SKEL
          for (let idx = 0; idx < 3; ++idx) visualPush($div(C_SKEL))
          return
        }
        if (vis_mode === VIS_ROUND && vis_val === round) return
        visualClear()
        vis_mode = VIS_ROUND
        vis_val = round
        const [kind, , arg_li, tip_li] = round
        if (kind === KIND_ICON) {
          tip_li.forEach(([fmt, data], idx) => {
            const uri = tipUri(fmt, data),
              box = $div(C_TIP_BOX),
              num = $b(C_TIP_NUM),
              ico = $b(C_TIP_ICO)
            if (uri.startsWith('blob:')) tip_url_li.push(uri)
            $txt(num, String(idx + 1))
            // Use CSS custom property so `.wait .CapTipIco { mask-image: none }` takes precedence
            $style(ico, '--ico:url("' + uri + '")')
            $add(box, num, ico)
            visualPush(box)
          })
        } else if (kind === KIND_TRACE) {
          arg_li.forEach((seq_id) => {
            const pair = $div(C_PAIR),
              seq = $b(C_SEQ),
              arr = $span(C_ARR),
              end = $b(C_END)
            $txt(seq, String(seq_id))
            $txt(arr, '→')
            $add(pair, seq, arr, end)
            visualPush(pair)
          })
        }
      }

    return [visualRender, visualClear]
  },
  badgeBind = (stage) => {
    let badge_li = []

    const badgeClear = () => {
        badge_li.forEach(([el, un_el]) => {
          un_el()
          $rm(stage, el)
        })
        badge_li = []
      },
      badgeRender = (click_li, width, height, onUndo) => {
        badgeClear()
        click_li.forEach(([coord_x, coord_y], idx) => {
          const bd = $btn(C_BD),
            un_bd = $on(bd, 'tap', (evt) => {
              evt.stopPropagation?.()
              onUndo(idx)
            })
          $txt(bd, String(idx + 1))
          $style(
            bd,
            'left:' +
              ((coord_x / width) * 100).toFixed(2) +
              '%;top:' +
              ((coord_y / height) * 100).toFixed(2) +
              '%'
          )
          $add(stage, bd)
          badge_li.push([bd, un_bd])
        })
      }

    return [badgeRender, badgeClear]
  }
