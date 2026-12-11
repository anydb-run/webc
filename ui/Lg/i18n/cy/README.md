# Sylfaen deunydd gwydr hylifol a thocynnau dylunio

Darparir newidynnau unffurf ar gyfer y safle cyfan ar gyfer newidynnau gweledol a dyluniad `:root` CSS, ynghyd â dosbarth arwyneb hanner dryloyw gwydr hylifog `.Lg`, sy'n cefnogi rhagoroli newidynnau gan y gwesteiwr ar gyfer addasu thema a lled tudalen mewn un clic.

## Enghraifft defnydd

```js
const panel = $div('Lg')
```

## Newidynnau a steiliau mewnol

- Newidynnau lliw: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Graddiant arwyneb a thecslen teitl: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Newidynnau dyluniad a ritm: `--w-max` (lled mwyaf cynhwysydd cyffredinol, yn ddiofyn `1360px`), `--inset-x` (cymhelliad ymyl mewnol optegol ar gyfer capsïlau/bara ochr `21px`), `--pad-x` (`24px` ar ddesg / `16px` ar ddyfynsymudol), `--sp-sec` (gwagle uchaf teitlau adran `16px` / `14px` ar ddyfynsymudol), `--nav-top` (symudiad uchaf bara ochr ymddeol `68px`, yn newid yn awtomatig i `16px` yn y cyflwr cau `:root.NavHide`)
- Dosbarth steil `.Lg`: cefndir gwydr ffrosted hanner tryloyw, ffin denau a golau uchaf mewnol
