# Spustni meni za ukrepe

Z gumbom s trikotnikom razširite ukrepe. Meni se prikaže na najvišji ravni brskalnika in ga je mogoče umestiti v pojavno okno ali podajajoči seznam. Ob kliku zunaj menija ali ob podajanju seznama se samodejno skriva.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Več ukrepov', ['Preimenuj', 'Ustvari kopijo'])
```

- `DropMenu` je primeren za besedilne ukrepe. Pri eni postavki so ikona in besedilo skupaj osredotočena. Pri več postavkah širino menija določa najdaljša vrstica, besedilo pa je poravnano levo.
- Vsaka menijska postavka je `[povratni klic, razred ikone?]`. Če je podan razred, je ikono mogoče nastaviti z `.razred > .Ico`.
- Tretji parameter je razred sloga gumba, ki sproži meni. `DropMenu` privzeto uporablja `BtnIco`.
- V povratnem klicu `$i18n` pokličite `init(naziv menija, seznam besedil postavk)`, da zamenjate jezik. Gumb in meni skupno uporabljata isto dostopnostno ime, ob postavitvi kazalnika pa se ne prikaže opisno polje.
- S tipkama za navzgor in navzdol odprite meni ali premaknite fokus, s tipko Enter izvedite ukrep, s tipko Esc pa meni skrijte in se vrnite na gumb, ki ga je sprožil.
- Z `unmount()` odstranite komponento in poslušalce dogodkov.

## Ključne točke vključitve

Najprej določite povratni klic ob kliku za vsako postavko, nato pa z `init(sprožilec, label_li)` v istem vrstnem redu nastavite nazive gumbov in postavk. Pri zamenjavi jezika je dovolj ponovno nastaviti oznake. Ob odstranjevanju pokličite `unmount()`.

## Parametri in izvozi

- Privzeto se izvozi `DropMenu(dom, item_li, cls = 'BtnIco')`, ki vrne `[init, unmount]`. Vsaka postavka je `[pick, iconClass?]`, `cls` pa je razred sloga gumba, ki sproži meni.
- Imenovano se izvozi `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, ki vrne `[init, buttons, unmount]`. `panel_cls` doda razred plošče, `fit(menu, width, height)` prilagodi postavitev plavajočega sloja, `nextRow(buttons, index, delta)` pa obdeluje premikanje s tipkami smeri v večvrstični mreži.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` sprejme že ustvarjen vozlišče menijskega elementa in vrne `[init, unmount]`. Po izbiri se meni najprej skriva, nato pa se pokliče `onPick(index)`, pri čemer se ohrani izvorno preklopljanje povezave. Zunanje menijske povezave se lahko neposredno uporabljajo s [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Za ikonsko ploščo uporabite [DropGrid](https://webc.site/zh/ui/DropGrid), za samodejno zbiranje gumbov [DropBar](https://webc.site/zh/ui/DropBar), za označevanje trenutne postavke pa [DropChoice](https://webc.site/zh/ui/DropChoice).
