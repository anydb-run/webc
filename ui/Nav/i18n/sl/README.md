# Prozorna plavajoča stropna navigacijska vrstica

Prozorna navigacijska vrstica brez okvirja z režama na obeh straneh, ki se ob pomikanju navzdol po predalu samodejno skriva, ob pomikanju navzgor pa se pojavi.

## Primer uporabe

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametri in vračane vrednosti

- `dom`: vozlišče gostitelj za priklop
- `scroll_view`: neobvezni predal za poslušanje pomika; če ga podate, se omogoči skrivanje ob pomikanju navzdol in prikaz ob pomikanju navzgor
- Vrača `[left, right, unmount]`: predala za levo in desno režo ter funkcija za razpogon in čiščenje
