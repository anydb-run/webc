# Yksivalinta-alasvetovalikko, joka tukee hakua nimen, lyhytkoodin ja aliaksen perusteella

Syötä avainsana suodattaaksesi vaihtoehtoja; vahvista nuolinäppäimillä ja Enterillä tai valitse hiirellä tai kosketusnäytöllä. Esc peruu muokkauksen ja palauttaa alkuperäisen valinnan. Kun syöttökentästä poistutaan, täydellinen vastine vahvistetaan automaattisesti. Ponnahduskerros paikannetaan komponentilla [dropPanel](https://webc.site/zh/ui/dropPanel), ja pitkät luettelot käyttävät uudelleen komponentin [Scroll](https://webc.site/zh/ui/Scroll) virtuaalista vierityspalkkia; korkeus mukautuu sisällön mukaan suodatuksen jälkeen.

```js
const city = SelectSearch(form)
city.init('Kaupunki', [['tokyo', 'Tokio'], ['paris', 'Pariisi']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lentoasema', [
  ['pudong', 'Shanghain Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokion Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` liitetään elementtiin `dom`. Kun käyttäjä vahvistaa uuden vaihtoehdon, kutsutaan funktiota `onChange(value)`. Ponnahduskerros on oletusarvoisesti saman levyinen kuin syöttökenttä, mutta kohdistuselementiksi voidaan myös antaa yhdistetty lomakerivi.
- `init(label, item_li, value?)` päivittää etiketin ja vaihtoehdot paikan päällä. Jokainen kohde on muodossa `[ainutkertainen arvo, nimi, lyhytkoodi?, aliasluettelo?]`; kaikki kentät ovat merkkijonoja ja aliasluettelo on merkkijonotaulukko. Nimiä voi hakea osittaisella täsmäytyksellä, lyhytkoodeja ja aliaksia etuliitetäsmäytyksellä. Kun lyhytkoodi on asetettu, valinnan jälkeen näytetään lyhytkoodi ja nimi kelluu sen yläpuolella.
- Kun `value` jätetään pois, nykyinen valinta säilytetään; jos valinta on virheellinen, valitaan ensimmäinen kohde. Tyhjä luettelo poistaa syöttökentän käytöstä. Luetteloa päivitettäessä käyttäjän parhaillaan syöttämä avainsana säilytetään.
- `input` on alkuperäinen syöttökenttä. `getVal()` palauttaa vahvistetun arvon ja tyhjän merkkijonon, jos luettelo on tyhjä. `isEditing()` ilmaisee, onko parhaillaan vahvistamatonta syötettä.
- `setVal(value, notify = false)` asettaa valinnan; oletusarvoisesti takaisinkutsua ei laukaista. Olemattomat arvot jätetään huomiotta.
- `unmount()` sulkee ponnahduskerroksen ja poistaa solmut, kuuntelijat ja kielitilaukset.
