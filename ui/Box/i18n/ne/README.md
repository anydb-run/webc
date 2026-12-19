# मोडल पप-अप (मास्क, बंद गर्ने बटन र Esc द्वारा बंद गर्ने सुविधासहित)

पप-अप केन्द्रमा प्रदर्शन हुन्छ, र कार्डको सामग्री स्वयं छनौट गर्न सकिन्छ। कार्डको तल रहेको गोलो बन्द बटन वा ओभरले क्लिक गरेर बन्द गर्न सकिन्छ। धेरै पप-अप एकअर्का माथि राख्दा, `Esc` दबाउँदा सबैभन्दा माथिल्लो पप-अप मात्र बन्द हुन्छ।

## अन्तःस्थापित कार्ड

`boxCard(cls?)` कल गरेर पप-अपसँग साझा रूप भएको कार्ड बनाउन सकिन्छ। `$add(dom, card)` प्रयोग गरेर पृष्ठमा समावेश गरिन्छ, सामग्री कल गर्ने पक्षले माउन्ट गर्नुपर्छ। अन्तःस्थापित कार्डमा ओभरले, बन्द बटन र किबोर्ड सुनने हुँदैन, फर्म पूर्वावलोकनका लागि उपयुक्त।

## पहिल्यै बाँधिएका पप-अप

- [Confirm](https://webc.site/zh/ui/Confirm) ले `await Confirm(शीर्षक, विवरण)` मार्फत प्रयोगकर्ता पुष्टिको पर्खाइ गर्छ।
- [BoxMd](https://webc.site/zh/ui/BoxMd) ले `await BoxMd(url)` मार्फत Markdown दस्तावेज प्रदर्शन गर्छ।
- [Auth](https://webc.site/zh/ui/Auth) ले खाता व्यवस्थापन सुरु गरी आवश्यकताअनुसार लगिन विधि पंजीकरण गरेपछि सिधै `await authOpen()` कल गरिन्छ।
- [Captcha](https://webc.site/zh/ui/Captcha) मा `const [, open] = init(load, submit)` प्रयोग गरेर त्यसपछि `await open()` कल गरिन्छ।
- [I18n](https://webc.site/zh/ui/I18n) र [Search](https://webc.site/zh/ui/Search) ले क्रमशः `i18nOpen` र `searchOpen` उपलब्ध गराउँछन्, कल गरेपछि म्यानुअल बन्द गर्ने फलन फर्किन्छ।

## प्रयोगकर्ता कारबाहीको पर्खाइ

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'पुष्टि गर्नुहोस्'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` मा `done()` कल गर्दा अनुमति भएको जनाउँछ, `true` फर्किन्छ। ओभरले, बन्द बटन, Esc वा रोक्ने सङ्केत सबै `false` फर्किन्छन्। बन्द गर्दा पहिले सामग्री अनमाउन्ट गरी मूल फोकस फर्काइन्छ, त्यसपछि पर्खाइ समाप्त हुन्छ।

## पप-अप र परिणाम व्यवस्थापन

- `boxDialog(render, cls, dom?)` ले `[result, close]` फर्काउँछ। `done(value)` कल गरेर सम्पन्न गर्दा व्यावसायिक परिणाम फर्किन्छ, `close()` कल गरेर बन्द गर्दा `await result` ले `false` दिन्छ।
- `boxScope(dialog)` ले `[open, dismiss]` फर्काउँछ। `await open(...args)` ले परिणामको पर्खाइ गर्छ। सम्बन्धित पृष्ठ अनमाउन्ट हुँदा `dismiss()` कल गर्दा त्यस पृष्ठले खोलेका पप-अप मात्र बन्द हुन्छन्, पहिल्यै पठाइएका व्यावसायिक कारबाही जारी रहन्छन्।

## बन्द आफैँ नियन्त्रण गर्नु

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'सूचना सामग्री')
  $add(card, title)
  return () => {}
})
```

## प्यारामिटरहरूको विवरण

- डिफल्ट एक्सपोर्ट `Box(render, dom?, cls?, onClose?, closable?)` ले म्यानुअल बन्द फलन `close()` फर्काउँछ।
- `render(card, boxClose)`：पप-अपको सामग्री माउन्ट गर्न सक्छ र क्लिनअप क्लोजर फिर्ता गर्न सक्छ
- `dom`：माउन्ट गर्ने लक्ष्य कन्टेनर, डिफल्ट रूपमा `$root()` प्रयोग गरिन्छ
- `cls`：रुट नोड `.Box` मा थपिने अतिरिक्त क्लास नाम (जस्तै `Wide` चौडा पप-अप)
- `onClose`：पप-अप बंद भएपछि सूचना दिने कलब्याक
- `closable`: मास्क, बन्द बटन र `Esc` ले बन्द गर्न अनुमति दिन्छ कि दिदैन, डिफल्ट `true`
