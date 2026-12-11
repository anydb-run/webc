# Side පැති ඇදුම් පැනලය

කාච ස්වරූපයේ පිටතට ඇදෙන පැති ඇදුම් සංරචකයක්; `ui/Scroll` අතථ්‍ය ස්ක්‍රෝලින්, මාස්ක් මඟින් වැසීම, Esc කෙටිමඟ සහ ජංගම උපාංගවල ස්වයිප් ඉඟි මඟින් වැසීම ඇතුළත් වේ.

## භාවිතය

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ඇදුම් අන්තර්ගතය'
  item.onclick = close
  body.append(item)
})

side.open()
```

## පරාමිති

- `dom`：ඇදුම් නෝඩය සවි කරන පියුරු පරිවරණය
- `side`：පිටතට ඇදෙන දිශාව; `'left'` (පෙරනිමිය), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`：අන්තර්ගතය රෙන්ඩර් කරන කල්බැක්; පිරිසිදු කිරීමේ ශ්‍රිතයක් ආපසු ලබාදිය හැක
- `onClose`：වැසෙන විට ක්‍රියාත්මක වන කල්බැක්

`{ open, close, toggle, isOpen, body, sync, unmount }` ආපසු ලබාදෙයි.
