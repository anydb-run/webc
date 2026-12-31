# Trojrozmerné plátno a statická záložná grafika

V predvolenom stave sa WebGPU spustí priamo – bez vykresľovania zástupného obrázka a bez časového limitu čakania. Prvok `<img class="StageFallback">` sa prostredníctvom JS dynamicky pripojí len v prípade zmiernených dynamických efektov, nedostupnosti WebGPU, zlyhania inicializácie alebo vykresľovania a straty zariadenia; po obnovení prvého snímku sa automaticky odstráni.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: statická adresa záložného SVG, importovaná prostredníctvom JS `import`. CSS už nepoužíva `::before` ani `--stage-image`.

- `poseMake()`: vytvorí stav animácie pre danú inštanciu.
- `render(device, canvas, pose)`: asynchrónne vráti `[draw, stop, drop]`. Ak sa snímok nedá odoslať, `draw(force, rect)` vráti `false`; `drop()` uvoľní dočasné renderovacie pripojenia v období pokoja.
- `animate(host, pose, frame, hide, connect)`: viaže ovládaci cyklus a vstupy a vráti čistiacu funkciu. Ak `frame(force, rect, idle)` vráti falošnú hodnotu, daný snímok vráti `SKIP`; snímok v pokoji vráti `STOP`; `hide?.()` slúži na synchronné resetovanie pri opustení zorného poľa, skrytí stránky alebo tlmení dynamických efektov.
- `companion`: voliteľné sprievadne plátno (napr. [3D logotyp](../../../Word3d/i18n/zh/README.md)), ktoré prijíma `(device, host, pose)` a vráti `[sync, release, reset, connect, rest]` (posledné dva sa dajú vynechať). Zlyhanie sprievadného plátna neovplyvní pokračovanie hlavného plátna.
- Ak je pri prvom zapojení zapnuté tlmenie dynamických efektov, komponent nežiadne o zariadenie; inicializácia sa spustí až po obnovení dynamických efektov. Pri nedostupnosti zariadenia, zlyhaní inicializácie, výjimke pri vykresľovaní alebo strate zariadenia sa ponechá statická grafika bez automatického opakovania.
- Vráti idempotentnú odpojiaciu funkciu `unmount()`; odpojenie počas asynchrónnej inicializácie už cyklus nespustí.

## Načítanie scény podľa potreby

V zobrazení domovskej stránky importujte `lazyStage` zo `Stage3d/lazy.js`. Importy vykresľovača, siete a shaderov vložte do modulu scény; predvolene exportujte montážnu funkciu, ktorá prijíma kontajner a vracia funkciu na odmontovanie. Zobrazenie vopred zavedie štýly statického rozloženia.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Ak prehliadač neposkytuje WebGPU alebo používateľ zapne zmiernenie dynamických efektov, zobrazí sa iba záložný obrázok. Po obnovení dynamických efektov sa začne načítavať scéna. Ak import zlyhá, záložný obrázok zostane; import dokončený po odmontovaní nespustí animáciu.
