# Animeiddiad llwytho CSS pur

Cydran animeiddiad llwytho cylchol ysgafn sy'n defnyddio steiliau'n unig, wedi'i hadeiladu ar docynnau dylunio `Lg`. Yn ddiofyn mae'n defnyddio graddfeydd llwyd niwtral a chynnil (gellir eu trosysgrifo drwy `--c-load`), ac mae'n addasu'n awtomatig i osodiadau animeiddio lleihau sensitifrwydd, heb unrhyw allforion JS ar amser rhedeg.

## Enghraifft o ddefnydd

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Eglurhad o'r dosbarthiadau steil

- `.Load`: dangosydd llwytho cylchol diofyn `24x24px`
- `.Load.Sm`: dangosydd maint cryno `16x16px` ar gyfer mewnlin neu fotwm
- `.Load.Big`: dangosydd llwytho amlwg `36x36px`
- `.LoadBox`: cynhwysydd dal lle wedi'i ganoli (uchder lleiaf diofyn `120px`), a ddefnyddir yn aml i ddal lle cyn i gynnwys async gael ei osod
