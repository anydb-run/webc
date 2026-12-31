import './_.styl'
import './fullBox.styl'
import '../Btn/_.js'
import { $i18n, onLang } from '../$i18n/_.js'
import FullBox from '../Box/full.js'
import { searchHead, searchTrigger } from './control.js'
import {
  $add,
  $attr,
  $div,
  $on,
  $onEsc,
  $toggle,
  $txt,
  $un,
  $unPush
} from '../dom/_.js'
import loadBar from '../Load/bar.js'
import { netError } from '../net/_.js'
import { loadDefault } from '../preload/_.js'
import fullList from './fullList.js'
import ruleMount from './rule.js'

const loadFull = /*#__PURE__*/ loadDefault(() => import('./full.js')),
  countLabel = (groups, lines) => groups + ' · ' + lines,
  expandLabel = (remaining) => (remaining ? '+' + remaining : '−')

// Search cached documents and stream new matches into the same dialog.
export const fullSearchOpen = (
  pop_dom,
  manifestLoad,
  onPick,
  onClose,
  {
    langReady,
    placeholder: customPlaceholder,
    empty: customEmpty,
    badgeOf,
    rulesOf,
    actionLabel = expandLabel,
    summaryLabel = countLabel
  } = {}
) =>
  FullBox(
    (card, close) => {
      const root = $div('Search FullSearch BoxBody'),
        [input, clear] = searchHead(root),
        bar_wrap = $div('FullSearchBar'),
        [setProgress, progress, un_bar] = loadBar(bar_wrap),
        summary = $div('HitSummary'),
        empty_el = $div('SearchEmpty')

      $attr(summary, 'role', 'status')
      $attr(empty_el, 'role', 'status')
      summary.hidden = empty_el.hidden = true
      $add(root, bar_wrap, summary)
      const [onReset, onAppend, onKey, un_list] = fullList(
        root,
        input,
        (row) => {
          onPick?.(row, input.value.trim())
          close()
        },
        badgeOf,
        actionLabel,
        (articles, lines) => {
          summary.hidden = !articles
          $txt(summary, articles ? summaryLabel(articles, lines) : '')
          syncBar()
        }
      )
      $add(root, empty_el)
      let session,
        boot_seq = 0
      const searchInput = () => {
          syncBar()
          session?.search(input.value)
        },
        inputSet = (value) => {
          input.value = value
          searchInput()
          input.focus()
        },
        [rules, rulesRender, un_rules] = rulesOf
          ? ruleMount(root, rulesOf, inputSet)
          : [],
        syncBar = () => {
          const query = input.value.trim()
          empty_el.hidden = !query || !summary.hidden || progress.value < 1
          if (rules) rules.hidden = Boolean(query)
          $toggle(bar_wrap, 'Show', Boolean(query) && progress.value < 1)
        },
        handleProgress = (ratio) => {
          setProgress(ratio)
          syncBar()
        },
        placeholderSet = (text) => {
          $attr(input, 'placeholder', text)
          $attr(input, 'aria-label', text)
        },
        bootLang = async (lang) => {
          const seq = ++boot_seq
          session?.close()
          session = null
          setProgress(0)
          onReset([])
          let modules
          try {
            modules = await Promise.all([loadFull(), langReady?.(lang)])
          } catch (err) {
            if (seq === boot_seq) {
              close()
              netError(err.request ?? '', err)
            }
            return
          }
          if (seq !== boot_seq) return
          const [create] = modules
          if (customPlaceholder) placeholderSet(customPlaceholder())
          if (customEmpty) $txt(empty_el, customEmpty())
          rulesRender?.(lang)
          session = create(lang, manifestLoad, {
            onProgress: handleProgress,
            onInvalidate: bootLang,
            onReset,
            onAppend
          })
          void session.start()
          if (input.value.trim()) session.search(input.value)
        },
        un_lang = $i18n((search, empty) => {
          if (!customPlaceholder) placeholderSet(search)
          if (!customEmpty) $txt(empty_el, empty)
        })

      $add(card, root)
      const un_li = [
        () => {
          ++boot_seq
          session?.close()
        },
        un_bar,
        un_list,
        un_lang,
        onLang(bootLang),
        $on(clear, 'tap', () => inputSet('')),
        $on(input, 'input', searchInput),
        $on(input, 'keydown', onKey),
        $onEsc(input, close)
      ]
      $unPush(un_li, un_rules)
      input.focus()
      return $un(un_li)
    },
    pop_dom,
    onClose
  )

// Load document search on first use.
export default (dom, pop_dom, manifestLoad, onPick, opt) => {
  return searchTrigger(dom, loadFull, (reset) =>
    fullSearchOpen(pop_dom, manifestLoad, onPick, reset, opt)
  )
}
