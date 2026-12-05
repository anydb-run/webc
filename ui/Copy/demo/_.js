import './_.styl'
import { $add, $b, $div, $on, $span, $txt } from '@webc.site/web'
import { langSet } from '@webc.site/i18n'
import Copy from '../_.js'

// Standalone demo page with mock text and live language switcher
export default (dom) => {
  const wrap = $div('CopyDemo'),
    bar = $div('Bar'),
    btn_zh = $b('LangBtn'),
    btn_en = $b('LangBtn'),
    preview = $div('Preview'),
    sample = $span('Sample'),
    slot = $div(),
    text = 'https://webc.site'

  $txt(btn_zh, '中文')
  $txt(btn_en, 'English')
  $txt(sample, text)

  $add(bar, btn_zh, btn_en)
  $add(preview, sample, slot)
  $add(wrap, bar, preview)
  $add(dom, wrap)

  const un_zh = $on(btn_zh, 'tap', () => langSet('zh')),
    un_en = $on(btn_en, 'tap', () => langSet('en')),
    un_copy = Copy(slot, () => text)

  return () => {
    un_zh()
    un_en()
    un_copy()
  }
}
