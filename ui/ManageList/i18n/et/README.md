# Eelistusjärgu ja tegevusmenüüga nimekiri

Kuvatakse eelistusjärgi alusel kõrgemast madalamani; sama järgu korral säilitatakse algne järjestus. Sobib praeguse konto või peamise kontaktandme esimesele reale asetamiseks. Algne nimekiri ei muudeta.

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
    init(name, ['Vali'])
  }
)
```

`render(item, { row, tools, menu, un_li })` täidetakse iga andmepunkti kohta üks kord. Põhisisu lisatakse `row`-le, avatari või lisanuppe lisatakse `tools`-le. Tööriistade ala jäetakse tühiolukorras automaatselt välja.

`menu([[pick, iconClass?], ...])` kasutab [DropMenu](https://webc.site/zh/ui/DropMenu) komponenti; pärast valimist kutsutakse `pick(trigger)`. Tagastatud `init(title, label_li)` võimaldab teksti kohapeal uuendada. Lisage täiendavad kuulajad ja alamkomponentide puhastusfunktsioonid `un_li`-le; lehel lahkudes kutsuge `unmount()`.

## Parameetrid ja eksport

`ManageList(dom, item_li, priority, render)` tagastab eemaldamisfunktsiooni.

- `dom` on kinnitamise konteiner, `item_li` on algne andmemassiiv, `priority(item)` tagastab numbrilise eelistusjärku. Andmed sorteeritakse stabiilselt kõrgemast madalamani; algset massiivi ei muudeta.
- `render(item, context)` loob iga andmepunkti jaoks sisu; `context` sisaldab `row`, `tools`, `menu` ja `un_li`. `row` on põhirea sõlm, `tools` on tööriistade ala sõlm ning `un_li` kogub kuulajaid ja alamkomponentide puhastusfunktsioonid.
- `menu(action_li)` loob tegevusmenüü; iga `action_li` element on vormis `[pick, iconClass?]`. Tagastatakse DropMenu algustamisfunktsioon `init(title, label_li)`.
