# Liosta le tosaíocht agus méini oibríochta

Taispeáintítear ó thosaíocht ard go íseal, agus coimeádta an t-ord bunaidh do thosaíochtaí comhionanna. Oiriúnach le cuntas an úsáideora reatha nó an príomhtheagmháil a chur sa chéad rón. Ní athrófar an liosta bhunaidh.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Roghnaigh'])
  }
)
```

`render(item, { row, tools, menu, un_li })` Ríuntar uair amháin in aghaidh gach eilimint sonraí. Cuingítear an chorp phríomha ar `row`, agus íomhá phróifíl nó cnaipeanna breise ar `tools`. Nuair atá an limistéar uirlisí folamh, caitear leis go huathoibríoch.

`menu([[pick, iconClass?], ...])` Úsáidtear [DropMenu](https://webc.site/zh/ui/DropMenu), agus glaochta `pick(trigger)` i ndiaidh an roghnú. Is féidir leis an `init(title, label_li)` a fhillítear an téacs a nuashonrú in áit. Cuir cluasaithe breise agus feidhmeanna glantacháin chomhpháirteacha leana le `un_li`, agus glaoch ar `unmount()` nuair a shiostar an leathanach.

## Paraiméid agus Easportálacha

Filleann `ManageList(dom, item_li, priority, render)` feidhm dhíghabhála.

- Is é `dom` an chomhraí ghabhála, is é `item_li` an t-aisean sonraí bunaidh, filleann `priority(item)` tosaíocht uimhriúil, agus déantar ordú seasta ó ard go íseal, gan an t-aisean bunaidh a athrú.
- Cruthaíonn `render(item, context)` ábhar in aghaidh gach eilimint sonraí. Áiríonn `context` `row`, `tools`, `menu` agus `un_li`. Is é `row` an nód róna phríomha, is é `tools` nód an limistéir uirlisí, agus bailíonn `un_li` cluasaithe agus feidhmeanna glantacháin chomhpháirteacha leana.
- Cruthaíonn `menu(action_li)` mhéini oibríochta, is é gach eilimint in `action_li` `[pick, iconClass?]`, agus filleann sé feidhm thosaithe DropMenu, `init(title, label_li)`.
