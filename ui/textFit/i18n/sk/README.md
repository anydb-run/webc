# Automatické prispôsobenie veľkosti písma

Pomocou merania na plátne mimo obrazovky a dynamického plánovania lomenia riadkov sa automaticky vypočíta najvyváženejšia veľkosť písma presne priliehajúca šírke kontajnera, bez reflow DOM.

## Kľúčové body integrácie

Predvolaný export `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Vracia `[sync, stop]`. Ak je zadané `prop`, zapíše sa do určeného CSS premenného (napr. `'--hero-size'`); pri vynechaní sa priamo zapíše do `fontSize`.

Zložka sa pri pripojení (mount) okamžite vypočíta raz a opäť využíva `watchLayout` z `dom/resize.js` na súbežné monitorovanie `ResizeObserver`, `document.fonts.ready` aj `loadingdone`. Po zmene textu alebo jazyka sa volá `sync()` na obnovenie. Ak je obsah prázdny alebo šírka kontajnera je `0`, aktualizácia sa preskočí. Volanie `stop()` odpojí monitorovanie a odstráni zapísané inline štýly alebo premenné.

Čistý algoritmus vo vstupnom bode `ui/textFit/fit.js` nezávisí na DOM, dá sa importovať samostatne a opätovne použiť počas testov alebo buildu.

## Príklad použitia

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Ručné spustenie po zmene textu
sync()
// Upratovanie pri odpojení
stop()
```

## Parametre a návratové hodnoty

- `el`: textový element, do ktorého sa má prispôsobiť veľkosť písma
- `min_size = 16`: minimálna veľkosť písma (px)
- `max_size = 26`: maximálna veľkosť písma (px)
- `prop = ''`: meno cieľového CSS premenného; ak je prázdne, zapíše sa do `el.style.fontSize`
- `max_lines = 4`: povolený maximálny počet riadkov
- Návrat `[sync, stop]`: funkcia na ručný prepočet a idempotentná funkcia na upratovanie
