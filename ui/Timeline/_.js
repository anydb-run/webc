import './_.styl'
import '../Badge/_.js'
import '../DocRail/_.js'
import '../Btn/_.js'
import {
  $add,
  $attr,
  $clear,
  $div,
  $new,
  $span,
  $txt,
  $unClear,
  $unPush,
  $unRoot
} from '../dom/_.js'
import { anchorActive, anchorMake } from '../dom/anchor.js'
import { onOption } from '../dom/choice.js'
import tagFilter from '../TagFilter/_.js'

const yearAdd = (track, year) => {
    const section = $div('TlYear'),
      list = $div('TlList')
    if (year) {
      const head = $div('TlYearHead'),
        text = $span('TlYearTxt')
      $txt(text, year)
      $add(head, text)
      $add(section, head)
    }
    $add(section, list)
    $add(track, section)
    return list
  },
  cardMake = (name, date_short, href, active, date_iso) => {
    const link = anchorMake('TlCard', href, active),
      title = $span('TlName')
    if (date_short) {
      const date = $new('time', 'TlDate')
      $attr(date, 'datetime', date_iso || date_short)
      $txt(date, date_short)
      $add(link, date)
    }
    $txt(title, name)
    $add(link, title)
    return link
  }

export const timelineHydrate = (root) => tagFilter(root)

export default (dom, onPick = null, extraRender = null) => {
  let previous
  const root = $div('Timeline DocRail'),
    head = $div('TlHead'),
    title_box = $div('TlTitle'),
    title_txt = $span('TlTxt'),
    count = $span('Badge'),
    act = $div('TlAct'),
    track = $div('TlTrack'),
    card_li = [],
    track_un_li = [],
    un_li = [() => $unClear(track_un_li)],
    setActive = (key) => {
      anchorActive(card_li, key, previous)
      previous = key
    },
    groupAdd = ([year, post_li]) => {
      const list = yearAdd(track, year),
        start = card_li.length
      for (const post of post_li) {
        const link = cardMake(...post)
        $add(list, link)
        card_li.push(link)
      }
      track_un_li.push(
        onOption(list, (idx, event) => {
          setActive(start + idx)
          if (!onPick) return
          event.preventDefault()
          const [name, , href = ''] = post_li[idx]
          onPick(href, name)
        })
      )
    },
    init = (title, group_li) => {
      $txt(title_txt, title)
      $unClear(track_un_li)
      $clear(track)
      card_li.length = 0
      previous = undefined
      group_li.forEach(groupAdd)
      $txt(count, card_li.length)
    }

  $unPush(un_li, extraRender?.(act))
  $add(title_box, title_txt, count)
  $add(head, title_box, act)
  $add(root, head, track)
  $add(dom, root)
  return [init, setActive, $unRoot(root, un_li)]
}
