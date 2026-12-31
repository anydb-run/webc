# Pag-preload ng module

Ang `preload(loader)` ay nagbabalik ng `[load, peek]`. Ang pagloload ay nagsisimula lamang sa unang tawag sa `load()`; ang mga concurrent call sa iisang module ay nagbabahagi ng iisang Promise. Kung nabigo, ang susunod na tawag ay magloload-ulit. Ang `peek()` ay synchronous na nagbabalik ng naload nang module, o `undefined` kung hindi pa tapos.

Ang `onIntent(button, load)` ay nagpapa-preload kapag pumasok ang pointer, pinindot, o nakakuha ng keyboard focus, at nagbabalik ng function para iwasan ang mga listener. Inirerekomendang i-preload ang module lamang, hintaying i-click ng user bago humingi ng business data, at gamitin ang `lazyView` o `lazyDialog` para ipakita ang paghihintay at retry.

## Mga parameter at export

- `loadCached(loader)` ay nagbabalik ng isang load function. Ang unang tawag at mga sabay-sabay na tawag ay nagbabahagi ng iisang Promise; kapag matagumpay na, agad na ibinabalik ang naka-cache na value, at kung nabigo, maaaring subukan muli. Angkop ito para sa mga sitwasyong nangangailangan ng sabay-sabay na pag-mount ng mga na-load nang component.
- Ang `loadOnce(loader)` ay nagbabalik lamang ng loading function; angkop sa mga button at popup na hindi nangangailangan ng synchronous na pagbabasa ng resulta. Ang mga concurrent call ay nagbabahagi ng iisang Promise; kung nabigo, maaaring i-retry.
- Ang `preload(loader)`: ang `loader()` ay nagbabalik ng Promise o awaitable na resulta ng module import. Ang `load()` ay nagbabalik ng shared na loading Promise; kung nabigo ang loading, binubura ang cache para sa susunod na retry, at ang `peek()` ay nagbabalik ng natapos nang module.
- Ang `onIntent(el, load)`: nagsusundan ng mga `pointerenter`, `pointerdown`, at `focus` event sa `el` at tumatawag ng `load()`, at nagbabalik ng function para iwasan ang mga listener. Kapag tinrigger ng event, ihahon ang mga error sa loading; maa pa ring tumawag ulit ng `load()` para sa pormal na pag-load at i-handle ang mga error.
