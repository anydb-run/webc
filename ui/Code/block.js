import { $add, $attr, $new, $txt } from '../dom/_.js'

// The text is readable before clipboard controls are available.
export default (root, text, lang, inline = false, cls) => {
  const code = $new('code')
  if (lang) $attr(code, 'data-lang', lang)
  $txt(code, text)
  if (inline) $add(root, code)
  else {
    const pre = $new('pre', cls)
    $add(pre, code)
    $add(root, pre)
  }
  return code
}
