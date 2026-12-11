# Lättviktskomponent för säker Markdown-rendering

Renderar Markdown-text till sömlösa canvaslayoutnoder, filtrerar bort farliga länkprotokoll och bäddar in `Code`-kodblock med kopieringsknapp.

## Användningsexempel

```js
const [setMd, unmount] = Md(host, '# Rubrik\n\nInnehåll')
```

## Parametrar och export

- Standardexporten `Md(dom, md_text)`: monterar dokumentbehållaren och returnerar `[setMd, unmount]`
- Namngiven export `mdSplit(md_text)`: extraherar den första raden `# ` som sammanfattning och returnerar `[brief, body]`
- Namngiven export `mdRender(host, md_text)`: renderar innehållet direkt till den angivna noden och returnerar en städningsfunktion
- Namngiven export `mdHydrate(root)`: omsluter automatiskt en behållare kring statiskt renderade `pre.MdCode`-kodblock och fäster en `Copy`-knapp för kopiering, returnerar en avmonteringsfunktion
