# Mandharinyo ya hariri yenye mng'ao laini ya kanvasi bila mipaka

Hutoa mandharinyo ya hariri yenye mng'ao laini ya kijivu-kahawia hafifu kwa tovuti nzima pamoja na urekebishaji wa msingi wa mpangilio wa hati; inaweza kutumika tena kwa vyombo huru vya kanvasi kupitia `.Bg`.

## Vipa muhimu vya uingizaji

Ingiza mara moja `import './ui/Bg/_.js'` katika eneo la kuanzisha programu ili kutumia mandhari ya ukurasa wote na kanuni za herufi. Kwa vyombo maalum, tumia darasa la `Bg`. Hakuna kumbukumbu ya kuunganisha wala kina cha kufunga.

## Mfano wa matumizi

```js
const canvas = $div('Bg')
```

## Maelezo ya mtindo

- Katika `@layer base`, weka kwa pamoja fonti ya isiyo na serif na inayobadilika `t` kwa `html, :host`, kusogea kwa laini na urekebishaji wa fonti, ili kuepuka kuzidi uwekaji wa kipaumbele wa sehemu za vipengele
- Weka kiotomatiki mandhari thabiti ya viewport `svg/bg.svg` na rangi kuu ya haki `var(--c-ink, #111)` kwa `html, body`
- Kwa `code, kbd, samp, pre` na darasa zana la `.Mono` (zikiwemo `.Mono > input` / `.Mono > textarea`), weka kwa pamoja fonti yenye upana sawa `c`, na kwa vipengele vya fomu washa `font-family: inherit`
- Aina ya mtindo `.Bg` inaweza kutumika moja kwa moja kujaza mandharinyo ya sehemu maalumu
