# @webc.site/web

Maktaba ya vitendaji vya msingi vya DOM asili ya kivinjari, bila DOM bandia wala gharama za uchanganuzi wa mifumo wakati wa utekelezaji.

API zote katika hali ya ujenzi ya [Lynx](https://lynxjs.org/) zinaweza kupangwa kiotomatiki na [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ziwe vitendaji vya msingi vya nodi vya [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) vinavyolingana.

## Matumizi

Onyesho linatoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)：

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Sakinisha ukanda wa hali wenye kitendo cha kubofya na kunakili, kisha rudisha fanksheni ya kuondoa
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

## Kiolesura

### Uundaji wa nodi

Fanksheni zifuatazo huunda vipengele vya lebo vinavyolingana, na vikiingizwa `cls` isiyo tupu, huweka `className`：

- `$new(tag, cls)`：Huunda kipengele kwa jina lolote la lebo
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：Huunda nodi za maana zinazotumiwa mara kwa mara
- `$scroll(cls)`：Huunda kipengele cha kikumbi cha kuteleza
- `$root()`：Hurudisha `document.body`

### Uendeshaji wa nodi

- `$txt(el, text)`：Huweka `textContent`, ikiwa `null` au `undefined` imeingizwa, huweka mstari tupu
- `$cls(el, cls)`：Hupiga upya `className` ya kipengele
- `$attr(el, key, val)`：Huandika thamani ya sifa; ikiwa `val` ni `true`, huandika sifa tupu, na ikiwa ni `false`, `null` au `undefined`, huondoa sifa
- `$style(el, style_obj)`：Inaunga mkono mstari wa mitindo za ndani au kuchanganya moja kwa moja objekiti ya mitindo
- `$add(parent, ...child_li)`：Huongeza nodi za watoto mwishoni kwa wingi
- `$ins(parent, child, ref)`：Huingiza nodi ya mtoto kabla ya nodi ya `ref` (ikiwa `ref` imetachwa, huiongeza mwishoni)
- `$rm(parent, child)`：Huondoa nodi maalumu ya mtoto kutoka nodi ya mzazi

### Kusikiliza matukio

- `$on(el, evt, fn)`：Huunganisha msikilizaji wa tukio na kurudisha fanksheni ya kuutenganisha; ili kuweka usawa kati ya majukwaa, jina la tukio `tap` hupangwa kiotomatiki kwa `click` ya kivinjari
- `$esc(fn)`：Huisikiliza bado ya `Escape` kwenye `keyup` kwenye `document.body`; ikiwa umakini wa sasa uko ndani ya `INPUT` au `TEXTAREA`, huanza kwa kufuta umakini, vinginevyo huita `fn()`, na hurudisha fanksheni ya kuutenganisha

### css na cssLoad

Iletwa kutoka `@webc.site/web/css.js`, kwa vipengele vya kupakia peke yake na vya kuingiza URL za mtandaoni ili kusakinisha kiotomatiki mitindo isiyo na marudio：

- `css(txt, root = document)`：Huondoa marudio kwenye `root` kulingana na maudhui ya maandishi; hujaribu kwanza kuingiza kupitia `CSSStyleSheet` na `adoptedStyleSheets`, na ikiwa haipatikani, hushuka hadi kuandika ndani ya nodi ya `<style>`
- `cssLoad(url, doc = document)`：Huondoa marudio kwa URL iliyosanifishwa, kisha huongeza `<link rel="stylesheet">` kwenye `document.head`

### clipWrite

Iletwa kutoka `@webc.site/web/clip.js`, huita `navigator.clipboard.writeText(text)` ya kivinjari ili kuandika maandishi.

### scrollBind

Iletwa kutoka `@webc.site/web/scroll.js`：

- `scrollBind(root, view, inner, bar, si, is_h = false)`：Huunganisha bado bandia ya kuteleza `bar` / slaidia `si` kwenye `view` na `inner` kwa kupita na kukuta; hulinganisha ukubwa kiotomatiki kupitia `ResizeObserver` na microtask, na hurudisha tupeli ya kudhibiti ya `[sync, unmount]`.
