# Egy beállítás be- vagy kikapcsolása

Kattintással a szövegre vagy a kapcsolóra, illetve fókuszálás után szóköz lenyomásával is kapcsolható. A kapcsoló natív jelölőnégyzetet használ, és támogatja az űrlapküldést, a visszaállítást, valamint a billentyűzetes kezelést.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Meglévő profilkép')
```

- A `Switch(dom, checked, onChange)` alapértelmezés szerint ki van kapcsolva. A felhasználó váltásakor meghívódik az opcionális `onChange(checked)` függvény, amely egy boolean értéket kap.
- A `init(text)` függvény beállítja a látható címkét és a képernyőolvasó által olvasott nevet. Nyelv váltásakor újra meghívható, a kapcsoló állapota közben változatlan marad.
- A `input.checked` segítségével olvasható vagy állítható be az állapot. A kódban végzett értékadás nem váltja ki a visszahívást. Az `input.disabled = true` beállításával a kapcsoló ideiglenesen letiltható.
- A `unmount()` függvény meghívásával eltávolítható a csomópont és az eseményfigyelők.
