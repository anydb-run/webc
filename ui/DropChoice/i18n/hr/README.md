# Streličasti padajući izbornik s jednim izborom

Pokrenite `webc add DropChoice`. Pogodno za prebacivanje između načina rada uz fiksnu naslovnu oznaku. Trenutno odabrani stavak prikazuje se plavim tekstom i SVG strelicom s lijeve strane, a pri ponovnom otvaranju fokus se vraća na taj stavak.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Prijava mobitelom', ['Prijava lozinkom', 'Prijava SMS-om'], 0)
```

- `DropChoice(dom, pick_li, cls?)` redom prima povratne pozive za opcije, a zadani stil gumba je `BtnIco`.
- `init(title, label_li, index?)` postavlja naziv za čitače zaslona, tekst opcija i indeks odabranog stavka, počevši od nule. Prvi put zadano se odabire prvi stavak. Pri promjeni jezika izostavljanje indeksa omogućuje očuvanje odabira.
- Nakon odabira izbornik se zatvara i poziva odgovarajući povratni poziv. Strelicama gore i dolje pomiče se fokus, a tipkom Esc odabir se poništava. `unmount()` uklanja gumb, ploču i slušatelje događaja.
- Za jednokratnu uporabu upotrijebite [DropMenu](https://webc.site/zh/ui/DropMenu), a za mrežu ikona [DropGrid](https://webc.site/zh/ui/DropGrid).
