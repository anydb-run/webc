# Input box para sa numero ng telepono na maaaring hanapin ayon sa code ng bansa o rehiyon

Gamitin ang [SelectSearch](https://webc.site/zh/ui/SelectSearch) para mag-filter ayon sa area code, pangalan ng rehiyon sa kasalukuyang wika, English name, o two-digit region code. Piliin gamit ang up at down arrow keys, kumpirmahin sa Enter, at kanselahin sa Esc. Maaari ring i-paste ang kumpletong numero na may plus sign sa input box ng telepono.

```js
const phone = InputPhone(form)
phone.init('Numero ng telepono')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Numero ng telepono', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Ang ikatlong parameter ng `InputPhone(dom, value = '', selected = '')` ay tumutukoy sa rehiyon at area code. Ang paunang value ay maaaring lokal na numero o kumpletong numero na nagsisimula sa +; ang kumpletong numero ay hahatiin batay sa pinakamahabang area code.
- Ang `init(label, hint?)` ay nag-a-update sa lugar ng label at prompt ng numero ng telepono. Kapag nagpalit ng wika ng interface, ang pangalan ng rehiyon ay ia-update gamit ang `Intl.DisplayNames` ng browser.
- Ang `input` ay ang input box para sa lokal na numero. Ang pagpapalit ng area code ay magti-trigger din ng `input` event ng input box na ito.
- Ang `number()` ay nagbabalik ng string ng numero na may plus sign at area code, na tinatanggal ang mga espasyo, panaklong, at gitiling, habang pinapanatili ang mga nangungunang zero. Kung hindi balido ang area code, walang laman ang lokal na numero, mayroong mga non-digit character, o lumampas sa 15 digit ang kabuuan, magbabalik ito ng empty string. Ang mga panuntunan sa numero para sa bawat lugar ay dapat i-validate ng business side.
- Ang `selection()` ay nagbabalik ng option identifier na binubuo ng region code at area code, halimbawa, `CA+1`. Kapag muling i-mount, ipasa pabalik ang value na ito para makilala ang mga rehiyon na may parehong area code.
- Ang `preference()` ay nagbabalik ng napiling region identifier; kapag awtomatikong nahulaan, magbabalik ito ng empty string. Kapag muling i-mount, ipasa pabalik ang value na ito para mapanatili ang awtomatikong pagtutugma.
- Ang `unmount()` ay nagsasara ng dropdown, inaalis ang storage binding, at nagtatanggal ng mga node, listener, at language subscription.

## Default area code at lokal na memorya

Kapag hindi tinukoy ang paunang numero at rehiyon, uunahing basahin ang record na may parehong pangalan. Kung walang record, gagamitin ang `LANG` ng kasalukuyang wika mula sa [$i18n](https://webc.site/zh/ui/$i18n) at hihinuha ang karaniwang rehiyon gamit ang [country](https://webc.site/zh/ui/country). Halimbawa, para sa `zh`, pipiliin ang +86; para sa `zh-TW`, +886; at para sa `ja`, +81. Kung wala ang rehiyon sa listahan ng SMS, gagamitin ang +86. Tanging ang mga empty input box na hindi pa na-edit ang susunod sa pagpapalit ng wika para sa default area code.

Sa default, hindi nagbabasa o nagsusulat sa lokal na storage. Pagkatapos tawagin ang `setName('checkout')`, ang `name` ng input box ay magiging `checkout`, at sa pamamagitan ng [storeBind](https://webc.site/zh/ui/storeBind), itatala sa `webc:phone:checkout` ang pinakahuling inilagay na rehiyon, area code, at lokal na numero. Ang mga instance na may parehong pangalan ay magiging synchronized sa loob ng parehong page at mga tab na may parehong origin. Ang mga independent field tulad ng recipient at contact ay dapat gumamit ng magkakaibang pangalan.

Ang pag-clear ng numero ay magpapanatili sa area code. Ang pagtawag sa `setName('')` ay ititigil ang synchronization, habang pinapanatili ang kasalukuyang value at mga umiiral na record. Ang numero ay nakaimbak bilang plaintext sa browser, kaya mag-ingat sa pag-enable nito sa mga shared device.

## Pinagmulan ng mga area code

Ang mga area code ay inayos batay sa [Alibaba Cloud International Dialing Codes](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), at dinagdagan ng [Netherlands Antilles area code +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) ayon sa [SMS Destination List](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Ang listahan ay nakaimbak nang lokal; ang aktwal na saklaw ng pagpapadala ay nakadepende sa availability ng SMS service.
