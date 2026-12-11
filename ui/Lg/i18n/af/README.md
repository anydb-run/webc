# Vloeibare glas basismateriaal en ontwerptokens

Verskaf 'n eenvormige `:root` CSS-variabeltoken vir die hele webwerf se voorkoms en uitleg, asook die `.Lg`-klas vir 'n deursigtige vloeibareglasoppervlak, wat gashere se oorskrywing van veranderlikes moontlik maak om temas en bladsybreedtes met een klik aan te pas.

## Gebruiksvoorbeeld

```js
const panel = $div('Lg')
```

## Ingeboude variabele en style

- Kleurtokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Oppervlakverloop en titeltekstuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Uitleg- en ritmetokens: `--w-max` (globale maksimum houerbreedte, standaard `1360px`), `--inset-x` (optiese binne-afstandkompensasie vir kapsules/sypaneel `21px`), `--pad-x` (rekenaars `24px` / mobiele toestelle `16px`), `--sp-sec` (bo-afstand vir hoofstuktitels `16px` / mobiele toestelle `14px`), `--nav-top` (bo-afwyking vir die vasgespikkelde sypaneel `68px`, skakel outomaties na `16px` wanneer `:root.NavHide` ingeklap is)
- Stylklas `.Lg`: deursigtige verwaaide glas-agtergrond, dun rand en 'n helder binne-hoogtepunt bo-aan
