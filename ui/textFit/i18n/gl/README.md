# Ajuste automático do tamaño de letra

Empregando un canvas sen pantalla para a medición e a programación dinámica para a partición de liñas, calcúlase automaticamente o tamaño de letra máis equilibrado e axeitado á anchura do contedor, sen provocar ningún refluído de DOM.

## Puntos clave de integración

A exportación predeterminada é `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Devolve `[sync, stop]`. Ao pasar `prop` grava a variable CSS indicada (por exemplo, `'--hero-size'`); ao omítila, grava directamente en `fontSize`.

O compoñente fai un cálculo inmediato na montaxe e reutiliza o `watchLayout` de `dom/resize.js` para observar simultaneamente `ResizeObserver`, `document.fonts.ready` e `loadingdone`; despois dun cambio de texto ou de idioma, invócase `sync()` para actualizar. Se o contido está baleiro ou o ancho do contedor é `0`, omítese a actualización. Ao chamar a `stop()`, desvincúlase a observación e elimínanse os estilos en liña ou as variables escritas.

A entrada pura de algoritmo `ui/textFit/fit.js` non depende de DOM; pode importarse por separado e reutilizarse en probas ou en tempo de compilación.

## Exemplo de uso

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Activación manual despois dun cambio de texto
sync()
// Limpeza ao desmontar
stop()
```

## Parámetros e valor de retorno

- `el`: elemento de texto que require ajuste automático do tamaño de letra
- `min_size = 16`: tamaño de letra mínimo (px)
- `max_size = 26`: tamaño de letra máximo (px)
- `prop = ''`: nome da variable CSS obxectivo; se está baleiro, grava en `el.style.fontSize`
- `max_lines = 4`: número máximo de liñas permitido
- Devolve `[sync, stop]`: función de recálculo manual e función idempotente de limpeza
