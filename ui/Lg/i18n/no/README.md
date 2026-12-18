# Grunnleggende materialer og designtokens for flytende glass

Tilbyr enhetlige visuelle og layout-variabeltokens i `:root` for hele nettstedet, samt `.Lg`-klassen for halvtransparent flytende glassoverflate. Støtter at verten overskriver variablene for å tilpasse tema og sidebredde med ett klikk.

## Bruksempel

```js
const panel = $div('Lg')
```

## Innebygde variabler og stiler

- Fargetokens: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Overflategraderinger og titteltekstur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, samt de sentralt definerte gjenbruksgraderingene `--bg-ctl` (glassoverflate for knapper/velgere), `--bg-err` (advarselrød), `--bg-hint` (myk tone av tema-fargen), `--bg-lift`/`--bg-lift-hot` (lys løftet overflate og hover) og `--bg-code` (kodebakgrunn); komponentene henter dem direkte med `var(--bg-*)` og trenger ikke lenger hver sin fallback-gradering
- Layout- og rytmetokens: `--w-max` (global maksimal beholderbredde, standard `1360px`), `--pad-x` (`24px` på skrivebord / `16px` på mobil), `--sp-sec` (øvre avstand for seksjonstittler `16px` / `14px` på mobil), `--nav-top` (øvre forskyvning for den festede sidepanelet `68px`, skifter automatisk til `16px` i inndratt tilstand med `:root.NavHide`)
- Stilklassen `.Lg`: halvtransparent mattglass-bakgrunn, tynn kant og indre topplys
