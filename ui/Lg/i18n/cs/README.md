# Základní materiály a design tokeny pro tekuté sklo

Poskytuje celostránkově jednotné tokeny vizuálních a layoutových proměnných v `:root` CSS a také třídu `.Lg` pro poloprůhledný povrch z tekutého skla; hostitel může přepsáním proměnných jednoduše přizpůsobit motiv i šířku stránky.

## Příklad použití

```js
const panel = $div('Lg')
```

## Vestavěné proměnné a styly

- Barevné tokeny: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Přechody povrchu a textura nadpisů: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokeny rozvržení a rytmu: `--w-max` (globální maximální šířka kontejneru, výchozí `1360px`), `--inset-x` (optická kompenzace vnitřního odsazení pro kapsle/postranní panel `21px`), `--pad-x` (desktop `24px` / mobil `16px`), `--sp-sec` (horní odsazení nad nadpisy sekcí `16px` / mobil `14px`), `--nav-top` (horní posun přichyceného postranního panelu `68px`; ve sbaleném stavu `:root.NavHide` se automaticky přepne na `16px`)
- Stylová třída `.Lg`: poloprůhledné matné skleněné pozadí, tenký rámeček a horní vnitřní zvýraznění
