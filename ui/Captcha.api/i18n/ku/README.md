---
publish: false
---

# Navgirtina binary ya koda verîfîkasyona firînê

Di perçeya kokê ya WebC de `bun run captcha` bimeşînin da ku xizmeta herêmî ya Bun dest pê bixe. Nîşandan heman Wasmê bi aliyê serverê re parve dike.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Ji bo standina pirsê, POST bo `/captcha` tê şandin. Bersiv bi rêze ye: 16 bayt hejmarê pirsê, 2 bayt dirêjahiya SVG, SVG û 4333 bayt datayê lîstikê. Datayê lîstikê ji 8 bayt toxîyê tevgerê, 5 bayt aliya destpêkê û 4320 bayt datayê parçeyên navberhev pêk tê. Her fîzek 288 parçe heye, her parçe bi sê bayt cihê sê-alî û ronahî nîşan dide. Server li gor toxîya bi biletê parastî seyranê, lêdana berdewam û vebirin sererakiniye; klijent nayê xwestin ku cih an bûyerên vebirinê bişîne.
- Di pîşvanîyê de bo `/captcha/verify` hejmarê pirsê, 2 bayt operand, 4 bayt nîşanderê rêyê, operasyonên çarçav-bi-çarçav û rê tên şandin. Her çirkeyekê de 20 gav, herî zêde 500 gav û 63 xalên rê. 22 bayt sereke li operasyon û rê zêdekirî, pakêta tevahî herî zêde 837 bayt e. Klijent laşê daxwaza bînar a nepakkirî dişîne, `Content-Length` pêwîst e. Bitê jorîn yê her operasyonê agir-dan nîşan dide, 7 bitên mayî jî cihê rêya lêkêşînê nîşan didin.
- Pîrîdên baytên pir bi rêza ji biçûk ber bi mezin ve ne, cureya peyamê `application/octet-stream` e. Heke gzip piştgirî bê, bersiv tê pakkirin. Heke pîşvanî derbas bibe 204 tê vegerandin, heke derbas nebe 422 tê vegerandin. Her du jî laşê bersivê nînin. Piştî klîkîna dîsa-ceribandinê klijent tenê dîsa pirsê distîne. Her biletek tenê carekê tê pîvandin.
- Xizmeta Bun `maxRequestBodySize` wekî 837 datîniye. Rêça pîşvanî daxwazên bê dirêjahî (411), daxwazên zêde dirêj (413) û daxwazên bi kodbûna naverê (415) red dike. Wasm berî sererakirin hejmarê gavan, dem û dirêjahiya giştî kontrol dike.
- Aliyê serverê bi rêya fonksiyona vegerandina opsional `onTrace` dikare `{ id, commands, trace, passed }` bixwîne. Nîşandan tîketan di nav pêvajoyê de diparêze û wan bi danûstandinên karûbarê ve nagire.
