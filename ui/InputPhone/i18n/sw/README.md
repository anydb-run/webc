# Sehemu ya kuingiza namba ya simu inayoweza kutafutwa kwa namba za eneo za nchi au maeneo

Tumia [SelectSearch](https://webc.site/zh/ui/SelectSearch) kuchuja kwa namba ya eneo, jina la eneo katika lugha ya sasa, jina la Kiingereza au msimbo wa nchi wa tarakimu mbili. Tumia vitufe vya juu na chini kuchagua, bonyeza Enter kuthibitisha, Esc kughairi. Unaweza pia kumiminia namba kamili yenye alama ya + katika sehemu ya namba ya simu.

```js
const phone = InputPhone(form)
phone.init('Namba ya simu')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Namba ya simu', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Paramita ya tatu ya `InputPhone(dom, value = '', selected = '')` huamua eneo na namba ya eneo. Thamani ya awali inaweza kuwa namba ya ndani au namba kamili inayoanza na +; namba kamili hugawanywa kwa kutumia namba ya eneo ndefu zaidi.
- `init(label, hint?)` husasisha alama na maelekezo ya namba ya simu mahali pake. Wakati wa kubadilisha lugha ya kiolesura, jina la eneo husasishwa kwa kutumia `Intl.DisplayNames` ya kivinjari.
- `input` ni sehemu ya kuingiza namba ya ndani. Kubadilisha namba ya eneo pia huzindua tukio la `input` katika sehemu hii.
- `number()` hurudisha mstari wa namba wenye alama ya + na namba ya eneo, huku nafasi, mabano na mihuri zikiwa zimeondolewa na sifuri za mwanzo zikihifadhiwa. Ikiwa namba ya eneo si halali, namba ya ndani ni tupu, kuna herufi zisizo tarakimu, au jumla ya tarakimu inazidi 15, hurudisha mstari tupu. Kanuni za namba za maeneo mbalimbali huhakikiwa na upande wa biashara.
- `selection()` hurudisha utambulisho wa chaguo unaojumlisha msimbo wa eneo na namba ya eneo, kwa mfano `CA+1`. Unapounganisha tena, kutoa thamani hii huwezesha kutofautisha maeneo yanayoshiriki namba ya eneo moja.
- `preference()` hurudisha utambulisho wa eneo lililochaguliwa; wakati wa kutabiri kiotomatiki, hurudisha mstari tupu. Unapounganisha tena, kutoa thamani hii huhifadhi tabia ya ulinganishaji kiotomatiki.
- `unmount()` hufunga orodha inayoshuka, huondoa uunganishaji wa hifadhidata, na huondoa nodi, masikilizi na usajili wa lugha.

## Namba ya eneo ya kawaida na kumbukumbu ya ndani

Ikiwa namba ya awali na eneo havijawekwa, kwanza husoma rekodi yenye jina hilo. Ikiwa hakuna rekodi, hutumia lugha ya sasa `LANG` ya [$i18n](https://webc.site/zh/ui/$i18n) na kutabiri eneo linalotumiwa mara kwa mara kupitia [country](https://webc.site/zh/ui/country). Kwa mfano, `zh` huchagua +86, `zh-TW` huchagua +886, `ja` huchagua +81. Ikiwa eneo halipo katika orodha ya ujumbe wa maandishi, hutumiwa +86. Ni sehemu tupu ya kuingiza ambayo haijahaririwa tu inayobadilisha namba ya eneo ya kawaida pamoja na lugha.

Kwa uwepo, hifadhidata ya ndani haiisomwi wala kuandikwa. Baada ya kuita `setName('checkout')`, `name` ya sehemu ya kuingiza huwa `checkout`, na kupitia [storeBind](https://webc.site/zh/ui/storeBind), eneo, namba ya eneo na namba ya ndani zilizotumika hivi karibuni huhifadhiwa katika `webc:phone:checkout`. Maonyesho yenye jina hilo hulegana kati ya ukurasa mmoja na tabu za asili moja. Uga tofauti kama vile anwani ya kupokea na wasiliana zinapaswa kutumia majina tofauti.

Kufuta namba hakufuta namba ya eneo. Kuita `setName('')` huaacha usawazishaji, huku ikihifadhi thamani ya sasa na rekodi zilizopo. Namba huhifadhiwa kama maandishi ya wazi kwenye kivinjari; tumia tahadhari unapoiwezesha kwenye kifaa kinachoshirikiwa.

## Chanzo cha namba za eneo

Namba za eneo zimekusanywa kwa kuzingatia [Msimbo wa Simu za Kimataifa wa Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), na zimeongezewa [namba ya eneo ya Karibiani ya Uholanzi +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) kutokana na [Orodha ya Mahali Paliyoelekezwa Ujumbe wa Maandishi](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Orodha huhifadhiwa ndani, lakini upeo halisi wa maeneo yanayoweza kupokea ujumbe hutegemea hali ya huduma ya ujumbe wa maandishi iliyowashwa.
