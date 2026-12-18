# Konteynera sivik a skrolbarê vîrtûel ê serovî

Skrolbarê xwezayî veşêre û li her du eksên serûjor û astengî sliderên asêkirî yên kişandinê bikişîne.

## Mînaka bikaranînê

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre û nirxên vegerandî

- `dom`：Girêka hostê derveyî ya bilindahî an firehiya wê sabît e
- `axis`：Araliya scrollê, `'v'`（vertîkal）an `'h'`（asoyî）
- `cls`：Navê klaseya şêwazê ya zêdekirî
- `[inner, sync, unmount]` vedigerîne: konteynera naverokê, fonksiyona ji nû ve hesabkirina pîvanan û fonksiyona tunekirinê
