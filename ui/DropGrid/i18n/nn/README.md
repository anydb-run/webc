# Ikonmeny med automatisk oppstilling

Kjør `webc add DropGrid`. Den runde trekantknappen opnar ikonpanelet, som eignar seg til verktøylinjer og innloggingspop-upar. Panelet vel talet på rekkjer og kolonnar ut frå breidda på behaldaren, den ledige plassen i visningsvindauget og den lengste etiketten. Den siste rekkja blir sentrert. Dersom det ikkje er nok høgd, kan panelet rullast.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Flire handlingar', ['Kopier', 'Del'])
```

- `DropGrid(dom, item_li, cls?)` stiller opp ikonane ut frå breidda til `dom`. `cls` er stilen til utløysarknappen, standardverdien er `BtnC`.
- Kvar post er av forma `[tilbakekall, ikonklassenamn]`, og ikonet blir sett med `.CopyIcon > .Ico`. `init(title, label_li)` oppdaterer samstundes skjermlesarnamnet til knappen og tekstane i vala. Eit panel som alt er opna, blir målt på nytt.
- Piltastane flyttar posisjonen mellom rekkjer eller frå side til side, Enter utfører handlinga, og Esc fell saman panelet og sender fokuset tilbake til knappen. Komponenten gjenbrukar posiserings- og lukkingslogikken frå [DropMenu](https://webc.site/zh/ui/DropMenu). Kall `unmount()` før komponenten blir fjerna.
- Dersom du vil vise nokre knappar direkte utanfrå, kan du bruke [DropBar](https://webc.site/zh/ui/DropBar).
