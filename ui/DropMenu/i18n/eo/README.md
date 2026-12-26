# Falemenuo de operacioj

Uzu la triangulan butonon por vastigi la operacion. La menuo aperas ĉe la supra tavolo de la retumilo kaj povas esti metita en ŝprucfenestron aŭ ruliĝantan liston. Ĝi aŭtomate kunfaldiĝas kiam oni alklakas ekster la menuo aŭ kiam oni ruliĝas en la listo.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Pli da operacioj', ['Renomi', 'Krei kopion'])
```

- `DropMenu` taŭgas por tekstaj operacioj. La ikono kaj teksto de unuopa elemento estas centre alĝustigitaj. Por menuo kun pluraj elementoj, la larĝo estas determinita laŭ la plej longa linio, kaj la teksto estas maldekstre alĝustigita.
- Ĉiu menuero estas `[retrokrio, ikona stila klasnomo?]`. Se oni transdonas klasnomon, oni povas uzi `.klasnomo > .Ico` por agordi la ikonon.
- La tria parametro estas la stila klasnomo de la aktiviga butono. `DropMenu` defaŭlte uzas `BtnIco`.
- En la `$i18n`-retrokrio, alvoku `init(menunomo, listo de menueraj tekstoj)` por ŝanĝi la lingvon. La butono kaj la menuo komparte havas la saman alireblecan nomon, kaj bulbo ne aperas dum supermetado.
- Premu la supran aŭ malsupran sagon por malfermi la menuon aŭ movi la fokuson; premu Enigan por plenumi; premu Esc por kunfaldi ĝin kaj reveni al la aktiviga butono.
- Alvoku `unmount()` por forigi la komponanton kaj ĝiajn aŭskultilojn.

## Ĉefaj punktoj por integriĝo

Unue provizu la alklakajn retrokriojn por ĉiu elemento, poste uzu `init(trigger, label_li)` por agordi la nomojn de la butono kaj menueroj en la sama sinsekvo. Se oni nur ŝanĝas la lingvon, sufiĉas reagordi la etikedojn. Dum malmuntado, alvoku `unmount()`.

## Parametroj kaj elportoj

- La defaŭlta elporto estas `DropMenu(dom, item_li, cls = 'BtnIco')`, kiu redonas `[init, unmount]`. Ĉiu elemento estas `[pick, iconClass?]`, kaj `cls` estas la stila klasnomo de la aktiviga butono.
- La nomita elporto estas `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, kiu redonas `[init, buttons, unmount]`. `panel_cls` aldonas klasnomon al la panelo, `fit(menu, width, height)` agordas la aranĝon de la ŝveba tavolo, kaj `nextRow(buttons, index, delta)` traktas la movadon per sagklavoj en plurlinia grato.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` akceptas jam kreitan menu-elementan nodon kaj redonas `[init, unmount]`. Post elekto, la menuo unue fermiĝas, poste `onPick(index)` estas alvokita, konservante la originan navigadon de la ligilo. Eksteraj ligilaj menuoj povas rekte uzi [LinkMenu](https://webc.site/zh/ui/LinkMenu).

La ikona panelo uzas [DropGrid](https://webc.site/zh/ui/DropGrid), la butonoj aŭtomate kunordigitaj uzas [DropBar](https://webc.site/zh/ui/DropBar), kaj por identigi la nunan elementon oni uzas [DropChoice](https://webc.site/zh/ui/DropChoice).
