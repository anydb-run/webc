# Płynne karty i listy z matowego szkła

Półprzezroczyste, szklane karty z linkami/operacjami oraz adaptacyjne listy siatkowe; po najechaniu myszą po prawej stronie pojawia się cienka strzałka, a aktywne elementy są podświetlane.

## Przykład użycia

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Kopiowanie komponentu jednym kliknięciem', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametry i eksporty

- Domyślnie eksportuje `Card(dom, item_li, onPick)`: montuje siatkę kart, gdzie każda pozycja to `[name, brief, href?]`, zwraca `[setList, setActive, unmount]`
- Eksport nazwany `cardOne(dom, name, brief, href, onTap)`: montuje pojedynczą kartę i zwraca `unmount()`
