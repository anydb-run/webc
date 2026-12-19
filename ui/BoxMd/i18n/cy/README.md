# Darllen Markdown mewn ffenestr bop

Rhedeg `webc add BoxMd` i ddangos cytundebau defnyddwyr, dogfennau cymorth a dudalennau cyfarwyddyd. Pan gaiff ei alw, pasiwch gyfeiriad y ffeil Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

Mae `BoxMd(url, dom?)` yn ail-ddefnyddio [Box](https://webc.site/zh/ui/Box) a [Md](https://webc.site/zh/ui/Md). Yn ddiofyn, mae'n cael ei fowntio i nod gwreiddiol y dudalen; pan gaiff ei chau, mae'n adfer y ffocws gwreiddiol, ac mae `await BoxMd(url)` yn dychwelyd `false`. Dim ond i ddarllen y defnyddir y ffenestr bop; ni fydd ei chau yn cyflwyno cofnod cydsyniad.

- Mae'r gydran yn defnyddio cais `GET` i gael cyfeiriad y ddogfen; os yw'r gweinydd yn llwyddiannus, mae'n dychwelyd testun Markdown yn uniongyrchol. Mae'r gydran yn darllen y prif gynnwys drwy `Response.text()`, ac os oes camgymeriad rhwydwaith neu ymateb nad yw'n 2xx, mae'n dangos botwm ailgeisio.
- Caiff `$LANG` yn y cyfeiriad ei ddisodli gan yr iaith bresennol, er enghraifft `/legal/zh/terms.md`. Pan gaiff yr iaith ei newid yn y ffenestr bop, mae'n ail-lwytho, a chafodd y cais blaenorol ei atal.
- Mae teitl lefel un y ddogfen yn y llinell gyntaf yn cael ei ddangos uwchben y prif gynnwys. Defnyddir cyfeiriadau cysylltiedig a delweddau gyda chyfeirio at gyfeiriadlyfr y ddogfen fel man cyfeirio.
- Mae'r ffenestr bop yn medru cymryd hyd at 76% o uchder y ffenestr arddangos, ac mae'r ardal sgrolio prif gynnwys yn medru cymryd hyd at 68%. Ar gyfer dogfennau byr, mae'n crynhoi yn ôl y cynnwys; ar gyfer dogfennau hir, mae'n defnyddio sgroli rhithwir [Scroll](https://webc.site/zh/ui/Scroll), sy'n cefnogi tynnu, olwyn sgrolio a thrawiad.
- Pan agorir y ffenestr bop, mae [Load](https://webc.site/zh/ui/Load) yn cael ei ddangos ar unwaith, tra bo'r ddogfen yn cael ei chais a'r cydrannau'n cael eu llwytho, eu harddangos a'u sgrolio yn ôl angen. Os mae llwytho yn methu, gellir ailgeisio. Pan bwysir `Esc`, dim ond y ffenestr bop uchaf y caiff ei chau. Os oes angen ei chau â llaw, defnyddiwch yr allforiad enwedig `mdDialog(url, dom?)`, sy'n dychwelyd `[result, close]`. Galwch `close()` i gau'r ffenestr bop, a defnyddiwch `await result` i aros nes iddi orffen.
