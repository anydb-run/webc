# @webc.site/web

બ્રાઉઝરના નેટિવ DOM માટે નીચ્ચતમ ઓપરેશનલ પ્રિમિટિવ્સ લાઇબ્રેરી, વર્ચ્યુઅલ DOM અને રનટાઇમ ટેમ્પલેટ પાર્સિંગ ઓવરહેડ વગર.

બધાં ઇન્ટરફેસ [Lynx](https://lynxjs.org/) બિલ્ડ મોડમાં [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) દ્વારા સમાન [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) નોડ પ્રિમિટિવ્સમાં આપોઆપ મેપ થઈ શકે છે.

## ઉપયોગ

પ્રદર્શન [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) માંથી:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ક્લિક-કોપી એક્શન વાળો સ્ટેટસ બાર મોન્ટ કરો અને યુનમાઉન્ટ ફંક્શન ઈશ્ત્વર કરો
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

## ઇન્ટરફેસ

### નોડ સર્જન

નીચેની ફંક્શન અનુરૂપ ટેગ ઘટક બનાવે છે, અને ખાલી ન હોય એવો `cls` પસંદ કરેલ એસ્યારાં `className` સેટ કરે છે:

- `$new(tag, cls)`: કોઈપણ ટેગ નામ પ્રમાણે ઘટક બનાવો
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: સામાન્ય સેમૅન્ટિક નોડ બનાવો
- `$scroll(cls)`: સ્ક્રોલ કંટેનર ઘટક બનાવો
- `$root()`: `document.body` ફેવે કરવું

### નોડ ઓપરેશન

- `$txt(el, text)`: `textContent` સેટ કરો; `null` અથવા `undefined` પસંદ કરેલ એસ્યારાં ખાલી સ્ટ્રિંગ મૂકો
- `$cls(el, cls)`: ઘટકનું `className` ઓવરરાઇટ કરો
- `$attr(el, key, val)`: એટ્રિબ્યૂટ મૂલ્ય લખો; `val` એ `true` હોય ત્યારે ખાલી એટ્રિબ્યૂટ લખો, `false`, `null` અથવા `undefined` હોય ત્યારે એટ્રિબ્યૂટ હટાવો
- `$style(el, style_obj)`: ઇનલાઇન સ્ટાઇલ સ્ટ્રિંગ અથવા સીધી સ્ટાઇલ ઓબ્જેક્ટ મેરજ સપોર્ટ
- `$add(parent, ...child_li)`: અંતે બેલ્ક કિડ નોડ ઉમેરો
- `$ins(parent, child, ref)`：`ref` નોડ પહેલાં ઉપનોડ દાખલ કરો (`ref` છોડી દેવામાં આવે તો અંતે ઉમેરો)
- $rm(parent, child)：પિતૃ નોડમાંથી નિર્દિષ્ટ સંતાન નોડને દૂર કરો

### ઇવેન્ટ લિસનિંગ

- `$on(el, evt, fn)`：ઇવેન્ટ લિસનર બાંધે છે અને અનબાઇન્ડ કરવા માટેનું ફંક્શન પાછું આપે છે; ક્રોસ-પ્લેટફોર્મ એકરૂપતા સાકાર કરવા માટે, ઇવેન્ટ નામ `tap` સ્વચાલિત રીતે બ્રાઉઝરના `click` સાથે મેપ થાય છે
- `$esc(fn)`：`document.body` પર `keyup` ઇવેન્ટ દ્વારા `Escape` કીને લિસન કરે છે; જો વર્તમાન ફોકસ `INPUT` અથવા `TEXTAREA` અંદર હોય તો પહેલાં બ્લર ઇવેન્ટ ચલાવે છે, અન્યથા `fn()` ટ્રિગર કરે છે અને અનબાઇન્ડ કરતું ફંક્શન પાછું આપે છે

### css અને cssLoad

`@webc.site/web/css.js` માંથી આયાત કરો; આ સ્વતંત્ર પેકેજિંગ અને ઑનલાઇન URL ઇમ્પોર્ટ ઘટકો દ્વારા સ્ટાઇલના સ્વચાલિત માઉન્ટિંગ તથા ડ્યુપ્લિકેટ દૂર કરવા માટે ઉપયોગમાં લેવાય છે:

- `css(txt, root = document)`：ટેક્સ્ટની સામગ્રીના આધારે `root`માં ડ્યુપ્લિકેટ દૂર કરે છે; પ્રાથમિકતાથી `CSSStyleSheet` અને `adoptedStyleSheets` દ્વારા ઇન્જેક્ટ કરે છે, જ્યારે સપોર્ટ ન હોય ત્યારે `<style>` નોડમાં લખવાનું ડાઉનગ્રેડ કરે છે:
- `cssLoad(url, doc = document)`：સામાન્યકૃત URLના આધારે ડ્યુપ્લિકેટ દૂર કરે છે અને `document.head`માં `<link rel="stylesheet">` ઉમેરે છે:

### clipWrite

`@webc.site/web/clip.js` માંથી આયાત કરો અને બ્રાઉઝરના `navigator.clipboard.writeText(text)`ને કૉલ કરીને ટેક્સ્ટ લખો:

### scrollBind

`@webc.site/web/scroll.js` માંથી આયાત કરો:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` અને `inner` પર હોવર-ડ્રૅગ વર્ચ્યુઅલ સ્ક્રોલબાર `bar` / સ્લાઇડર `si` બાઇન્ડ કરે છે; `ResizeObserver` અને માઇક્રોટાસ્ક દ્વારા માપનું સ્વચાલિત સિંક કરે છે અને નિયંત્રણ માટે `[sync, unmount]` ટુપલ પરત કરે છે:
