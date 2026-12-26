# Bezšavna svilenasta pozadina platna s mekom svetlošću

Pruža ujednačenu svetlo sivo-belu svilenastu pozadinu s mekom svetlošću i osnovno resetovanje tipografije za ceo sajt; klasu `.Bg` možete ponovo koristiti u nezavisnim platno kontejnerima.

## Кључне тачке за интеграцију

У улазној тачки апликације довољно је једном увести `import './ui/Bg/_.js'` и правила за позадину и фонт се примењују на целој страници. За локалне контејнере користите класу `Bg`. Не постоје нити колбек за качење нити хендлер за уклањање.

## Primer korišćenja

```js
const canvas = $div('Bg')
```

## Opis stilova

- У `@layer base` јединствено подесите глобални безсерифски променљиви фонт `t`, глатко скроловање и фине подешавања фонта за `html, :host`, да не преписујете локални приоритет компоненти
- Аутоматски подесите фиксну позадину viewport-а `svg/bg.svg` и основну боју `var(--c-ink, #111)` за `html, body`
- Јединствено конфигурисајте монопросторни фонт `c` за `code, kbd, samp, pre` и утилитарну класу `.Mono` (укључујући `.Mono > input` / `.Mono > textarea`), а за контроле образаца омогућите `font-family: inherit`
- Klasu `.Bg` možete direktno koristiti za pozadinsko popunjavanje lokalnih sekcija
