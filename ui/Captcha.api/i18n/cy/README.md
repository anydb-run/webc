---
publish: false
---

# Rhyngwyneb deithwol ar gyfer gaeapta hedfan

Gweithiwch `bun run captcha` yn pwynt dechrau WebC i leicio gwasanaeth Bun lleol. Mae'r dangos a'r gweinydd yn rhannu un copi Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Mae POST yn cael ei gynnig at `/captcha` wrth lwytho deimaniad. Mae'r ymateb yn dilyn y gadarnraidd: rhif cadarnraidd 16 beid, hyd SVG 2 beid, SVG a 4333 beid o ddata gêm. Mae'r data gêm wedi'i ffurfio o heli symud 8 beid, cyfeiriad cychwynnol 5 beid a 4320 beid o ddata gronynnau crwrwyr. Mae 288 o gronynnau gan bob gwrthrych llithro, ac mae pob gronyn yn defnyddio tri bheid i gynrychioli safle tair-dimensiwn a disgleirdeb. Mae'r gweinydd yn ail-bwrpasu crwsio, taro parhaus a neud yn seiliedig ar y heli a gadwyd yn y tocyn; nid oes angen i'r cwsmer gyflwyno safle na digwyddiadau teleportio.
- Mae gwirio yn cyflwyno rhif cadarnraidd, 2 beid o gweithrediadau, 4 beid o ddisgrifwr llwybr, weithrediadau ffram-wrth-ffram a llwybr at `/captcha/verify`. 20 cam yr eiliad yn sefydlog, hyd at 500 cam a 63 pwynt llwybr. Pen 22 beid ynghân â gweithrediadau a llwybr, cyfanswm uchaf 837 beid. Mae'r cwsmer yn anfon corff cais binarydd heb gywasgu, sy'n angen `Content-Length`. Mae'r bit uchaf o bob gweithrediad yn cynrychioli tanio, a'r 7 bit arall yn cynrychioli safle sleidr.
- Integrais mawr-beid mewn termau leiaf-yn-ddiddym, math neges o `application/octet-stream`. Os oes cefnogaeth gzip, mae'r ymateb yn cael ei gywasgu. Mae 204 yn cael ei dderbyn ar draddodiad, 422 ar anfad. Dim corff ymateb yn y ddau achos. Dim ond ar ôl clikio ail-bwrpasu mae'r cwsmer yn ail-llwytho deimaniad. Dim ond unwaith mae pob tocyn yn cael ei wirio.
- Mae gwasanaeth Bun yn gosod `maxRequestBodySize` at 837. Mae llwybr gwirio yn gwrthod cais heb hyd (411), gormod o gyfanswm hyd (413) a chais gyda codiad cynnwys (415). Mae Wasm yn gwirio nifer camau, amser a chyfanswm hyd cyn ail-bwrpasu.
- Mae'r gweinydd yn darllen `{ id, commands, trace, passed }` trwy golback dewisol `onTrace`. Mae'r dangos yn cadw'r toc yn y broses, heb ei gysylltu â sesiwn busnes.
