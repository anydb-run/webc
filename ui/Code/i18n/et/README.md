# Hele koodi kuvamise konteiner ja üheklõpsuline kopeerimine

Hele tooniga, kergelt gradientse klaasistilist koodiblokid ja üheridade käsureakastid, integreeritud `Copy` ikooniga kopeerimisnupp.

## Integreerimise põhipunktid

Kui kuvatakse ainult üks tekstijupp, kasuta `Code(dom, text)`. Keelemärgistuse ja ridisesse režiimi võib välja jätta. Käsu muutumisel kutsu otse `setText(next)`; kopeerimisnupp loeb uuendatud sisu. Koodiploki eemaldamisel kutsu `unmount()`, et puhastada ka kopeerimisinteraktsiooni.

## Kasutusnäide

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameetrid ja tagastusväärtused

- `dom`: perenoodi, kuhu küljendada
- `text`：algne koodi string, mida hiljem uuendatakse kohapeal `setText(text)` kaudu
- `lang`: valikuline keeletunnus
- `inline`: kas aktiveerida üherida kompaktne käsurearežiim, vaikimisi `false`
- Tagastab `[setText, unmount]`: sisu uuendamise funktsioon ja küljenemise ning puhastamise funktsioon
- Juba olemasoleva koodisõlme puhul lisa konteinerile kopeerimisnupp, kasutades nimetusega ekspordi `codeCopy(root, code)`. Tagastatud puhastusfunktsiooni kutsumine eemaldab nupu, jättes algse koodi alles.
