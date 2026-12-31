import './_.styl'
import { lazyView } from '../lazyMount/_.js'
import { $i18n } from '../$i18n/_.js'
import { $add, $div, $find, $txt, $un, $unPush, $unRoot } from '../dom/_.js'
import { hook } from '../rx/_.js'
import pageNew from './page.js'
import Name from './Name.js'
import Avatar from './Avatar.js'
import Email from './Email.js'
import Phone from './Phone.js'
import Password from './Password.js'

const NAME = 0,
  EMAIL = 1,
  PHONE = 2,
  AVATAR = 3,
  PASSWORD = 4,
  field = (index, mount) => (dom, uid, profile, onSaved, open) =>
    mount(
      dom,
      profile[index],
      uid,
      (value) => {
        profile[index] = value
        onSaved?.()
      },
      open
    ),
  contactField = (index, mount, send, save, promote, remove) =>
    field(index, mount.bind(null, send, save, promote, remove)),
  settingsMount = (load, field_li, subscribe, dom, uid, onSaved, onBack) => {
    const root = $div('UserConf'),
      [show, close] = pageNew(root),
      home = () => show(overview, onBack),
      open = (view, previous = home) => show(view, previous),
      overview = (body) => {
        const un_li = [],
          add = (mount) =>
            $unPush(un_li, mount(body, uid, profile, onSaved, open))
        field_li.forEach(add)
        un_li.push(subscribe(add))
        if (focus_index >= 0) {
          $find(body, 'EditStart')[focus_index]?.focus({ preventScroll: true })
          focus_index = -1
        }
        un_li.push(() => {
          focus_index = $find(body, 'EditStart').indexOf(document.activeElement)
        })
        return $un(un_li)
      },
      loading = (body) =>
        lazyView(
          body,
          load.bind(null, uid),
          (data) => {
            profile = [...data]
            home()
          },
          {
            failed: (retry) => $i18n((retry_load) => $txt(retry, retry_load)),
            target: body
          }
        )
    let profile,
      focus_index = -1
    $add(dom, root)
    show(loading, onBack)
    return $unRoot(root, [close])
  }

export const nameField = (save) => field(NAME, Name.bind(null, save)),
  avatarField = (upload, render, source, min_size) =>
    field(AVATAR, Avatar.bind(null, upload, render, source, min_size, false)),
  avatarCropField = (upload, render, source, min_size) =>
    field(AVATAR, Avatar.bind(null, upload, render, source, min_size, true)),
  emailField = /*#__PURE__*/ contactField.bind(null, EMAIL, Email),
  phoneField = /*#__PURE__*/ contactField.bind(null, PHONE, Phone),
  passwordField = (save) => field(PASSWORD, Password.bind(null, save)),
  init = (load) => {
    const field_li = [],
      [subscribe, append] = hook(),
      mount = settingsMount.bind(null, load, field_li, subscribe)
    mount.push = (...added_li) => {
      field_li.push(...added_li)
      added_li.forEach(append)
      return mount
    }
    return mount
  }
