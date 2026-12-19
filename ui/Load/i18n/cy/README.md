# Animeiddiad llwytho CSS pur

Gallwch ddangos animeiddiad llwytho cylchol trwy fewnosod `Load` ar wahân. Os yw `Lg` eisoes wedi'i fewnosod i'r dudalen, bydd yn dilyn ei ddewis lliwiau a'i gefndir gwydr; gellir hefyd ddefnyddio `--c-load` i osod lliw y cylch. Mae'r gydran yn addasu'n awtomatig i osodiadau system sy'n lleihau effeithiau dynamig, heb unrhyw weithred allforio JS wrth weithredu.

## Pwyntiau integreiddio

Rhowch nod `Load` yn yr ardal sy'n aros, gosodwch `aria-busy` ar y cynhwysydd pan fydd y cais yn dechrau, ac yn y pen draw cymrwch y dangosydd i ffwrdd a adrefnnwch y cyflwr. Defnyddiwch `Load Sm` o fewn botwm, a gosodwch hefyd `disabled` gwreiddiol; i'r galwr y mae rheoli pryd i'w adfer.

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
- Mae `.LoadBox` yn dangos yr animeiddiad llwytho yng nghanol yr ardal cynnwys, gyda uchder lleiaf ddiofyn o `120px`.
- Mae `.LoadBox.LoadFloat` yn dangos yr animeiddiad llwytho yng nghanol y ffinestr, sy'n addas ar gyfer y cyfnod pan nad yw cod y ffenestr bop-up wedi'i lawrlwytho eto ac nad oes cynhwysydd ffenestr bop-up ar y dudalen eto. Nid yw'n rhwystro cliciau.
