# Központozott, fémhatású, átmenetes címsor

Az oldal tetejére szánt, középre igazított főcím és alcím kombináció, finom fémhatású átmenettel és könnyed betűsúlyú, letisztult elrendezéssel.

## Használati példa

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Egyszerű, többplatformos komponenskönyvtár')
```

## Paraméterek és visszatérési érték

- `dom`: a csatolási gyökércsomópont
- `title`: a főcím szövege
- `brief`: az alcím szövege
- Visszatérési érték: `[setTitle, setBrief, unmount]` – a cím frissítésére, az alcím frissítésére és a komponens eltávolítására szolgáló függvények
