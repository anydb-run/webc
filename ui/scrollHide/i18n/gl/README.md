# Ocultar ao desprazarse cara abaixo, mostrar ao desprazarse cara arriba

Vixía a dirección do contedor de desprazamento e, cun limiar de debounce, activa o estado de recoller ou mostrar a barra de navegación ou a barra de ferramentas flotante.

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
