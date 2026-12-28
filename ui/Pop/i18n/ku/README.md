# Pêkhateya nîşandana balonên sivik ên şûşeyî yên avjenî

Balona agahdarî dikare li jor, bin, çep an rastê hêmana çalakker were danîn. Dema ku mişk lê tê sepandin an bi klavyeyê fokus tê kirin, xuya dibe; piştî klîk kirin û mişk jê tên rakirin, veşartî dibe. Dema ku hewce be ku balon xuya bimîne an bi naverokê re têkilî dayîn, `setOpen(true)` bang bikin; piştî bikaranînê jî `setOpen(false)` bang bikin da ku sabîtkirin were rakirin.

## Xalên girêdanê

Du fonksiyonên renderkirinê hewce ne, ku bi rêzê herêma çalakker û naveroka balonê diafirînin. Her du jî dikarin fonksiyonek paqijkirinê vegerandin. Di kontrolkirina destî de, ji bo vekirinê û zêdekirina şêwaza rewşê `setOpen(true, cls)` bang bikin, bi `setOpen(false)` bigirin û bi `unmount()` her du herêman berdin.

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
- `pos`：Aliyê derketinê, `'top'`、`'bottom'`、`'left'`、`'right'` piştgirî dike, nirxa bingehîn `'top'` e. Dema `'start'` an `'end'` tê bikaranîn, balon bi awayekî xweber li gorî aliyê nivîsandina rûpelê aliyê xwe diguherîne.
- `cls`：polên zêde ku li girêdana kokê têne zêdekirin
- Nirxê vegerandî `[setOpen, unmount]` e：`setOpen(open, extra_cls)` ji bo vekirin-girtina kontrolkirî û zêdekirina polên rewşê (wek `'Done'`) tê bikaranîn, `unmount()` jî ji bo rakirin û paqijkirinê tê bikaranîn
