# Deimhneoir Cliceáil Binéir Ilbhealaigh

Comhpháirt fíoraithe cliceáilte bunaithe ar phrótacal códaithe dhénártha `@i18n.site/icode`, lena bhfuil ionsú `POST /captcha` chun dúshláin a mhealladh, athnuachán áitiúil ar theip, malartú ilteangaíochta in am réadach agus cnuasach pop-up shraithe FIFO; comhoiriúnach le meánbhreisim fíoraithe ar thaobh an fhreastalaí san fhream `hix` agus le fíorú gníomhach `reqCap`.

- Ceangal: `Captcha(dom, onSubmit, opt_li?)` a thugann fúnctún dícheangail ar ais. Mealltar fráma `Challenge` trí iarratas `POST` ar `CAP_PATH` (réamhshocraithe `/captcha`); tar éis an cliceáil a chríochnú, déantar `(Seed, Vec<(u16, u16)>)` a chódú agus `onSubmit(frame, signal)` a thionól: má thugtar `Uint8Array` ar ais, athnuachanaítear an dúshlán áitiúil; má thugtar `false` ar ais, mealltar an dúshlán arís; má thugtar `true` nó `undefined` ar ais, téitear isteach i staid chríochnaithe agus spreagtar `CAP_DONE`
- Pop-up: `captchaOpen(onSubmit, opt_li?)` a riteann an fíorú i bpop-up gloine agus a tharchuireann `onSubmit` isteach; má chríochnaítear é, tugtar `true` ar ais; má dhúnfar an pop-up nó má chuireann `CAP_SIGNAL` seachtrach stop leis, tugtar `undefined` ar ais
- Comhtháthú: `captchaSolver(opt_li?)` a thugann `[handler, abort]` ar ais, próiseálaí pop-up shraithe FIFO; is é `captchaSolve` an sampla réamhshocraithe, agus féadfar é a thabhairt isteach go díreach mar `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Nuair a spreagtar iarratais fíoraithe iomaíocha, osclaítear na pop-ups ceann ar cheann de réir ord "céad tag, céad seirbhís"; má chuireann `AbortSignal` stop le glaoch atá ag fanacht sa chnuasach, téitear amach láithreach gan an pop-up reatha a bhriseadh; má chuireann stop le glaoch gníomhach reatha nó má dhúnfar an pop-up, aistrítear chuig an gcéad eilimint eile atá ag fanacht
- Códú/díchódú: Athúsáideann `js/codec.js` `@i18n.site/icode` chun `challengeDecode` agus `clickEncode` a sheoladh amach; cuirtear na comhordanáidí isteach go díreach mar thábla uimhreacha

## Tairisigh roghanna (`[[eochair, luach], ...]`)

- `CAP_PATH`: An bealach nó seoladh `POST` chun fráma dúshláin a fháil, réamhshocraithe ar `/captcha`
- `CAP_CHALLENGE`: `Uint8Array` roghnach le fráma dúshláin dhénártha a luchtú roimh ré; má theipeann ar an díchódú, filltear go huathoibríoch ar `CAP_PATH`
- `CAP_DOM`: Nóda roghnach coimeádáin chun an pop-up a cheangal
- `CAP_SIGNAL`: `AbortSignal` roghnach; nuair a chuirtear stop leis, dúnfar an pop-up agus cuirfear stop leis na hiarratais atá ar siúl
- `CAP_DONE`: Fúnctún cúlchuir roghnach a spreagtar tar éis staid an chomhlíonta a bheith taispeáinte
- `SOLVER_FN` / `SOLVER_ABORT`: Tairisigh innéacs don phéire a thugann `captchaSolver()` ar ais
