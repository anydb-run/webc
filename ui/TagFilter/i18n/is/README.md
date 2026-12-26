# Valkostur til að sía kort eftir merkjum

Hydreraðu `.TagFilter`-valkostann (DOM-gerð `ui/Select`) sem þjónninn skilar beint út að gagnvirkt `Select`; þegar merki er valið eru `.TlCard`-kort sem ekki passa og `.TlYear`-einingar án sýnilegra korta faldar innan scope-ið.

## Aðgangspunktar

Gefðu `tagFilter(scope)` rótarnótuna sem inniheldur bæði síuþræðinn og tímalínukortið. Sían hefur aðeins áhrif á þetta tilvik. Aðalþræðinum og skúffunni er bundið einu sinni hvort um sig, og við eyðingu er kallað á viðeigandi hreinsifall hvors um sig. Valfrjáls annar breytu getur tilgreint upphaflega valda taggverð; ef hann er sleppt eru allir valdir.

## Dæmi um notkun

```js
// Scope-ið sem fæst með beinni útgreiningu eða afritun inniheldur .TagFilter og .TlCard[data-tag]
const un = tagFilter(scope)
```

## Samkomulög

- Valkostahnútar eru `.Opt[data-val]`; tómur `data-val` táknar alla. `.OptTxt` er nafn merkisins og valfrjálsa `.OptMeta` sýnir fjölda greina.
- Kortin `.TlCard[data-tag]` innihalda slug-a merkja aðskilda með millirúmum.
- Skilar afskeytunarfalli; hægt er að kalla fallið aftur á innihaldi afritaðs dragahólfsins, og hvert sía sér sjálfstætt.
