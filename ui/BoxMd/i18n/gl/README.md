# Ler Markdown nunha xanela emerxente

Executa `webc add BoxMd` para mostrar os acordos de usuario, a documentación de axuda e as páxinas de instrucións. Ao chamalo, indícase a dirección do ficheiro Markdown.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reutiliza [Box](https://webc.site/zh/ui/Box) e [Md](https://webc.site/zh/ui/Md). Por defecto, ancórase no nodo raíz da páxina; ao pechar, restablece o foco anterior, e `await BoxMd(url)` devolve `false`. A xanela emerxente só serve para ler; pechar non envía ningún rexistro de aceptación.

- O compoñente realiza unha solicitude `GET` á dirección do documento; cando o servidor responde correctamente, devolve directamente o texto Markdown. O compoñente le o corpo mediante `Response.text()`; ante un erro de rede ou unha resposta que non sexa 2xx, móstrase un botón de reintento.
- O `$LANG` da dirección substitúese polo idioma actual, por exemplo, `/legal/zh/terms.md`. Ao cambiar de idioma dentro da xanela emerxente, esta recárgase e a solicitude anterior interrompese.
- O título de nivel 1 da primeira liña do documento móstrase por riba do corpo. As ligazóns relativas e as imaxes resólvense tomando como referencia o directorio do documento.
- A xanela emerxente ocupa como máximo o 76 % da altura da pantalla; a área de desprazamento do corpo ocupa como máximo o 68 %. Os documentos curtos redúcense segundo o contido; os longos desprázanse mediante a barra de desprazamento virtual de [Scroll](https://webc.site/zh/ui/Scroll), que admite arrastre, roda e tacto.
- Ao abrir a xanela emerxente, móstrase inmediatamente [Load](https://webc.site/zh/ui/Load) mentres se solicita o documento e se cargan e renderizan os compoñentes de desprazamento segundo sexa necesario. Se a carga falla, pódese reintentar. Premendo `Esc` só pecha a xanela emerxente máis externa. Para pechar manualmente, úsase a exportación nomeada `mdDialog(url, dom?)`, que devolve `[result, close]`. Chama a `close()` para pechar a xanela e usa `await result` para agardar a que remate.
