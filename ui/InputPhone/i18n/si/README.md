# රට හෝ ප්‍රදේශ දුරකථන කෝඩ් සොයාගත හැකි දුරකථන අංක ඇතුල් කිරීමේ කොටුව

දුරකථන කෝඩ්, වර්තමාන භාෂාවේ ප්‍රදේශ නාමය, ඉංග්‍රීජ නාමය හෝ දෙ-අකුරු ප්‍රදේශ කේතය අනුව [SelectSearch](https://webc.site/zh/ui/SelectSearch) භාවිතයෙන් පෙරහලු කරන්න. ඉහළ/පහළ යතුරු මගින් තෝරා, Enter මගින් තහවුරු කර, Esc මගින් අවලංඝ කරන්න. දුරකථන අංක ක්ෂේත්‍රයට + සලකුණ සහිත සම්පූර්ණ අංකයක් අමුණවා දිය හැක.

```js
const phone = InputPhone(form)
phone.init('දුරකථන අංකය')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('දුරකථන අංකය', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` හි තෙවන පරාමිතියෙන් ප්‍රදේශය සහ දුරකථන කෝඩ් නියම කරයි. ආරම්භක අගය ස්ථානීය අංකයක් හෝ + වලින් ආරම්භ වන සම්පූර්ණ අංකයක් විය හැක. සම්පූර්ණ අංක දිගම දුරකථන කෝඩ් අනුව භාග වෙයි.
- `init(label, hint?)` මගින් දුරකථන අංක ලේබලය සහ උච්ඡේෂ්ණය ප්‍රේක්ෂකයේදීම යාවත්හැරදේ. UI භාෂාව වෙනස් කිරීමේදී, ප්‍රදේශ නාමය බ්‍රවුසරයේ `Intl.DisplayNames` මගින් යාවත්හැරදේ.
- `input` යනු ස්ථානීය අංක ඇතුල් කිරීමේ කොටුවයි. දුරකථන කෝඩ් වෙනස් කිරීමද මෙම කොටුවේ `input` සිදුකාරය උද්දීපනය කරයි.
- `number()` ඡේදන (+) සලකුණ සහ දුරකථන කෝඩ් සහිත අංක අනුයාමය ආපසු දෙයි. අන්තර, පොතුවර සහ ඒකක චිමුක් ඉවත් කර, ඉදිරි ශුන්‍ය තබා ගනී. දුරකථන කෝඩ් අවලංඝ, ස්ථානීය අංකය හිස්, අංක නොවන අකුරු අඩංගු, හෝ මුළු අංක අගය 15 කට වඩා වැඩි වන විට හිස් අනුයාමය ආපසු දෙයි. ප්‍රදේශය අනුව අංක නීති ව්‍යාපාරික පාර්ශ්වය විෂ්ලේෂණය කරයි.
- `selection()` කලාප කේතය සහ ප්‍රදේශ කේතය මඟින් සෑදෙන විකල්ප සංලක්ෂණය ආපසු ලබා දේ. උදාහරණයක් ලෙස `CA+1`. නැවත ලේදීමේදී එම අගය ආපසු ලබා දීමෙන්, එකම ප්‍රදේශ කේතය බෙදාගන්නා කලාප අතර වෙනස හඳුනා ගත හැක.
- `preference()` තෝරාගත් කලාප සංලක්ෂණය ආපසු ලබා දේ; ස්වයං-නිගමනයේදී ශුන්‍ය අකුරු මාලාවක් ආපසු ලබා දේ. නැවත ලේදීමේදී එම අගය ආපසු ලබා දීමෙන්, ස්වයං-සමාදාන ආකෘතිය පවත්වා ගත හැක.
- `unmount()` ඩ්‍රෝප්ඩවුන් කොටස වසා දමයි, ස්මෘති බන්ධනය ඉවත් කරයි, නෝඩ්, ශ්‍රවණක සහ භාෂා සායනාව ඉවත් කරයි.

## ඉදිරිපිට ප්‍රදේශ කේතය සහ ප්‍රාදේශීය ස්මෘතිය

ආරම්භක ඩයාල් නම්‍බරය සහ ප්‍රදේශය නිර්වචනය නොකළ විට, සමාන නාමයෙන් සටහන් කළ පෙට්ටිය prioritized කර ගනු ලැබේ. පෙට්ටියක් නොමැති විට, [$i18n](https://webc.site/zh/ui/$i18n) හි වර්තමාන භාෂාව `LANG` භාවිතා කර, [country](https://webc.site/zh/ui/country) මගින් බහුලව භාවිතා වන ප්‍රදේශය නිර්මිත කිරීම සිදු කෙරේ. උදාහරණයක් ලෙස, `zh` සඳහා +86, `zh-TW` සඳහා +886, `ja` සඳහා +81 තෝරා ගනු ලැබේ. ප්‍රදේශය SMS ලැයිස්තුවේ නොමැති විට +86 භාවිතා කරයි. සංස්කරණය නොකළ හිස් input field වලට භාෂාව වෙනස් වීමට අනුවර්තනය වන default area code එක මාරු වේ.

ඩිෆෝල්ට් අවස්ථාවේ local storage එකෙන් කියවීම හෝ ලියවීම සිදු නොකරයි. `setName('checkout')` භාවිතා කළ පසු, input field හි `name` එක `checkout` වේ; [storeBind](https://webc.site/zh/ui/storeBind) මගින් `webc:phone:checkout` හි පසුගාමී input කළ ප්‍රදේශය, area code සහ local number සටහන් කරයි. සමාන නාමයෙන් යුත් instances එකම පිටුව සහ same-origin tabs අතර synchronize වේ. Recipient සහ contacts වැනි ස්වාධීන fields වෙනත් නාමයන් භාවිතා කළ යුතුය.

Number එක clear කිරීමෙන් area code එක රැබවේ. `setName('')` භාවිතා කිරීමෙන් synchronization නතර කර, වර්තමාන වාර්තාව සහ පවතින records රැබවේ. Numbers බ්‍රව්සරයේ plaintext format හි සුරැකේ; shared device වලදී carefully enable කිරීම අවශ්‍ය වේ.

## Area Code මූලාශ්‍රය

Area codes [Alibaba Cloud International Dialing Codes](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) පදනම්ව ආංගික පරිහාස්වයකට සකසා ඇති අතර, [SMS Destination List](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) අනුව [Dutch Caribbean Area Code +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) එකතු කර ඇත. ලැයිස්තුව local save කර ඇත; ප්‍රායෝගික ලෙස send කළ හැකි පරාසය SMS service activation අනුව තීරණය වේ.
