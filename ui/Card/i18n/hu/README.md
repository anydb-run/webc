# Zökkenőmentes, matt üvegkártyák és listák

Félig áttetsző, üveghatású hivatkozási/műveleti kártyák és adaptív rácsos listák; egérmutató áthelyezéskor jobb oldalon vékony nyíl jelenik meg, és aktív állapot kiemelést is támogatnak.

## Használati példa

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponens másolása egy kattintással', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paraméterek és exportálás

- Alapértelmezés szerint exportálja a `Card(dom, item_li, onPick)` függvényt: csatolja a kártyarácsot, ahol minden elem `[name, brief, href?]` formátumú, és `[setList, setActive, unmount]` értéket ad vissza.
- Név szerinti export: `cardOne(dom, name, brief, href, onTap)` – felszerel egyetlen kártyát, és visszaadja az `unmount()` függvényt.
