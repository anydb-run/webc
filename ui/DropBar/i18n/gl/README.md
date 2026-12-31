# Barra de botóns con iconos adaptativos

Executa `webc add DropBar`. A barra de botóns mostra unha liña de iconos circulares en orde. Cando non hai espazo abondo, na última posición móstrase un botón triangular; ao premer nel, ábrese [DropGrid](https://webc.site/zh/ui/DropGrid). Cando o contedor se ensancha, máis botóns volven á liña.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Máis formas de iniciar sesión', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` recibe un contedor, unha lista de `[callback, clase do icono]` e, opcionalmente, unha clase de estilo para a barra de botóns. O estilo do icono, como `.Google > .Ico`, aplícase tanto na liña como no panel.
- `init(title, label_li, aria_li?)` establece o nome para lectores de pantalla do botón de expansión, o texto do panel e, opcionalmente, o texto para lectores de pantalla dos botóns da liña. Se se omite o terceiro parámetro, reutilízase o texto do panel.
- `unmount()` desvincula o escoitador de cambios de tamaño, pecha a capa emerxente e elimina os botóns.
