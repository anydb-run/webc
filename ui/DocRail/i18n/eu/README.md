# Goianeko nabigazioarekin batera posizioa eta altuera egokitzen dituen iltzatutako alboko barra

Gehitu `.DocRail` alboko barrari, eduki nagusiaren alboan kokatzeko. Orria biratzean, alboko barra nabigazioaren azpian geratzen da, eta edukia gehiegizkoa denean, bere kabuz biratu daiteke.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` iltzatze-posizioa kontrolatzen du; lehenetsita, 82px erreserbatzen dira.
- `--rail-gap` beheko hutsunea kontrolatzen du; lehenetsita, 20px erreserbatzen dira. Gehieneko altuera `100dvh`-tik bi tarteen neurria kenduz kalkulatzen da.
- [Menu](https://webc.site/zh/ui/Menu) eta [Timeline](https://webc.site/zh/ui/Timeline) elementuek dagoeneko alboko barraren estiloak barne hartzen dituzte. Hainbat zutabeko diseinuetarako, [DocGrid](https://webc.site/zh/ui/DocGrid) erabil daiteke.
