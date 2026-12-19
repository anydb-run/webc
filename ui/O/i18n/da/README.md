# Lille overskrift til blå ringsektion

Letvægtssektionsoverskrift markeret med en blå, hul ring i `#0071e3`, med mulighed for at montere ekstra kontrolpladser til højre.

## Nøglepunkter for tilslutning

Angiv kun `O(dom, title)` for at generere en underoverskrift. Hvis der skal placeres en handlingsknap på højre side, skal du angive `rightRender(extra)` og returnere funktionen, der fjerner hændelsesbindinger, så overskriftskomponenten kan rydde op. Når `setTitle(text)` opdaterer overskriften, bevares indholdet på højre side.

## Brugseksempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentation')
```

## Parametre og returværdier

- `dom`: værtnode til montering
- `title`: overskriftstekst
- `rightRender(extra)`: valgfri renderfunktion til højre slot, som kan returnere en oprydningsfunktion
- Returnerer `[setTitle, unmount]`: funktion til opdatering af overskrift og oprydningsfunktion ved afmontering
