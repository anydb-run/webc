# Naslov pododjeljka s plavim prstenom

Blagi naslov poglavlja s oznakom praznog plavog prstena `#0071e3`, koji podržava pričvršćivanje dodatnih utora za kontrole s desne strane.

## Primjer uporabe

```js
const [setTitle, unmount] = O(section_el, 'Dokumentacija komponente')
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za pričvršćivanje
- `title`: tekst naslova
- `rightRender(extra)`: opcionalna funkcija za renderiranje desnog utora, koja može vratiti funkciju za čišćenje
- Vraća `[setTitle, unmount]`: funkciju za ažuriranje naslova i funkciju za čišćenje pri uklanjanju
