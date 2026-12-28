# Aftreklys om kaarte volgens etiket te filtreer

Hydrateer die `.TagFilter`-aftreklys wat direk deur die bediener gelewer word (die DOM-struktuur van `ui/Select`) tot ’n interaktiewe `Select`. Nadat ’n etiket gekies is, verberg dit die `.TlCard`-elemente binne die scope wat nie ooreenstem nie, asook `.TlYear`-elemente sonder sigbare kaarte.

## Toegangspunte

Gee die wortelknooppunt wat sowel die filterbalk as die tydlynkaart bevat aan `tagFilter(scope)` oor. Die filter beïnvloed slegs hierdie houer. Bind die hoofbalk en die laai elk een keer, en roep by vernietiging onderskeidelik hul eie skoonmaakfunksies aan. 'n Opsionele tweede parameter spesifiseer die aanvanklik geselekteerde etiketwaarde; indien weggelaat, word almal gekies.

## Gebruiksvoorbeeld

```js
// Die scope wat direk deur die bladsy gegenereer of gekloneer is, bevat .TagFilter en .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvensies

- Opsieknooppunte is `.Opt[data-val]`; ’n leë `data-val` beteken alles. `.OptTxt` bevat die etiketnaam, en die opsionele `.OptMeta` die aantal artikels.
- Kaarte is `.TlCard[data-tag]`, met etiket-slugs wat deur spasies geskei word.
- Gee ’n ontkoppelingsfunksie terug; dit kan weer op gekloneerde laai-inhoud aangeroep word, sodat elkeen onafhanklik filtreer.
