# Bar ochr ymllych sy'n addasu safle a uchder yn ôl y llywio uchaf

Ychwanegwch `.DocRail` i'r bar ochr, wedi'i osod ochr yn ochr â'r prif gynnwys. Wrth sgrolio'r dudalen, mae'r bar ochr yn aros o dan y llywio, ac os yw'r cynnwys yn rhy hir, gall sgrolio ar wahân.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Mae nawnos ddogfennau, rhestrau gynnwys erthyglau a llinellau amser blog yn defnyddio rhestrau sgrinio [Scroll](https://webc.site/zh/ui/Scroll), ac mae pennawdau a bariau hidlo'n aros ar y top. Pan fydd y rhestr yn mynd y tu hwnt i'r uchder sydd ar gael, bydd y bar sgrinio i'w weld trwy sgrinio neu drwy symud y pwyntiwr i ardal y sleic. Wrth newid rhwng erthyglau, bydd yr eitem bresennol yn sgrinio i mewn i'r ardal weledol.
- Mae `--nav-top` yn rheoli safle ymllynch y pen, gyda 82px wedi'u neilltuo'n ddiofyn.
- Mae `--rail-gap` yn rheoli'r gwagle gwaelod, gyda 20px wedi'u neilltuo'n ddiofyn. Tynnir y ddau bellter hyn o `100dvh` i bennu'r uchder mwyaf.
- Mae [Menu](https://webc.site/zh/ui/Menu) a [Timeline](https://webc.site/zh/ui/Timeline) eisoes yn cynnwys arddulliau'r bar ochr. Gellir defnyddio [DocGrid](https://webc.site/zh/ui/DocGrid) gyda chynlluniau aml-bar.
