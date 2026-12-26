# Kuchanganya mipangilio ya akaunti inapohitajika

Tumia `init(load)` kuunda ukurasa wa mipangilio, kisha `push` vipengele kwa mpangilio wa kuonyeshwa. Kila mfano husanidiwa kivyake; vipengele visivyoongezwa havionyeshwi. Usanidi wa chini kabisa unahitaji kipengele kimoja tu.

```js
const settings = init(load).push(nameField(rename))
```

Unapofungua ukurasa wa mipangilio, onyesha `Load` kwanza; taarifa zikiwa tayari, onyesha muhtasari. Orodha ya wawasiliani inapofunguliwa ndipo menyu na kiboksi cha uthibitisho wa kufuta hupakiwa; wakati wa kupakia onyesha `Load`. Ukurasa wa kuhariri unapofunguliwa ndipo sehemu inayolingana ya kuingiza namba ya simu, msimbo wa uthibitisho, nenosiri, au kipengele cha kukata picha hupakiwa. Unaweza kurudi wakati wa kusubiri; matokeo yanayochelewa hayatachukua nafasi ya ukurasa wa sasa.

Kitufe cha「Picha ya Awali」katika onyesho hutumika kulinganisha njia mbili za kuingiza picha: kupakia na kukata. Kikiuzimwa kisha kikiwashwa tena, picha ya awali iliyohifadhiwa mara ya mwisho itarudi. Kitufe hiki kinaathiri onyesho pekee; baada ya kuunganishwa, hali ya kuonyesha huamuliwa na anwani ya picha ya awali iliyotolewa katika taarifa.

## Uunganisha viwanja

`push(...field_li)` inarudisha utendaji uleule wa kuunganisha, na kuwezesha mfuatano wa maagizo. Inaongeza viwanja wakati ukurasa unapofunguliwa, huku maingizo yaliyopo na muda wa kurudia ukodisi wa uthibitisho vikiendelea kuhifadhiwa.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` ni `init` ya [Auth](https://webc.site/zh/ui/Auth). Unaweza pia kuita moja kwa moja `const unmount = settings(dom, uid, onSaved, onBack)`. Unapopitisha `onBack`, ukurasa wa kwanza unaonyesha kitufe cha kurudi. Baada ya kuhifadhiwa kwa mafanikio, `onSaved` ya hiari huitwa ili kuajiri upya orodha ya akaunti nje ya mfumo. Unapotoka kwenye ukurasa, ita `unmount()`.

## Namna ya Kuhariri

- Kama hakuna picha ya wasifu, huonekana 「Picha ya Wasifu」; bofya maandishi au penseli ili kuchagua picha moja kwa moja. Ikiwa tayari kuna picha ya wasifu, bofya picha au penseli ili kuingia katika [ImgCrop](https://webc.site/zh/ui/ImgCrop), na unaweza kukata upya au kubadilisha picha. Picha ya wasifu inasasishwa tu baada ya kuhifadhiwa.
- Jina la mtumiaji hurekebishwa mahali pake kwa kutumia [InlineEdit](https://webc.site/zh/ui/InlineEdit). Bofya Enter ili kuhifadhi, Esc ili kughairi.
- Nenosiri na taarifa za mawasiliano hubaadhiswa kwenye kurasa tofauti. Mabadiliko yasiyotumwa yatavunjwa unapojirudi. Urefa wa kwanza wa mipangilio unathibitisha barua pepe kuu na namba kuu ya simu tu.

## Soma taarifa

`load(uid, signal)` inarudi `[jina la mtumiaji, orodha ya barua pepe, orodha ya namba za simu, anwani ya picha ya wewezi, ikiwa nenosiri imewekwa]`. Kila taarifa ya mawasiliano ni `[thamani, ikiwa ni kuu]`. Kila aina ya mawasiliano ina chaguo kuu moja, orodha tupu inatumia `[]`, picha ya wewezi isiyoipo inatumia mstari mtupu. Usirudi nenosiri.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` ni ID ya mtumiaji wa safu ambayo mipangilio imefunguliwa, inaweza kutofautiana na akaunti ya sasa. Seva inapaswa kuthibitisha hali ya kuingiwa na mamlaka ya vitendo kwa ID hiyo. Kushindwa kugusa kunaweza kufanywa upya; kutoroka ukurasa wa mipangilio kutaingiza kumaliza kugusa na kutangaza matokeo yaliyochelea.

## Kuhifadhi data

Callback inaweza kurudisha matokeo moja kwa moja, au kurudisha Promise. Isipokuwa kwa kupakia na kutuma vitambulisho, kuhifadhi kwa mafanikio kurudisha `1`, kukataliwa kurudisha `0`, na hitilafu za ombi hutolewa moja kwa moja. Ikiwa kumekosa mafanikio, ingizo hudumishwa. Wakati wa kuhifadhi, kuwasilisha mara kwa mara hakuruhusiwi. Baada ya kurudisha au kufunga dirisha, shughuli zilizowasilishwa zinaendelea kutekelezwa, na baada ya mafanikio bado hutangazwa kwa nje ili kusasisha.

- `rename(uid, name)` huhifadhi jina la mtumiaji lililoondolewa nafasi za mwanzo na mwisho, ambalo linalingana na jina linaloonyeshwa katika orodha ya akaunti.
- `upload(uid, file)` hupokea faili ya PNG iliyokatwa ya 512 × 512. Ikiwa mafanikio, hurudisha anwani ya picha ya wasifu inayoweza kuonyeshwa; ikiwa kumekosa mafanikio, hurudisha mstari mtupu. Unaweza kutumia `avatarField(upload, renderAvatar)` kubinafsisha maonyesho ya picha ya wasifu, na `renderAvatar(dom, url)` hurudisha utendaji wa kuondoa. Anwani ya picha ya wasifu inahitaji kuweza kusomwa na canvas. Ikiwa thamani inayoonyeshwa ni kitambulisho cha rasilimali, unaweza pia kuwasilisha parameta ya tatu `source(value, container)` ili kurudisha anwani ya picha inayoweza kusomwa.
- `avatarField(upload, renderAvatar, source, min_size)` parameta ya nne inaweza kubainisha urefu wa chini wa sehemu inayokatwa kwenye picha asili. Kwa kawaida, huonyeshwa mara 2 na kudumisha pixel 256. Wakati wa kutumia uonyeshaji wa kawaida, unaweza kuandika `avatarField(upload, undefined, undefined, 320)`. Ikiwa picha haiwezi kufumbuliwa au ukubwa wake hautoshi, haiwezi kuhifadhiwa.
- `changePassword(uid, current, next)` hubadilisha nenosiri. Wakati wa kuweka nenosiri kwa mara ya kwanza, `current` ni mstari mtupu. Kiolesura hihakikisha nenosiri jipya mara mbili, na seva huingiliana nenosiri la sasa na nenosiri jipya.

## Barua pepe na nambari za simu nyingi

Aina mbili za mawasiliano hutumia mfumo uleule wa uendeshaji. Mara ya kwanza, kubonyeza penseli huongeza moja kwa moja. Ikiwa tayari kuna rekodi, kubonyeza penseli huingia katika orodha ya usimamizi; kitufe cha alama ya juu chini kinaweza kuongeza rekodi zaidi. Kila rekodi inaweza kuhaririwa. Menyu ya vipengele vingine inaweza kuwekwa kuwa kuu au kuthibitisha kuondoa. Ili kuondoa kipengele kuu, kwanza weka kipengele kingine kuwa kuu.

- `send(uid, value, signal)` hutuma vitambulisho kwenye barua pepe au nambari ya simu mpya, na kurudisha sekunde za kusubiri kwa kutuma tena. Ikiwa kutuma kumekosa mafanikio, hitilafu hutolewa. Wakati wa kughairi uhariri, utumaji huhama. Nambari za simu zina msimbo wa kimataifa, kwa mfano `+8613900000000`.
- `save(uid, previous, value, code)` huingiliana na kuongeza au kubadilisha mawasiliano. Wakati wa kuongeza, `previous` ni mstari mtupu, na rekodi ya kwanza huwa kuu moja kwa moja. Wakati wa kubadilisha, hali ya awali ya kuwa kuu hudumishwa.
- `primary(uid, value)` huweka thamani iliyobainishwa kuwa kipengele kuu pekee cha aina hiyo. Kipengele kuu cha awali hudumishwa kama kipengele cha kawaida.
- `remove(uid, value)` huondoa vipengele visivyo vya kuu.

## Upanuzi

`settings.push(customField)` huongeza vipengele vya kipekee. `customField(dom, uid, profile, onSaved, open)` hupokea nodi ya kuunganisha, utambulisho wa mtumiaji, data ya sasa ya wasifu, callback ya kusasisha, na utendaji wa kufungua ukurasa wa ndani. Vipengele vinaweza kuunganishwa na [EditRow](https://webc.site/zh/ui/EditRow); baada ya kuhifadhi kwa mafanikio, `onSaved?.()` haitumika, na hurudisha utendaji wa kuondoa ili kuachia masikilizi na rasilimali vyake.

Kuita `open(view)` huingia katika ukurasa wa ndani. `view(body, setTitle, back)` huunganisha maudhui ndani ya `body`, kuita `setTitle(text)` hubadilisha kichwa, na hurudisha utendaji wa kuondoa. Baada ya kuhifadhi kwa mafanikio au kughairi, `back()` haitumika. Kurasa zenye tabaka nyingi zinaweza kutumia `open(view, previous)` kubainisha jinsi ya kujenga upya ukurasa uliopita; ikiwa haijatumiwa, hurudisha kurudi kwenye ukurasa wa kwanza.
