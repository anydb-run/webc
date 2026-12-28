# Keskendatud graveeritud gradientne pealkiri

Kasutatakse lehe ülaosas keskel paikneva suure pealkirja ja alapealkirja kombinatsioon, mis saavutab `background-clip: text`-i ja Crisp'i sisemise varju abil selge graveeritud tekstuuri.

## Liitmise põhipunktid

Kinnitamise järgselt kutsuge `init(title, brief?)`, et sünkroonselt seadistada pealkirja ja alapealkirja. Kui teine argument jäetakse välja, tühistatakse alapealkiri. Keele vahetamisel algne sõlm säilitatakse, lehe hävitamisel kutsuge `unmount()`.

## Kasutusnäide

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimaalne ristplatvormide komponentide teek')
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamise perenoodus
- `title`: pealkirja tekst
- `brief`: alapealkirja tekst
- Tagastab `[init, unmount]`, mida kasutatakse sisu uuendamiseks ja komponendi demonteerimiseks.
