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
  $get,
  $has,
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
import tagFilter from './tag.js'

const C_ROOT = 'Timeline',
  C_HEAD = 'TlHead',
  C_TITLE = 'TlTitle',
  C_TXT = 'TlTxt',
  C_BADGE = 'Badge',
  C_ACT = 'TlAct',
  C_MOB_BTN = 'Btn Pill TlMobBtn',
  C_ICO = 'Ico',
  C_TRACK = 'TlTrack',
  C_YEAR = 'TlYear',
  C_YEAR_HEAD = 'TlYearHead',
  C_YEAR_TXT = 'TlYearTxt',
  C_YEAR_LINE = 'TlYearLine',
  C_LIST = 'TlList',
  C_CARD = 'TlCard',
  C_DATE = 'TlDate',
  C_NAME = 'TlName',
  C_DRAWER = 'TlDrawer',
  C_DRAWER_HEAD = 'TlDrawerHead',
  C_ACTIVE = 'A',
  MOBILE_MAX_W = 860,
  countPosts = (group_li) =>
    group_li.reduce((n, [, item_li]) => n + item_li.length, 0),
  centerActiveCard = (track_el) => {
    if (!track_el) return
    const active_card = $find(track_el, C_CARD).find((el) => $has(el, C_ACTIVE))
    if (!active_card) return
    const win_w = globalThis.window?.innerWidth ?? 9999
    if (win_w > MOBILE_MAX_W) return
    const left =
      (active_card.offsetLeft || 0) -
      ((track_el.clientWidth || 0) - (active_card.clientWidth || 0)) / 2
    track_el.scrollLeft = Math.max(0, left)
  },
  readDomGroups = (track_el) =>
    $find(track_el, C_YEAR).map((yr_el) => {
      const year = $one(yr_el, C_YEAR_TXT)?.textContent?.trim() || '',
        item_li = $find(yr_el, C_CARD).map((card_el) => {
          const href = $get(card_el, 'href'),
            date_el = $one(card_el, C_DATE),
            date_short = date_el?.textContent?.trim() || '',
            date_iso = $get(date_el, 'datetime') || date_short,
            name = $one(card_el, C_NAME)?.textContent?.trim() || '',
            active = $has(card_el, C_ACTIVE)
          return [name, date_short, href, active, date_iso]
        })
      return [year, item_li]
    }),
  mountGroups = (track_el, group_li, onPick, un_li) => {
    $clear(track_el)
    const card_li = []
    group_li.forEach(([year, post_li = []]) => {
      const yr_sec = $div(C_YEAR)
      if (year) {
        const yhead = $div(C_YEAR_HEAD),
          ytxt = $span(C_YEAR_TXT),
          yline = $div(C_YEAR_LINE)
        $txt(ytxt, year)
        $add(yhead, ytxt, yline)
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

// Hydrate pre-rendered SSG .Timeline sidebar with mobile snap-centering and Side archive drawer
export const timelineHydrate = (root, pop_dom = $root(), onPick = null) => {
  if (!root) return () => {}
  const track_el = $one(root, C_TRACK),
    mob_btn = $one(root, 'TlMobBtn')
  if (!track_el) return () => {}

  centerActiveCard(track_el)
  const un_tag = tagFilter(root)
  if (!mob_btn) return un_tag

  const title = $one(root, 'TlMobTxt')?.textContent?.trim() || '',
    group_li = readDomGroups(track_el),
    act_el = $one(root, C_ACT),
    extra_src = [...(act_el?.children || [])].find(
      (el) => !$has(el, 'TlMobBtn')
    ),
    [openDrawer, un_drawer] = mountDrawer(
      pop_dom,
      () => title,
      () => group_li,
      onPick,
      extra_src && typeof extra_src.cloneNode === 'function'
        ? () => extra_src.cloneNode(true)
        : null
    )

  return $un([un_tag, $on(mob_btn, 'tap', openDrawer), un_drawer])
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
    mob_ico = $span(C_ICO),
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
  $add(mob_btn, mob_ico, mob_txt, mob_cnt)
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
      centerActiveCard(track)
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
