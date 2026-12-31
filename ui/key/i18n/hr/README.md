# Provjera stanja tipkovničkog unosa i pokretanje pristupačnosti

Omogućuje određivanje uredivih elemenata za unos te povezivanje aktivacije tipkama Enter / Space, namijenjeno prilagođenim gumbima i globalnim tipkovničkim prečacima.

## Ključne točke integracije

Za tipkovničku aktivaciju prilagođenih kontrolnika upotrijebite `onKeyTap(el, fn)` za povezivanje tipki Enter i razmaka, a pri uklanjanju izvršite vraćenu funkciju za raskidanje veze. Izvorne tipke već imaju ponašanje tipkovničke aktivacije. Za prečice na stranici najprije možete upotrijebiti `isEditable(event.target)` da biste isključili polja za unos teksta.

## Primjer upotrebe

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Izvozena sučelja

- `isEditable(el)`: provjerava je li čvor `INPUT`, `TEXTAREA`, `SELECT` ili uredivo područje
- `onKeyTap(el, fn)`: povezuje čvor koji nije izvorni gumb s pokretanjem tipkama `Enter` i `Space` te vraća funkciju za raskid veze

## Popisi, mreže i kartice

- `verticalStep(event)` vraća `-1` pri pritisku na tipku prema gore, a `1` pri pritisku na tipku prema dolje.
- `horizontalStep(event, root?)` obrađuje tipke lijevo i desno u skladu s smjerom čitanja. Zadašno se koristi smjer dokumenta, a kada se prenese kontejner, smjer se određuje prema stvarnom rasporedu tog kontejnera.
- Obe funkcije blokiraju samo zadano ponašanje odgovarajućih tipki smjera. Sve ostale tipke, tipke pritisnute tijekom sastavljanja znakova u metodi unosa te već obrađeni događaji vraćaju `0`.
- `cycleIndex(index, delta, size)` ciklički prelazi s kraja na početak popisa ili obratno korakom `1` ili `-1`. Kada ništa nije odabrano, počinje od prvog ili posljednjeg stavka, a za prazan popis vraća `-1`.
