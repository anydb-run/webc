# Montaxe asíncrona de módulos e cargador con reintento

Ferramenta asíncrona de JS puro para montar un sandbox: durante a montaxe mostra automaticamente a animación de carga [Load](../Load/) feita con CSS puro, xestiona a cancelación por condicións de carreira dos `import()` dinámicos, captura erros e renderiza un botón de reintento ao facer clic; ao desmontarse, recolle automaticamente o ciclo de vida dos submódulos.

## Exemplo de uso

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Erro ao cargar, preme para reintentalo'
)
```

## Parámetros e valor de retorno

- `host`: nodo contedor onde se monta
- `loader`: función de carga do módulo que devolve unha Promise `() => import(...)`; debe exportar por defecto `(dom) => unmount`
- `onReady`: callback de finalización opcional (execútase tras montar con éxito ou renderizar o botón de reintento)
- `errTextGet`: función opcional que obten o texto de erro `() => string`
- Devolve a función de limpeza `unmount()`, que cancela as cargas pendentes e desmonta as subvistas xa montadas
