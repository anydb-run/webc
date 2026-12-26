# Kapçha Nebulare e Fluturimit

Shikoni legjendën e animuar portokalli në kartën me sfond të bardhë, tërhiqni avionin luftar në pjesën e poshtme për ta vizatuar fletëzën me të njëjtën ngjiturje, dhe mbajtni shtypur për të qëlluar. Nëse godisni të njëjtën fletëzë për 300 milisekonda, humbet një segment. Kur të lësh, të zhvendosni ose të ndryshoni objektivin, pjesa e pa-përfunduar e shiritit do të rikthehet. Te zbritja e dytë, fletëzë zgjedh rastësisht njërin nga katër fletëzët e tjerë për të këmbuar vendet. Vizato përsëri motivin origjinal duke ndjekur kufirin e ndriçuar; pas plotësimit të katër segmenteve, fletëzë shpërthet. Çdo raund zgjat 25 sekonda. Shiriti i numërimit invers kalon nga gjelbëra në verdhë, dhe në 5 sekondat e fundit bëhet i kuqë dhe trullos lehtë. Pas goditjes së një objekti të gabuar, dështimit të verifikimit ose skadimit, karta me sfond të bardhë tregon "Verifikim i dështuar". Detyra rigjenerohet vetëm kur të shtypni "Kliko këtu për një raund të ri".

- Në ekranet me prekje, mund të vizatoni dhe të qëllojë me dy gura njëherësh. Në kompjuter, tërhiqni avionin luftar me miun dhe mbajtni shtypur F ose butonin e qëllimit për të zënë.
- Nëse marrja e detyrës, dekodimi i legjendës ose pritja e dërgesës tejkalon 8 sekonda, veprimi aktual ndërpritet; detyra rigjenerohet vetëm kur të shtypni Riprovo. Veprimet e dërguara nuk dërgohen përsëri automatikisht.
- Kur dritarja humbet fokusin, marrja e mostrave dhe vizatimi ndalen. Kur dritarja aktivizohet, tregohet butoni i fillimit, dhe pas rifokusimit veprimi vazhdon automatikisht. Numërimi invers vazhdon; nëse koha ka skaduar, kur të ktheheni në faqe ende gjendet në faqen e riprovimit.
- Shigjeta portokalli tregon legjendën dydimensionale SVG. Motivi me grimcat tre-përkat brenda fletëzës fillon nga një kënd i rastësishëm dhe rrotullohet rreth boshtit vertikal një rrotullim të plotë, duke u paraqitur në cikël. Loja përpunohet përmes [Captcha3d](../Captcha3d); kur ndryshohet gjuha, detyra aktuale, pozicioni i vizatimit dhe progresi ruhen.

## Integrimi

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` kthen `[id, hint, field]`. Numri i pyetjes është 16 baje, shëmbëllimi është SVG Blob, të dhënat e lojës janë Uint8Array.
- `submit(id, commands, trace, signal)` kthen `[PASS]` ose `[RETRY]`. Përgjigja e dështimit nuk përfshin detyrë të re. Anomalia e rrjetit ngrihet direkt.
- `commands` ka një baje çdo 50 milisekonda. Gjurmja është `[lloji i hyrjes, kohëzgjatja në ms, pikat e mostrave]`; çdo pikë përmban milisekondat që nga dërgimi, koordinatat horizontale dhe vertikale relativisht kanavacën dhe shenjën e ndërprerjes. Tregohen vetëm treguesit e faqes gjatë kohëzgjatjes së kësaj pyetjeje, me maksimum 63 pika. Në mungesë të ngjarjeve të lëvizjes, shtesja e pikave është bosh.
- Thirrja e `unmount()` pastron dëgjuesit, animacionet, adresën e shëmbëllimit dhe kërkesat e papërfunduara. Mbyllja e dritares kthen false; përpunimi me sukses kthen true.

Demonstrimi lokal thërrret Wasm në Worker, i përshtatshëm për provimin e ndërveprimit. Për verifikim në server përdorni [Captcha.api](../Captcha.api).
