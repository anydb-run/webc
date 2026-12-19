# Pangunahing Materyal at mga Token para sa Disenyo ng Liquid Glass

Nagbibigay ng isang pinag-isang `:root` CSS na visual at layout variable token para sa buong site, kasama ang `.Lg` na semi-transparent na liquid-glass surface class, na sumusuporta sa pag-override ng host sa mga variable para sa one-click na pag-customize ng tema at lapad ng pahina.

## Mga pangunahing punto sa pag-integrate

Sa entry point ng component na gumagamit ng glass material, i-import ang `./ui/Lg/_.js`. Direktang idagdag ang `Lg` class sa container, o i-reference ang mga sumusunod na variable sa style ng component. Ilagay ang theme override sa kaukulang container; hindi na kailangang mag-register ng JavaScript callback.

## Halimbawa ng Paggamit

```js
const panel = $div('Lg')
```

## Mga pangkalahatang icon

Gamitin ang `mask-image` para i-reference ang `--ico-chevron` (zigzag na arrow), `--ico-check` (checkmark), o `--ico-clear` (bilog na clear icon), at gamitin ang `currentColor` para sundin ang kulay ng teksto. Ang zigzag na arrow ay nakaturo pakanan bilang default. Itakda ang `scale var(--ico-forward-x) 1` para sa pag-abante, at itakda ang `scale var(--ico-back-x) 1` para sa pagbalik. Ang direksyon ay susunod sa pinakamalapit na container na may `dir="rtl"` o `dir="ltr"`.

## Mga Built-in na Variable at Estilo

- Mga color token: `--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- Mga surface gradient at texture ng header: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, pati ang pinag-isang reusable gradient na `--bg-ctl` (glass surface ng button/selector), `--bg-err` (pulang babala), `--bg-hint` (mapusyaw na kulay ng tema), `--bg-lift`/`--bg-lift-hot` (mapusyaw na nakaangat na surface at hover), `--bg-code` (background ng code); direktang i-reference ng mga component ang `var(--bg-*)`, at hindi na kailangang magtakda ng sariling fallback gradient
- Mga layout at rhythm token: `--w-max` (pangkalahatang max na lapad ng container, default `1360px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (top padding ng section title `16px` / mobile `14px`), `--nav-top` (top offset ng sticky sidebar `68px`, sa collapsed state na `:root.NavHide` awtomatikong magiging `16px`)
- Nagbibigay ang `.Lg` ng semi-transparent na frosted glass background, manipis na border, at highlight sa itaas.
- Nagbibigay ang `.LgPanel` ng border, shadow, at limitasyon sa laki ng viewport para sa dropdown na overlay. Ginagamit naman ng `.LgOption` ang Flex para i-align nang magkahiwalay ang pangalan ng opsyon at ang supplementary text.
- Ipapakita ng `.LgEllipsis` ang single-line na teksto na lumalampas sa available na lapad bilang ellipsis. Kapag inilagay sa loob ng nested na Flex container, itakda ang `min-width: 0` sa parent item na kailangang lumiit.
