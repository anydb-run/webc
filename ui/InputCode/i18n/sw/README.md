# Uingizaji wa Msimbo Uthibitishaji na Kadirio ya Muda wa Kutuma tena

Endesha `webc add InputCode`. Kipengele kimoja huingiza visanduku viwili vya uingizaji—kimoja cha akaunti na kingine cha msimbo uthibitishaji—huku ukikamilisha mistari miwili ya maandishi kwa wakati mmoja.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Barua pepe', 'Msimbo uthibitishaji', 'Tafadhali ingiza msimbo uthibitishaji uliokuwa kwenye barua pepe')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` hutumia barua pepe kwa chaguo msingi, akaunti ni lazima. Ikiwa umbo halina usahihi, ujumbe wa onyo huonekana chini ya uingizaji wa akaunti na utumaji hushikiliwa. Kwa fomu ya SMS, pitisha `'tel'`, kisha uitize `init('Nambari ya simu', 'Msimbo uthibitishaji', 'Tafadhali ingiza msimbo uthibitishaji uliokuwa kwenye SMS')`.
- `init(account_label, code_label, hint?)` husasisha mahali pake lebo za mistari miwili pamoja na ujumbe wa onyo wa msimbo uthibitishaji. Ikiwa ujumbe wa onyo haupitishwi, ujumbe wa zamani hufutwa. Kubadilisha lugha haharibi thamani zilizowekwa, mahali pa kielelezo na kadirio ya muda.
- `sendCode(account, signal)` hupokea mfuatano wa herufi wa barua pepe au nambari ya simu ulioondolewa nafasi za mwanzo na mwisho, pamoja na `AbortSignal`. Inaweza kurudisha moja kwa moja idadi ya sekunde za kusubiri, au `Promise<number>`. Kwa ajili ya onesho, kiotomatiki hurudisha `60`, yaani utumaji tena huruhusu baada ya sekunde 60. Katika uunganishaji halisi, idadi ya sekunde inayorudishwa na seva ndiyo inayotumiwa.
- Idadi chanya pekee ndiyo inayoanzisha kadirio ya muda. Kurudisha `0` kunamaanisha kwamba hakuna utumaji uliofanywa; hitilafu inapotokea, kitufe huonyesha onyo la kujaribu tena. Wakati wa utumaji, kitufe huonyesha uhuishaji wa [Load](https://webc.site/zh/ui/Load); baada ya mafanikio, huonyesha "Imetumwa" pamoja na [kadirio ya muda ya pete](https://webc.site/zh/ui/Countdown). Ujumbe wa onyo wa kutuma tena unaweza kuonekana kwa kuweka mkia juu, kugusa au kutumia kibodi kuelekeza kielelezo. Utumaji hauwezi kurudiwa wakati wa utumaji au kadirio ya muda. Kipengele kinapofutwa, ombi la utumaji hughalitiwa.
- Baada ya mafanikio ya utumaji, kielelezo huelekezwa kwenye uingizaji wa msimbo uthibitishaji. `code.value` ni mfuatano wa herufi na huhifadhi sifuri za mwanzo. Akaunti inapobadilishwa au utumaji unapofanikiwa, msimbo uthibitishaji wa zamani pamoja na ujumbe wake wa hitilafu hufutwa. Akaunti ya awali inaporudiwa, muda uliosalia hurejeshwa.
- `unmount()` hufuta mistari hiyo miwili, hughaliti ombi na huaondoa msimbo uthibitishaji, kadirio ya muda na usikilizaji.

## Fomu Tayari Ina Kisanduku cha Uingizaji wa Akaunti

Mfano huu, `initSender` ni `init` iliyotolewa na kipengele hiki.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Msimbo uthibitishaji', 'Tafadhali ingiza msimbo uthibitishaji uliokuwa kwenye barua pepe')
```

`account` ni kisanduku cha uingizaji cha kawaida kilichopo, kinachosimamiwa na fomu. Kutumia `mount` ileile tena kunaweza kuhifadhi kadirio ya muda kati ya fomu. Kwa kuingia kwa SMS, usajili na kurejesha nenosiri, vifaa tofauti vya utumaji hutengenezwa, kila kimoja kikihesabu muda kwa kujitegemea.

Unapounganisha [InputPhone](https://webc.site/zh/ui/InputPhone), tumia `mount(form, phone.input, phone.number)`. Kigezo cha tatu kilichochaguliwa ni utendaji wa kusoma mfuatano wa herufi wa akaunti; utumaji, uchunguzi wa mabadiliko ya akaunti na kadirio ya muda hutumia nambari kamili inayorudishwa na utendaji huo.
