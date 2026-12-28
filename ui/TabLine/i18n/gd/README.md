# Bàr-leubail le fo-sgrìobhainn ghoirid

Ruith `webc add TabLine`. Tha e freagarrach airson eadar grunn sheallaidhean a dhol san aon raon, mar eisimpleir "Leughadh o chionn ghoirid" agus "Mo Fheàrr-leatha". Thèid an leubail làithreach a chomharrachadh le teacsa dorcha agus fo-sgrìobhainn ghoirid. Ma tha feum agad air pannal susbaint no air an roghainn a shàbhaladh, cleachd [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Clàraichean-leughaidh', ['Leughadh o chionn ghoirid', 'Mo Fheàrr-leatha'])
```

- `TabLine(dom, value_li, active_val, onChange)` a' ceangal nan leubail ann an òrdugh; faodar àireamhan no sreathan a chleachdadh mar luachan. Nì an duilleag an susbaint thùsail fhèin a reandaradh.
- `init(title, label_li)` a' socrachadh ainm inbheachd an bàr-leubail agus teacsa gach eileamaid aig an aon àm. Nuair a thèid cànan atharrachadh, cuir an gnìomh a-rithist gus an roghainn agus an fòcas a chumail.
- Briog no cleachd iuchraichean stiùiridh clì is deas airson an leubail atharrachadh; gluais gu toiseach no deireadh le `Home` agus `End`. Nuair a dh'atharraicheas an luach taghte, gairmear `onChange(value, keyboard)`; chan eil feum air luach a thilleadh. Tha `keyboard` a' ciallachadh gun deach atharrachadh le iuchraichean stiùiridh no le hiuchraichean toiseach/deireadh, agus tha e freagarrach airson fòcas fhaighinn air ais an dèidh an fhoirm ath-thogail.
- Bidh `setVal('saved')` a' tionndadh gu gnìomhach, agus chan eil `setVal('saved', false)` ach a' co-òrdanachadh an staid taghte. Nuair a dh'fhàgas tu an duilleag, gairmear `unmount()`.

Bidh [Auth](https://webc.site/zh/ui/Auth) a' cothlamadh a' cho-phàirt seo agus [DropChoice](https://webc.site/zh/ui/DropChoice). Bidh facal-faire a' fòn-làimhe agus logadh a-steach le teachdaireachd teacsa a' roinn aon leubail, agus bidh an clàr tuiteam a' comharrachadh na dòigh làithreach.
