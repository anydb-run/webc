# Einn-smellur afritunartáknaflögnuþáttur (með sprettiglugga og sjálfvirkri endurstillingu)

Þegar bent er á það birtist „Afrita“. Eftir að texti hefur verið skrifaður í úrklippuborðið birtist „Afritað“, en ef vafrinn neitar að skrifa birtist „Afritun tókst ekki“. Tilkynningin endurstillist sjálfkrafa eftir tvær sekúndur.

## Lykilatriði við aðgang

Geifið fallið sem sækir textann í `Copy(dom, textGet)`. Til dæmis má afrita efni úr inntaksreiti með `Copy(dom, () => input.value)` þannig að gildið sé lesið aðeins við smella. Þegar texti breytist þarf ekki að festa aftur. Þegar farið er af síðunni skal kalla losunarfallið sem skilað er.

## Dæmi um notkun

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Lýsing á parum

- `dom`: markmiðsnútur fyrir viðhengi
- `textGet()`：fall sem lesir textann sem á að afrita við hvert smell, verður að skila streng
- Afkastagildi: `unmount()`, hreinsifall sem eyðir atburðum, tímamælum og áskriftum að tungumáli
