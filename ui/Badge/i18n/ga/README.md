# Stíleanna do bheicneoirí comhairimh agus do phillíní stádais

Badh beag pillíneach gloine leathshoilsiúil stíle glana (`.Badge`), le cúlra pastel, imill ghéara agus gile beag ar an mbarr; leagann sé uimhreacha leathanais chomhionanna ag `11px` go réamhshocraithe, agus tá cúig tionól fealsúnachta ionsuite: gnáth, príomh, rath, rabhadh agus earráid.

## Príomhphointí nascadh

Tar éis na stíleanna a allmhairiú, cuir `Badge` leis an nód comhairdha. Nuair a nuashonraítear an uimhir, athraigh an téacs go díreach; nuair a athraítear an stádas, cuir `Ok`, `Err` agus a leithéidí in áit na gclasaí, gan gá le tosaíocht ná síntiús. Nuair a úsáidtear dath chun an stádas a léiriú, coinnigh an cur síos téacsúil freisin.

## Samplaí úsáide

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Míniú ar na ranganna stíle

- `Badge`: pillín bunúsach gloine chun cuntais a thaispeáint (`20px` ar airde, `11px` ar mhéid an fhocail), ag cúrsiú uimhreacha leathanais chomhionanna `tabular-nums`
- `Badge.Main`: lipéad le cúlra pastel agus imill shéimhe phríomha
- `Badge.Ok`: lipéad le cúlra pastel glas agus imill ghlasa
- `Badge.Warn`: lipéad le cúlra pastel úll agus imill úlla
- `Badge.Err`: lipéad le cúlra pastel dearg agus imill dhearga
