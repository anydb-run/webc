# Kichaguzi cha orodha inayoshuka cha kuchuja kadi kwa lebo

Hidrata orodha inayoshuka ya `.TagFilter` inayotolewa moja kwa moja na seva (muundo wa DOM wa `ui/Select`) kufanya iwe `Select` inayoweza kuingiliwa; baada ya kuchagua lebo, fiche `.TlCard` zisizolingana ndani ya scope na `.TlYear` zisizo na kadi zinazoonekana.

## Mfano wa matumizi

```js
// Scope inayotolewa moja kwa moja kwenye ukurasa au iliyopatikana kwa kunakili ina `.TagFilter` na `.TlCard[data-tag]`
const un = tagFilter(scope)
```

## Makubaliano

- Nodi za chaguo ni `.Opt[data-val]`; `data-val` tupu inamaanisha zote; `.OptTxt` ni jina la lebo, `.OptMeta` (ya hiari) ni idadi ya makala
- Kadi `.TlCard[data-tag]` zina slug za lebo zilizotenganishwa kwa nafasi
- Hurejesha utendaji wa kuondoa; unaweza kuita tena kwa maudhui ya drawer yaliyonakiliwa, kila mmoja ukiwa na uchujaji wake huru
