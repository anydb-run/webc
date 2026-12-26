# Þrívítt merki á forsíðu vefsins

Sekur plana umlínuskera, skáraþversnið, keramískt lagð fljótandi litaþróun, þrívíddarþráðalokk, aðalflötuleitt litaþróun, ásamt skáraflugvísun, skotfjörðarmisloku og endurspilun við smátt í þrívíddarmerkjum. Með [Stage3d](../../../Stage3d/i18n/zh/README.md) er skipt um milli stillimynds og teiknborðs, WebGPU-hlæðsla er hreld með [wgpu](../../../wgpu/i18n/zh/README.md), og innbyggt SVG birtist þegar tækið er ónotanlegt eða mindað hreyfingarkerfi er virkjað.

Geymslan verður að skilgreina bæði `Stage3d` og `Logo3d` samtímis, teiknflötunni sem fyrsta undireiti, og breidd geymslunnar tilgreind með stílum. Varamyndin (SVG) er skiluð inn í [Stage3d](../../../Stage3d/i18n/zh/README.md) með JS `import` og sett fram aðeins við minnkaða hreyfingu, ef WebGPU er ótil reiðar eða villa kemur fram.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Valkosegt: samtímis knúningur þrívíts leturmerkis
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` er innihald með teiknborði, `companion` er valkosegur fylgifarihlutur (t.d. [þrívítt leturmerki](../../../Word3d/i18n/zh/README.md)).
- Þegar orðmerkið er skilað samtímis, byrja aðaltitill og stuttlýsing að ritast samtímis, og hola grunnlínan teygir sér með skriffinu. Undirlagið fær skáhírnir á upphafsstað, síðan lyftast styttra miðlagspjald og hærra holt efri lagskelett án skáhirna, og vökur er lögður fram með ósamstilltum tíma áður en hann lendir aftur á undirlaginu. Smelltu á myndamerkið til að endurspila. Heildartími textans stilltur í `TITLE_DRAW` í [hreyfingartímalíni](../../js/timing.js), án þess að breyta innflugshraða myndamerkisins.
- Frígur íðkendandi afskráningarvinnu `unmount()`, sem stöðvar hringrás, losar vísa og frelsar GPU-auðlind við köllun.
