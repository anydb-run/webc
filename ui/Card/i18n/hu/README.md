# Zökkenőmentes, matt üvegkártyák és listák

Félig áttetsző, üveghatású hivatkozási/műveleti kártyák és adaptív rácsos listák; egérmutató áthelyezéskor jobb oldalon vékony nyíl jelenik meg, és aktív állapot kiemelést is támogatnak.

## Használati példa

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponens másolása egy kattintással', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paraméterek és exportálás

- Alapértelmezett export: `Card(dom, item_li, onPick)` – felszereli a kártyarácsot, minden elem `[name, brief, href?]` formátumú, és `[setList, unmount, setActive]` értéket ad vissza.
- Név szerinti export: `cardOne(dom, name, brief, href, onTap)` – felszerel egyetlen kártyát, és visszaadja az `unmount()` függvényt.
