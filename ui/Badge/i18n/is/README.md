# Stíll talningamerkja og stöðupilla

Hreint stílunargögn, hálfgegnsært glert lítið pillaformað merki (`.Badge`), með bleiklum grunnflötum, þunni svipu og vænum glansi á efri hlið, sjálfgefin `11px` tölumáling með fastri breidd, fimm innbyggðar táknafræðilegar formhvarf: venjuleg, aðalhör, hagnán, viðvörun og villa.

## Lykilatriði um innleiðingu

Eftir að hafa flutt inn sniðin þarf einungis að bæta `Badge` við töluknotinn. Við uppfærslu á fjöldanum nægir að breyta textanum beint, og við skiptingu á stöðu er skipt um flokka á borð við `Ok` og `Err`, án upphafsetningar eða áskriftar. Þegar litir eru notaðir til að bera fram stöðu skal jafnframt halda textalýsingunni.

## Dæmi um notkun

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Skýring á stílflokkum

- `.Badge`: Gagnstæð glert lítið tölumerki (`20px` hár, `11px` leturstærð), virkar `tabular-nums` fast-breið tölumáling
- `.Badge.Main`: Aðalhlítarmerki með bleiklum grunni og svipu
- `.Badge.Ok`: Grænt merki með bleiklum grunni og svipu
- `.Badge.Warn`: Ambra-merki með bleiklum grunni og svipu
- `.Badge.Err`: Rautt merki með bleiklum grunni og svipu
