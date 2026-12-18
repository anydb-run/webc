# Càrrega asíncrona de mòduls i carregador de reintent

Eina d'acoblament asíncrona en JS pur per a entorns sandbox; durant l'acoblament mostra automàticament l'animació de càrrega [Load](../Load/) feta exclusivament amb CSS, gestiona la cancel·lació per condicions de carrera dels `import()` dinàmics, captura errors i renderitza un botó de reintent al fer-hi clic; en desmuntar-se, neteja automàticament el cicle de vida dels submòduls.

## Exemple d'ús

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Error en carregar, feu clic per reintentar'
)
```

## Paràmetres i valors de retorn

- `host`: node del contenidor de muntatge
- `loader`: funció de càrrega del mòdul que retorna un `Promise` (`() => import(...)`), i que ha d'exportar per defecte `(dom) => unmount`
- `onReady`: callback opcional de finalització (es dispara després de muntar correctament o de renderitzar el botó de reintent)
- `errTextGet`: funció opcional per llegir el text d'error (`() => string`)
- Retorna la funció de neteja `unmount()`, que cancel·la les càrregues pendents i desmunta les vistes subordinades ja muntades.
