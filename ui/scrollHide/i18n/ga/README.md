# Scrollú síos chun iad a cheilt, scrollú suas chun iad a thaispeáint

Éist le treo an choimeádáin scrollaithe; le tairseach chosc sáraithe, spreag an staid fhálaithe nó taispeána don bharra naisc nó don bharra uirlisí snámhach.

## Sampla úsáide

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Paraiméadair agus luachanna ar ais

- `scroll_view`: an t-eilimint choimeádáin ina ndéantar éisteacht le scrollú
- `onChange(hide)`: fón cúlaithe athrú staid; aistrítear `true` chun ceilt ar scrollú síos, aistrítear `false` chun taispeáint ar scrollú suas
- `offset = 48`: tairseach sábháilteachta uachtair; taispeántar iad i gcónaí mura mbeidh an fad scrollaithe níos mó ná an luach seo
- `delta = 6`: tairseach chéime chosc sáraithe; scagann sé crith bheag chun solás is dorcha minic a sheachaint
- Fonn glantacháin `unmount()` ar ais, le haghaidh an t-éisteacht scrollaithe a dhícheangal
