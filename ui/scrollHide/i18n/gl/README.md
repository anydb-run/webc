# Ocultar ao desprazarse cara abaixo, mostrar ao desprazarse cara arriba

Vixía a dirección do contedor de desprazamento e, cun limiar de debounce, activa o estado de recoller ou mostrar a barra de navegación ou a barra de ferramentas flotante.

## Puntos clave da integración

Os parámetros obrigatorios son o contedor de desprazamento e `onChange(hidden, floated)`. `offset` determina a posición na que comeza a flotar, `delta` indica canto se debe desprazar para cambiar entre visible e oculto. A función de retorno só se executa cando cambia o estado; ao saír da páxina, chámase á función de desvinculación devolta.

## Exemplo de uso

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parámetros e valores de retorno

- `scroll_view`: elemento contedor do que se vixiará o desprazamento
- `onChange(hide)`: función de retorno de chamada para os cambios de estado; ao ocultar por desprazamento cara abaixo pásase `true`, e ao mostrar por desprazamento cara arriba pásase `false`
- `offset = 48`: limiar de seguridade superior; se a distancia de desprazamento non supera este valor, mantense sempre visible
- `delta = 6`: limiar de paso do debounce; filtra pequenas vibracións para evitar parpexos frecuentes
- Devolve a función de limpeza `unmount()`, que se utiliza para desvincular a vixilancia do desprazamento
