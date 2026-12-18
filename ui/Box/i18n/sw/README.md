# Dirisha la pop-up la modal (linasaidia maski, kitufe cha kufunga na kufunga kwa Esc)

Paneli ya modali ya kioo kilichofifia iliyo katikati, inayounga mkono maudhui ya kadi yaliyobinafsishwa, kubofya kwenye kioo cha kufunika na kufunga kwa bado ya `Esc`.

## Mfano wa matumizi

```js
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
- `closable`: Ikiwa inaruhusu kufunga kwa kubofya kioo cha kufunika, kitufe cha kufunga na `Esc`; chaguo-msingi ni `true`
