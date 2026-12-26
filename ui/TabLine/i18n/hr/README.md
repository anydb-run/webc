# Kartice s kratkom podvlakom

Pokrenite `webc add TabLine`. Pogodno za prebacivanje između nekoliko pogleda u istom području, npr. «Nedavno čitano» i «Moje omiljeno». Trenutna kartica označena je tamnim tekstom i kratkom podvlakom. Ako trebate ugrađenu ploču s sadržajem ili spremanje odabira, koristite [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Povijest čitanja', ['Nedavno čitano', 'Moje omiljeno'])
```

- `TabLine(dom, value_li, active_val, onChange)` montira kartice u navedenom redoslijedu, a vrijednosti mogu biti brojevi ili nizovi. Stranica sama rendera početni sadržaj.
- `init(title, label_li)` jednim pozivom postavlja pristupačni naziv trake s karticama i tekstove svih stavki. Pri promjeni jezika ponovo se pozove, čuvajući odabranu stavku i fokus.
- Klikom ili strelicama lijevo/desno prebacuje se kartica, `Home` i `End` premještaju na početak i kraj. Kad se odabrana vrijednost promijeni, poziva se `onChange(value, keyboard)`, vraćanje nije potrebno. `keyboard` označava da je prebacivanje vršeno strelicama ili Home/End tipkama, što je pogodno za vraćanje fokusa nakon rekonstrukcije obrasca.
- `setVal('saved')` aktivno prebacuje, `setVal('saved', false)` samo sinkronizira odabrano stanje. Pri napuštanju stranice pozove se `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kombinira ovu komponentu i [DropChoice](https://webc.site/zh/ui/DropChoice). Prijava lozinkom telefona i SMS-om dijele jednu karticu, padajući izbornik označava trenutni način.
