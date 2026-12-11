# Pagtukoy sa estado ng keyboard input at pag-trigger para sa accessibility

Nagbibigay ng pagtukoy sa mga editable na input element at pag-bind ng Enter / Space para sa keyboard activation, upang magamit sa mga custom na button at global na shortcut key.

## Halimbawa ng paggamit

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Mga inilabas na interface

- `isEditable(el)`：Tinitingnan kung ang node ay `INPUT`, `TEXTAREA`, `SELECT`, o editable na rehiyon
- `onKeyTap(el, fn)`：Nagba-bind ng `Enter` at `Space` key trigger sa mga non-native na button node, at nagbabalik ng unbind function
