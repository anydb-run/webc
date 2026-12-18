# Compoñente lixeiro e seguro de renderización Markdown

Renderiza texto Markdown en nós de maquetación integrados nunha canva, filtra protocolos de ligazón perigosos e incorpora bloques de código `Code` con botón de copia.

## Exemplo de uso

```js
const [setMd, unmount] = Md(host, '# Título\n\nContido principal')
```

## Parámetros e exportacións

- Exportación por defecto `Md(dom, md_text)`: monta o contedor do documento e devolve `[setMd, unmount]`
- Exportación nomeada `mdSplit(md_text)`: extrae a primeira liña `# ` como resumo e devolve `[brief, body]`
- Exportación nomeada `mdRender(host, md_text)`: renderiza directamente o contido no nó especificado e devolve a función de limpeza
- Exportación nomeada `mdHydrate(root)`：envolver automaticamente nun contedor os bloques de código `pre.MdCode` renderizados de forma estática, montar o botón de copia `Copy` e devolver a función de desmontaxe
