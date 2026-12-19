# Ikonmeny med automatisk layout

Kör `webc add DropGrid`. En rund triangelknapp expanderar en ikonpanel, lämplig för verktygsfält och inloggningspopupar. Panelen väljer antal rader och kolumner baserat på behållarens bredd, ledigt utrymme i vyn och den längsta etiketten, och den sista raden centreras. Om höjden är otillräcklig kan panelen skrollas.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Fler åtgärder', ['Kopiera', 'Dela'])
```

- `DropGrid(dom, item_li, cls?)` använder `dom`-elementets bredd för att layouta ikonerna. `cls` är stilen för utlösarknappen, standardvärdet är `BtnC`.
- Varje element är `[callback, ikonklassnamn]`, ikonen ställs in via `.CopyIcon > .Ico`. `init(title, label_li)` uppdaterar synkront både knappens skärmläsningsnamn och alternativtexten, en redan expanderad panel mäter om sig.
- Piltangenterna flyttar markören mellan rader eller från sida till sida, Enter kör åtgärden, Esc döljer menyn och återställer fokus till knappen. Komponenten återanvänder positionerings- och stängningslogiken från [DropMenu](https://webc.site/zh/ui/DropMenu). Anropa `unmount()` innan komponenten tas bort.
- Om du behöver visa ett antal knappar direkt utanför menyn, använd [DropBar](https://webc.site/zh/ui/DropBar).
