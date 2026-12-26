# Tákvalmynd sem raðast sjálfkrafa

Keyrðu `webc add DropGrid`. Hringlaga þríhyrningshnappurinn opnar táknaskjá, sem hentar í verkfærastiku og innskráningarspjald. Skjárinn ákveður fjölda raða og dálka út frá breidd ílátans, lausum plássi á skjánum og lengsta merkingunni, en síðasta röðin er miðjuð. Ef hæðin nægir ekki er hægt að fletta.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Fleiri aðgerðir', ['Afrita', 'Deila'])
```

- `DropGrid(dom, item_li, cls?)` raðar táknum út frá breidd `dom`. `cls` á við um stíl virkjunarhnappsins og er að sjálfsögðu `BtnC`.
- Hver liður er á formið `[viðmót, táknaflokkur]` og táknið er stillt með `.CopyIcon > .Ico`. `init(title, label_li)` uppfærir jafnframt skermlesinn nafn hnappsins og texta valkosta, og opnaður skjárinn er endurmældur.
- Nýta má stefnilykla til að færa sig milli raða eða til hliðar, Enter framkvæmir aðgerðina og Esc loka skjánum og skilar fókusinum aftur til hnappsins. Íhluturinn endurnýtir staðsetningar- og lokunarlogík [DropMenu](https://webc.site/zh/ui/DropMenu). Kallaðu `unmount()` áður en fjarlægt er.
- Ef þarf að sýna hluta hnappanna beint fyrir utan skal nota [DropBar](https://webc.site/zh/ui/DropBar).
