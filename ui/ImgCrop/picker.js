import { $i18n } from '../$i18n/_.js'
import { $add, $attr, $new, $on, $rm, $txt, $un } from '../dom/_.js'
import { errorBox } from '../Input/_.js'

const TYPE_LI = ['image/jpeg', 'image/png', 'image/webp']

// The native picker must open synchronously within the user's click.
export default (dom, onFile) => {
  const input = $new('input', 'CropFile'),
    error = errorBox('CropFileError'),
    pick = () => {
      input.value = ''
      input.click()
    }
  let invalid
  input.type = 'file'
  input.hidden = true
  input.accept = TYPE_LI.join(',')
  $add(dom, input, error)
  return [
    pick,
    $un(
      [
        $i18n((choose_image, invalid_image) => {
          $attr(input, 'aria-label', choose_image)
          invalid = invalid_image
          if (error.textContent) $txt(error, invalid)
        }),
        $on(input, 'change', () => {
          const [file] = input.files
          if (!file) return
          if (!TYPE_LI.includes(file.type)) return $txt(error, invalid)
          $txt(error, '')
          onFile(file)
        })
      ],
      () => {
        $rm(input)
        $rm(error)
      }
    )
  ]
}
