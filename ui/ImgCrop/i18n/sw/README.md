# Chagua eneo la kukata kwenye picha asili

Bofya picha ndogo iliyo juu; unaweza kujaribu kukata kwa kutumia uwiano mitano tofauti ya picha asili. Unapobadilisha mfano, fremu ya uchaguzi hurudi katikati ya picha. Ikonu ya kupakia iliyo chini inaweza kutumiwa kuchagua picha kutoka kwenye kifaa.

Picha asili hujaza upana wa eneo la kukata kwa uwiano wake. Ikiwa urefu wa picha unazidi 40% ya urefu wa dirisha, unaweza kuzunguka kuiona; kwenye simu, unaweza kuteleza juu au chini kutoka nje ya fremu ya uchaguzi. Vitufe vya kuangalia mapema na kupakia hubaki daima chini ya eneo la kukata.

Vuta fremu ya uchaguzi ili kubadilisha mahali pake, au vuta kona yoyote na kutumia vidole viwili kubadilisha ukubwa wake. Bofya nje ya fremu ili kuhamisha fremu hiyo kwenye eneo ulilobofo. Chini kuna maonyesho ya mapema ya picha ya wasifu ya duara; wakati wa kutoa, pembe zote nne za mraba huzalishwa.

## Ukubwa mdogo wa kukata

Parameta ya nne ya `ImgCrop(dom, url, onReady?, min_size?)` ni urefu mdogo wa ukingo wa fremu ya kukata kwenye picha asili, katika pikseli; ingiza namba kamili chanya. Kwa kawaida, huhesabiwa kutokana na picha ya wasifu ya 128px ikionekana kwenye skrini ya mara 2, hivyo urefu mdogo wa ukingo ni pikseli 256. Vifaa tofauti hutumia kiwango kilekile, na thamani uliyoingiza hutumika moja kwa moja.

Mfano, `ImgCrop(dom, url, undefined, 320)` inahitaji fremu ya uchaguzi iwe angalau 320 × 320 pikseli. Ikiwa upande wowote wa picha asili ni mfupi kuliko 320 pikseli, kiolesura kitakuonyesha ujumbe wa kuchagua picha upya. Ikiwa unahitaji kuhakikisha kwamba picha ya 512 × 512 inayotolewa haipanui picha asili, ingiza `512`.

## Hifadhi picha

Kitufe cha kuhifadhi kiko kwenye fomula ya nje. Mtumiaji anapobofya kuhifadhi, upande unaoitia hutumia `file()` kuchukua matokeo ya ukataji.

Baada ya kulenga picha asili, tumia vitufe vya mwelekeo kuhamisha fremu ya uchaguzi; bonyeza na kubakiza Shift ili kurekebisha kwa pikseli moja moja. Tumia kitufe cha alama ya kujaza kuongeza ukubwa wa fremu, na kitufe cha alama ya kutoa kuupunguza.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` inaweza kuwa anwani ya picha ya wasifu ya sasa, au anwani ya muda ya faili iliyo kwenye kifaa. Picha kutoka kikoa kingine zinahitaji huduma ya picha kuruhusu ukurasa huu kuzisoma kupitia CORS. Bofya ikonu ya kupakia iliyo upande wa kulia wa maonyesho ya mapema ili kuchagua picha nyingine ya JPG, PNG au WebP.
- `onReady(ready)` ni chaguo. Anapoaanza kupakia au kubadilisha picha, ipitishwe `false`. Wakati picha inapodekodiwa, [Load](https://webc.site/zh/ui/Load) huonyeshwa; `true` hupitishwa tu baada ya ukubwa kukidhi vigezo na maonyesho ya mapema kukoroshwa.
- `stage` huonyesha picha asili na fremu ya uchaguzi, na hupokea umakini wa kibodi. `canvas` huonyesha maonyesho ya mapema ya picha iliyokatwa.
- `file()` hurejesha faili ya PNG ya 512 × 512 kwa njia isiyo ya moja kwa moja. Ikiwa picha bado haijakamilika, hurejesha `null`. Kijenzi hiki huchukulia jukumu la kukata pekee; upande unaoitia ndio unaoendesha upakiaji.
- `unmount()` huondoa kijenzi na kutoa anwani za muda zilizozalishwa na kubadilisha picha ndani. Anwani za muda zilizopitishwa zinapaswa kutoa na upande unaoitia baada ya kijenzi kuondolewa.
