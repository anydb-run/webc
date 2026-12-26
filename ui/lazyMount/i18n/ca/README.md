# Càrrega asíncrona de mòduls i carregador de reintent

Mostra [Load](../Load/) immediatament en carregar; en cas d'error, mostra un botó de tornar a provar. Un cop desmuntat, els resultats retardats es ignoren.

## Punts clau d'integració

Els paràmetres obligatoris són l'host i `loader(signal)`. El carregador retorna un mòdul, i la funció per defecte del mòdul rep l'host i pot retornar una funció de desmuntatge. Tant en carregar correctament com en mostrar el botó de tornar a provar, s'executa el `onReady()` opcional. `errTextGet()` proporciona el text del botó de tornar a provar. Un cop cridada la funció de desmuntatge, els mòduls retardats ja no es muntaran.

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

## Carregar mòduls i dades simultàniament

`lazyView(host, load, render, failed?, onReady?, target?)` mostra l'estat d'espera en un contenidor dedicat. Cada intent passa un nou `AbortSignal` a `load`. En cas d'èxit, es crida `render(result)`, que pot retornar una funció de neteja. Per personalitzar el botó de tornar a provar, transmeteu `failed(button, host)`. `target` especifica el node que marca l'estat ocupat.

En cridar `lazyDialog(card, load, render, failed?)` al callback de renderització de [Box](../Box/), se centra immediatament el diàleg i se li marca `aria-busy`. Doneu la funció de neteja retornada al diàleg perquè, en tancar-lo, es cancel·li la petició.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
