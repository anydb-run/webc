# Komponenta gumba za kopiranje ikone jednim klikom (s iskačućom napomenom i automatskim resetiranjem)

Kompaktan kontrolnik za kopiranje ikone koji nakon pomicanja kursora ili klika prikazuje iskačuću napomenu o stanju, a zatim se automatski resetira nakon dvije sekunde.

## Primjer uporabe

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametara

- `dom`: ciljni čvor za pričvršćivanje
- `textGet()`：funkcija koja pri svakom kliku čita tekst za kopiranje i mora vratiti niz znakova
- Povratna vrijednost: funkcija `unmount()` za čišćenje, uništavanje događaja, tajmera i pretplate na jezik
