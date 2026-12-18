# Modalko irteera-papera (maskara, itxiera-botoia eta Esc bidezko itxiera onartzen ditu)

Erdian kokatutako beira mateko modu-geruza flotatzailea; karta-eduki pertsonalizatua, gainazalaren gaineko klikak eta `Esc` tekla laburpidea bidez itzitea onartzen du.

## Erabilera-adibidea

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Abisuko edukia')
  $add(card, title)
  return () => {}
})
```

## Parametroen azalpena

- `render(card, boxClose)`: irteera-papera barruko edukia muntatzen du, eta garbitze-ixapen bat itzuli dezake.
- `dom`: muntatzeko helburuko edukiontzia; lehenetsiz `$root()` erabiltzen da.
- `cls`: erro-nodora gehituko den `.Box` klase osagarria (adibidez, `Wide` irteera-papera zabal baterako).
- `onClose`: irteera-papera ixtean deituko den jakinarazpen-eragiketa.
- `closable`: gainazalaren gaineko klikak, itxiera-botoia eta `Esc` tekla bidez itzitea baimentzen den ala ez; balio lehenetsia `true`
