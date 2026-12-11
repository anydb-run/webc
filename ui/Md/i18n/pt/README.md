# Componente leve e seguro de renderização Markdown

Renderiza texto Markdown em nós de layout de canvas contínuos, filtra protocolos de link perigosos e incorpora blocos de código `Code` com botão de cópia.

## Exemplo de uso

```js
const [setMd, unmount] = Md(host, '# Título\n\nConteúdo principal')
```

## Parâmetros e exportações

- Exportação padrão `Md(dom, md_text)`: monta o contêiner do documento e retorna `[setMd, unmount]`
- Exportação nomeada `mdSplit(md_text)`: extrai a primeira linha `# ` como resumo e retorna `[brief, body]`
- Exportação nomeada `mdRender(host, md_text)`: renderiza o conteúdo diretamente no nó especificado e retorna a função de limpeza
- Nomear a exportação `mdHydrate(root)`: envolver automaticamente em um contêiner e anexar um botão de `Copy` (Copiar) aos blocos de código `pre.MdCode` para renderização estática, retornando a função de desmontagem
