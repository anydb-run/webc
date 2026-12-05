# @webc.site/web

Բրաուզերի բնիկ DOM-ի համար նվազագույն գործողությունների պրիմիտիվների գրադարան՝ առանց վիրտուալ DOM-ի և ռունտայմային շաբլոնների վերլուծման ծախսերի։

Բոլոր ինտերֆեյսները [Lynx](https://lynxjs.org/) կառուցման ռեժիմում կարող են [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)-ի կողմից ավտոմատ արտապատկերվել համարժեք [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) հանգույցային պրիմիտիվների։

## Օգտագործում

Ցուցադրությունը վերցված է [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)-ից․

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Կցել սեղմելով պատճենելու գործողությամբ վիճակի շերտ և վերադարձնել ապակցման ֆունկցիան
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

## Ինտերֆեյսներ

### Հանգույցների ստեղծում

Հետևյալ ֆունկցիաները ստեղծում են համապատասխան պիտակներով տարրեր և, եթե փոխանցվում է ոչ դատարկ `cls`, սահմանում են `className`․

- `$new(tag, cls)`․ ստեղծում է տարր՝ որևէ պիտակի անվանմամբ
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`․ ստեղծում են հաճախ օգտագործվող իմաստաբանական հանգույցներ
- `$scroll(cls)`․ ստեղծում է սահմանափակված սահքով տարր
- `$root()`․ վերադարձնում է `document.body`

### Հանգույցների գործողություններ

- `$txt(el, text)`․ սահմանում է `textContent`-ը․ `null` կամ `undefined` փոխանցելիս դարձնում է դատարկ տող
- `$cls(el, cls)`․ փոխարինում է տարրի `className`-ը
- `$attr(el, key, val)`․ գրում է հատկության արժեքը․ եթե `val`-ը `true` է, գրում է դատարկ հատկություն, իսկ եթե `false`, `null` կամ `undefined` է, հեռացնում է հատկությունը
- `$style(el, style_obj)`․ աջակցում է ինլայն ոճերի տողին կամ ոճերի օբյեկտի անմիջական միաձուլմանը
- `$add(parent, ...child_li)`․ խմբով ավելացնում է ենթահանգույցները վերջում
- `$ins(parent, child, ref)`․ ներդնում է ենթահանգույցը `ref` հանգույցից առաջ (եթե `ref`-ը բաց է թողնվում՝ ավելացնում է վերջում)
- `$rm(parent, child)`․ հեռացնում է նշված ենթահանգույցը մայր հանգույցից

### Միջոցների դիտարկում

- `$on(el, evt, fn)`․ կապում է միջոցի դիտարկիչը և վերադարձնում անկապման ֆունկցիա․ բազմաթիվ հարթակների միասնականացման համար `tap` միջոցի անվանումը ավտոմատ արտապատկերվում է բրաուզերի `click`-ին
- `$esc(fn)`․ `document.body`-ում դիտարկում է `keyup` միջոցի `Escape` ստեղնը․ եթե ներկայիս կիզակետը `INPUT` կամ `TEXTAREA` է, նախ կատարվում է կիզակետից հեռացում, հակառակ դեպքում գործարկվում է `fn()`-ը․ վերադարձնում է անկապման ֆունկցիա

### CSS և cssLoad

`@webc.site/web/css.js`-ից ներմուծվում է՝ ինքնուրույն փաթեթավորման և առցանց URL-ով ներմուծվող բաղադրիչների համար՝ ավտոմատ կցելու և կրկնվող ոճերը հեռացնելու նպատակով․

- `css(txt, root = document)`․ `root`-ում հեռացնում է կրկնվող ոճերը՝ հիմնվելով տեքստի բովանդակության վրա․ նախընտրելիորեն ներդնում է `CSSStyleSheet`-ի և `adoptedStyleSheets`-ի միջոցով, իսկ եթե դա հնարավոր չէ, անցնում է `<style>` հանգույցում գրելուն
- `cssLoad(url, doc = document)`․ նորմալացված URL-ի հիման վրա հեռացնում է կրկնվող ոճերը և `document.head`-ին ավելացնում `<link rel="stylesheet">`

### clipWrite

`@webc.site/web/clip.js`-ից ներմուծվում է՝ բրաուզերի `navigator.clipboard.writeText(text)`-ը կանչելու և տեքստը պատճենապնակ գրելու համար։

### scrollBind

`@webc.site/web/scroll.js`-ից ներմուծվում է․

- `scrollBind(root, view, inner, bar, si, is_h = false)`․ `view`-ի և `inner`-ի վրա կապում է լողալու ժամանակ ցուցադրվող վիրտուալ սահմանափակված սահքի `bar` շերտը և `si` սահիչը, `ResizeObserver`-ի ու միկրոգործողությունների միջոցով ավտոմատ համաժամանակեցնում է չափերը և վերադարձնում `[sync, unmount]` վերահսկման տուփ։
