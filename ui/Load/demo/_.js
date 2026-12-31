import './_.styl'
import '../_.js'
import loadBar from '../bar.js'
import skeleton, { MAX_ROWS } from '../skeleton.js'
import '../../Btn/_.js'
import '../../_demo/_.js'
import Switch from '../../Switch/_.js'
import {
  $add,
  $attr,
  $btn,
  $clear,
  $div,
  $new,
  $on,
  $span,
  $txt,
  $unRoot
} from '../../dom/_.js'
import { $i18n, LANG } from '../../$i18n/_.js'

const slider = (host, cls, min, max, step, initial) => {
  const label = $new('label', cls),
    caption = $span(),
    input = $new('input'),
    value = $span('RangeValue')
  input.type = 'range'
  input.min = min
  input.max = max
  input.step = step
  input.value = initial
  $attr(value, 'aria-hidden', 'true')
  $add(label, caption, input, value)
  $add(host, label)

  let fmt
  const update = () => {
      if (!fmt) return
      const text = fmt.format(input.value)
      $txt(value, text)
      $attr(input, 'aria-valuetext', text)
    },
    init = (text, format) => {
      $txt(caption, text)
      fmt = format
      update()
    }
  return [input, init, $on(input, 'input', update)]
}

export default (dom) => {
  const wrap = $div('DemoCol LoadDemo'),
    sizes = $div('DemoRow Sizes'),
    labels = ['Load Sm', 'Load', 'Load Big'].map((cls) => {
      const chip = $div('Chip'),
        label = $span()
      $add(chip, $span(cls), label)
      $add(sizes, chip)
      return label
    }),
    panel = $div('DemoCol PreviewPanel'),
    header = $div('DemoRow'),
    preview = $div('Preview'),
    bar_wrap = $div('BarPreview'),
    [setBar, , un_bar] = loadBar(bar_wrap),
    bar_pct = $span('BarPct'),
    done_el = $div('DemoMsg'),
    control = $div('LoadControl'),
    [count, rowInit, rowDrop] = slider(
      control,
      'RowCount',
      '1',
      MAX_ROWS,
      '1',
      '1'
    ),
    [range, timeInit, timeDrop] = slider(
      control,
      'Duration',
      '0.5',
      '10',
      '0.5',
      '3'
    ),
    replay_btn = $btn('Btn Main Multiline')
  $attr(preview, 'aria-live', 'polite')

  let timer,
    raf_id,
    pct_fmt = new Intl.NumberFormat(LANG || undefined, { style: 'percent' }),
    progress
  const stop = () => {
      clearTimeout(timer)
      if (raf_id) cancelAnimationFrame(raf_id)
      raf_id = 0
    },
    showBar = (ratio) => {
      setBar(ratio)
      const percent = Math.round(ratio * 100)
      if (progress !== percent) $txt(bar_pct, pct_fmt.format(ratio))
      progress = percent
    },
    draw = () => {
      preview.style.setProperty('--row-count', count.value)
      $clear(preview)
      skeleton(Number(count.value))(preview)
    },
    show = () => {
      stop()
      draw()
      if (pin.checked) {
        showBar(0.62)
        return
      }
      const total_ms = Math.max(1, Number(range.value) * 1000),
        start = performance.now(),
        step = (now) => {
          const ratio = Math.max(0, Math.min(1, (now - start) / total_ms))
          showBar(ratio)
          if (ratio < 1) raf_id = requestAnimationFrame(step)
          else {
            raf_id = 0
            preview.replaceChildren(done_el)
          }
        }
      showBar(0)
      if (globalThis.requestAnimationFrame) raf_id = requestAnimationFrame(step)
      else
        timer = setTimeout(() => {
          showBar(1)
          preview.replaceChildren(done_el)
        }, total_ms)
    },
    [pin, setLabel, drop] = Switch(header, true, show)
  $add(bar_wrap, bar_pct)
  $add(header, replay_btn)
  $add(panel, header, control, bar_wrap, preview)
  $add(wrap, sizes, panel)
  $add(dom, wrap)
  show()

  return $unRoot(wrap, [
    stop,
    un_bar,
    drop,
    rowDrop,
    timeDrop,
    $on(count, 'input', () => {
      if (done_el.parentNode) {
        pin.checked = true
        show()
      } else draw()
    }),
    $on(range, 'change', () => {
      if (!pin.checked) show()
    }),
    $on(replay_btn, 'click', () => {
      pin.checked = false
      show()
    }),
    $i18n((sm, md, big, replay, done, hold, duration, row_count) => {
      $txt(labels[0], sm)
      $txt(labels[1], md)
      $txt(labels[2], big)
      $txt(replay_btn, replay)
      $txt(done_el, done)
      setLabel(hold)
      const lang = LANG || undefined
      rowInit(row_count, new Intl.NumberFormat(lang))
      timeInit(
        duration,
        new Intl.NumberFormat(lang, {
          style: 'unit',
          unit: 'second'
        })
      )
      pct_fmt = new Intl.NumberFormat(lang, { style: 'percent' })
      $txt(bar_pct, pct_fmt.format(progress / 100))
    })
  ])
}
