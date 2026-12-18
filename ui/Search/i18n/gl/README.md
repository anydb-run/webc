# Componente de busca global do panel de comandos

Botón de busca circular con efecto vidro esmerilado, acompañado dun panel de filtrado emerxente; compatíbel cos atallos `/` e `Cmd+K`, actualización automática sen recargar da fonte de datos de busca ao cambiar de idioma, selección coas frechas de arriba e abaixo do teclado e adaptación do deseño ao teclado virtual en móbiles.

## Exemplo de uso

```js
// Método 1: pasar un cargador de listas (lang) =>; ao cambiar de idioma, actualízase os datos automaticamente sen recargar
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Segunda opción: usar $i18n para enviar activamente a función de carga máis recente (aplica os cambios ao instante mentres o panel estea aberto)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parámetros e exportacións

- Exportación por defecto `Search(dom, source, pop_dom, onPick)`: monta o botón de busca e os atallos globais, e devolve `[setList, unmount]`; `setList(nextSource)` tamén recibe unha función de carga
- Exportación nomeada `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: abre directamente o panel de busca e devolve a función de peche
- `source(lang)`: función de carga que devolve unha lista `[name, brief, href?]` ou un Promise; vólvese chamar automaticamente ao cambiar de idioma
