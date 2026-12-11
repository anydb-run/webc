# Modal popup (a’ toirt taic do mhasg, putan dùnaidh agus dùnadh le Esc)

Clàr modhail le glais bhoig ann an meadhan, a' toirt taic do ghnàthachadh susbaint chnùise, briogadh air a' chòmhdach agus dùnadh le clàr-ghoirid `Esc`.

## Mar eisimpleir

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'susbaint na rabhaidh')
  $add(card, title)
  return () => {}
})
```

## Mìneachadh nam paramadairean

- `render(card, boxClose)`：a’ ceangal susbaint na h-uinneige pop-up agus a’ tilleadh cearcall glanaidh
- `dom`：an t-ùghdarras ceangail, a’ cleachdadh `$root()` mar roghainn àbhaisteach
- `cls`：ainm-seòrsa a bharrachd a chuirear ris a’ phuing-ìre `.Box` (mar eisimpleir, `Wide` airson taisgeal farsaing)
- an t-ghairm-fhillte fiosrachaidh às dèidh an t-suidheachadh pop-up a dhùnadh
- `closable`: A bheil dùnadh le còmhdach, le putan-dùnaidh no le `Esc` air a cheadachadh; fo dheighilt `true`
