# Jelszó-megjelenítő beviteli mező

Futtassa a `webc add InputPassword` parancsot. Az összetevő újrahasználja az [Input](https://webc.site/zh/ui/Input) komponens lebegő címkéjét és natív beviteli mezőjét. A jobb oldali szem ikonra kattintva kapcsolhat a megjelenítés és az elrejtés között, miközben a beírt érték és a kurzor pozíciója megmarad.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Új jelszó', 'Adja meg az új jelszót')
```

- A `InputPassword(dom, value?, cls?)` alapértelmezés szerint elrejti a jelszót, a kezdeti érték üres. A `cls` támogatja az olyan [Input-stílusokat](https://webc.site/zh/ui/Input), mint a `Sm` vagy az `Err`.
- A bejelentkezéshez alapértelmezés szerint a `current-password` értéket használja. Regisztráció vagy jelszó-visszaállítás esetén állítsa az `input.autocomplete` értékét `new-password`-ra.
- A `init(label, hint?)` egyszerre frissíti a címkét és a fókusztippet; ha a tipp elmarad, törli a korábbi tippet. Hívható a `$i18n` visszahívásfüggvényben is. A megtekintés gomb képernyőolvasóhoz szánt szövegét az összetevő frissíti.
- Ha az `input.disabled = true` értékre van állítva, elrejtődik a megtekintés gomb. Az `unmount()` hívása törli a jelszót, és eltávolítja a csomópontot valamint az eseményfigyelőket.
