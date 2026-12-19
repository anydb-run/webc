# Stíleanna do bheicneoirí comhairimh agus do phillíní stádais

Badgaí beaga pilléil gloine stíle glana (`.Badge`), a roinneann dromchla gloine (`--bg-ctl`), imill fhuail agus scáthanna bog le `BtnC`/`BtnP`; cló uimhriúil cothrom leathan mar rogha réamhshocraithe, le leaganacha gnáth, príomhcholor, rath agus rabhaidh ionsuite。

## Príomhphointí nascadh

Tar éis na stíleanna a allmhairiú, cuir `Badge` leis an nód comhairdha. Nuair a nuashonraítear an uimhir, athraigh an téacs go díreach; nuair a athraítear an stádas, cuir `Ok`, `Err` agus a leithéidí in áit na gclasaí, gan gá le tosaíocht ná síntiús. Nuair a úsáidtear dath chun an stádas a léiriú, coinnigh an cur síos téacsúil freisin.

## Samplaí úsáide

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Míniú ar na ranganna stíle

- `.Badge`：pilléil bhunúsach chunta gloine (`20px` ar airde), ag cheadú uimhreacha cothrom leathan `tabular-nums`
- `.Badge.Main`：lipéad téacs le himill phríomhcholor
- `.Badge.Ok`：lipéad téacs le himill ghlasa
- `.Badge.Err`：lipéad téacs le himill dhearga
