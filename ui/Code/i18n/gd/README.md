# Ciste taisbeanaidh còd aotrom le copachadh le aon bhriogadh

Blocan còd le dathan aotrom, cruth glainne le gràdhan beag, agus bogsaichean-òrduigh aon-loidhne, le putan-slighe `Copy` a-staigh。

## Prìomh phuingean ceangail

Ma chithear dìreach aon phìos teacsa, cleachd `Code(dom, text)`. Faodar an comharrachadh cànanach agus am modal a-staigh a leigeil seachad. Nuair a dh'atharraicheas an t-òrdugh, gairm `setText(next)` gu dìreach; leughaidh am putan copachaidh an susbaint ùraichte. Nuair a thèid bloc-còd a thoirt air falbh, gairm `unmount()` gus an eadar-obrachadh copachaidh a ghlanadh cuideachd.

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
- Ma tha nòd-còd ann mar-thà, cleachd an às-mhalairt ainmichte `codeCopy(root, code)` gus putan copachaidh a chur ris a' chonaltraidh. Ma ghairmeas tu an gnìomh glanaidh a thillear, faodar am putan a thoirt air falbh agus an tùs-chòd a chumail.
