# Vloeibare glas basismateriaal en ontwerptokens

Verskaf 'n eenvormige `:root` CSS-variabeltoken vir die hele webwerf se voorkoms en uitleg, asook die `.Lg`-klas vir 'n deursigtige vloeibareglasoppervlak, wat gashere se oorskrywing van veranderlikes moontlik maak om temas en bladsybreedtes met een klik aan te pas.

## Gebruiksvoorbeeld

```js
const panel = $div('Lg')
```

## Ingeboude variabele en style

- Kleurtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oppervlakverloop en titeltextuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, asook die eenvormig gedefinieerde herbruikbare verloop `--bg-ctl` (knoppie-/keuse-elementglasoppervlak), `--bg-err` (waarskuwingrooi), `--bg-hint` (ligte tint van die temakleur), `--bg-lift`/`--bg-lift-hot` (ligte verhoogde oppervlak en hovertoestand), `--bg-code` (kode-agtergrond); komponente verwys direk na `var(--bg-*)` en skryf nie meer hul eie noodverloop nie
- Uitleg- en ritmetokens: `--w-max` (globale maksimum-houerbreedte, standaard `1360px`), `--pad-x` (buis `24px` / mobiele toestelle `16px`), `--sp-sec` (bo-afstand vir afdelingstitels `16px` / mobiele toestelle `14px`), `--nav-top` (bo-afwyking van die vasgehekte sypaneel `68px`, skakel outomaties na `16px` in die ingeklapte toestand `:root.NavHide`)
- Stylklas `.Lg`: deursigtige verwaaide glas-agtergrond, dun rand en 'n helder binne-hoogtepunt bo-aan
