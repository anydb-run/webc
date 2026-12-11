# Pri pomicanju dolje skriva, pri pomicanju gore prikazuje

Prati smjer pomicanja kontejnera i, uz prag za uklanjanje treperenja, aktivira stanja skrivanja i prikazivanja navigacijske trake ili plutajuće trake s alatima.

## Primjer uporabe

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametri i povratne vrijednosti

- `scroll_view`: element kontejnera za praćenje pomicanja
- `onChange(hide)`: povratna funkcija pri promjeni stanja; pri pomicanju dolje i skrivanju proslijeđuje se `true`, a pri pomicanju gore i prikazivanju `false`
- `offset = 48`: gornji sigurnosni prag; ako udaljenost pomicanja ne premašuje ovu vrijednost, element se uvijek prikazuje
- `delta = 6`: prag koraka za uklanjanje treperenja; filtrira sitna podrhtavanja kako bi se spriječilo učestalo treperenje
- Vraća funkciju za čišćenje `unmount()`, koja služi za prekid veze s praćenjem pomicanja
