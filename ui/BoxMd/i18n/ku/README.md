# Di pencereya pop-up de Markdown bixwîne

`webc add BoxMd` bimeşîne; ev ji bo nîşandana peymana bikarhêner, belgeyên alîkariyê û rûpelên ravekirinê tê bikaranîn. Dema bangkirinê, navnîşana pelê Markdownê derbas bike.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` ji nû ve [Box](https://webc.site/zh/ui/Box) û [Md](https://webc.site/zh/ui/Md) bi kar tîne. Bihêzî li girêka kokê ya rûpelê tê girêdan; dema tê girtin, fokusê berê vedigere, û `await BoxMd(url)` nirxa `false` vedigere. Pencereya pop-up tenê ji bo xwendinê ye; girtina wê tomarên razîbûnê napejirîne.

- Pêkhate bi daxwaza `GET` navnîşana belgeyê dipirsee; dema server bi serkeftî bersiv bide, rasterast nivîsa Markdownê vedigere. Pêkhate bi `Response.text()` naveroka sereke dixwîne; di rewşa pirsgirêka torê an bersiva ne-2xx de, bişkoka ji nû ve ceribandinê tê nîşandan.
- `$LANG` di navnîşanê de bi zimanê heyî tê guhertin, wekî `/legal/zh/terms.md`. Dema di pencereya pop-up de ziman tê guhertin, naverok ji nû ve tê barandin û daxwaza kevn tê rawestandin.
- Sernavê asta yekem ê rêza yekem a belgeyê li jor naveroka sereke tê nîşandan. Girêdanên nisbî û wêne li gorî pirtûkxaneya belgeyê tên diyarkirin.
- Pencereya pop-up herî zêde 76% ji bilindahiya dîtinê digire, û herêma skrolkirina naverokê herî zêde 68% digire. Belgeyên kurt li gorî naverokê tên tengkirin; belgeyên dirêj bi skrolbarê virtual ê [Scroll](https://webc.site/zh/ui/Scroll) tên skrolkirin û piştgirî didin kişandin, çerxa skrolê û têkiliya tîqandinê.
- Dema pencereya pop-up tê vekirin, [Load](https://webc.site/zh/ui/Load) yekser tê nîşandan; di heman demê de belge tê daxwazkirin û pêkhateyên pêwîst, renderkirin û skrolkirin tên barandin. Di serneketina barandinê de dikare ji nû ve were ceribandin. Bi `Esc` tenê pencereya pop-up a herî jorîn tê girtin. Ji bo girtina destanî, eksportkirina bi navê `mdDialog(url, dom?)` bi kar bînin; ew `[result, close]` vedigere. Bi `close()` pencereya pop-up bigirin û bi `await result` li bendê bimînin heta ku pencereya pop-up biqedîne.
