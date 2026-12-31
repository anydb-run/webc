# Automatisk plassert ikonmeny

Kjør `webc add DropGrid`. En rund trekantknapp folder ut et ikonpanel, egnet for verktøylinjer og innloggingsvindu. Panelet velger antall rader og kolonner ut fra beholderens bredde, ledig plass i visningsvinduet og lengste etikett. Den siste raden sentreres. Ved utilstrekkelig høyde kan panelet rulleres.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Flere handlinger', ['Kopier', 'Del'])
```

- `DropGrid(dom, item_li, cls?)` plasserer ikonene ut fra bredden til `dom`. `cls` er stilen for utløsningsknappen, standard er `BtnC`.
- Hvert element er `[callback, ikonklassenavn]`, og ikonet settes via `.CopyIcon > .Ico`. `init(title, label_li)` oppdaterer samtidig skjermlesernavnet til knappen og tekstene for alternativene. Et panel som allerede er foldet ut, måles på nytt.
- Piltastene flytter deg mellom rader eller fra side til side. Enter utfører handlingen, mens Esc folder panelet sammen og returnerer fokus til knappen. Komponenten gjenbruker posiserings- og lukkelogikken fra [DropMenu](https://webc.site/zh/ui/DropMenu). Kall `unmount()` før den fjernes.
- Hvis du trenger å vise enkelte knapper direkte utenfor, bruker du [DropBar](https://webc.site/zh/ui/DropBar).
