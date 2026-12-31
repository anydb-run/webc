# Compoñente lixeiro e seguro de renderización Markdown

Renderiza texto Markdown en nós de maquetación integrados nunha canva, filtra protocolos de ligazón perigosos e incorpora bloques de código `Code` con botón de copia.

## Puntos clave de integración

Basta con pasar o contenedor e o texto Markdown para amosar o corpo; os bloques de código e o botón de copia móntanse polo compoñente. Se o chamador xa xerou HTML estático, use `mdHydrate(root)` para xestionar os bloques de código e evitar renderizar o corpo dúas veces.

## Exemplo de uso

```js
const [setMd, unmount] = Md(host, '# Título\n\nContido principal')
```

O texto do código móstrase de inmediato. Ao atopar un bloque de código, cárganse `Code` e `Copy`; mentres se agarda, amósase un pequeno `Load` na esquina superior dereita. Aínda que a carga falle, o texto pode seleccionarse manualmente. Creense as opcións de renderizado mediante `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) e pásense como cuarto parámetro. Chámese a `setMd(next_md, next_opt)` para actualizar o contido e a `unmount()` ao desmontar.

## Múltiples diagramas de fluxo no mesmo documento

Cada diagrama escríbese nun bloque de código `mermaid` independente. O primeiro diagrama activa a descarga do renderizador, mentres que os demais comparten a mesma carga. Mentres se agarda, na posición de cada diagrama aparecerá [Load](../Load/). Os artigos sen diagramas de fluxo non descargan o renderizador.

Por exemplo, os dous diagramas seguintes poden empregar os mesmos identificadores de nó sen interferir entre si.

```mermaid
flowchart LR
  A[Editar artigo] ==>|Gardar| B[Xerar páxina]
```

```mermaid
graph LR
  A[Abrir páxina] ==>|Carga baixo demanda| B[Amosar diagrama de fluxo]
```

Cando a carga do módulo falle, o tipo de diagrama non sexa compatible ou o diagrama non conteña ningún nó, consérvase o código fonte correspondente. Tras actualizar o contido ou desinstalar o compoñente, as tarefas de carga antigas non modifican o novo contido.

## Parámetros e exportacións

- O exporte por defecto é `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: monta o contedor do documento e devolve `[setMd, unmount]`. `setMd(next_md, next_opt)` substitúe o corpo e as opcións.
- `codeMount(host, code, lang)` permite personalizar os bloques de código. `host` é o nó marcador de posición do bloque, `code` é o texto do código e `lang` é o identificador da linguaxe do bloque. O segundo elemento do valor de retorno úsase como función de desinstalación. Ao pasar esta función de retroceso, ela asumirá o control de todos os bloques de código, incluídos os diagramas de fluxo.
- `opt` acepta as opcións de renderizado de [markdown](https://webc.site/zh/ui/markdown), incluídos `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` e `font_url`.
- A función de retorno opcional `onTitle(title)` recibe de forma sincronizada o título de primeiro nivel da primeira liña na primeira renderización e en cada substitución do corpo. Se non hai título, recibe unha cadea baleira. Pódese usar directamente para actualizar o título dunha xanela emerxente.
- Se só precisa ler o título e os metadatos, importe `mdBrief` desde `@webc.site/ui/markdown.js` para evitar cargar os estilos do compoñente.
- Exporte nomeado `mdSplit(md_text = '')`: extrae o primeiro título `# ` como resumo e devolve `[brief, body, meta]`.
- Exporte nomeado `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderiza o contido directamente no nodo especificado e devolve a función de limpeza.
- Exportación nomeada `mdHydrate(root)`: nas páxinas estáticas, carga o renderizador para os diagramas de fluxo e o botón de copia para os bloques de código habituais. A función de desinstalación devolta restaura os nós orixinais.
