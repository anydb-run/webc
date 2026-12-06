import './_.styl'
import { $add, $div, $new, $rm, $txt } from '@webc.site/web'

const C_ROOT = 'H1',
  C_BRIEF = 'Brief'

// Mount centered metallic gradient title and subtitle, returning [setTitle, setBrief, unmount]
export default (dom, title = '', brief = '') => {
  const root = $div(C_ROOT),
    h1 = $new('h1'),
    sub = $div(C_BRIEF),
    setTitle = (val) => $txt(h1, val),
    setBrief = (val) => $txt(sub, val)

  setTitle(title)
  setBrief(brief)
  $add(root, h1, sub)
  $add(dom, root)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    $rm(dom, root)
  }

  return [setTitle, setBrief, unmount]
}
