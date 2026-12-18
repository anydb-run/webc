# Montimi asinkron i moduleve dhe ngarkuesi me ripërpjekje

Mjet asinkron i sandbox-it me JS të pastër për ngarkimin, i cili gjatë procesit shfaq automatikisht animacionin e ngarkimit [Load](../Load/) me CSS të pastër, trajton anulimin e përplasjeve, kapjen e gabimeve dhe renderimin e butonit të ripërpjekjes për `import()` dinamike, ndërsa çinstalimi i rikthen automatikisht ciklet e jetës të nënmodulëve.

## Shembull përdorimi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ngarkimi dështoi, klikoni për ripërpjekje'
)
```

## Parametrat dhe vlerat e kthyera

- `host`: nyja e enës së montimit
- `loader`: funksioni i ngarkimit të modulit që kthen një Promise `() => import(...)`, i cili duhet të eksportojë si default `(dom) => unmount`
- `onReady`: kthim opsional i përfundimit (aktivizohet pas montimit të suksesshëm ose paraqitjes së butonit të ripërpjekjes)
- `errTextGet`: funksion opsional për marrjen e tekstit të dështimit `() => string`
- kthen funksionin e pastrimit `unmount()`, i cili anullon ngarkimet e papërfunduara dhe çmonton pamjet nënë të montuara
