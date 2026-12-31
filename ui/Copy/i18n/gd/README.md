# Co-phàirt putan-ìomhaigh airson copachadh le aon bhriogadh (le boilgeag-mholaidh agus ath-shuidheachadh fèin-obrachail)

Nuair a thèid an cèidse thairis air, nochd「D

## Prìomh phuingean ceangail

Thoir an gnìomh a ghlacas teacsa do `Copy(dom, textGet)`. Mar eisimpleir, gus susbaint a' bhogsa-inntrigidh a chopaigeadh, cleachd `Copy(dom, () => input.value)`; cha tèid an luach làithreach a leughadh ach nuair a thèid briogadh. Chan eil feum air ath-cheangal nuair a dh'atharraicheas an teacsa. Nuair a dh'fhàgas tu an duilleag, glaodh an gnìomh-dhìonstalladh a chaidh a thoirt air ais.

## Eisimpleir cleachdaidh

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Mìneachadh nam paramadairean

- `dom`: an nód targaid airson a cheangal
- `textGet()`：gach turas a chlàicheadh, an gnìomh a leughas an teacsa a tha ri chopaigeadh; feumaidh e sreath a tilleadh
- Luach tilleadh: `unmount()` gnìomh glanaidh, a sgriosas tachartasan, tìmearan agus fo-sgrìobhaidhean cànain
