# Goianeko nabigazioarekin batera posizioa eta altuera egokitzen dituen iltzatutako alboko barra

Gehitu `.DocRail` alboko barrari, eduki nagusiaren alboan kokatzeko. Orria biratzean, alboko barra nabigazioaren azpian geratzen da, eta edukia gehiegizkoa denean, bere kabuz biratu daiteke.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumentuen nabigaziorako, artikuluen edukiguneetarako eta blogen denbora-lerdorako, [Scroll](https://webc.site/zh/ui/Scroll) zerrenda korapilagarria erabiltzen da; izenburuak eta iragazki-barrak goialdean geratzen dira. Zerrendak erabilgarri dagoen altuera gainditzen duenean, korapilatu edo mugitu adierazlea arrabola-eremura korapilatzeko barra ikusteko. Artikulu bat aldatzean, uneko elementua ikusgai dagoen eremura korapilatzen da.
- `--nav-top` iltzatze-posizioa kontrolatzen du; lehenetsita, 82px erreserbatzen dira.
- `--rail-gap` beheko hutsunea kontrolatzen du; lehenetsita, 20px erreserbatzen dira. Gehieneko altuera `100dvh`-tik bi tarteen neurria kenduz kalkulatzen da.
- [Menu](https://webc.site/zh/ui/Menu) eta [Timeline](https://webc.site/zh/ui/Timeline) elementuek dagoeneko alboko barraren estiloak barne hartzen dituzte. Hainbat zutabeko diseinuetarako, [DocGrid](https://webc.site/zh/ui/DocGrid) erabil daiteke.
