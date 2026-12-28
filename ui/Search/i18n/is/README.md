# Almennt leitaríhlutur fyrir skipanaborðið

Hringlögur leitartakki úr frósíngleri samhjálpandi sprettiglugga síaþum, sem styður flýtileiðirnar `/` og `Cmd+K`, sjálfvirka uppfærslu leitargagnagrunns án endurhlaðningar við tungumálaskiptingu, val með örvum á lyklaborði og sjálfstillandi hönnun fyrir hugbúnaðarlyklaborð á farsímum.

## Aðgengisatriði

Opnaðu spjaldið til að geta sláð inn. Íhluturinn hleður bæði leitarlistamóðul og gögn samtímis; á meðan stendur birtist `Load` og ef hleðslan mistekst má reyna aftur. Þegar valið er úr úrslitunum fær `onPick(item)` heila færslu og forritið ákveður hvernig farið er áfram. Ef aðeins þarf að opna spjaldið einu sinni, kallið við `searchOpen` og viðhaldið lokaðarfallinu sem það skilar.

## Notkunardæmi

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ef gögnin koma frá orðabók íhlutarins má frumstilla beint í afturkalli orðabókarinnar. Þegar tungumálið breytist skaltu kalla `init` aftur; opnað spjald uppfærir úrslitin með nýju listanum en varðveitir leitarorðið.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Þegar lokað er á síðunni kallið fyrst `un_i18n()` til að aflýta ytri áskriftum og síðan `unmount()` til að loka spjaldinu og losa flýtileiðirnar.

## Stikar og útflutningur

- Kallið `Search(dom, pop_dom, onPick?)` til að festa leitarhnapp og flýtileiðir; skilar `[init, unmount]`. Notið `init(sourceGet)` til að stilla eða skipta um hleðslufall.
- Nafngreint útflutning: `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)` — opnar leitarspjaldið beint og skilar lokaðarfalli
- `sourceGet(lang, signal)` tekur við tungumálakóða og valfrjálsri aflýsingarmerki og skilar fylki af færslum eða Promise sem leysist út í slíkt fylki. Hver færsla er `[name, brief, href?]` — nafn, stutt lýsing og valfrjáls hlekkur. Ef engin úrslit eru skilar hún `[]`. Þegar skipt er um tungumál, gögnagjafa eða spjaldið er lokað er gamalli merkillanum aflýst og seinkuð úrslit yfirskrifa ekki nýju listann.
- `onPick(item)` tekur við valinni heilu færslunni og þarf ekki að skila neinu. Íhluturinn lokar spjaldinu strax eftir kallið.
