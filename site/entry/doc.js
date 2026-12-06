import './base.js'
import '../../ui/Md/_.styl'
import { $add, $div, $on } from '@webc.site/web'
import Copy from '../../ui/Copy/_.js'
import Side from '../../ui/Side/_.js'

// Attach floating Copy island onto every statically rendered <pre class="MdCode"> block
for (const pre of document.querySelectorAll('article.Md pre.MdCode')) {
  if (pre.parentNode?.className?.includes('MdCodeWrap')) continue
  const wrap = $div('MdCodeWrap'),
    code_el = pre.querySelector('code'),
    code_txt = (code_el || pre).textContent || ''
  pre.parentNode.insertBefore(wrap, pre)
  $add(wrap, pre)
  const copy_box = $div('MdCodeCopy')
  $add(wrap, copy_box)
  Copy(copy_box, () => code_txt)
}

// Highlight active TOC heading link while scrolling long documents
const toc_li = [...document.querySelectorAll('.TocNav a')]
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
}

// Blog mobile horizontal strip centering and full archive drawer powered by ui/Side
const blog_side = document.getElementById('BlogSide'),
  blog_timeline = document.getElementById('BlogTimeline'),
  blog_mob_btn = document.getElementById('BlogMobBtn')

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

  $on(blog_mob_btn, 'tap', drawerOpen)
}
