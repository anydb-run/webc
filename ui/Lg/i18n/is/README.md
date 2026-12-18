# Grunnefni fljótandi glers og hönnunartákn

Veita samstilltar `:root` CSS-breytur fyrir sjónrænt útlit og uppbyggingu um allan vefinn, ásamt flokknum `.Lg` fyrir hálfgagnsætt, fljótandi gleryfirborð; gestgjafi getur yfirskrifað breyturnar og sérsniðið þema og síðubreidd með einni stillingu.

## Dæmi um notkun

```js
const panel = $div('Lg')
```

## Innbyggðar breytur og stílar

- Litabreytur: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yfirborðsgradients og titlaáferð: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, auk sameiginlega skilgreindra endurnýtanlegra gradients: `--bg-ctl` (gleryfirborð hnappa/velja), `--bg-err` (viðvörunarrauður), `--bg-hint` (ljósur litur aðalgervinnar), `--bg-lift`/`--bg-lift-hot` (ljóst upphleypt yfirborð og upphleypt yfirborð við hover), `--bg-code` (bakhjarl kóða); íhlutir vísa beint með `var(--bg-*)` og þurfa ekki lengur að skilgreina eigin efnisgradients
- Táknum fyrir uppsetningu og takt: `--w-max` (hámarksbreidd heildarinnihalds, sjálfgefið `1360px`), `--pad-x` (`24px` á skjáborðsstölvu / `16px` á farsíma), `--sp-sec` (fjarlægð ofan við kaflatitla, `16px` / `14px` á farsíma), `--nav-top` (ofanfjarlægð fasts hliðarmeníska, `68px`; þegar `:root.NavHide` er virkjuð breytist hún sjálfkrafa í `16px`)
- Stílflokkur `.Lg`: hálfgagnsætt froðuglerabakgrunnur, fínt ramma og efri innri skæri
