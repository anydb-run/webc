# Zökkenőmentes, matt üvegkártyák és listák

Félig áttetsző, üveghatású hivatkozási/műveleti kártyák és adaptív rácsos listák; egérmutató áthelyezéskor jobb oldalon vékony nyíl jelenik meg, és aktív állapot kiemelést is támogatnak.

## Integrációs alapok

A `Card(dom)` hívásával kerül beágyazásra, majd az `init(item_li, index?)` megjeleníti a rendszeres linkeket, az átirányítást pedig a böngésző kezeli. Ha `onPick(item, index)` kerül átadásra, a kattintás először a kijelölt elemet váltja, majd az eredeti bejegyzést és a sorszámot átadja a visszahívásnak, a navigációt pedig az alkalmazás intézi. A kiemelést a `setActive(-1)` törli, a lap elhagyásakor pedig a `unmount()`-ot kell meghívni.

## Használati példa

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Egykattintásos komponens-másolás', '/Copy']], 0)
```

## Paraméterek és exportálás

- A `Card(dom, onPick?)` az `[init, setActive, unmount]` értéköt adja vissza. Minden elem `[name, brief, href?]` formátumú. Ha az `init` elhagyja a sorszámot, a még érvényes kiválasztási pozíció fenntartásra kerül.
- Név szerinti export: `cardOne(dom, name, brief, href, onTap)` – felszerel egyetlen kártyát, és visszaadja az `unmount()` függvényt.
- `.Card > .Name` vízszes flex elrendezést alkalmaz sorváltással, hogy a cím mellett egymás mellett jelenjenek meg az állapotcímkék
- `.Card.Draft`: szkicmód variáns, szaggatott ambere színű vékony kerettel és halvány meleg üveges alapszínnel, fejlesztési módban a nem publikált bejegyzések megkülönböztetésére
