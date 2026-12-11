# Ligte, veilige Markdown-afleweringskomponent

Lewer Markdown-tekst as naatlose kanvas-uitlegknope, filter gevaarlike skakelprotokolle en voeg `Code`-kodeblokke en 'n kopieerknoppie in.

## Gebruiksvoorbeeld

```js
const [setMd, unmount] = Md(host, '# Titel\n\nKerninhoud')
```

## Parameters en uitvoere

- Standaarduitvoer `Md(dom, md_text)`: koppel die dokumentkoppelvlak en gee `[setMd, unmount]` terug
- Genaamde uitvoer `mdSplit(md_text)`: haal die eerste reël `# ` as opsomming uit en gee `[brief, body]` terug
- Genaamde uitvoer `mdRender(host, md_text)`: lewer die inhoud direk na die aangeduide knoop en gee die skoonmaakfunksie terug
- Naamgee die uitvoer `mdHydrate(root)`: Omhul outomaties `pre.MdCode`-kodeblokke vir statiese uitleg met ’n houer en koppel ’n `Copy`-kopieerknoppie; gee die ontkoppelingsfunksie terug
