# Odbrojavanje u obliku prstena

Crni kružni luk skraćuje se s vremenom, a u središtu se prikazuje preostali broj sekundi. Može se postaviti uz tekst gumba ili koristiti zasebno.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` vraća funkciju za pokretanje i funkciju za uklanjanje. Pri pokretanju odmah se poziva povratna funkcija, a zatim se ažurira jednom u sekundi. Kada se odbrojavanje završi, poziva se `0` i prsten se skriva.
- `init(seconds, end?)` prima ukupan broj sekundi i opcionalni vremenski žig završetka (u milisekundama). Ako se vremenski žig ne navede, odbrojavanje počinje od trenutka poziva. Za nastavak postojećeg odbrojavanja proslijedite prethodni ukupan broj sekundi i vremenski žig završetka; kružni luk zadržava trenutačni napredak.
- Ponovni poziv funkcije `init` zamjenjuje prethodno odbrojavanje. `init(0)` odmah ga završava, a `unmount()` briše tajmer i uklanja prsten.
