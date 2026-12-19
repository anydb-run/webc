# Komando-panel globalaren bilaketa-osagaia

Beira mateko bilaketa-botoi biribilak iragazki-panel flotagarri bat dakar; `/` eta `Cmd+K` tekla-lasterbideak onartzen ditu, hizkuntza aldatzean bilaketa-datu-iturria berrkargatu gabe automatikoki eguneratzen du, gokoaren goiko-beheko aukeraketa eta mugikorreko teklatura leunaren diseinu egokitzapena ditu。

## Konexio-puntu nagusiak

Panela ireki eta testua idatzi besterik ez da. Osagaiak bilaketa-zerrendaren modulua eta datuak aldi berean kargatzen ditu; itxaronaldian `Load` erakusten du, eta huts eginez gero, berriro saia daiteke. Emaitza bat hautatzean, `onPick(item)`-k erregistro osoa jasotzen du, eta aplikazioak erabakitzen du nola nabigatu. Panela behin bakarrik ireki nahi bada, deitu `searchOpen` funtzioari eta gorde itzultzen duen ixte-funtzioa.

## Erabilera-adibidea

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Datuak osagaiaren hiztegietik datozkionez, zuzenean has daiteke hiztegiko itzulera-funtzioaren barruan. Hizkuntza aldatzean, berriz deitu `init` funtzioari; dagoeneko irekitako panelak emaitzak zerrenda berriarekin freskatuko ditu, bilaketa-terminoa gordeaz.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Orria ixtean, lehenik deitu `un_i18n()` kanpoko harpidetzak desegiteko, eta ondoren `unmount()` panela ixteko eta tekla laburrak askatzeko.

## Parametroak eta esportazioak

- Deitu `Search(dom, pop_dom, onPick?)` bilaketa-botoia eta tekla laburrak muntatzeko; `[init, unmount]` itzultzen du. Erabili `init(sourceGet)` kargatze-funtzioa ezartzeko edo aldatzeko.
- Esportazio izendatua: `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`. Bilaketa-panela zuzenean bistaratzen du eta ixte-funtzioa itzultzen du.
- `sourceGet(lang, signal)` funtzioak hizkuntza-kodea eta, aukeran, bertan behera uzteko seinalea jasotzen ditu, eta erregistroen arraya edo array horretara deskonprimatzen den Promise bat itzultzen du. Erregistro bakoitza `[name, brief, href?]` da: izena, laburpena eta, aukeran, esteka. Emaitzarik ez dagoenean, `[]` itzultzen du. Hizkuntza aldatzean, datu-iturria ordeztean edo panela ixtean, seinale zaharrak bertan behera uzten dira, eta berandu iritsitako emaitzek ez dute zerrenda berria gainidazten.
- `onPick(item)` funtzioak hautatutako erregistro osoa jasotzen du, eta ez du baliorik itzuli behar. Osagaiak panela berehala ixten du deitu ondoren.
