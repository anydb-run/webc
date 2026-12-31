import { $i18n } from '../$i18n/_.js'
import { $un } from '../dom/_.js'
import { loadCached } from '../preload/_.js'
import ContactList from './ContactList.js'

const target = (InputPhone, form) => {
  const { input, init, number, unmount } = InputPhone(form)
  return [input, number, $un([unmount, $i18n((new_phone) => init(new_phone))])]
}

const labels = (init) =>
  $i18n(
    (
      phone,
      primary_phone,
      promote_phone,
      add_phone,
      invalid_contact,
      edit_contact
    ) =>
      init(
        phone,
        primary_phone,
        promote_phone,
        add_phone,
        invalid_contact,
        edit_contact
      )
  )

const loadTarget = /*#__PURE__*/ loadCached(async () =>
  target.bind(null, (await import('../InputPhone/_.js')).default)
)

export default /*#__PURE__*/ ContactList.bind(null, loadTarget, labels)
