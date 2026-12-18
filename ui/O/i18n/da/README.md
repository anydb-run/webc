# Lille overskrift til blå ringsektion

Letvægtssektionsoverskrift markeret med en blå, hul ring i `#0071e3`, med mulighed for at montere ekstra kontrolpladser til højre.

## Brugseksempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentation')
```

## Parametre og returværdier

- `dom`: værtnode til montering
- `title`: overskriftstekst
- `rightRender(extra)`: valgfri renderfunktion til højre slot, som kan returnere en oprydningsfunktion
- Returnerer `[setTitle, unmount]`: funktion til opdatering af overskrift og oprydningsfunktion ved afmontering
