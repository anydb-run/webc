---
publish: false
---

# Kiolesura cha binary cha uthibitisho wa kuruka

Katika radhiisha ya WebC, tekeleza `bun run captcha` ili kuanzisha huduma ya ndani ya Bun. Toleo la majaribio na upande wa seva hushiriki Wasm moja.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Kupata changamoto hutuma POST kwa `/captcha`. Jibu hufuata kwa mpangilio: nambari ya changamoto ya baiti 16, urefu wa SVG wa baiti 2, SVG na data ya mchezo ya baiti 4333. Data ya mchezo inajumuisha mbegu ya mwendo ya baiti 8, mwelekeo wa awali wa baiti 5 na data ya chembe zilizochanganywa za baiti 4320. Kila sahani inayoruka ina chembe 288, na kila chembe hutumia baiti tatu kuwakilisha nafasi ya pande tatu na mwangaza. Seva hurudia safari, mapigo endelevu na kuruka kulingana na mbegu iliyohifadhiwa kwenye tikiti; mteja hana haja ya kuwasilisha nafasi au matukio ya uhamishaji.
- Uthibitishaji huwasilisha kwa `/captcha/verify` nambari ya changamoto, idadi ya operesheni ya baiti 2, kielelezo cha mwelekeo wa baiti 4, operesheni na mwelekeo kwa kila fremu. Hatua 20 kwa sekunde isiyobadilika, hadi hatua 500 na pointi 63 za mwelekeo. Kichwa cha baiti 22 pamoja na operesheni na mwelekeo, kifurushi kizima hadi baiti 837. Mteja hutuma mwili wa ombi la binary ambao haujafinywa, lazima uwe na `Content-Length`. Biti ya juu ya kila operesheni inawakilisha kufyatua, biti 7 zilizobaki zinawakilisha nafasi ya reli ya kuteleza.
- Namba kamili za baiti nyingi ni za mpangilio mdogo wa mwisho, aina ya ujumbe ni `application/octet-stream`. Jibu hufinywa wakati gzip inatumika. Uthibitishaji ukifaulu hurudisha 204, usipofaulu hurudisha 422. Zote mbili hazina mwili wa jibu. Baada ya kubofya jaribu tena ndipo mteja huchukua changamoto tena. Kila tikiti huthibitishwa mara moja tu.
- Seva ya Bun huweka `maxRequestBodySize` kuwa 837. Njia ya uthibitishaji hukataa maombi yasiyo na urefu (411), maombi marefu kupita kiasi (413) na maombi yenye usimbaji wa maudhui (415). Wasm hukagua idadi ya hatua, muda uliotumika na urefu wa jumla kabla ya kurudia.
- Upande wa seva husoma `{ id, commands, trace, passed }` kupitia kazi ya kurudisha ya hiari `onTrace`. Toleo la majaribio huhifadhi tiketi ndani ya mchakato, halijamfungwa na kikao cha biashara.
