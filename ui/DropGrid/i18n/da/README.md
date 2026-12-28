# Automatisk opstillede ikonmenuer

Kør `webc add DropGrid`. Den runde trekantede knap folder ikonpanelet ud, hvilket passer godt til værktøjslinjer og login-popupvinduer. Panelet vælger antallet af rækker og kolonner ud fra beholderens bredde, den ledige plads i visningsvinduet og den længste etiket; den sidste række centreres. Hvis højden er utilstrækkelig, kan panelet rulles.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Flere handlinger', ['Kopier', 'Del'])
```

- `DropGrid(dom, item_li, cls?)` opstiller ikonerne ud fra bredden på `dom`. `cls` er stilen på udløsningsknappen og er som standard `BtnC`.
- Hvert element er `[callback, ikonklassenavn]`, og ikonet sættes via `.CopyIcon > .Ico`. `init(title, label_li)` opdaterer synkront både knappens skærmoplæsningsnavn og valgets tekst; et allerede foldet ud panel måles på ny.
- Piltasterne flytter mellem rækker eller fra side til side, Enter udfører handlingen, og Esc folder panelet sammen og giver fokus tilbage til knappen. Komponenten genbruger positionerings- og lukkelogikken fra [DropMenu](https://webc.site/zh/ui/DropMenu). Kald `unmount()` før fjernelse.
- Hvis du vil vise nogle knapper direkte udenfor, skal du bruge [DropBar](https://webc.site/zh/ui/DropBar).
