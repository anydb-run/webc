# Ciste taisbeanaidh còd aotrom le copachadh le aon bhriogadh

Blocan còd le dathan aotrom, cruth glainne le gràdhan beag, agus bogsaichean-òrduigh aon-loidhne, le putan-slighe `Copy` a-staigh。

## Eisimpleir cleachdaidh

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paramadairean agus luachan tilleadh

- `dom`：an nód-aoigheachd air a mhìneachadh
- `text`: An sreath chòd thùsail, a thèid ùrachadh in-situ an dèidh sin tro `setText(text)`
- `lang`：comharra cànan roghnach
- `inline`：an tèid modh òrduigh aon-loidhne dlùth a chur an gnìomh, `false` mar bhun-roghainn
- Tilleadh `[setText, unmount]`：gnìomh ùrachaidh susbaint agus gnìomh glanaidh airson a dhì-mhìneachadh
