# Egykattintásos másolási ikon gombkomponens (buboréküzenettel és automatikus visszaállítással)

Tömör másolási ikon-vezérlő, amely az áthelyezésre vagy kattintásra lebegő buboréküzenetben jelzi az állapotot, és két másodperc múlva automatikusan visszaáll.

## Használati példa

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Paraméterek leírása

- `dom`: a csatolás célcsomópontja
- `textGet()`：az a függvény, amely minden kattintáskor elolvassa a másolandó szöveget, és kötelezően stringet kell visszaadnia
- Visszatérési érték: `unmount()` takarító függvény, amely megszünteti az eseménykezelőket, az időzítőt és a nyelvi előfizetést
