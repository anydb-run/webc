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

// Método 2: usar $i18n para enviar activamente a lista máis recente (aplica os cambios ao instante mentres o panel estea aberto)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parámetros e exportacións

- Por defecto, exporta `Search(dom, source, pop_dom, onPick)`: monta o botón de busca e os atallos globais, e devolve `[setList, unmount]`
- Exporta por nome `searchOpen(pop_dom, source, onPick, onClose)`: mostra directamente o panel de busca e devolve a función para pechalo
- `source`: admite un array de listas con `[name, brief, href?]` ou unha función de carga dinámica `(lang) => list | Promise<list>`
