# Pagtukoy sa estado ng keyboard input at pag-trigger para sa accessibility

Nagbibigay ng pagtukoy sa mga editable na input element at pag-bind ng Enter / Space para sa keyboard activation, upang magamit sa mga custom na button at global na shortcut key.

## Mga Pangunahing Punto sa Pag-integrate

Kapag ini-integrate ang keyboard activation para sa custom control, gamitin ang `onKeyTap(el, fn)` para i-bind ang Enter at spacebar, at kapag ina-unmount, i-execute ang ibinalik na unbind function. Ang native button ay mayroon nang keyboard activation behavior. Para sa mga page shortcut, maaari munang gamitin ang `isEditable(event.target)` para i-exclude ang text input.

## Halimbawa ng paggamit

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Mga inilabas na interface

- `isEditable(el)`：Tinitingnan kung ang node ay `INPUT`, `TEXTAREA`, `SELECT`, o editable na rehiyon
- `onKeyTap(el, fn)`：Nagba-bind ng `Enter` at `Space` key trigger sa mga non-native na button node, at nagbabalik ng unbind function

## Mga Listahan, Grid, at Tab

- `verticalStep(event)` ay nagbabalik ng `-1` kapag pindot ang pataas na arrow key, at `1` kapag pindot ang pababang arrow key.
- `horizontalStep(event, root?)` ay humahawak sa kaliwa at kanang arrow key batay sa direksyon ng pagbabasa. Sa default, ginagamit nito ang direksyon ng dokumento; kapag ipinasa ang isang container, tinutukoy nito ang direksyon batay sa aktwal na layout direction ng container.
- Pinipigilan lamang ng dalawang function ang default behavior ng kaukulang arrow key. Ang iba pang mga key, mga key habang nasa input method composition, at mga event na naproseso na ay nagbabalik ng `0`.
- `cycleIndex(index, delta, size)` ay nagli-loop sa magkabilang dulo ng listahan gamit ang step na `1` o `-1`. Kapag walang napiling item, nagsisimula ito sa unang item o huling item; para sa walang laman na listahan, nagbabalik ito ng `-1`.
