# Arvutusmärgiste ja olekupillide stiilid

Puhtalt stiilitud klaasist mini pillimärgid (`Badge`), mis jagavad `.BtnC`/`.BtnP`-ga klaaspinda (`--bg-ctl`), juuksesäärse piirjoone ja pehmed varjud; vaikimisi võrdlaiet arvutähistus, sisseehitatud tavapärased, põhivärvilised, edukad ja hoiatavad semantilised variandid.

## Liitmise põhipunktid

Pärast stiilide importimist lisage `Badge` lihtsalt loendussõlmele. Arvu uuendamisel muutke lihtsalt teksti, oleku vahetamisel vahetage klassid, näiteks `Ok`, `Err` jne – algatamist ega tellimust pole vaja. Kui oleku väljendamiseks kasutate värve, jätke ka tekstiline selgitus alles.

## Kasutusnäide

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stiiliklasside kirjeldus

- `.Badge`: põhi klaasist loenduspill (`20px` kõrge), aktiveerib `tabular-nums` võrdlaiet arvutähistuse
- `.Badge.Main`: põhivärvilise piirjoonega tekstiline silt
- `.Badge.Ok`: rohelise piirjoonega tekstiline silt
- `.Badge.Err`: punase piirjoonega tekstiline silt
