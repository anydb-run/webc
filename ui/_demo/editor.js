import './editor.styl'
import './_.js'
import '../Btn/_.js'
import '../Input/_.js'
import Copy from '../Copy/_.js'
import TabLine from '../TabLine/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $new,
  $on,
  $span,
  $toggle,
  $txt,
  $unRoot
} from '../dom/_.js'

// The first language change on a server-rendered page remounts the demo.
export default ({ name, sample_li, render, localize, rows }) => {
  let saved_idx = 0,
    saved_li = sample_li

  return (dom) => {
    const wrap = $div(name + 'Demo DemoEditor DemoCol'),
      preview = $div('DemoPreview'),
      note = $div('DemoMsg'),
      output = $div('DemoOutput'),
      row = $div('DemoRow'),
      title = $span(),
      reset = $btn('Btn Sm'),
      input = $new('textarea', 'Input Mono'),
      draft_li = [...saved_li]
    let current = saved_idx,
      empty_text = '',
      invalid_text = '',
      errorText

    const refresh = () => {
        const value = input.value.trim()
        let html = '',
          message = ''
        if (value) {
          try {
            html = render(value)
            if (!html) message = invalid_text
          } catch (err) {
            message = errorText?.(err) || invalid_text
          }
        }
        output.innerHTML = html
        $txt(note, value ? message : empty_text)
        $toggle(note, 'InputError', Boolean(message))
        $attr(input, 'aria-invalid', message ? 'true' : null)
        reset.disabled = input.value === sample_li[current]
      },
      select = (idx) => {
        current = idx
        input.value = draft_li[idx]
        refresh()
      },
      [init, , un_tab] = TabLine(
        wrap,
        sample_li.map((_, i) => i),
        current,
        select
      )

    $attr(output, 'dir', 'ltr')
    $attr(note, 'role', 'status')
    $attr(input, 'dir', 'ltr')
    $attr(input, 'autocapitalize', 'off')
    $attr(input, 'autocorrect', 'off')
    input.spellcheck = false
    input.rows = rows
    $add(preview, output, note)
    $add(row, title, reset)
    $add(wrap, preview, row, input)
    $add(dom, wrap)
    input.value = draft_li[current]

    return $unRoot(wrap, [
      () => {
        saved_idx = current
        saved_li = draft_li
      },
      un_tab,
      Copy(row, () => input.value),
      $on(input, 'input', () => {
        draft_li[current] = input.value
        refresh()
      }),
      $on(reset, 'tap', () => {
        draft_li[current] = sample_li[current]
        select(current)
      }),
      localize((examples, labels, source, restore, empty, invalid, error) => {
        init(examples, labels)
        $txt(title, source)
        $attr(input, 'aria-label', source)
        $txt(reset, restore)
        empty_text = empty
        invalid_text = invalid
        errorText = error
        refresh()
      })
    ])
  }
}
