# Magaan at ligtas na Markdown rendering component

Ini-render ang Markdown text bilang isang seamless na canvas layout node, inii-filter ang mga mapanganib na link protocol, at isinasama ang mga `Code` code block at copy button.

## Halimbawa ng paggamit

```js
const [setMd, unmount] = Md(host, '# Pamagat\n\nNilalaman')
```

## Mga parameter at export

- Default export na `Md(dom, md_text)`: i-mount ang document container at ibalik ang `[setMd, unmount]`
- Named export na `mdSplit(md_text)`: kunin ang unang linyang `# ` bilang buod, at ibalik ang `[brief, body]`
- Named export na `mdRender(host, md_text)`: direktang i-render ang nilalaman sa tinukoy na node at ibalik ang cleanup function
