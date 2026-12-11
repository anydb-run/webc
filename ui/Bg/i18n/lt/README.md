# Besiūlis šilko minkštosios šviesos drobės fonas

Visai svetainei teikiamas vienodas šviesiai pilkšvai baltas šilko minkštosios šviesos fonas ir pagrindinis maketo atstatymas; jį galima pakartotinai panaudoti atskiruose drobės konteineriuose per `.Bg`.

## Naudojimo pavyzdys

```js
const canvas = $div('Bg')
```

## Stilių aprašymas

- `@layer base` sluoksnyje vieningai nustatykite `html, :host` pasaulinį beserifinį kintamąjį šriftą `t`, sklandų slankinimą ir šrifto mikroseklijimą, kad neperbražytumėte komponentų vietinio prioriteto
- Automatiškai nustatykite `html, body` fiksuotą peržiūros srities foną `svg/bg.svg` ir pagrindinę rašalo spalvą `var(--c-ink, #111)`
- `code, kbd, samp, pre` elementams ir `.Mono` įrankio klasei (įskaitant `.Mono > input` / `.Mono > textarea`) vieningai nustatykite monospacinį šriftą `c`, o formos valdikliams įjunkite `font-family: inherit`
- Stilių klasę `.Bg` galima tiesiogiai naudoti atskirų blokų fono užpildymui
