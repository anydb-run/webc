# Pangunahing Materyal at mga Token para sa Disenyo ng Liquid Glass

Nagbibigay ng isang pinag-isang `:root` CSS na visual at layout variable token para sa buong site, kasama ang `.Lg` na semi-transparent na liquid-glass surface class, na sumusuporta sa pag-override ng host sa mga variable para sa one-click na pag-customize ng tema at lapad ng pahina.

## Halimbawa ng Paggamit

```js
const panel = $div('Lg')
```

## Mga Built-in na Variable at Estilo

- Mga color token: `--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Mga surface gradient at texture ng header: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, pati ang pinag-isang reusable gradient na `--bg-ctl` (glass surface ng button/selector), `--bg-err` (pulang babala), `--bg-hint` (mapusyaw na kulay ng tema), `--bg-lift`/`--bg-lift-hot` (mapusyaw na nakaangat na surface at hover), `--bg-code` (background ng code); direktang i-reference ng mga component ang `var(--bg-*)`, at hindi na kailangang magtakda ng sariling fallback gradient
- Mga layout at rhythm token: `--w-max` (pangkalahatang max na lapad ng container, default `1360px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (top padding ng section title `16px` / mobile `14px`), `--nav-top` (top offset ng sticky sidebar `68px`, sa collapsed state na `:root.NavHide` awtomatikong magiging `16px`)
- Style class `.Lg`: translucent na frosted glass background, manipis na border, at inner highlight sa itaas
