import './_.styl'
import '../Badge/_.js'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $btn,
  $div,
  $new,
  $on,
  $rm,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
import Side from '../Side/_.js'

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
  hasClass = (el, cls) =>
    String(el?.className || '')
      .split(/\s+/)
      .includes(cls),
  findByClass = (root, cls) => {
    const out_li = [],
      walk = (node) => {
        if (hasClass(node, cls)) out_li.push(node)
        for (const child of node?.children || []) walk(child)
      }
    walk(root)
    return out_li
  },
  centerActiveCard = (track_el) => {
    if (!track_el) return
    const active_card = findByClass(track_el, C_CARD).find((el) =>
      hasClass(el, C_ACTIVE)
    )
    if (!active_card) return
    const win_w = globalThis.window?.innerWidth ?? 9999
    if (win_w > MOBILE_MAX_W) return
    const left =
      (active_card.offsetLeft || 0) -
      ((track_el.clientWidth || 0) - (active_card.clientWidth || 0)) / 2
    track_el.scrollLeft = Math.max(0, left)
  },
  readDomGroups = (track_el) =>
    findByClass(track_el, C_YEAR).map((yr_el) => {
      const year = findByClass(yr_el, C_YEAR_TXT)[0]?.textContent?.trim() || '',
        item_li = findByClass(yr_el, C_CARD).map((card_el) => {
          const href =
              card_el.getAttribute?.('href') ??
              card_el.attrs?.get?.('href') ??
              '',
            date_el = findByClass(card_el, C_DATE)[0],
            date_short = date_el?.textContent?.trim() || '',
            date_iso =
              date_el?.getAttribute?.('datetime') ??
              date_el?.attrs?.get?.('datetime') ??
              date_short,
            name = findByClass(card_el, C_NAME)[0]?.textContent?.trim() || '',
            active = hasClass(card_el, C_ACTIVE)
          return [name, date_short, href, active, date_iso]
        })
      return [year, item_li]
    }),
  clearNode = (el) => {
    while (el?.children?.length) $rm(el, el.children[0])
  },
  mountGroups = (track_el, group_li, onPick, un_li) => {
    clearNode(track_el)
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
            if (date_iso || date_short)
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
  mountDrawer = (pop_dom, title, group_get, onPick, extraClone = null) => {
    let drawer = null
    const open = () => {
        if (!drawer) {
          drawer = Side(
            pop_dom || globalThis.document?.body,
            'left',
            (body, close) => {
              const groups = group_get(),
                total = groups.reduce((n, [, items]) => n + items.length, 0),
                wrap = $div(C_DRAWER),
                head = $div(C_DRAWER_HEAD),
                t_box = $div(C_TITLE),
                t_txt = $span(C_TXT),
                t_cnt = $span(C_BADGE),
                track = $div(C_TRACK),
                d_un_li = []

              $txt(t_txt, title)
              $txt(t_cnt, String(total))
              $add(t_box, t_txt, t_cnt)
              $add(head, t_box)
              if (extraClone) {
                const extra = extraClone()
                if (extra) $add(head, extra)
              }

              mountGroups(
                track,
                groups,
                (href, name) => {
                  close()
                  onPick?.(href, name)
                },
                d_un_li
              )

              $add(wrap, head, track)
              $add(body, wrap)

              return () => {
                d_un_li.forEach((un) => un())
                $rm(body, wrap)
              }
            }
          )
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
export const timelineHydrate = (
  root,
  pop_dom = globalThis.document?.body,
  onPick = null
) => {
  if (!root) return () => {}
  const track_el = findByClass(root, C_TRACK)[0],
    mob_btn = findByClass(root, 'TlMobBtn')[0]
  if (!track_el) return () => {}

  centerActiveCard(track_el)
  if (!mob_btn) return () => {}

  const title = findByClass(root, C_TXT)[0]?.textContent?.trim() || '',
    group_li = readDomGroups(track_el),
    act_el = findByClass(root, C_ACT)[0],
    extra_src = [...(act_el?.children || [])].find(
      (el) => !hasClass(el, 'TlMobBtn')
    ),
    [openDrawer, un_drawer] = mountDrawer(
      pop_dom,
      title,
      () => group_li,
      onPick,
      extra_src && typeof extra_src.cloneNode === 'function'
        ? () => extra_src.cloneNode(true)
        : null
    ),
    un_btn = $on(mob_btn, 'tap', openDrawer)

  return () => {
    un_btn()
    un_drawer()
  }
}

// Mount year-grouped frosted-glass Timeline cards with responsive mobile snap strip and archive drawer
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
    host = pop_dom || dom

  let cur_groups = group_li,
    card_li = [],
    track_un_li = [],
    un_extra = null,
    mounted = true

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
      title,
      () => cur_groups,
      (href, name) => {
        setActive(href)
        onPick?.(href, name)
      }
    ),
    setActive = (href_or_idx) => {
      card_li = card_li.map(([href, , el, name], idx) => {
        const active =
          typeof href_or_idx === 'number'
            ? idx === href_or_idx
            : href === href_or_idx
        if (el) $toggle(el, C_ACTIVE, active)
        return [href, active, el, name]
      })
      cur_groups = cur_groups.map(([year, items]) => [
        year,
        items.map(([name, dt_s, href, , dt_iso]) => [
          name,
          dt_s,
          href,
          typeof href_or_idx === 'string' && href === href_or_idx,
          dt_iso
        ])
      ])
      resetDrawer()
    },
    setGroups = (next_groups = []) => {
      track_un_li.forEach((un) => un())
      track_un_li = []
      cur_groups = next_groups
      resetDrawer()
      const total = next_groups.reduce((n, [, items]) => n + items.length, 0)
      $txt(title_cnt, String(total))
      $txt(mob_cnt, String(total))
      card_li = mountGroups(
        track,
        next_groups,
        (href, name) => {
          setActive(href)
          onPick?.(href, name)
        },
        track_un_li
      )
      centerActiveCard(track)
    },
    un_mob = $on(mob_btn, 'tap', openDrawer)

  setGroups(group_li)

  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_mob()
    un_extra?.()
    track_un_li.forEach((un) => un())
    resetDrawer()
    $rm(dom, root)
  }

  return [setGroups, setActive, unmount]
}
