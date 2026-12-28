# Salasanan syöttökenttä, jonka sisällön voi näyttää

Suorita `webc add InputPassword`. Komponentti käyttää uudelleen [Input](https://webc.site/zh/ui/Input) -komponentin kelluvaa tunnisteeta ja natiivia syöttökenttää. Napsauta oikealla olevaa silmäkuvaketta vaihtaaksesi näytön ja piilottamisen välillä. Syötetty arvo ja kohdistimen sijainti säilyvät.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Uusi salasana', 'Syötä uusi salasana')
```

- `InputPassword(dom, value?, cls?)` piilottaa salasanan oletusarvoisesti, ja alkuperäinen arvo on tyhjä. `cls` tukee muun muassa `Sm`- ja `Err`-tyylejä, jotka ovat [Input-tyylejä](https://webc.site/zh/ui/Input).
- Kirjautumisessa käytetään oletusarvoisesti `current-password`-arvoa. Rekisteröitymisen tai salasanan nollaamisen yhteydessä aseta `input.autocomplete` arvoon `new-password`.
- `init(label, hint?)` päivittää kerralla sekä tunnisteen että fokusvinkin. Jos vinkki jätetään pois, vanha vinkki poistetaan. Funktiota voidaan kutsua `$i18n`-palautuskutsussa. Näyttöpainikkeen lukukoneteksti päivitetään komponentin toimesta.
- Kun `input.disabled` asetetaan arvoon `true`, näyttöpainike piilotetaan. Kun `unmount()` kutsutaan, salasana tyhjennetään, solmu ja kuuntelijat poistetaan.
