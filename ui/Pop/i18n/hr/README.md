# Lagana komponenta za leteće mjehuriće s obavijestima u staklastom stilu

Balončić s uputom može se postaviti iznad, ispod, lijevo ili desno od elementa koji ga aktivira. Prikazuje se pri prolasku miša preko elementa ili uspostavljanju fokusiranja tipkovnicom, a može se sakriti jednostavnim uklanjanjem miša nakon klika. Ako je potrebno zadržati balončić vidljivim ili omogućiti interakciju s njegovim sadržajem, pozovite `setOpen(true)`, a nakon završetka pozovite `setOpen(false)` kako biste uklonili fiksiranje.

## Ključne točke integracije

Potrebne su dvije funkcije za renderiranje, koje zasebno stvaraju područje aktivacije i sadržaj balončića. Obje mogu vratiti funkciju za čišćenje. Pri ručnom upravljanju upotrijebite `setOpen(true, cls)` za otvaranje i pridruživanje stilova stanja, `setOpen(false)` za zatvaranje, a `unmount()` za oslobađanje oba područja.

## Primjer uporabe

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za montažu
- `triggerRender(trig)`: montira sadržaj područja aktivacije i može vratiti funkciju za čišćenje
- `popRender(tip)`: montira sadržaj mjehurića i može vratiti funkciju za čišćenje
- `pos`: smjer iskačućeg prozora; podržane su vrijednosti `'top'`、`'bottom'`、`'left'`、`'right'`, a zadana je `'top'`. Kada se upotrijebi `'start'` ili `'end'`, balončić se automatski premješta na suprotnu stranu u skladu s smjerom pisanja stranice.
- `cls`: dodatna klasa koja se pridodaje korijenskom čvoru
- Povratna vrijednost je `[setOpen, unmount]`: `setOpen(open, extra_cls)` služi za kontrolirano uključivanje/isključivanje i pridodavanje statusnih klasa (poput `'Done'`), a `unmount()` za deinstalaciju i čišćenje
