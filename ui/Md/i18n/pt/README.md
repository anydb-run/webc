# Componente leve e seguro de renderização Markdown

Renderiza texto Markdown em nós de layout de canvas contínuos, filtra protocolos de link perigosos e incorpora blocos de código `Code` com botão de cópia.

## Pontos-chave de integração

Basta passar o contêiner e o texto Markdown para exibir o corpo do documento; os blocos de código e o botão de copiar são montados pelo componente. Se o chamador já tiver gerado o HTML estático, use `mdHydrate(root)` para assumir o controle dos blocos de código e evitar a renderização duplicada do corpo.

## Exemplo de uso

```js
const [setMd, unmount] = Md(host, '# Título\n\nConteúdo principal')
```

O texto do código é exibido imediatamente. Ao encontrar um bloco de código, `Code` e `Copy` são carregados; durante a espera, um pequeno `Load` é exibido no canto superior direito. Mesmo se o carregamento falhar, o texto ainda pode ser selecionado manualmente. Crie as opções de renderização com `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) e passe-as como quarto parâmetro. Chame `setMd(next_md, next_opt)` para atualizar o conteúdo e `unmount()` ao desmontar.

## Parâmetros e exportações

- A exportação padrão `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` monta o contêiner do documento e retorna `[setMd, unmount]`. `setMd(next_md, next_opt)` substitui o corpo e as opções.
- `codeMount(host, code, lang)` permite personalizar os blocos de código. `host` é o nó de marcador de posição do bloco de código, `code` é o texto do código e `lang` é o identificador de linguagem do fence. O segundo valor do retorno serve como função de desmontagem. Se omitido, são usados o `Code` e o botão de copiar integrados.
- `opt` aceita as opções de renderização de [markdown](https://webc.site/zh/ui/markdown), incluindo `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` e `font_url`.
- A callback opcional `onTitle(title)` recebe de forma síncrona o título de primeiro nível da primeira linha na primeira renderização e a cada substituição do corpo. Se não houver título, recebe uma string vazia. Pode ser usada diretamente para atualizar o título de um pop-up.
- Se for necessário apenas ler o título e os metadados, importe `mdBrief` de `@webc.site/ui/markdown.js` para evitar o carregamento dos estilos do componente.
- A exportação nomeada `mdSplit(md_text = '')` extrai o primeiro título com `# ` como resumo e retorna `[brief, body, meta]`.
- A exportação nomeada `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` renderiza o conteúdo diretamente no nó especificado e retorna uma função de limpeza.
- Nomear a exportação `mdHydrate(root)`: envolver automaticamente em um contêiner e anexar um botão de `Copy` (Copiar) aos blocos de código `pre.MdCode` para renderização estática, retornando a função de desmontagem
