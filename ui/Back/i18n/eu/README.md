# Beira motel biribilaren itzuli-botoia

Beira motel biribilaren itzuli-botoia, globalko tresna-botoien espezifikazioarekin bat datorrena; esteka-jauziak eta klik-erantzun pertsonalizatuak onartzen ditu.

## Konexio-puntu nagusiak

Estekaren kasuan, `Back(dom, href)` igorri besterik ez da behar. Bide-orratzan konexioan, `onTap(event)` ere igorri; osagaiak estekaren lehenbizi-igorera blokeatuko du, eta itzulketa-funtzioak erabakiko du nondik joan. Boton pururako, erabili helbide hutsa. Nabigazioa kentzean, deitu itzuli den desinstalazio-funtzioari.

## Erabilera-adibidea

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametroak eta itzulitako balioak

- `dom`: muntatzeko nodo hostoa
- `href`: jauzi-estekaren helbidea, balio lehenetsia `'/'` da; kate hutsa bidaltzen denean, klikagarriko botoi gisa errendatzen da
- `onTap(e)`: aukeragarriko klik-erantzuna
- Itzulitako balioa: `unmount()` garbitze-funtzioa, nodoa kentzen du eta gertaerak eta hizkuntza-harpidetzak askatzen ditu
