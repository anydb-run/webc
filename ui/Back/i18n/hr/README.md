# Gumb za povratak od prozirnog stakla u obliku kruga

Gumb za povratak od prozirnog stakla u obliku kruga, usklađen sa specifikacijama globalnih alatnih gumbova, podržava prijelaz putem poveznice i prilagođene povratne pozive pri kliku.

## Primjer uporabe

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za pričvršćivanje
- `href`: adresa poveznice za prijelaz, zadano `'/'`; pri prenošenju praznog niza znakova prikazuje se kao gumb na koji se može kliknuti
- `onTap(e)`: opcionalni povratni poziv pri kliku
- Povratna vrijednost: funkcija `unmount()` za čišćenje, koja uklanja čvor te oslobađa pretplate na događaje i jezik
