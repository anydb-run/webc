# Barra de navegación flotante, transparente e anclada na parte superior

Barra de navegación transparente e sen bordos con rañuras a ambos os lados, que comparte os tokens de deseño `Lg` `--w-max` e `--pad-x` para aliñarse á esquerda e á dereita co contido inferior, permite recolerse automaticamente ao desprazarse cara abaixo no contedor de desprazamento e emerxer ao desprazarse cara arriba, e exporta `[onNav, navEmit]` baseados en `rx.hook(true)` para sincronizar con estados externos como `--nav-top` en toda a páxina.

## Exemplo de uso

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parámetros e exportacións

- Exportación por defecto `Nav(dom, scroll_view, onState)`: monta as rañuras esquerda e dereita e o escoitador de visibilidade segundo o desprazamento, e devolve `[left, right, unmount]`
- Exportacións con nome `navBind(root, scroll_view, onState)`, `onNav(fn)` e `navEmit(hide, floated)`: vinculan nós de navegación existentes e comparten notificacións do estado de visibilidade
