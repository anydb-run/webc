# Traka sa oznakama sa kratkom crticom

Pokrenite `webc add TabLine`. Pogodno za prebacivanje između nekoliko prikaza u istom području, na primer "Nedavno čitano" i "Moje omiljeno". Trenutna oznaka označena je tamnim tekstom i kratkom crticom. Ako vam treba sopstvena ploča sa sadržajem ili sačuvanje izbora, koristite [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Istorija čitanja', ['Nedavno čitano', 'Moje omiljeno'])
```

- `TabLine(dom, value_li, active_val, onChange)` redom montira oznake; vrednosti mogu biti broj ili niz. Stranica sama renderuje početni sadržaj.
- `init(title, label_li)` odjednom postavlja pristupačno ime trake sa oznakama i tekst svih stavki. Ponovnim pozivom pri promeni jezika zadržava se izabrana stavka i fokus.
- Klikom ili strelicama levo i desno menjate oznaku, dok `Home` i `End` prebacuju na prvu odnosno poslednju stavku. Kada se izabrana vrednost promeni, poziva se `onChange(value, keyboard)`; vraćanje vrednosti nije potrebno. `keyboard` označava da je promena izvršena strelicama ili tasterima za početak i kraj, što je pogodno za vraćanje fokusa nakon ponovne izgradnje obrasca.
- `setVal('saved')` aktivno menja izbor, dok `setVal('saved', false)` sinhronizuje samo stanje izbora. Pri napuštanju stranice pozovite `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kombinuje ovaj komponent i [DropChoice](https://webc.site/zh/ui/DropChoice). Lozinka za mobilni telefon i prijava SMS-om dele istu oznaku, a padajući meni označava trenutni način.
