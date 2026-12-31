import { $i18n } from '../$i18n/_.js'
import { $add, $attr, $div, $onEsc, $one, $unPush } from '../dom/_.js'
import StepNav from '../StepNav/_.js'

// A late save can refresh data but may never navigate a newer page.
export default (root) => {
  const nav = StepNav(root),
    open = (view, previous) => {
      const page = $div('SettingsPage'),
        content = $div('SettingsContent'),
        back =
          previous &&
          (() => {
            if (
              page.parentNode &&
              !content.inert &&
              !$one(content, 'EditForm')?.inert
            )
              previous()
          }),
        [header, un_li] = nav.open(page, back),
        { init } = header(),
        sync = () => {
          init(title, label)
          $attr(page, 'aria-label', title || fallback)
        },
        setTitle = (text) => {
          title = text
          sync()
        }
      let title = '',
        label,
        fallback
      $add(page, content)
      $attr(page, 'tabindex', -1)
      if (previous) page.focus({ preventScroll: true })
      un_li.push(
        $i18n((back_label, settings) => {
          fallback = settings
          label = back_label
          sync()
        })
      )
      if (previous) un_li.push($onEsc(page, back))
      $unPush(un_li, view(content, setTitle, back))
    }
  return [open, nav.unmount]
}
