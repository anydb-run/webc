# Fundal de pânză cu mătase și lumină difuză, fără cusături

Oferă un fundal uniform de mătase alb-cenușiu cu lumină difuză pentru întregul site, împreună cu o resetare de bază a tipografiei. Poate fi reutilizat prin `.Bg` în containere de pânză independente.

## Exemplu de utilizare

```js
const canvas = $div('Bg')
```

## Descrierea stilului

- În `@layer base`, setează uniform pentru `html, :host` fontul global sans-serif variabil `t`, derularea netedă și ajustarea fină a fontului, evitând suprascrierea priorității locale a componentelor
- Setează automat pentru `html, body` fundalul fix al viewport-ului `svg/bg.svg` și culoarea principală de cerneală `var(--c-ink, #111)`
- Configurează uniform fontul monospațiu `c` pentru `code, kbd, samp, pre` și clasa utilitară `.Mono` (inclusiv `.Mono > input` / `.Mono > textarea`), și activează `font-family: inherit` pentru controalele de formular
- Clasa de stil `.Bg` poate fi utilizată direct pentru a umple cu fundal secțiuni locale.
