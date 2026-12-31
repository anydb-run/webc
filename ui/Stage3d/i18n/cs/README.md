# Třírozměrné plátno a statický záložní obrázek

Výchozí režim spouští WebGPU přímo, bez vykreslení zástupné grafiky ani bez čekání na časový limit. Prvek `<img class="StageFallback">` se přes JS dynamicky připojí pouze při omezených dynamických efektech, nedostupnosti WebGPU, selhání inicializace nebo vykreslení či ztrátě zařízení; po obnovení prvního snímku se automaticky odstraní.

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

- `fallback_url`: statická adresa záložního SVG zavedená přes JS `import`. CSS již nepoužívá `::before` ani `--stage-image`.

- `poseMake()`: Vytvoří animační stav této instance.
- `render(device, canvas, pose)`: Asynchronně vrací `[draw, stop, drop]`. Pokud se snímek nepodaří odeslat, `draw(force, rect)` vrátí `false`; `drop()` uvolní dočasné renderovací přílohy v nečinném období.
- `animate(host, pose, frame, hide, connect)`: Naváže ovládací cyklus a vstupy a vrátí čistící funkci. Když `frame(force, rect, idle)` vrátí hodnotu pravdivostně false, aktuální snímek vrací `SKIP`, nečinný snímek vrací `STOP`; `hide?.()` slouží k synchronnímu resetu při opuštění zorného pole, skrytí stránky nebo při redukci dynamických efektů.
- `companion`: Volitelný doprovodný canvas (např. [3D logotyp](../../../Word3d/i18n/zh/README.md)), přijímá `(device, host, pose)` a vrací `[sync, release, reset, connect, rest]` (poslední dva lze vynechat). Selhání doprovodného canvasu neovlivní pokračování hlavní animace.
- Při prvním připojení je-li aktivní redukce dynamických efektů, komponenta zařízení nepožádá; inicializace proběhne až po obnovení dynamických efektů. Při nedostupnosti zařízení, selhání inicializace, chybě vykreslování nebo ztrátě zařízení se zachová statická grafika bez automatického opakovaného pokusu.
- Vrací idempotenní funkci odmontování `unmount()`; odmontování během asynchronní inicializace cyklus znovu spustit nenechá.

## Načítání scény na vyžádání

V zobrazení domovské stránky importujte `lazyStage` ze souboru `Stage3d/lazy.js`. Importy vykreslovače, mřížky a shaderů umístěte do modulu scény; výchozí export má být funkce připojení, která přijímá kontejner a vrací funkci odpojení. Zobrazení předem načte styly statického rozvržení.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Když prohlížeč neposkytuje WebGPU nebo uživatel zapne omezení dynamických efektů, zobrazí se pouze záložní obrázek. Po obnovení dynamických efektů se začne scéna načítat. Při selhání importu zůstane záložní obrázek; import dokončený až po odpojení animaci nespustí.
