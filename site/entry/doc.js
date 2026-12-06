import './base.js'
import '../../ui/Md/_.styl'
import { $add, $div, $on } from '@webc.site/web'
import Copy from '../../ui/Copy/_.js'
import { pjaxHook } from '../../ui/pjax/_.js'
import Side from '../../ui/Side/_.js'

pjaxHook('doc', (main) => {
  const un_li = []

  // Attach floating Copy island onto every statically rendered <pre class="MdCode"> block
  for (const pre of main.querySelectorAll('article.Md pre.MdCode')) {
    if (pre.parentNode?.className?.includes('MdCodeWrap')) continue
    const wrap = $div('MdCodeWrap'),
      code_el = pre.querySelector('code'),
      code_txt = (code_el || pre).textContent || ''
    pre.parentNode.insertBefore(wrap, pre)
    $add(wrap, pre)
    const copy_box = $div('MdCodeCopy')
    $add(wrap, copy_box)
    const [, un_copy] = Copy(copy_box, () => code_txt)
    if (typeof un_copy === 'function') un_li.push(un_copy)
  }

  // Highlight active TOC heading link while scrolling long documents
  const toc_li = [...main.querySelectorAll('.TocNav a')]
  if (toc_li.length > 0) {
    const head_li = toc_li
        .map((a) => {
          const id = a.getAttribute('href')?.slice(1) || '',
            el = id ? document.getElementById(id) : null
          return el ? [a, el] : null
        })
        .filter(Boolean),
      syncToc = () => {
        const top = window.scrollY + 110
        let cur = head_li[0]?.[0] || null
        for (const [a, el] of head_li) {
          if (el.getBoundingClientRect().top + window.scrollY <= top) cur = a
        }
        toc_li.forEach((a) => a.classList.toggle('A', a === cur))
      }
    syncToc()
    window.addEventListener('scroll', syncToc, { passive: true })
    un_li.push(() => window.removeEventListener('scroll', syncToc))
  }

  // Blog mobile horizontal strip centering and full archive drawer powered by ui/Side
  const blog_side = main.querySelector('#BlogSide'),
    blog_timeline = main.querySelector('#BlogTimeline'),
    blog_mob_btn = main.querySelector('#BlogMobBtn')

  if (blog_side && blog_timeline && blog_mob_btn) {
    const active_card = blog_timeline.querySelector('.BlogCard.A')
    if (active_card && window.innerWidth <= 860) {
      const left =
        active_card.offsetLeft -
        (blog_timeline.clientWidth - active_card.clientWidth) / 2
      blog_timeline.scrollLeft = Math.max(0, left)
    }

    let blog_drawer = null
    const drawerOpen = () => {
      if (!blog_drawer) {
        blog_drawer = Side(document.body, 'left', (body, close) => {
          const wrap = $div('BlogDrawer'),
            head = $div('BlogDrawerHead'),
            title_src = blog_side.querySelector('.BlogSideTitle'),
            rss_src = blog_side.querySelector('.BlogRss')
          if (title_src) $add(head, title_src.cloneNode(true))
          if (rss_src) $add(head, rss_src.cloneNode(true))
          const cloned_list = blog_timeline.cloneNode(true)
          cloned_list.removeAttribute('id')
          for (const a of cloned_list.querySelectorAll('a.BlogCard')) {
            $on(a, 'tap', () => close())
          }
          $add(wrap, head, cloned_list)
          $add(body, wrap)
        })
      }
      blog_drawer.open()
    }

    un_li.push($on(blog_mob_btn, 'tap', drawerOpen))
    un_li.push(() => {
      blog_drawer?.unmount()
      blog_drawer = null
    })
  }

  return () => {
    for (let i = un_li.length - 1; i >= 0; --i) un_li[i]()
  }
})
