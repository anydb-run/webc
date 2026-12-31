import { $i18n } from '../$i18n/_.js'
import { $on, $toggle, $un, $unPush } from '../dom/_.js'
import Avatar from '../Avatar/_.js'
import { loadDefault } from '../preload/_.js'
import { lazyView } from '../lazyMount/_.js'
import picker from '../ImgCrop/picker.js'
import { editForm, editLine } from '../EditRow/_.js'

const loadImgCrop = /*#__PURE__*/ loadDefault(() => import('../ImgCrop/_.js')),
  editor = (
    ImgCrop,
    upload,
    uid,
    min_size,
    crop_mode,
    initial_frame,
    prev_url,
    form,
    url,
    save
  ) => {
    const { stage, file, crop, unmount } = ImgCrop(
        form,
        url,
        (ready) => {
          save.disabled = !ready
        },
        min_size,
        initial_frame
      ),
      submit = async () => {
        if (crop_mode) {
          const meta = crop()
          return meta ? (await upload(uid, meta, prev_url)) || null : null
        }
        const image = await file()
        return image ? (await upload(uid, image)) || null : null
      }
    return [stage, submit, unmount]
  }

export default (
  upload,
  render = Avatar,
  source = (url) => url,
  min_size,
  crop_mode = false,
  dom,
  url,
  uid,
  changed,
  open
) => {
  const crop = (src, release, initial_frame) =>
      open((body, setTitle, back) => {
        const saved = (next) => {
            changed(next)
            back()
          },
          drop = lazyView(
            body,
            loadImgCrop,
            (ImgCrop) =>
              editForm(
                body,
                editor.bind(
                  null,
                  ImgCrop,
                  upload,
                  uid,
                  min_size,
                  crop_mode,
                  initial_frame,
                  url
                ),
                src,
                saved,
                back
              )[1]
          )
        return $un([
          () => release?.(),
          drop,
          $i18n((crop_avatar) => setTitle(crop_avatar))
        ])
      }),
    edit = () => {
      if (!url) return choose()
      const resolved = source(url, row.leading)
      if (Array.isArray(resolved))
        return crop(resolved[0], undefined, resolved[1])
      return crop(resolved)
    },
    row = editLine(dom, edit, url ? 'end' : 'start'),
    un_li = [
      row.unmount,
      $on(url ? row.leading : row.info, 'tap', edit),
      $i18n((avatar, upload_avatar, crop_avatar) =>
        row.init(url ? '' : avatar, '', url ? crop_avatar : upload_avatar)
      )
    ]
  let choose
  if (url) {
    $toggle(row.leading, 'SettingsAvatar', true)
    $toggle(row.root, 'AvatarRow', true)
    $toggle(row.trigger, 'Raised', true)
    $unPush(un_li, render(row.leading, url))
  } else {
    const [pick, drop] = picker(row.root, (file) => {
      const src = URL.createObjectURL(file)
      crop(src, () => URL.revokeObjectURL(src))
    })
    choose = pick
    $toggle(row.info, 'AvatarUpload', true)
    un_li.push(drop)
  }
  return $un(un_li)
}
