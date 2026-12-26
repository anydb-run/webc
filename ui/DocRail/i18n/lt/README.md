# Fiksuotas šoninis skydelis, prisitaikantis prie viršutinės navigacijos vietos ir aukščio

Šoniniam skydeliui pridėkite klasę `.DocRail`, kad jis būtų rodomas greta pagrindinio teksto. Slinkiant puslapį, šoninis skydelis lieka po navigacija, o kai turinio per daug, jį galima slinkti atskirai.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` valdo fiksuojamą poziciją, pagal numatytuosius nustatymus rezervuojama 82 px.
- `--rail-gap` valdo apatinę tuščiąją erdvę, pagal numatytuosius nustatymus rezervuojama 20 px. Didžiausias aukštis apskaičiuojamas atėmus šiuos du atstumus iš `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) ir [Timeline](https://webc.site/zh/ui/Timeline) jau apima šoninio skydelio stilius. Daugiaskiemenis išdėstymas gali būti derinamas su [DocGrid](https://webc.site/zh/ui/DocGrid).
