# Cùl-raon canvas sìlkind, le solas bog gun chnap

Tha e a’ toirt seachad cùl-raon sìlkind liath-geal bog aon-ruigsinneachd don làrach gu lèir, còmhla ri ath-shuidheachadh taisbeanaidh bunaiteach; faodar a ath-chleachdadh tro `.Bg` ann am comharran-còmhnaidh canvas fa leth.

## Eisimpleir cleachdaidh

```js
const canvas = $div('Bg')
```

## Mìneachadh nan stoidhlichean

- Ann am `@layer base`, suidhich gu coitcheann cruth-chlasis atharrachail gun sgrìnte `t` air `html, :host`, sgroladh rèidh agus mion-ghiullachd chlàran, gun phrìomhachas pàirtach nam pàirtean a chur fo chois
- Stèidhich gu fèin-obrachail cùl-raon seallaidh seasmhach `svg/bg.svg` agus an dath-dubha phrìomhach `var(--c-ink, #111)` air `html, body`
- Airson `code, kbd, samp, pre` agus an clas-inneal `.Mono` (a' gabhail a-steach `.Mono > input` / `.Mono > textarea`), suidhich gu coitcheann cruth-chlasis co-ionann-leudach `c`, agus cuir `font-family: inherit` air dòigh airson nan innealan foirmeais
- Faodar an clas stoidhle `.Bg` a chleachdadh gu dìreach airson làn-lìonadh cùl-raoin nan blocaichean ionadail.
