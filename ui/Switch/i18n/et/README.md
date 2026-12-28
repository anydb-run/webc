# Lülitage üks seadistus sisse või välja

Teksti klõpsamine, lüliti klõpsamine või fokuseerimine ja tühikuklahvi vajutamine lülitavad seadistust. Lüliti kasutab süsteemset märkeruutu ning toetab vormi saatmist, lähtestamist ja klaviatuuriga juhtimist.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Juba olemasolev profiilipilt')
```

- `Switch(dom, checked, onChange)` on vaikimisi välja lülitatud. Kasutaja lülitamisel kutsutakse valikuliselt välja funktsiooni `onChange(checked)`, millele edastatakse boolea väärtus.
- `init(text)` määrab nähtava sildi ja ekraanilugeja nimetuse. Keele vahetamisel saab seda uuesti kutsuda, lüliti olek jääb samaks.
- Oleku lugemiseks või määramiseks kasutage `input.checked`. Koodis tehtud määramine ei käivita tagasisidefunktsiooni. Lüliti saab ajutiselt keelata, määrates `input.disabled = true`.
- Funktsioon `unmount()` eemaldab sõlme ja sündmusekuulajad.
