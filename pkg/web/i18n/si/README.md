# @webc.site/web

බ්‍රවුසරයේ මුල් DOM ක්‍රියාකාරකම් සඳහා අති සරල මූලික ක්‍රියා පුංචි ගබඩාවක්; වර්ථමාන DOM හෝ ක්‍රියාකාරී වේලාවේ ටෙම්ප්ලේට් විශ්ලේෂණය කිරීමේ වියදම් නොමැත.

සියලු අතුරුමුහුණත් [Lynx](https://lynxjs.org/) ගොඩනැගීම් මාදිලිය යටතේ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) මඟින් සමාන [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) නෝඩ් මූලධාතු වෙත ස්වයංක්‍රීයව සිතියම්ගත කළ හැකිය.

## භාවිතය

ප්‍රදර්ශනය [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) වෙතින් ලබාගත්තකි:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ක්ලික් කිරීමෙන් පිටපත් කිරීමේ ක්‍රියාව සහිත තත්ත්ව තීරුව මවුන්ට් කර අන්මවුන්ට් ශ්‍රිතය ආපසු ලබා දෙයි
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## අතුරුමුහුණත

### නෝඩ් නිර්මාණය

පහත ශ්‍රිතය අදාළ ටැග් මූලද්‍රව්‍යය නිර්මාණය කරන අතර, `cls` හිටි නොහිටි අගයක් ලබා දුන් විට `className` සකසයි:

- `$new(tag, cls)`：ඕනෑම ටැග් නාමයක් අනුව මූලකයක් නිර්මාණය කරයි
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：පොදුවේ භාවිත වන අර්ථවිද්‍යාමය නෝඩ් නිර්මාණය කිරීම
- `$scroll(cls)`：ස්ක්‍රෝල් කළ හැකි කොන්ටේනර් මූලද්‍රව්‍යයක් නිර්මාණය කරයි
- `$root()`：`document.body` ආපසු ලබා දෙයි

### නෝඩ් මෙහෙයුම්

- `$txt(el, text)`：`textContent` සකසයි; `null` හෝ `undefined` යවනු ලැබුවහොත් හිස් අකුරු තාලයක් කරයි
- `$cls(el, cls)`：ද්‍රව්‍යයේ `className` ආවරණය කරයි
- `$attr(el, key, val)`：ගුණාංග අගය ලියයි; `val` `true` වන විට හිස් ගුණාංගයක් ලියන අතර, `false`, `null` හෝ `undefined` වන විට ගුණාංගය ඉවත් කරයි
- `$style(el, style_obj)`：අන්තර්ගත ශෛලී පෙළක් හෝ ශෛලී වස්තුවක් කෙළින්ම ඒකාබද්ධ කිරීමට සහාය දක්වයි
- `$add(parent, ...child_li)`：අවසානයට උප නෝඩ කණ්ඩායමක් එකතු කරයි
- `$ins(parent, child, ref)`：`ref` නෝඩයට පෙර උප නෝඩයක් ඇතුළත් කරයි (`ref` නොදැක්වුවහොත් අවසානයට එකතු කරයි)
- `$rm(parent, child)`：මව් නෝඩයෙන් දක්වා ඇති උප නෝඩය ඉවත් කරයි

### සිදුවීම් නිරීක්ෂණය

- `$on(el, evt, fn)`：සිදුවීම් නිරීක්ෂකයක් බැඳ අයින් කිරීමේ ශ්‍රිතයක් ආපසු ලබා දෙයි; විවිධ ප්ලැට්ෆෝම් අතර එකම විදිහ ලබා දීම සඳහා, `tap` සිදුවීම් නාමය ස්වයංක්‍රීයව බ්‍රවුසරයේ `click` සිදුවීමට සම්පාදනය කරයි
- `$esc(fn)`：`document.body` තුළ `keyup` සිදුවීමේදී `Escape` යතුරු සවිස්තරාත්මකව අනුකරණය කරයි; වර්තමාන ෆෝකස් `INPUT` හෝ `TEXTAREA` තුළ නම් පළමුව ෆෝකස් අහිමි කිරීම සිදු කරයි, නැතහොත් `fn()` ක්‍රියාත්මක කර, අනුබැඳීම අවලංගු කිරීමේ ශ්‍රිතය ආපසු ලබා දෙයි

### css සහ cssLoad

`@webc.site/web/css.js` වෙතින් ආයාත් කරනු ලබයි; ස්වාධීනව පැකේජ කිරීම සහ ඔන්ලයින් URL ආයාත් කිරීමේ සංරචක මඟින් ශෛලීන් ස්වයංක්‍රීයව සවි කිරීමේදී ද්විත්ව සවි කිරීම වැළැක්වීමට:

- `css(txt, root = document)`：පෙළ අනුව `root` හි පිටපත් ඉවත් කරයි; පළමුව `CSSStyleSheet` සහ `adoptedStyleSheets` ඔස්සේ ඇතුළත් කිරීමට උත්සාහ කරයි, ඒවා සහාය නොදක්වන්නේ නම් `<style>` නෝඩයකට ලිවීමට පහළ මට්ටමකට බසියයි
- `cssLoad(url, doc = document)`：සම්මතකරණය කළ URL අනුව ද්‍රව්‍යාංග ප්‍රතික්ෂේප කර, `document.head` වෙත `<link rel="stylesheet">` එක් කරයි

### clipWrite

`@webc.site/web/clip.js` වෙතින් ආයාත් කර, බ්‍රවුසරයේ `navigator.clipboard.writeText(text)` ක්‍රමය කැඳවා පෙළ ලියන්න.

### scrollBind

`@webc.site/web/scroll.js` වෙතින් ආයාත් කරන්න:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` සහ `inner` මත පාවීමේ ඇදීම් සහිත වර්ථුල් ස්ක්‍රෝල් බාර් `bar` / ස්ලයිඩර් `si` බැඳයි; `ResizeObserver` සහ සූක්ෂ්ම කාර්යයන් මඟින් ප්‍රමාණය ස්වයංක්‍රීයව සමකාලීන කරන අතර, `[sync, unmount]` පාලන ටුපල් එක ආපසු ලබා දෙයි.
