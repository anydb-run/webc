# Menyu ya shughuli za kushuka

Tumia kitufe cha pembetatu kufungua shughuli. Menyu huonekana tabaka la juu la kivinjari, na inaweza kuwekwa ndani ya dirisha linalotukana au orodha inayotambuli. Inajificha kiotomatiki unapobonyeza nje ya menyu au orodha inayotambuli.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Shughuli zaidi', ['Kubadilisha jina', 'Kutengeneza nakala'])
```

- `DropMenu` inafaa kwa shughuli zinazohusisha maandishi. Ikonu na maandishi ya kipengele kimoja huwekwa katikati pamoja. Menyu yenye vipengele vingi huamua upana wake kwa kuzingatia mstari mrefu zaidi, huku maandishi yakipangwa kushoto.
- Kila kipengele cha menyu ni `[kumbukumbu, jina la darasa la mtindo wa ikonu?]`. Unapopitisha jina la darasa, unaweza kutumia `.darasa > .Ico` kuweka ikonu.
- Paramita ya tatu ni jina la darasa la mtindo wa kitufe kinachozindua. `DropMenu` hutumia `BtnIco` kiotomatiki.
- Ita `init(jina la menyu, orodha ya maandishi ya vipengele vya menyu)` ndani ya kumbukumbu ya `$i18n` ili kubadilisha lugha. Kitufe na menyu hutumia jina lilelile la ufikiaji, na burburu haionekani unapopaza muhuri juu yake.
- Tumia vitufe vya mwelekeo wa juu na chini kufungua menyu au kusogeza mkazo, bonyeza Enter kutekeleza, na bonyeza Esc kujificha na kurudi kwenye kitufe kinachozindua.
- Ita `unmount()` kuondoa kijenzi na kigunduli cha matukio.

## Mambo muhimu ya kuunganisha

Kwanza, toa kumbukumbu ya kubonyezwa ya kila kipengele, kisha tumia `init(trigger, label_li)` kuweka majina ya vitufe na vipengele vya menyu kwa mpangilio uleule. Unapobadilisha lugha pekee, upya lebo tu. Unapofuta kipengezi, ita `unmount()`.

## Paramita na Utoaji

- Utoaji chaguo-msingi ni `DropMenu(dom, item_li, cls = 'BtnIco')`, na hurudisha `[init, unmount]`. Kila kipengele ni `[pick, iconClass?]`, na `cls` ni jina la darasa la mtindo wa kitufe kinachozindua.
- Utoaji uliojulikana ni `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, na hurudisha `[init, buttons, unmount]`. `panel_cls` huongeza jina la darasa la paneli, `fit(menu, width, height)` hurekebisha mpangilio wa tabaka linaloelea, na `nextRow(buttons, index, delta)` hudhibiti uhamishaji kwa vitufe vya mwelekeo katika gridi yenye mistari mingi.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` inapokea nodi ya kipengele cha menyu iliyoundwa tayari, na kurudisha `[init, unmount]`. Baada ya kuchagua, menyu hupunguzwa kwanza, kisha `onPick(index)` haitumiwa, huku uhamishaji asili wa kiungo ukiendelea. Menyu za viungo vya nje zinaweza kutumia [LinkMenu](https://webc.site/zh/ui/LinkMenu) moja kwa moja.

Paneli ya ikonu hutumia [DropGrid](https://webc.site/zh/ui/DropGrid), vitufe vinavyokusanywa kiotomatiki hutumia [DropBar](https://webc.site/zh/ui/DropBar), na unapohitaji kuonyesha kipengele cha sasa, tumia [DropChoice](https://webc.site/zh/ui/DropChoice).
