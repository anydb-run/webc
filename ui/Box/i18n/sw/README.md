# Dirisha la pop-up la modal (linasaidia maski, kitufe cha kufunga na kufunga kwa Esc)

Tabaka la modal la kioo chenye kung'aa linalowekwa katikati, linasaidia maudhui ya kadi yaliyobinafsishwa na kuita kufunga.

## Mfano wa matumizi

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Maudhui ya taarifa')
  $add(card, title)
  return () => {}
})
```

## Maelezo ya vigezo

- `render(card, boxClose)`：huunganisha maudhui ya dirisha la pop-up na inaweza kurejesha funikio la usafishaji
- `dom`：kifuatidio cha lengo cha kuunganisha, kwa chaguo-msingi hutumia `$root()`
- `cls`：majina ya ziada ya darasa yanayounganishwa kwenye nodi ya mizizi `.Box`（kama `Wide` kwa dirisha pana）
- `onClose`：kuita ya taarifa baada ya dirisha la pop-up kufungwa
- `closable`：ikiwa inaruhusu kufungwa kwa maski, kitufe cha pembeni ya juu kulia na `Esc`, kwa chaguo-msingi `true`
