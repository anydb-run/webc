# Egykattintásos másolási ikon gombkomponens (buboréküzenettel és automatikus visszaállítással)

Egérrel ráhelve „Másolás" jelenik meg. A vágólapra sikeres írás után „Másolva", ha a böngésző megtagadja az írást, pedig „Másolás sikertelen" jelenik meg. A jelzés két másodperc után automatikusan visszaáll.

## Beépítési tudnivalók

A szöveg lekérésére szolgáló függvényt adja át a `Copy(dom, textGet)` függvénynek. Például egy beviteli mező tartalmának másolásához használja a `Copy(dom, () => input.value)` formátumot: az aktuális értéket csak kattintáskor olvassa le. A szöveg módosulása esetén nincs szükség újra csatolásra. Az oldal elhagyásakor hívja meg a függvény által visszaadott eltávolítási függvényt.

## Használati példa

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Paraméterek leírása

- `dom`: a csatolás célcsomópontja
- `textGet()`：az a függvény, amely minden kattintáskor elolvassa a másolandó szöveget, és kötelezően stringet kell visszaadnia
- Visszatérési érték: `unmount()` takarító függvény, amely megszünteti az eseménykezelőket, az időzítőt és a nyelvi előfizetést
