# Grunnefni fljótandi glers og hönnunartákn

Veita samstilltar `:root` CSS-breytur fyrir sjónrænt útlit og uppbyggingu um allan vefinn, ásamt flokknum `.Lg` fyrir hálfgagnsætt, fljótandi gleryfirborð; gestgjafi getur yfirskrifað breyturnar og sérsniðið þema og síðubreidd með einni stillingu.

## Lykilatriði við innleiðingu

Í inngangspunktinum í gleríhlutum skal innleiða `./ui/Lg/_.js`. Bættu `Lg`-flokknum beint við innihaldsboxið eða vísaðu til eftirfarandi breyta í stílum íhlutans. Yfirskrá efnis á að vera á viðeigandi innihaldsboxi; engin JavaScript-afturköll þurfa að vera skráð.

## Dæmi um notkun

```js
const panel = $div('Lg')
```

## Almennar táknmyndir

Notaðu `mask-image` til að vísa til `--ico-chevron` (V-formin ör), `--ico-check` (hákk) eða `--ico-clear` (hringlaga eyðiking), og notaðu `currentColor` til að láta lit fylgja texta. V-forma örin er sjálfgefið beint til hægri. Settu `scale var(--ico-forward-x) 1` til að sýna áframhald og `scale var(--ico-back-x) 1` til að sýna afturfærslu. Stefna fylgir næsta innihaldsboxi með `dir="rtl"` eða `dir="ltr"`.

## Innbyggðar breytur og stílar

- Litabreytur: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yfirborðsgradients og titlaáferð: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, auk sameiginlega skilgreindra endurnýtanlegra gradients: `--bg-ctl` (gleryfirborð hnappa/velja), `--bg-err` (viðvörunarrauður), `--bg-hint` (ljósur litur aðalgervinnar), `--bg-lift`/`--bg-lift-hot` (ljóst upphleypt yfirborð og upphleypt yfirborð við hover), `--bg-code` (bakhjarl kóða); íhlutir vísa beint með `var(--bg-*)` og þurfa ekki lengur að skilgreina eigin efnisgradients
- Táknum fyrir uppsetningu og takt: `--w-max` (hámarksbreidd heildarinnihalds, sjálfgefið `1360px`), `--pad-x` (`24px` á skjáborðsstölvu / `16px` á farsíma), `--sp-sec` (fjarlægð ofan við kaflatitla, `16px` / `14px` á farsíma), `--nav-top` (ofanfjarlægð fasts hliðarmeníska, `68px`; þegar `:root.NavHide` er virkjuð breytist hún sjálfkrafa í `16px`)
- `.Lg` veitir hálfgegnsæjan skýran glerbakgrunn, þunnt ramma og efri ljósblika.
- `.LgPanel` veitir ramma, skugga og stærðartakmörkun skoðunarsviðs fyrir fallandi fljótandi lager. `.LgOption` notar Flex til að stilla nafn valkosti og hjálpartexta í aðskilda dálka.
- `.LgEllipsis` sýnir einlínutexta sem fer yfir tiltæka breidd sem gagnsæni. Þegar notað er í innfelldu Flex-innihaldsboxi, skaltu setja `min-width: 0` á ytri boxið sem þarf að þjappa.
