---
publish: false
---

# Tvístiga viðmót fyrir flugvottunarauðkennslu

Keyrðu `bun run captcha` í rót WebC til að ræsa staðbundna Bun-þjón. Sýningin deilir einni Wasm-skrá með þjóninum.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Til að sækja dæmi er POST-aðgerð send til `/captcha`. Svarið inniheldur í þessari röð: 16 bæta dæmanúmer, 2 bæta SVG-stærð, SVG og 4333 bæta leikgögn. Leikgögnin samanstend af 8 bæta hreyfísafi, 5 bæta upphaflegri stefnu og 4320 bæta skiptu agnagögn. Hver flugskynji hefur 288 ög, og hvort ögn notar þrjú bít til að tákna þríttaða staðsetningu og birtustig. Þjónnendur endurkveikja ferð, stöðugt áslag og skref út frá safni sem var vistað í kvittuninni; skjærþurfið þarf ekki að senda staðsetningar eða flytjatvik.
- Staðfesting sendir dæmanúmer, 2 bæta virkibreytu, 4 bæta ferilskilmerki, virkjar mynd eftir mynd og feril á `/captcha/verify`. Fastir 20 skref á sekúndu, hámark 500 skref og 63 ferlapunktar. 22 bæta höfuð plús virkjar og feril, heildarpakki hámark 837 bít. Skjærþurfið sendir óþrýtt tölulegt beiðnaráf; `Content-Length` er nauðsyn. Hæsti bítur hvos virkings táknar skot, hinir 7 bítunir táknar sleðastöð.
- Fjölbíta heiltölur eru í lítil-endi röð; skilaboðagerðin er `application/octet-stream`. Ef gzip er stuðlað við er svarið þrýtt. Staðfesting sem gengur gegn skilar 204, annars 422. Nennir hvor tveggja er tómt. Eftir að skjærþurfið smellir á endurprófun er dæmið sótt aftur. Hver kvittun er staðfest einungis einu sinni.
- Bun þjónusta stillir `maxRequestBodySize` á 837. Staðfestingarleiddin neitar beiðnum án lengdar (411), ofstórum beiðum (413) og beiðum með innihaldskóða (415). Wasm skoðar skref, tíma og heildarlengd áður en endurkvikning hefst.
- Þjónninn les `{ id, commands, trace, passed }` með valfrjálsri afturköllun `onTrace`. Sýningin vistar miðinn innan ferlisins en er ekki tengd viðskiptasamþjöppun.
