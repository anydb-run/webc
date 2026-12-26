# Componte de páxina de erro 404

Compoñente interactivo cun aviso 404 centrado e un pequeno fantasma de vidro líquido, que inclúe o seguimento dos ollos, o disparo de lásers de rabia e unha sorpresa de explosión e rexeneración ao facer clic; permítese cambiar no mesmo sitio o enderezo de destino e o idioma mediante `setHref` e `$i18n`.

## Puntos clave de integración

Para sitios estáticos, abonda con pasar a dirección da páxina de inicio. Cando unha aplicación de páxina única deba asumir o control das operacións de retorno, proporcione `onHome(href, event)`. Ao cambiar de idioma, chame a `setHref(next)`; a función de retorno recibirá a nova dirección. Ao saír da páxina de erro, chame a `unmount()`.

## Exemplo de uso

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parámetros e valores de retorno

- `dom`：elemento contenedor de destino para a montaxe
- `home_href`：enderezo do enlace á páxina principal, por defecto `'/'`
- `onHome(href, event)`：chamamento de retorno opcional para interceptar os clics no botón de retroceso (usado a miúdo para saltos PJAX)
- Valor de retorno `[setHref, unmount]`：`setHref(next_href)` actualiza o enlace do botón de retroceso, `unmount()` limpa o bucle de animación, as capas de láser/lienzo e destrúe o compoñente
