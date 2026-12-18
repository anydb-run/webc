# Asinkrona modul-muntado kaj reproviga ŝargilo

Pura JS-ilo por asinkrona montado de sandujo; dum montado ĝi aŭtomate montras la pur-CSS-an ŝarĝan animacion [Load](../Load/), traktas konkurencajn nuligojn de dinamika `import()`, kaptas erarojn kaj rendiras butonon por reprovado per klako, kaj malŝarĝante ĝi aŭtomate liberigas la vivociklojn de submoduloj.

## Ekzemplo de uzo

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ŝargado malsukcesis; klaku por provi denove'
)
```

## Parametroj kaj valoro de reveno

- `host`: la munta ujo-nodo
- `loader`: modul-ŝarga funkcio kiu returnas Promise-on `() => import(...)`, kiu devas defaŭlte eksporti `(dom) => unmount`
- `onReady`: opcia kompletiga revokfunkcio (lanĉata post sukcesa muntado aŭ post rendrado de la reproviga butono)
- `errTextGet`: opcia funkcio por akiri la eraran tekston `() => string`
- Returnas la purigan funkcion `unmount()`, kiu nuligas nekompletigitan ŝargadon kaj malŝargas la jam muntitajn subrigardojn
