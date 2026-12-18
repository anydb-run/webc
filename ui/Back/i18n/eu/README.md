# Beira motel biribilaren itzuli-botoia

Beira motel biribilaren itzuli-botoia, globalko tresna-botoien espezifikazioarekin bat datorrena; esteka-jauziak eta klik-erantzun pertsonalizatuak onartzen ditu.

## Erabilera-adibidea

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametroak eta itzulitako balioak

- `dom`: muntatzeko nodo hostoa
- `href`: jauzi-estekaren helbidea, balio lehenetsia `'/'` da; kate hutsa bidaltzen denean, klikagarriko botoi gisa errendatzen da
- `onTap(e)`: aukeragarriko klik-erantzuna
- Itzulitako balioa: `unmount()` garbitze-funtzioa, nodoa kentzen du eta gertaerak eta hizkuntza-harpidetzak askatzen ditu
