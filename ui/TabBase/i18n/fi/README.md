# Mukautettavissa oleva ulkonäkö -välilehtien navigointi

[Tab](https://webc.site/zh/ui/Tab) ja [TabLine](https://webc.site/zh/ui/TabLine) käyttävät samaa valitun tilan ja näppäimistötoimintojen järjestelmää. Kun tarvitaan vain välilehtien navigointia, niitä voi käyttää sellaisenaan.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Päivä'], ['week', 'Viikko']],
  'day',
  (value, keyboard) => show(value)
)
```

- Jokainen kohde on vuorotellen arvo, merkintä ja valinnainen `render(button, label)`. Renderöintikutsu voi palauttaa siivousfunktion.
- Vasen ja oikea nuolinäppäin vaihtavat kohteita kierron mukaisesti, ja `Home` sekä `End` valitsevat ensimmäisen tai viimeisen kohdan. Välilehtipainikkeet käyttävät luokkaa `.TabBtn`, ja valittuun kohtaan lisätään `.A`.
- `setVal(value, false)` ei käynnistä neljättä parametria `onChange(value, keyboard)` arvoa vaihdettaessa. Viides parametri `onSelect(value, index, previous)` synkronoi ulkoisen näkymän, ja se suoritetaan myös alustuksen ja hiljaisten vaihtojen yhteydessä. Ensimmäisellä kutsulla edellisen kohdan indeksi on -1.
- Käytä `setLabels(labels)`-funktiota merkintöjen päivittämiseen paikallaan; purkamisen yhteydessä kutsutaan `unmount()`-funktiota.

## Parametrit ja exportit

- `TabBase(dom, item_li, active_val, onChange, onSelect)` palauttaa `{ nav, setVal, setLabels, unmount }`. `item_li` sisältää kohteet muodossa `[value, label = '', render?]`, ja `render(button, label)` voi palauttaa siivousfunktion. Jos `active_val` ei ole olemassa, valitaan ensimmäinen kohde.
- `onChange(value, keyboard)` käynnistyy käyttäjän vaihtaessa kohdetta, ja `keyboard` ilmaisee, että vaihto tehtiin näppäimistöllä. `onSelect(value, index, previous)` käynnistyy alustuksen, käyttäjän vaihdon ja hiljaisen vaihdon jälkeen; alustuksessa edellisen kohdan indeksi on -1.
- `setVal(value, notify = true, keyboard = false)` päivittää valitun arvon, eikä `onChange`-funktiota kutsuta, kun `notify` on epätosi. `setLabels(label_li)` päivittää merkintöjen tekstit indeksien perusteella, ja antamatta jätetyt kohdat säilyvät ennallaan.
