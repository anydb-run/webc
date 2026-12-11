# Cydran rendro Markdown ysgafn a diogel

Rendro testun Markdown yn nodau llafur ar ganvas heb bwlch, hidlo protocolau dolenni peryglus ac ymgorffori blociau `Code` a botymau copïo.

## Enghraifft o ddefnydd

```js
const [setMd, unmount] = Md(host, '# Pennawd\n\nCynnwys y prif destun')
```

## Paramedrau ac allbynnau

- Allbawn rhagosodedig `Md(dom, md_text)`: mowntio cynhwysydd y ddogfen a dychwelyd `[setMd, unmount]`
- Allbawn enwedig `mdSplit(md_text)`: tynnu'r llinell gyntaf `# ` fel crynodeb, a dychwelyd `[brief, body]`
- Allbawn enwedig `mdRender(host, md_text)`: rendro'r cynnwys yn uniongyrchol i'r nod penodedig a dychwelyd ffwythiant glanhau
- Allforiad enwebiedig `mdHydrate(root)`：yn awtomatig rhwydo cynhwysydd o amgylch blociau cod `pre.MdCode` a ddangosir yn statig ac yn mowntio botwm copïo `Copy`, gan ddychwelyd ffwythiant dad-fowntio
