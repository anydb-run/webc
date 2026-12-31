# Componente de busca global do panel de comandos

Botón de busca circular con efecto vidro esmerilado, acompañado dun panel de filtrado emerxente; compatíbel cos atallos `/` e `Cmd+K`, actualización automática sen recargar da fonte de datos de busca ao cambiar de idioma, selección coas frechas de arriba e abaixo do teclado e adaptación do deseño ao teclado virtual en móbiles.

## Puntos clave de integración

Abre o panel para introducir texto. O compoñente carga simultaneamente o módulo da lista de busca e os datos; mentres agarda, móstrase `Load`. En caso de fallo, podes reintentalo. Ao seleccionar un resultado, `onPick(item)` recibe a entrada completa e a aplicación decide como navegar. Se só queres abrir o panel unha vez, chama a `searchOpen` e garda a función de peche que devolve.

## Exemplo de uso

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Se os datos proceden do dicionario do compoñente, podes inicializar directamente no callback do dicionario. Cando cambie o idioma, volve chamar a `init`; o panel que xa estea aberto refrescará os resultados coa nova lista, conservando o termo de busca.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Cando peches a páxina, chama primeiro a `un_i18n()` para cancelar a subscrición externa e, a continuación, a `unmount()` para pechar o panel e liberar os atallos de teclado.

## Parámetros e exportacións

- Chama a `Search(dom, pop_dom, onPick?)` para montar o botón de busca e os atallos de teclado; devolve `[init, unmount]`. Usa `init(sourceGet)` para establecer ou substituír a función de carga.
- Exporta por nome `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: abre directamente o panel de busca e devolve a función de peche.
- `sourceGet(lang, signal)` recibe o código de idioma e, opcionalmente, un sinal de cancelación, e devolve un array de entradas ou un Promise que se resolve nese array. Cada entrada é `[name, brief, href?]`, é dicir, nome, resumo e ligazón opcional. Se non hai resultados, devolve `[]`. Ao cambiar de idioma, substituír a fonte de datos ou pechar o panel, cancelase o sinal anterior; os resultados atrasados non substituirán a nova lista.
- `onPick(item)` recibe a entrada completa seleccionada e non precisa devolver ningún valor. O compoñente pecha o panel inmediatamente despois de chamalo.
