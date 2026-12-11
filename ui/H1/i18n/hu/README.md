# Középre igazított, dombornyomott hatású, színátmenetes címfejléc

Az oldal tetején használatos, középre igazított főcím- és alcímkombináció, amely a `background-clip: text` és a Crisp belső árnyéka segítségével éles, gravírozott hatást kelt.

## Használati példa

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Egyszerű, többplatformos komponenskönyvtár')
```

## Paraméterek és visszatérési érték

- `dom`: a csatolási gyökércsomópont
- `title`: a főcím szövege
- `brief`: az alcím szövege
- Visszatérési érték: `[setTitle, setBrief, unmount]` – a cím frissítésére, az alcím frissítésére és a komponens eltávolítására szolgáló függvények
