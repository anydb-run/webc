import {
  $add,
  $attr,
  $b,
  $btn,
  $clear,
  $div,
  $on,
  $span,
  $txt,
  $unRoot
} from '../../dom/_.js'
import {
  C_BD,
  C_RETRY,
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
    let tip_url_li = [],
      vis_mode = VIS_NONE,
      vis_val = null

    const visualClear = () => {
        tip_url_li.forEach(urlRevoke)
        $clear(visual)
        tip_url_li = []
        vis_mode = VIS_NONE
        vis_val = null
      },
      visualRender = (state, round, retry_text) => {
        if (state === ST_NET) {
          if (vis_mode !== VIS_NET) {
            visualClear()
            vis_mode = VIS_NET
            vis_val = $span(C_RETRY)
            $add(visual, vis_val)
          }
          $txt(vis_val, retry_text)
          return
        }
        if (!round) {
          if (vis_mode === VIS_SKEL) return
          visualClear()
          vis_mode = VIS_SKEL
          for (let idx = 0; idx < 3; ++idx) $add(visual, $div(C_SKEL))
          return
        }
        if (vis_mode === VIS_ROUND && vis_val === round) return
        visualClear()
        vis_mode = VIS_ROUND
        vis_val = round
        const [, hint_li] = round
        hint_li.forEach((image, idx) => {
          const uri = URL.createObjectURL(image),
            box = $div(C_TIP_BOX),
            num = $b(C_TIP_NUM),
            ico = $b(C_TIP_ICO)
          tip_url_li.push(uri)
          $txt(num, idx + 1)
          $attr(ico, 'style', '--ico:url("' + uri + '")')
          $add(box, num, ico)
          $add(visual, box)
        })
      }

    return [visualRender, visualClear]
  },
  badgeBind = (stage, click_li) => {
    const un_li = [],
      badgeClear = (from = 0) => {
        click_li.length = from
        while (un_li.length > from) un_li.pop()()
      },
      badgeAdd = ([x, y], width, height) => {
        const idx = un_li.length,
          bd = $btn(C_BD),
          un_bd = $on(bd, 'tap', (evt) => {
            evt.stopPropagation()
            badgeClear(idx)
          })
        $txt(bd, idx + 1)
        $attr(
          bd,
          'style',
          'left:' +
            ((x / width) * 100).toFixed(2) +
            '%;top:' +
            ((y / height) * 100).toFixed(2) +
            '%'
        )
        $add(stage, bd)
        un_li.push($unRoot(bd, [un_bd]))
      }

    return [badgeAdd, badgeClear]
  }
