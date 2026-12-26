# Komponenta gumba za kopiranje ikone jednim klikom (s iskačućom napomenom i automatskim resetiranjem)

Pri podizanju pokazivača prikazuje se „Kopiraj“. Nakon upisa u međuspremnik prikazuje se „Kopirano“, a ako preglednik odbije upis, prikazuje se „Kopiranje nije uspjelo“. Poruka se nakon dvije sekunde automatski vraća u početno stanje.

## Ključne točke integracije

Proslijedite funkciju za dohvaćanje teksta u `Copy(dom, textGet)`. Primjerice, za kopiranje sadržaja polja za unos upotrijebite `Copy(dom, () => input.value)` — trenutačna vrijednost čita se tek pri kliku. Nema potrebe za ponovnim montiranjem kada se tekst promijeni. Pri napuštanju stranice pozovite vraćenu funkciju za uklanjanje.

## Primjer uporabe

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametara

- `dom`: ciljni čvor za pričvršćivanje
- `textGet()`：funkcija koja pri svakom kliku čita tekst za kopiranje i mora vratiti niz znakova
- Povratna vrijednost: funkcija `unmount()` za čišćenje, uništavanje događaja, tajmera i pretplate na jezik
