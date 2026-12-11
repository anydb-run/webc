# Grunnefni fljótandi glers og hönnunartákn

Veita samstilltar `:root` CSS-breytur fyrir sjónrænt útlit og uppbyggingu um allan vefinn, ásamt flokknum `.Lg` fyrir hálfgagnsætt, fljótandi gleryfirborð; gestgjafi getur yfirskrifað breyturnar og sérsniðið þema og síðubreidd með einni stillingu.

## Dæmi um notkun

```js
const panel = $div('Lg')
```

## Innbyggðar breytur og stílar

- Litabreytur: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yfirborðsgræðingar og yfirbragð fyrirsagna: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Breytur fyrir uppbyggingu og takt: `--w-max` (hámarksbreidd geymslu um allan vefinn, sjálfgefið `1360px`), `--inset-x` (optísk jaðarbæting fyrir hlíf/hliðarmenið `21px`), `--pad-x` (`24px` á skjáborðstölva / `16px` á farsíma), `--sp-sec` (ofanmörk við kaflafyrirsagnir `16px` / `14px` á farsíma), `--nav-top` (efst fjarlægð fest hliðarmenú `68px`, skiptir sjálfkrafa yfir í `16px` þegar `:root.NavHide` er virkjað)
- Stílflokkur `.Lg`: hálfgagnsætt froðuglerabakgrunnur, fínt ramma og efri innri skæri
