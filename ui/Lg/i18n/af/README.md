# Vloeibare glas basismateriaal en ontwerptokens

Verskaf 'n eenvormige `:root` CSS-variabeltoken vir die hele webwerf se voorkoms en uitleg, asook die `.Lg`-klas vir 'n deursigtige vloeibareglasoppervlak, wat gashere se oorskrywing van veranderlikes moontlik maak om temas en bladsybreedtes met een klik aan te pas.

## Toegangspunte

Voer `./ui/Lg/_.js` in op die invoerpunt van komponente met glasafwerking. Voeg die `Lg`-klas direk by die houer, of verwys na die volgende veranderlikes in die komponent se style. Plaas tema-oorskrywings op die betrokke houer; JavaScript-koppelrondes hoef nie geregistreer te word nie.

## Gebruiksvoorbeeld

```js
const panel = $div('Lg')
```

## Algemene ikone

Gebruik `mask-image` om `--ico-chevron` (gebroken pyl), `--ico-check` (merkteken) of `--ico-clear` (sirkelvormige uitveeg) te verwys, en gebruik `currentColor` sodat dit die tekskleur volg. Die gebroken pyl wys standaard na regs. Stel `scale var(--ico-forward-x) 1` in vir vorentoe, en stel `scale var(--ico-back-x) 1` in vir terug. Die rigting volg die naaste houer met `dir="rtl"` of `dir="ltr"`.

## Ingeboude variabele en style

- Kleurtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oppervlakverloop en titeltextuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, asook die eenvormig gedefinieerde herbruikbare verloop `--bg-ctl` (knoppie-/keuse-elementglasoppervlak), `--bg-err` (waarskuwingrooi), `--bg-hint` (ligte tint van die temakleur), `--bg-lift`/`--bg-lift-hot` (ligte verhoogde oppervlak en hovertoestand), `--bg-code` (kode-agtergrond); komponente verwys direk na `var(--bg-*)` en skryf nie meer hul eie noodverloop nie
- Uitleg- en ritmetokens: `--w-max` (globale maksimum-houerbreedte, standaard `1360px`), `--pad-x` (buis `24px` / mobiele toestelle `16px`), `--sp-sec` (bo-afstand vir afdelingstitels `16px` / mobiele toestelle `14px`), `--nav-top` (bo-afwyking van die vasgehekte sypaneel `68px`, skakel outomaties na `16px` in die ingeklapte toestand `:root.NavHide`)
- `.Lg` bied 'n deursigtige melkglas-agtergrond, 'n dun rand en 'n hooglig aan die bokant.
- `.LgPanel` bied die rand, skaduwee en viewport-groottebeperking vir 'n uittrekkende zweeflaag. `.LgOption` gebruik Flex om die opsienaam en bytekst in aparte kolomme uit te lyn.
- `.LgEllipsis` vertoon enkelry-tekst wat die beskikbare breedte oorskry as 'n weglatingsteken. Wanneer dit binne 'n geneste Flex-houer geplaas word, stel `min-width: 0` in op die ouer item wat moet inkrimp.
