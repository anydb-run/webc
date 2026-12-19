# Középre igazított, dombornyomott hatású, színátmenetes címfejléc

Az oldal tetején használatos, középre igazított főcím- és alcímkombináció, amely a `background-clip: text` és a Crisp belső árnyéka segítségével éles, gravírozott hatást kelt.

## Beépítési tudnivalók

Az összeszerelés után hívja meg az `init(title, brief?)` függvényt a cím és az alcím szinkronizált beállításához. Ha a második paraméter elmarad, az alcím törlődik. Nyelv váltásakor az eredeti csomópont megmarad, az oldal megsemmisítésekor pedig hívja meg az `unmount()` függvényt.

## Használati példa

```js
const [init, unmount] = H1(host)
init('WebC', 'Egyszerű, többplatformos komponenskönyvtár')
```

## Paraméterek és visszatérési érték

- `dom`: a csatolási gyökércsomópont
- `title`: a főcím szövege
- `brief`: az alcím szövege
- Az `[init, unmount]` párost adja vissza, amely a tartalom frissítéséhez és a komponens eltávolításához használható.
