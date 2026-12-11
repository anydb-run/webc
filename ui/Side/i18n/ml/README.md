# Side സൈഡ് ഡ്രോർ പാനൽ

ഗ്ലാസ് മോർഫിസം സ്ലൈഡ്-ഔട്ട് സൈഡ് ഡ്രോർ കമ്പോണന്റ്; അതിൽ `ui/Scroll` വെർച്വൽ സ്ക്രോളിംഗ്, ഓവർലേ വഴി അടയ്ക്കൽ, Esc ഷോർട്ട്കട്ട്, മൊബൈൽ സ്വൈപ്പ് ജെസ്ചർ വഴി അടയ്ക്കൽ എന്നിവ ഉൾപ്പെടുന്നു.

## ഉപയോഗം

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ഡ്രോറിന്റെ ഉള്ളടക്കം'
  item.onclick = close
  body.append(item)
})

side.open()
```

## പരാമീറ്ററുകൾ

- `dom`: ഡ്രോർ നോഡ് അറ്റാച്ച് ചെയ്യുന്ന പിതൃ കണ്ടെയ്നർ
- `side`: സ്ലൈഡ്-ഔട്ട് ദിശ; തിരഞ്ഞെടുക്കാവുന്ന മൂല്യങ്ങൾ: `'left'` (ഡിഫോൾട്ട്), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: ഉള്ളടക്കം റെൻഡർ ചെയ്യുന്ന കോൾബാക്ക്; ക്ലീൻ-അപ്പ് ഫങ്ഷൻ തിരികെ നൽകാം
- `onClose`: അടയ്ക്കുമ്പോൾ ട്രിഗർ ചെയ്യുന്ന കോൾബാക്ക്

`{ open, close, toggle, isOpen, body, sync, unmount }` തിരികെ നൽകുന്നു.
