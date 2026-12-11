# Side የጎን ዳራ ፓነል

በብርጭቆ ያለመሳሰለ የሚወጣ የጎን ዳራ ክፍል፤ የውስጥ `ui/Scroll` ምናባዊ ስክሮል፣ በማስክ የመዝጋት ሁነታ፣ የEsc ቁልፍ ምቾት እና በሞባይል የመንሸራተት እጅ ምልክት በመጠቀም የመዝጋት ሁነታ ያካትታል።

## አጠቃቀም

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'የዳራ ይዘት'
  item.onclick = close
  body.append(item)
})

side.open()
```

## መለኪያዎች

- `dom`፦ የዳራ ኖድ የሚገናኝበት ዋና ኮንቴነር
- `side`፦ የመውጣት አቅጣጫ፤ `'left'`（ተፈጥሯዊ）፣ `'right'`፣ `'top'` እና `'bottom'`
- `render(body, close)`፦ የይዘት ማቅረቢያ ካልባክ፤ የማጽዳት ፋንክሽን ሊመልስ ይችላል
- `onClose`፦ ሲዘጋ የሚነሳ ካልባክ

የሚመልሰው `{ open, close, toggle, isOpen, body, sync, unmount }` ነው።
