# Valkostur til að sía kort eftir merkjum

Hydreraðu `.TagFilter`-valkostann (DOM-gerð `ui/Select`) sem þjónninn skilar beint út að gagnvirkt `Select`; þegar merki er valið eru `.TlCard`-kort sem ekki passa og `.TlYear`-einingar án sýnilegra korta faldar innan scope-ið.

## Dæmi um notkun

```js
// Scope-ið sem fæst með beinni útgreiningu eða afritun inniheldur .TagFilter og .TlCard[data-tag]
const un = tagFilter(scope)
```

## Samkomulög

- Valkostahnútar eru `.Opt[data-val]`; tómur `data-val` táknar alla. `.OptTxt` er nafn merkisins og valfrjálsa `.OptMeta` sýnir fjölda greina.
- Kortin `.TlCard[data-tag]` innihalda slug-a merkja aðskilda með millirúmum.
- Skilar afskeytunarfalli; hægt er að kalla fallið aftur á innihaldi afritaðs dragahólfsins, og hvert sía sér sjálfstætt.
