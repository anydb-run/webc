# Is féidir dáta, mí agus bliain a iontráil go lámh nó a roghnú ón bhféilire

Roghnaigh an cruinneas de réir mar is gá. Úsáid `InputDate` don dáta imeachta, `InputMonth` don mhí billiúna agus `InputYear` don bhliain céime. I gcás míonna agus blianta, ní chomhlántar laethanta ná míonna abhsártha.

```js
const departure = InputDate(form)
departure.init('Dáta imeachta')
```

## Iontráil agus roghnú

- Iontráil `20280229`, `2028/2/29` nó `2028-2-29`; tar éis Enter a bhrú nó an bhosca iontrála a fhágáil, taispeántar `2028-02-29` i gcónaí. Coinnítear an dáta neamhbhailí mar a bhí agus taispeántar fógra; brúigh Esc chun an luach bailí deireanach a aisghabháil.
- Cliceáil ar an bhféilire ar dheis nó brúigh ↓ sa bhosca iontrála chun é a nochtadh. Cliceáil ar an mbliain nó ar an mí ag an mbarr chun léim chuig an rogha; úsáid na cnaipí ar chlé agus ar dheis chun leathanaigh a athrú. Tosaíonn gach seachtain ar an Luain.
- Gluais idir celloinn dáta leis na cnaipí treo; úsáid Page Up agus Page Down chun leathanaigh a athrú, agus brúigh Enter nó Spás chun a roghnú. Brúigh Esc chun a chruachadh; ní athraítear an luach roghnaithe le linn na braite.
- Ag an mbun, is féidir an luach a ghlanadh nó an dáta áitiúil an ghléas a úsáid chun an lá, an mhí nó an bhliain reatha a roghnú.

## Cruinneas agus luachanna ar ais

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mí billiúna')
bill.setVal('2026-06')
graduation.init('Bliain céime')
graduation.setVal('2024')
```

- As an modúl céanna, eascraíonn `InputDate` mar eascraíocht réamhshocraithe, agus eascraíonn `InputMonth` agus `InputYear` mar eascraíochtaí ainmnithe. Glacann na trí phointe iontrála coimeádán ceangail agus `onChange(value)` roghnach.
- Is iad na luachanna, faoi seach, `YYYY-MM-DD`, `YYYY-MM` agus `YYYY`; tá an raon blianta idir 0001 agus 9999. Nuair a ghlanfar é, is é `''` an luach. Ní thugtar fógra ach nuair a athraíonn luach bailí a chuir an t-úsáideoir isteach.
- Nuashonraíonn `init(label)` an lipéad snámhach. Is féidir é a ghairm arís nuair a athraítear an teanga, agus coinneofar an t-iontráil, an rogha agus suíomh na braite.
- Scríobhann `setVal(text, notify = false)` an luach agus eagraíonn sé an fhormáid. Má éiríonn leis, tarraingíonn sé `true`; mura bhfuil sé bailí, tarraingíonn sé `false` agus coinnítear an luach bunaidh. Má thugtar `true` isteach, tugtar fógra nuair a athraíonn an luach.
- Tarraingíonn `getVal()` an luach bailí deireanach a cuireadh isteach. Is bosca iontrála dúchasach é `input`, agus tacaíonn sé le `name`, `required` agus `disabled` a shocrú. Chun an bhunfhocal neamhchurtha isteach a léamh, úsáid `input.value`.
- `unmount()` cruachann an féilire agus baineann sé na nóid agus na gairmithe.
