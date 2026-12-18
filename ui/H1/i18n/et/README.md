# Keskendatud graveeritud gradientne pealkiri

Kasutatakse lehe ülaosas keskel paikneva suure pealkirja ja alapealkirja kombinatsioon, mis saavutab `background-clip: text`-i ja Crisp'i sisemise varju abil selge graveeritud tekstuuri.

## Kasutusnäide

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Mинimaalne mitmeplatvormiline komponentide kogu')
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamise perenoodus
- `title`: pealkirja tekst
- `brief`: alapealkirja tekst
- Tagastab `[setTitle, setBrief, unmount]`: pealkirja uuendus, alapealkirja uuendus ja lahtivõtmise puhastusfunktsioonid
