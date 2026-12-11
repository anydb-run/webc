# Grunnleggende materialer og designtokens for flytende glass

Tilbyr enhetlige visuelle og layout-variabeltokens i `:root` for hele nettstedet, samt `.Lg`-klassen for halvtransparent flytende glassoverflate. Støtter at verten overskriver variablene for å tilpasse tema og sidebredde med ett klikk.

## Bruksempel

```js
const panel = $div('Lg')
```

## Innebygde variabler og stiler

- Fargetokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overflategradient og titteltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Layout- og rytmevariabeltokens: `--w-max` (global maksimal kontainerbredde, standard `1360px`), `--inset-x` (optisk inner margin-kompensasjon for pills/sidepanel, `21px`), `--pad-x` (skrivebord `24px` / mobil `16px`), `--sp-sec` (øvre margin over seksjonstittler, `16px` / mobil `14px`), `--nav-top` (toppforskyvning for festet sidepanel, `68px`; auto-skifter til `16px` når `:root.NavHide` er aktivt)
- Stilklassen `.Lg`: halvtransparent mattglass-bakgrunn, tynn kant og indre topplys
