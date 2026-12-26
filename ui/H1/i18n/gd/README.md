# Cinn-tiotal gràd-shruth stampaichte meadhanach

Airson còmhla meadhanach de mhòr-thiotal is fo-thiotal aig mullach an duilleig, a' cleachdadh `background-clip: text` is sàil a-staigh Crisp gus cruth greidhe soilleir a thoirt gu buil.

## Prìomh phuingean ceangail

An dèidh a chur ris, gairm `init(title, brief?)` gus an tiotal agus an fo-thiotal a shuidheachadh gu co-òrdanaichte. Ma thèid an dàrna paramadair a leigeil seachad, glan an fo-thiotal. Nuair a thèid cànan atharrachadh, cum an nod thùsail; nuair a thèid an duilleag a sgrios, gairm `unmount()`.

## Eisimpleir cleachdaidh

```js
const [init, unmount] = H1(host)
init('WebC', 'Leabharlann glè shìmplidh de cho-phàirtean thar-àrd-ùrlair')
```

## Paramadairean agus luachan tilleadh

- `dom`: nòd-ostair airson ceangal
- `title`: teacsa a' phrìomh-theidil
- `brief`: teacsa an fho-theidil
- Tha e a' tilleadh `[init, unmount]`, airson susbaint a ùrachadh agus a' cho-phàirt a thoirt air falbh.
