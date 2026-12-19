# Telefono numerio įvedimo laukas, kuriame galima ieškoti krašto ar regiono skambinimo kodų

Naudokite [SelectSearch](https://webc.site/zh/ui/SelectSearch), kad filtruotumėte pagal skambinimo kodą, regiono pavadinimą dabartine kalba, pavadinimą anglų kalba arba dviejų raidžių regiono kodą. Pasirinkite rodyklėmis aukštyn ir žemyn, patvirtinkite klavišu Enter, atšaukite klavišu Esc. Telefono numerio lauke taip pat galite įklijuoti visą numerį su pliuso ženklu.

```js
const phone = InputPhone(form)
phone.init('Telefono numeris')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefono numeris', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Trečiasis `InputPhone(dom, value = '', selected = '')` parametras nurodo regioną ir skambinimo kodą. Pradinė reikšmė gali būti vietinis numeris arba visas numeris, pradedant pliuso ženklu +; visas numeris skaidomas pagal ilgiausią skambinimo kodą.
- `init(label, hint?)` vietoje atnaujina telefono numerio žymę ir patarimą. Keičiant sąsajos kalbą, regiono pavadinimus atnaujina naršyklės `Intl.DisplayNames`.
- `input` yra vietinio numerio įvedimo laukas. Pakeitus skambinimo kodą, taip pat sukeliamas šio įvedimo lauko `input` įvykis.
- `number()` grąžina numerio eilutę su pliuso ženklu ir skambinimo kodu, pašalina tarpus, skliaustus ir brūkšnelius, išlaiko pradinį nulį. Jei skambinimo kodas negalioja, vietinis numeris tuščias, jame yra neskaitmeninių simbolių arba iš viso daugiau nei 15 skaitmenų, grąžinama tuščia eilutė. Skirtingų regionų numerio taisykles tikrina paslaugos teikėjas.
- `selection()` grąžina iš regiono kodo ir skambinimo kodo sudarytą parinkties identifikatorių, pavyzdžiui, `CA+1`. Perdiegiant perduodama šioji reikšmė, todėl galima atskirti regionus, turinčius bendrą skambinimo kodą.
- `preference()` grąžina pasirinkto regiono identifikatorių; automatiškai nustatant grąžinama tuščia eilutė. Perdiegiant perduodama šioji reikšmė, todėl išsaugomas automatinis atitikinimas.
- `unmount()` uždaro išskleidžiamąjį sąrašą, atšaukia saugyklos susiejimą ir pašalina mazgus, klausytojus bei kalbos prenumeratą.

## Numatytoji skambinimo kodo reikšmė ir vietinė atmintis

Nenurodžius pradinio numerio ir regiono, pirmiausia skaitomas to paties pavadinimo įrašas. Jei įrašo nėra, naudojama [$i18n](https://webc.site/zh/ui/$i18n) dabartinės kalbos `LANG` reikšmė ir pagal [country](https://webc.site/zh/ui/country) nustatomas dažniausiai naudojamas regionas. Pavyzdžiui, `zh` pasirenkamas +86, `zh-TW` – +886, o `ja` – +81. Jei regiono nėra SMS sąraše, naudojamas +86. Tik neredaguotas tuščias įvedimo laukas keičiant kalbą automatiškai perima naują numatytąjį skambinimo kodą.

Numatytuoju atveju vietinėje saugykloje nei skaitoma, nei rašoma. Sukvietus `setName('checkout')`, įvedimo lauko `name` tampa `checkout`, o per [storeBind](https://webc.site/zh/ui/storeBind) į `webc:phone:checkout` įrašomas paskutinis įvestas regionas, skambinimo kodas ir vietinis numeris. To paties pavadinimo instancijos sinchronizuojamos tame pačiame puslapyje ir to paties šaltinio skirtukuose. Atskiriems laukams, pavyzdžiui, gavėjui ir kontaktui, reikėtų naudoti skirtingus pavadinimus.

Išvalius numerį, skambinimo kodas išlieka. Sukvietus `setName('')` sinchronizavimas nutraukiamas, o dabartinė reikšmė ir esami įrašai išsaugomi. Numeris naršyklėje saugomas atviru tekstu, todėl bendrai naudojamuose įrenginiuose šią funkciją reikėtų įjungti atsargiai.

## Skambinimo kodų šaltiniai

Skambinimo kodai surinkti remiantis [„Alibaba Cloud" tarptautiniais skambinimo kodais](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) ir papildyti [SMS paskirties vietų sąraše](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) pateiktais [Olandų Karibų skambinimo kodais +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26). Sąrašas saugomas vietoje, tačiau faktinis žinučių siuntimo apimtis priklauso nuo aktyvuotos SMS paslaugos.
