# Viegls un drošs Markdown renderēšanas komponents

Renderē Markdown tekstu par bezšuvju ainas izkārtošanas elementiem, filtrē bīstamos saites protokolus un iekļauj `Code` koda blokus ar kopēšanas pogu.

## Lietošanas piemērs

```js
const [setMd, unmount] = Md(host, '# Virsraksts\n\nPamatteksta saturs')
```

## Parametri un eksportētie elementi

- Noklusējuma eksports `Md(dom, md_text)`: piesaista dokumenta konteineru un atgriež `[setMd, unmount]`
- Nosauktais eksports `mdSplit(md_text)`: izdala pirmo rindu `# ` kā īso aprakstu un atgriež `[brief, body]`
- Nosauktais eksports `mdRender(host, md_text)`: tieši renderē saturu norādītajā mezglā un atgriež tīrīšanas funkciju
- Eksportēt ar nosaukumu `mdHydrate(root)`: automātiski ieskārt statiskās renderēšanas `pre.MdCode` kodblokus ar konteineriem un pievienot pogu `Copy` kopēšanai, atgriežot atinstalēšanas funkciju
