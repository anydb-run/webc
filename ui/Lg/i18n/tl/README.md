# Pangunahing Materyal at mga Token para sa Disenyo ng Liquid Glass

Nagbibigay ng isang pinag-isang `:root` CSS na visual at layout variable token para sa buong site, kasama ang `.Lg` na semi-transparent na liquid-glass surface class, na sumusuporta sa pag-override ng host sa mga variable para sa one-click na pag-customize ng tema at lapad ng pahina.

## Halimbawa ng Paggamit

```js
const panel = $div('Lg')
```

## Mga Built-in na Variable at Estilo

- Mga color token: `--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Mga surface gradient at texture ng heading: `--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`
- Mga layout at ritmo token: `--w-max` (pangkalahatang maximum na lapad ng container, default na `1360px`)、`--inset-x` (optical padding compensation para sa capsule/sidebar, `21px`)、`--pad-x` (desktop `24px` / mobile `16px`)、`--sp-sec` (white space sa itaas ng section heading, `16px` / mobile `14px`)、`--nav-top` (top offset ng sticky sidebar, `68px`; awtomatikong nagpapalit sa `16px` sa collapsed state ng `:root.NavHide`)
- Style class `.Lg`: translucent na frosted glass background, manipis na border, at inner highlight sa itaas
