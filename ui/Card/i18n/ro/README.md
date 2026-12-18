# Carduri și liste cu sticlă mată fără cusur

Carduri translucide cu aspect de sticlă pentru linkuri/operațiuni și liste cu grilă adaptivă; la trecerea cursorului, în partea dreaptă apare o săgeată subțire, iar starea activă este evidențiată.

## Exemplu de utilizare

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Copiere componentă cu un singur clic', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametri și exporturi

- Export implicit: `Card(dom, item_li, onPick)`: montează o grilă de carduri, fiecare element fiind `[name, brief, href?]`, returnează `[setList, setActive, unmount]`
- Exportul numit `cardOne(dom, name, brief, href, onTap)`: montează un singur card și returnează `unmount()`
