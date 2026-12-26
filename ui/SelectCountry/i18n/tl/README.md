# Kahon para pumili ng bansa o rehiyon na maaaring hanapin

Buksan ang listahan para direktang pumili, o i-type ang pangalan sa kasalukuyang wika, pangalan sa Ingles, dalawang-digit na country code, o area code para mag-filter. Gamitin ang arrow key at Enter para kumpirmahin, Esc para kanselahin. Ang input box ay nagpapakita ng lokal na pangalan, ang callback ay nagbabalik ng isang stable na dalawang-digit na country code.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` sa default ay tinutukoy ang paunang rehiyon batay sa wika ng kasalukuyang interface. Kapag nagpalit ng wika, pinapanatili ang mga opsyon at ang tina-type na search term.
- `input` ay isang native na input box. Ang `getVal()` ay nagbabalik ng nakumpirmang country code. Ang `isEditing()` ay nagsasaad kung kasalukuyang naghahanap.
- `setVal(code, notify = false)` nag-a-update sa napili, sa default ay hindi nagti-trigger ng callback. Ang `unmount()` ay naglilinis ng node, mga listener, at subscription sa wika.
- Ang selector ay muling gumagamit ng keyboard interaction at virtual scrollbar ng [SelectSearch](https://webc.site/zh/ui/SelectSearch). Ibinabahagi nito ang [country](https://webc.site/zh/ui/country) data sa [InputPhone](https://webc.site/zh/ui/InputPhone). Ang bawat rehiyon ay ipinapakita lang isang beses; ang mga rehiyon na may parehong area code ay maaaring piliin nang hiwalay.
