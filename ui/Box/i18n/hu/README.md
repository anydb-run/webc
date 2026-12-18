# Modális pop-up ablak (támogatja a fedőréteget, a bezáró gombot és az Esc billentyűvel történő bezárást)

Középre igazított, matt üveg hatású modális felugró, amely testreszabható kártyatartalmat, fedőréteg-kattintást és `Esc` gyorsbillentyűvel való bezárást támogat.

## Példa a használatra

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Súgóüzenet')
  $add(card, title)
  return () => {}
})
```

## Paraméterek magyarázata

- `render(card, boxClose)`：bekapcsolja a pop-up tartalmát, és visszaadhatja a tisztítási zárlatot
- A célkonténerhez való csatolás, alapértelmezés szerint a `$root()` használata
- `cls`: A `.Box` gyökércsomóhoz hozzáadott további osztálynév (például a `Wide` széles pop-up ablakhoz)
- Az ablak bezárása után futtató értesítési callback-függvény
- `closable`: Megadja, hogy engedélyezett-e a fedőréteg-kattintás, a bezárógomb és az `Esc` billentyűvel történő bezárás; alapértelmezetten `true`
