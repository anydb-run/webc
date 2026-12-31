# Kinnine külgsati, mille asukoht ja kõrgus kohanevad ülemise navigatsiooniga

Lisa külgsatile `.DocRail`, et see paikneks põhitekstiga kõrvuti. Lehekülje kerimisel jääb külgsati navigatsiooniriba alla ning ülemäära pikk sisu korral kerib see iseseisvalt.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumendi navigeerimiseks, artikli sisukorra ja ajaveebi ajajoone jaoks kasutatakse keritavat loendit [Scroll](https://webc.site/zh/ui/Scroll), mille pealkiri ja filtririba jäävad ülaossa. Kui loend ületab saadaval oleva kõrguse, ilmub kerimisriba kerimisel või liuguri alale viipamisel. Artiklite vahetamisel keritakse aktiivne element nähtavale.
- `--nav-top` määrab kinnise positsiooni, vaikimisi on varutud 82px.
- `--rail-gap` määrab alumise tühimiku, vaikimisi on varutud 20px. Maksimaalset kõrgust saadakse, vähendades `100dvh` väärtusest neid kahte vahemaa.
- [Menu](https://webc.site/zh/ui/Menu) ja [Timeline](https://webc.site/zh/ui/Timeline) sisaldavad juba külgsati stiile. Mitmeveergulist paigutust saab kasutada koos [DocGrid](https://webc.site/zh/ui/DocGrid)-ga.
