# Maaaring i-type nang manu-mano o piliin mula sa kalendaryo ang petsa, buwan, at taon

Piliin ang antas ng katumpakan ayon sa kailangan. Gamitin ang `InputDate` para sa petsa ng pag-alis, `InputMonth` para sa buwan ng bill, at `InputYear` para sa taon ng pagtatapos. Hindi pupunan ng pekeng araw o buwan ang buwan at taon.

```js
const departure = InputDate(form)
departure.init('Petsa ng pag-alis')
```

## Pag-input at pagpili

- I-input ang `20280229`, `2028/2/29`, o `2028-2-29`. Pagkatapos pindutin ang Enter o umalis sa input box, ipapakita ito nang uniform na bilang `2028-02-29`. Kung hindi wasto ang petsa, pananatilihin ang orihinal na text at magpapakita ng paalala; pindutin ang Esc para ibalik ang huling valid na value.
- I-click ang kalendaryo sa kanan o pindutin ang ↓ sa loob ng input box para buksan ito. I-click ang taon o buwan sa itaas para tumalon sa nais na pagpili, at gamitin ang mga button sa kaliwa at kanan para magpalipat ng pahina. Nagsisimula ang bawat linggo sa Lunes.
- Gamitin ang mga arrow key para gumalaw sa mga cell ng petsa, Page Up at Page Down para magpalipat ng pahina, at Enter o Space para pumili. Pindutin ang Esc para isara; hindi mababago ang napiling value habang nagba-browse.
- Sa ibaba, maaaring i-clear ang input, o piliin ang ngayon, ngayong buwan, o ngayong taon batay sa lokal na petsa ng device.

## Katumpakan at mga return value

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Buwan ng bill')
bill.setVal('2026-06')
graduation.init('Taon ng pagtatapos')
graduation.setVal('2024')
```

- Ang parehong module ay nag-e-export ng `InputDate` bilang default, at `InputMonth` at `InputYear` bilang named exports. Tatlong entry point ang tumatanggap ng mounting container at ng opsyonal na `onChange(value)`.
- Ang mga value ay sunod-sunod na `YYYY-MM-DD`, `YYYY-MM`, at `YYYY`, na may saklaw ng taon mula 0001 hanggang 9999. Kapag na-clear, ito ay `''`. Magpa-notify lamang kapag nagbago ang isinumiteng valid na value ng user.
- Ina-update ng `init(label)` ang floating label. Maaari itong tawagin muli kapag nagpalit ng wika, habang pinapanatili ang input, pagpili, at posisyon ng pag-browse.
- Ang `setVal(text, notify = false)` ay nagsusulat at nag-aayos ng format. Nagbabalik ito ng `true` kung matagumpay, at `false` kung hindi wasto, habang pinapanatili ang dating value. Kung ipapasa ang `true`, magpa-notify ito kapag nagbago ang value.
- Ang `getVal()` ay nagbabalik ng huling isinumiteng valid na value. Ang `input` ay isang native input na sumusuporta sa pagtatakda ng `name`, `required`, at `disabled`. Para mabasa ang hindi pa naisusumiteng orihinal na text, gamitin ang `input.value`.
- Ang `unmount()` ay nagsasara sa kalendaryo at nag-aalis ng mga node at listener.
