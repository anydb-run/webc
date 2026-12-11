import './_.styl'
import '../Badge/_.js'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $btn,
  $clear,
  $div,
  $find,
  $new,
  $on,
  $one,
  $rm,
  $root,
  $span,
  $toggle,
  $txt,
  $un,
  $unClear
} from '../dom/_.js'
import Side from '../Side/_.js'
import tagFilter from '../TagFilter/_.js'

const C_ROOT = 'Timeline',
  C_HEAD = 'TlHead',
  C_TITLE = 'TlTitle',
  C_TXT = 'TlTxt',
  C_BADGE = 'Badge',
  C_ACT = 'TlAct',
  C_MOB_BTN = 'Btn Pill TlMobBtn',
  C_TRACK = 'TlTrack',
  C_YEAR = 'TlYear',
  C_YEAR_HEAD = 'TlYearHead',
  C_YEAR_TXT = 'TlYearTxt',
  C_LIST = 'TlList',
  C_CARD = 'TlCard',
  C_DATE = 'TlDate',
  C_NAME = 'TlName',
  C_DRAWER = 'TlDrawer',
  C_DRAWER_HEAD = 'TlDrawerHead',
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
  },
  mountDrawer = (pop_dom, titleGet, groupGet, onPick, extraClone = null) => {
    let drawer = null
    const open = () => {
        if (!drawer) {
          drawer = Side(pop_dom || $root(), 'left', (body, close) => {
            const group_li = groupGet(),
              total = countPosts(group_li),
              wrap = $div(C_DRAWER),
              head = $div(C_DRAWER_HEAD),
              t_box = $div(C_TITLE),
              t_txt = $span(C_TXT),
              t_cnt = $span(C_BADGE),
              track = $div(C_TRACK),
              d_un_li = []

            $txt(t_txt, titleGet())
            $txt(t_cnt, String(total))
            $add(t_box, t_txt, t_cnt)
            $add(head, t_box)
            if (extraClone) {
              const extra = extraClone()
              if (extra) $add(head, extra)
            }

            mountGroups(
              track,
              group_li,
              (href, name) => {
                close()
                onPick?.(href, name)
              },
              d_un_li
            )

            $add(wrap, head, track)
            $add(body, wrap)

            return $un(d_un_li, () => $rm(body, wrap))
          })
        }
        drawer.open()
      },
      reset = () => {
        drawer?.unmount()
        drawer = null
      }
    return [open, reset]
  }

// Open a left Side sheet holding clones of the SSR tag dropdown and year list; taps on links close it
const sheetOpen = (root, pop_dom) => {
  const side = Side(pop_dom, 'left', (body, close) => {
    const wrap = $div(C_DRAWER),
      track = $one(root, C_TRACK).cloneNode(true),
      tag_el = $one(root, 'TagFilter')?.cloneNode(true)

    if (tag_el) $add(wrap, tag_el)
    $add(wrap, track)
    $add(body, wrap)
    return $un(
      [
        tagFilter(wrap),
        ...$find(track, C_CARD).map((a) => $on(a, 'tap', close))
      ],
      () => $rm(body, wrap)
    )
  })
  side.open()
  return side
}

// Hydrate pre-rendered SSG .Timeline: desktop tag filter plus a mobile archive sheet from the toolbar button
export const timelineHydrate = (root, pop_dom = $root()) => {
  if (!root) return () => {}
  const un_tag = tagFilter(root),
    mob_btn = $one(root, 'TlMobBtn')
  if (!mob_btn) return un_tag

  let side = null
  return $un([
    un_tag,
    $on(mob_btn, 'tap', () => {
      side ??= sheetOpen(root, pop_dom)
      side.open()
    }),
    () => side?.unmount()
  ])
}

// Mount year-grouped frosted-glass Timeline cards and return { setGroups, setActive, setTitle, unmount }
export default (
  dom,
  title = '',
  group_li = [],
  pop_dom = null,
  onPick = null,
  extraRender = null
) => {
  const root = $div(C_ROOT),
    head = $div(C_HEAD),
    title_box = $div(C_TITLE),
    title_txt = $span(C_TXT),
    title_cnt = $span(C_BADGE),
    act = $div(C_ACT),
    mob_btn = $btn(C_MOB_BTN),
    mob_txt = $span('TlMobTxt'),
    mob_cnt = $span(C_BADGE),
    track = $div(C_TRACK),
    host = pop_dom || dom,
    track_un_li = []

  let cur_title = title,
    cur_group_li = group_li,
    card_li = [],
    un_extra = null

  $txt(title_txt, title)
  $txt(mob_txt, title)
  $add(title_box, title_txt, title_cnt)
  $add(mob_btn, mob_txt, mob_cnt)
  $add(act, mob_btn)
  if (typeof extraRender === 'function') {
    const res = extraRender(act)
    if (typeof res === 'function') un_extra = res
  }
  $add(head, title_box, act)
  $add(root, head, track)
  $add(dom, root)

  const [openDrawer, resetDrawer] = mountDrawer(
      host,
      () => cur_title,
      () => cur_group_li,
      (href, name) => {
        setActive(href)
        onPick?.(href, name)
      }
    ),
    setTitle = (next_title = '') => {
      cur_title = next_title
      $txt(title_txt, cur_title)
      $txt(mob_txt, cur_title)
      resetDrawer()
    },
    setActive = (href_or_idx) => {
      const is_num = typeof href_or_idx === 'number'
      let flat_idx = 0
      card_li = card_li.map(([href, , el, name], idx) => {
        const active = is_num ? idx === href_or_idx : href === href_or_idx
        if (el) $toggle(el, C_ACTIVE, active)
        return [href, active, el, name]
      })
      cur_group_li = cur_group_li.map(([year, item_li]) => [
        year,
        item_li.map(([name, dt_s, href, , dt_iso]) => {
          const active = is_num
            ? flat_idx === href_or_idx
            : href === href_or_idx
          ++flat_idx
          return [name, dt_s, href, active, dt_iso]
        })
      ])
      resetDrawer()
    },
    setGroups = (next_group_li = []) => {
      $unClear(track_un_li)
      cur_group_li = next_group_li
      resetDrawer()
      const total = countPosts(next_group_li)
      $txt(title_cnt, String(total))
      $txt(mob_cnt, String(total))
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
    unmount: $un(
      [
        $on(mob_btn, 'tap', openDrawer),
        resetDrawer,
        () => un_extra?.(),
        () => $unClear(track_un_li)
      ],
      () => $rm(dom, root)
    )
  }
}
