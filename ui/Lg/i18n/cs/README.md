# Základní materiály a design tokeny pro tekuté sklo

Poskytuje celostránkově jednotné tokeny vizuálních a layoutových proměnných v `:root` CSS a také třídu `.Lg` pro poloprůhledný povrch z tekutého skla; hostitel může přepsáním proměnných jednoduše přizpůsobit motiv i šířku stránky.

## Příklad použití

```js
const panel = $div('Lg')
```

## Vestavěné proměnné a styly

- Barevné tokeny: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Povrchové přechody a textura nadpisů: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` a jednotně definované opakovatelné přechody `--bg-ctl` (skleněný povrch tlačítek/vybíracích prvků), `--bg-err` (varovná červená), `--bg-hint` (světlý nádech barevného motivu), `--bg-lift`/`--bg-lift-hot` (světlý zvýšený povrch a stav při najetí) a `--bg-code` (pozadí kódu); komponenty přímo odkazují pomocí `var(--bg-*)` a již nemusí definovat vlastní záložní přechod
- Tokeny rozvržení a rytmu: `--w-max` (globální maximální šířka kontejneru, výchozí `1360px`), `--pad-x` (desktop `24px` / mobil `16px`), `--sp-sec` (horní mezera nad nadpisy kapitol `16px` / mobil `14px`), `--nav-top` (horní posun přichyceného postranního panelu `68px`, při sbaleném stavu `:root.NavHide` se automaticky přepne na `16px`)
- Stylová třída `.Lg`: poloprůhledné matné skleněné pozadí, tenký rámeček a horní vnitřní zvýraznění
