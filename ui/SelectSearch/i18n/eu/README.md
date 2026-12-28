# Izenaren, laburpen-kodearen eta ezizenen arabera bilatzen duen beherantz-zerrenda bakar bat

Sartu gako-hitza aukerak iragazteko; erabili norabide-tekloak eta Sartu teklak aukera egiaztatzeko, edo klik egin saguarekin edo ukipen-pantailarekin. Esc teklarekin editatzea bertan behera utzi eta aurreko aukera berreskuratzen da. Sartu-eremutik irtetean, guztiz bat datorren edukia automatikoki egiaztatzen da. Panel flotagarria [dropPanel](https://webc.site/zh/ui/dropPanel) bidez kokatzen da; zerrenda luzeek [Scroll](https://webc.site/zh/ui/Scroll) tresnaren eskuarki-irristagailu birtuala berrerabiltzen dute, eta iragazketaren ondoren altuera edukira egokitzen da.

```js
const city = SelectSearch(form)
city.init('Hiria', [['tokyo', 'Tokio'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aireportua', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` funtzioak `dom` barruan muntatzen du elementua. Erabiltzaileak aukera berria egiaztatzen duenean, `onChange(value)` deitzen da. Panel flotagarria, berez, sartu-eremuaren zabalera bera du; hala ere, formulario-lerro konbinatu bat ere eman daiteke lerrokatze-elementu gisa.
- `init(label, item_li, value?)` funtzioak etiketa eta aukerak bere lekuan eguneratzen ditu. Elementu bakoitza honela dago: `[balio bakarra, izena, laburpen-kodea?, ezizen-zerrenda?]`. Eremu guztiak kateak dira, eta ezizen-zerrenda kateen array bat da. Izenek zati-bat-etortzea onartzen dute; laburpen-kodeek eta ezizenek, berriz, prefikio-bat-etortzea. Lab
- `value` ez ematean uneko aukerapena gordetzen da; inbalioan dagoenean lehen elementua hautatzen da. Zerrenda hutsak sarrera-kaxa desgaitzen du. Zerrenda eguneratzean idazten ari den gako-hitza gordetzen da.
- `input` sarrera-kaxa natiboa da. `getVal()`-k berretsitako balioa itzultzen du; zerrenda hutsa denean, kadena hutsa itzultzen du. `isEditing()`-k adierazten du unean berretsi gabeko sarrera dagoela.
- `setVal(value, notify = false)` aukera ezartzen du; lehenetsita ez du deialdi bat bultzatzen. Ez dagoen balioa baztertzen da.
- `unmount()` geruza flotatzailea ixten du eta nodoak, entzuleak eta hizkuntza-harpidetza garbitzen ditu.
