# Botwm dychwelyd cylchog gwydr mat

Botwm dychwelyd cylchog gwydr mat sy'n cydymffurfio â safonau'r botymau offer cyffredinol, sy'n cefnogi neidio i ddolen a chludyddion clic wedi'u haddasu.

## Pwyntiau integreiddio

Dim ond pan fyddwch yn cysylltu y mae angen trosglwyddo `Back(dom, href)`. Pan fyddwch yn integreiddio â llwybr, trosglwyddwch `onTap(event)` hefyd; bydd y cydran yn atal gweithred cyffredinol y ddolen, a bydd y galwad yn penderfynu ble i fynd. Ar gyfer botymau pur, defnyddiwch gyfeiriad gwag. Pan fyddwch yn tynnu'r llywiant, galwch y ffwythiant dad-osi a ddychwelir.

## Enghraifft o ddefnydd

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`: nod gofod mewn
- `href`: cyfeiriad y ddolen i neidio ato, yn ddiofyn `'/'`; os croesir llinell wag, caiff ei chyflwyno fel botwm cliciadwy
- `onTap(e)`: cludydd clic opsiynol
- Gwerth dychwelyd: ffwythiant glanhau `unmount()`, sy'n tynnu'r nod a rhyddhau digwyddiadau a chymhelliaid iaith
