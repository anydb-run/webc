# Fiksuotas šoninis skydelis, prisitaikantis prie viršutinės navigacijos vietos ir aukščio

Šoniniam skydeliui pridėkite klasę `.DocRail`, kad jis būtų rodomas greta pagrindinio teksto. Slinkiant puslapį, šoninis skydelis lieka po navigacija, o kai turinio per daug, jį galima slinkti atskirai.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumentų navigacijai, straipsnių turiniui ir tinklaraščių laiko juostoms naudokite [Scroll](https://webc.site/zh/ui/Scroll) slenkamąjį sąrašą – antraštės ir filtravimo juosta liks viršuje. Kai sąrašas viršija prieinamą aukštį, slenkite arba perkelkite žymeklį ant slankstiklio srityje, kad pamatytumėte slenkamąją juostą. Perjungiant straipsnį, dabartinis elementas automatiškai pasislenka į matomą sritį.
- `--nav-top` valdo fiksuojamą poziciją, pagal numatytuosius nustatymus rezervuojama 82 px.
- `--rail-gap` valdo apatinę tuščiąją erdvę, pagal numatytuosius nustatymus rezervuojama 20 px. Didžiausias aukštis apskaičiuojamas atėmus šiuos du atstumus iš `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) ir [Timeline](https://webc.site/zh/ui/Timeline) jau apima šoninio skydelio stilius. Daugiaskiemenis išdėstymas gali būti derinamas su [DocGrid](https://webc.site/zh/ui/DocGrid).
