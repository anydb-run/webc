# Pêkhateya nîşandana balonên sivik ên şûşeyî yên avjenî

Li dora hêmana çalakker balonên nîşandana avjenî yên çar alî (jor, jêr, çep û rast) ve girêdide; dema ku pê re tê gerandin, tê fokuskirin an bi awayekî kontrolkirî tê çalakirin, bi nermî xuya dibe.

## Mînaka bikaranînê

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametre û nirxên vegerandî

- `dom`：girêdana mêvandar a ku pêkhate lê tê veqetandin
- `triggerRender(trig)`：naveroka herêma çalakker veqetîne û dikare fonksiyona paqijkirinê vegerîne
- `popRender(tip)`：naveroka balona nîşandanê veqetîne û dikare fonksiyona paqijkirinê vegerîne
- `pos`：aliyê derketina balonê; `'top'`、`'bottom'`、`'left'`、`'right'` piştgirî dike, bi standardê `'top'` e
- `cls`：polên zêde ku li girêdana kokê têne zêdekirin
- Nirxê vegerandî `[setOpen, unmount]` e：`setOpen(open, extra_cls)` ji bo vekirin-girtina kontrolkirî û zêdekirina polên rewşê (wek `'Done'`) tê bikaranîn, `unmount()` jî ji bo rakirin û paqijkirinê tê bikaranîn
