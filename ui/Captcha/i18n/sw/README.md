# CAPTCHA ya Kuruka katika Nebulaa

Angalia mfano wa rangi ya orange unaosonga kwenye kadi ya nyeupe, buruta ndege ya vita iliyo chini ili kuwaingiza na dengu la anga lenye mchoro ule ule, ubaki uimeme kuelimiza. Ukilaumika dengu moja la anga kwa milisekundi 300, sehemu moja ya mstari wa uhai itakachuliwa. Ukisubiri kukimbia, kuhamisha, au kubadilisha lengo, sehemu isiyokamilika ya mstari wa uhai itarejea. Wakati wa kukata uhai wa pili, dengu la anga litachagua kwa nasibu moja kati ya zingine nne kubadilishana mahali. Fuatilia mpaka ulioangaziwa kurejea kwenye mchoro asilia, unapokamilisha sehemu nne litaharibiwa. Kila mchezo ni sekunde 25. Mstari wa wakati unapokea rangi ya kijani ukawa njano, sekunde tano za mwisho unakuwa nyekundu na kufashaa kidogo. Ukishindua lengo lisilo sahihi, ukishindua upitishaji, au wakati umeisha, kadi ya nyeupe itaonyesha "Uthibitishaji usipitiki." Bofya "Bofya hapa kucheza tena" ili kupata swali jipya.

- Kwenye skrini ya kugusa, unaweza kutumia vidole viwili pamoja kuwaingiza na kuelimiza. Kwenye kompyuta, buruta ndege ya vita kwa panya, ubaki uimeme F au kitufe cha kuelimiza ili kuelimiza.
- Kupata swali, kutafuta mchoro, au kusubiri kumalizika zaidi ya sekunde 8 litasimamisha kitendo halipo, ubofye kuarifadhiana ili kupata swali jipya. Vitendo vilivyotumwa havitoshiwa kiotomatiki.
- Ukikosa umakini, kuchanganua na kutoa picha vinasimama. Wakati wa kusubiri dirisha kugusa tena, kitufe cha kuanza chaonekana, ukirejea umakini kinaendelea peke yake. Mstari wa wakati unaendelea, ukimwita wakati, unakaruta ukibwanya bado upo kwenye ukurasa wa kuarifadhiana.
- Mshale wa orange unaashiria mfano wa SVG wa pembili. Mchoro wa chembe za tatu ndani ya dengu la anga unatembea kutoka pemu ya nasibu, unazinguruka mzunguko mzima kuzunguka mhimili wa wima, na unajirudia kila wakati. Mchezo unachorwa kupitia [Captcha3d](../Captcha3d), ubadilishaji lugha unahifadhi swali la sasa, mahali pa lada na maendeleo.

## Uunganishaji

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` hurudisha `[id, hint, field]`. Namba ya swali ni baiti 16, mchoro ni SVG Blob, na data ya mchezo ni Uint8Array.
- `submit(id, commands, trace, signal)` inarudisha `[PASS]` au `[RETRY]`. Majibu ya kushindwa hayapatikani na swali jipya. Hitilafu ya mtandao inakumbushwa moja kwa moja.
- `commands` ni baiti moja kila milisecundo 50. Njia ni `[aina ya ingizo, muda wa milisecundo, pointi za sampuli]`; kila pointi ina muda wa milisecundo tangu utoaji, viwianishi vya mlalo na wima kuhusiana na kanvasi, na alama ya kukatika. Ni wakati wa shughuli ya swali hili pekee ambapo mkondo wa ukurasa wote hurekodiwa, huku pointi zaidi ya 63 zikihifadhiwa. Ikiwa hakuna tukio la mwendo linalopokelewa, orodha ya pointi huwa tupu.
- Ita `unmount()` ili kufuta usikilizaji, uhuishaji, anwani za mchoro na maombi yasiyokamilika. Kufunga dirisha linalojitokeza hurudisha false; ikiwa imefanikiwa, hurudisha true.

Onyesho la ndani linaita Wasm ndani ya Worker, na linafaa kwa kujaribu mifumo ya uendeshaji. Ikiwa unahitaji kuthibitisha kwenye seva, tumia [Captcha.api](../Captcha.api).
