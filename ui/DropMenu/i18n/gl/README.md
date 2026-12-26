# Menú de operación de caída

Despregue a operación co botón triangular. O menú móstrase na parte superior do navegador e pode colocarse dentro dunha xanela emerxente ou dunha lista con desprazamento. Péchase automaticamente ao facer clic fóra do menú ou ao desprazarse pola lista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Máis operacións', ['Renomear', 'Crear unha copia'])
```

- `DropMenu` é axeitado para operacións con texto. Nunha única opción, o icono e o texto aparecen centrados. Nun menú con varias opcións, a anchura determínase pola liña máis longa e o texto alíñase á esquerda.
- Cada elemento do menú é `[callback, nome de clase de estilo do icono?]`. Se se pasa un nome de clase, pódese definir o icono con `.nomeClase > .Ico`.
- O terceiro parámetro é o nome de clase de estilo do botón de activación. `DropMenu` usa por defecto `BtnIco`.
- Chame a `init(nome do menú, lista de textos dos elementos do menú)` dentro do callback `$i18n` para cambiar de idioma. O botón e o menú comparten o mesmo nome de accesibilidade e non se mostra ningunha burbulla ao pasar o rato por riba.
- Use as teclas de dirección arriba/abaixo para abrir o menú ou mover o foco; prema Intro para executar e Esc para pechar o menú e volver ao botón de activación.
- Chame a `unmount()` para eliminar o compoñente e os listeners.

## Puntos clave de integración

Primeiro proporcione o callback de clic de cada elemento e, a continuación, use `init(trigger, label_li)` para establecer os nomes do botón e dos elementos do menú na mesma orde. Se só cambia o idioma, abonda con redefinir as etiquetas. Ao desinstalar, chame a `unmount()`.

## Parámetros e exportacións

- Exportación por defecto: `DropMenu(dom, item_li, cls = 'BtnIco')`, que retorna `[init, unmount]`. Cada elemento é `[pick, iconClass?]`, e `cls` é o nome de clase de estilo do botón de activación.
- Exportación nomeada: `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, que retorna `[init, buttons, unmount]`. `panel_cls` engade unha clase ao panel; `fit(menu, width, height)` axusta o deseño da capa flotante; `nextRow(buttons, index, delta)` xestiona o desprazamento mediante as teclas de dirección nunha cuadrícula de varias filas.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` recibe os nodos de elementos de menú xa creados e devolve `[init, unmount]`. Tras a selección, recóllese primeiro o menú e despois chámase a `onPick(index)`, mantendo a navegación nativa da ligazón. Para menús de ligazóns externas, pódese empregar directamente [LinkMenu](https://webc.site/zh/ui/LinkMenu).

O panel de iconos usa [DropGrid](https://webc.site/zh/ui/DropGrid); para recoller automaticamente os botóns, use [DropBar](https://webc.site/zh/ui/DropBar); se é necesario indicar o elemento seleccionado, use [DropChoice](https://webc.site/zh/ui/DropChoice).
