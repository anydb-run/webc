import './_.styl'
import '../Badge/_.js'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $clear,
  $div,
  $new,
  $on,
  $rm,
  $span,
  $toggle,
  $txt,
  $un,
  $unClear
} from '../dom/_.js'
import tagFilter from '../TagFilter/_.js'

const C_ROOT = 'Timeline',
  C_HEAD = 'TlHead',
  C_TITLE = 'TlTitle',
  C_TXT = 'TlTxt',
  C_BADGE = 'Badge',
  C_ACT = 'TlAct',
  C_TRACK = 'TlTrack',
  C_YEAR = 'TlYear',
  C_YEAR_HEAD = 'TlYearHead',
  C_YEAR_TXT = 'TlYearTxt',
  C_LIST = 'TlList',
  C_CARD = 'TlCard',
  C_DATE = 'TlDate',
  C_NAME = 'TlName',
  C_ACTIVE = 'A',
  countPosts = (group_li) =>
    group_li.reduce((n, [, item_li]) => n + item_li.length, 0),
  mountGroups = (track_el, group_li, onPick, un_li) => {
    $clear(track_el)
    const card_li = []
    group_li.forEach(([year, post_li = []]) => {
      const yr_sec = $div(C_YEAR)
      if (year) {
        const yhead = $div(C_YEAR_HEAD),
          ytxt = $span(C_YEAR_TXT)
        $txt(ytxt, year)
        $add(yhead, ytxt)
        $add(yr_sec, yhead)
      }
      const list = $div(C_LIST)
      post_li.forEach(
        ([name, date_short = '', href = '', active = false, date_iso = '']) => {
          const a = $a(active ? C_CARD + ' ' + C_ACTIVE : C_CARD)
          if (href) $attr(a, 'href', href)
          if (date_short) {
            const dt = $new('time', C_DATE)
            $attr(dt, 'datetime', date_iso || date_short)
            $txt(dt, date_short)
            $add(a, dt)
          }
          const title_el = $span(C_NAME)
          $txt(title_el, name)
          $add(a, title_el)
          $add(list, a)
          card_li.push([href, Boolean(active), a, name])
          if (onPick) {
            un_li.push(
              $on(a, 'tap', (e) => {
                e?.preventDefault?.()
                onPick(href, name)
              })
            )
          }
        }
      )
      $add(yr_sec, list)
      $add(track_el, yr_sec)
    })
    return card_li
  }

// Hydrate pre-rendered SSG .Timeline: mounts the tag dropdown filter
export const timelineHydrate = (root) => (root ? tagFilter(root) : () => {})

// Mount year-grouped frosted-glass Timeline cards and return { setGroups, setActive, setTitle, unmount }
export default (
  dom,
  title = '',
  group_li = [],
  { onPick = null, extraRender = null } = {}
) => {
  const root = $div(C_ROOT),
    head = $div(C_HEAD),
    title_box = $div(C_TITLE),
    title_txt = $span(C_TXT),
    title_cnt = $span(C_BADGE),
    act = $div(C_ACT),
    track = $div(C_TRACK),
    track_un_li = []

  let card_li = [],
    un_extra = null

  $txt(title_txt, title)
  $add(title_box, title_txt, title_cnt)
  if (typeof extraRender === 'function') {
    const res = extraRender(act)
    if (typeof res === 'function') un_extra = res
  }
  $add(head, title_box, act)
  $add(root, head, track)
  $add(dom, root)

  const setTitle = (next_title = '') => $txt(title_txt, next_title),
    setActive = (href_or_idx) => {
      const is_num = typeof href_or_idx === 'number'
      card_li = card_li.map(([href, , el, name], idx) => {
        const active = is_num ? idx === href_or_idx : href === href_or_idx
        if (el) $toggle(el, C_ACTIVE, active)
        return [href, active, el, name]
      })
    },
    setGroups = (next_group_li = []) => {
      $unClear(track_un_li)
      $txt(title_cnt, String(countPosts(next_group_li)))
      card_li = mountGroups(
        track,
        next_group_li,
        (href, name) => {
          setActive(href)
          onPick?.(href, name)
        },
        track_un_li
      )
    }

  setGroups(group_li)

  return {
    setGroups,
    setActive,
    setTitle,
    unmount: $un([() => un_extra?.(), () => $unClear(track_un_li)], () =>
      $rm(dom, root)
    )
  }
}
