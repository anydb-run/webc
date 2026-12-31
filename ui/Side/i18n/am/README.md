# Side የጎን ዳራ ፓነል

በብርጭቆ ያለመሳሰለ የሚወጣ የጎን ዳራ ክፍል፤ የውስጥ `ui/Scroll` ምናባዊ ስክሮል፣ በማስክ የመዝጋት ሁነታ፣ የEsc ቁልፍ ምቾት እና በሞባይል የመንሸራተት እጅ ምልክት በመጠቀም የመዝጋት ሁነታ ያካትታል።

## የመገባት ዋና ነጥቦች

አስተናጋጁን እና `render(body, close)`ን በማስገባት ዳራ ይፍጠሩ፣ `open()`ን በመጠራት ይሳዩ። `close()` ዳራውን ይደበቃል፣ ይዘቱን ግን ይጠብቃል፤ አማራጭ `onClose()`ም በዚያው ጊዜ ይከናወናል። ለቋሚ ማስወገድ `unmount()`ን ይጠሩ፤ የዳራ ይዘትን ለማሳየት የተጻቀረው ግዛት የጣው የማጽዳት ሎጂክም በአንድነት ይከናወናል።

## አጠቃቀም

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'የዳራ ይዘት'
  item.onclick = close
  body.append(item)
})

side.open()
```

## መለኪያዎች

- `dom`፦ የዳራ ኖድ የሚገናኝበት ዋና ኮንቴነር
- `render(body, close)`፦ የይዘት ማቅረቢያ ካልባክ፤ የማጽዳት ፋንክሽን ሊመልስ ይችላል
- `side`፦ የመውጣት አቅጣጫ፤ `'left'`（ተፈጥሯዊ）፣ `'right'`፣ `'top'` እና `'bottom'`
- `onClose`፦ ሲዘጋ የሚነሳ ካልባክ

የሚመልሰው `{ open, close, toggle, isOpen, body, sync, unmount }` ነው።
