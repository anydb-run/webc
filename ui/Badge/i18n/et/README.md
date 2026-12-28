# Arvutusmärgiste ja olekupillide stiilid

Pool läbipaistev klaasne mikrotablettluba, puhtalt stiliseeritud (`.Badge`), mis ühendab heleda tooniga alust, peene serva joone ja ülakülje kerge helendust; vaikimisi kasutab `11px` fikse laiuse numbrivormindust ning sisaldab viit semantilist varianti: tavaline, peavärv, õnnestumine, hoiatus ja viga.

## Liitmise põhipunktid

Pärast stiilide importimist lisage `Badge` lihtsalt loendussõlmele. Arvu uuendamisel muutke lihtsalt teksti, oleku vahetamisel vahetage klassid, näiteks `Ok`, `Err` jne – algatamist ega tellimust pole vaja. Kui oleku väljendamiseks kasutate värve, jätke ka tekstiline selgitus alles.

## Kasutusnäide

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stiiliklasside kirjeldus

- `.Badge`: põhilane klaasne loenduritablett (`20px` kõrgus, `11px` kirjamõõt), kasutab `tabular-nums` fikse laiuse numbreid
- `.Badge.Main`: peavärvi heleda tooniga alus ja serva joonega silt
- `.Badge.Ok`: rohelise heleda tooniga alus ja serva joonega silt
- `.Badge.Warn`: ambra heleda tooniga alus ja serva joonega silt
- `.Badge.Err`: punase heleda tooniga alus ja serva joonega silt
