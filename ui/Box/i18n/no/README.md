# Modalt popupvindu (støtter overlay, lukkeknapp og lukking med Esc)

Et gjennomsiktig modalt lag for sentrering, med støtte for tilpasset kortinnhold og lukkecallback.

## Brukseksempel

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Meldingsinnhold')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivelse

- `render(card, boxClose)`: Monterer popupinnholdet og kan returnere en oppryddingsfunksjon
- `dom`: Målcontaineren for montering, standard er `$root()`
- `cls`: Ekstra klasser som legges til rotknuten `.Box` (f.eks. `Wide` for et bredt popupvindu)
- `onClose`: Callback som utløses etter at popupvinduet lukkes
- `closable`: Angir om overlay, knappen øverst til høyre og lukking med `Esc` er tillatt, standard `true`
