# Léttur og öruggur Markdown-vörpunarþáttur

Vörpar Markdown-texta í samfellda myndflöturlagningarstöð, sía hættuleg tengilprótököl og innfærir `Code`-kóðablokkir ásamt afritunartakka.

## Notkunardæmi

```js
const [setMd, unmount] = Md(host, '# Titill\n\nEfnisatriði')
```

## Stiklar og útflutningar

- Sjálfgefinn útfluttur `Md(dom, md_text)`: Festir skjalhaldur og skilar `[setMd, unmount]`
- Nafngreindur útfluttur `mdSplit(md_text)`: Tekur fyrstu línu með `# ` sem stuttu lýsingu og skilar `[brief, body]`
- Nafngreindur útfluttur `mdRender(host, md_text)`: Vörpar efninu beint í tiltekna nótuna og skilar hreinsifalli
- Skilgreindu og útfluttu `mdHydrate(root)`: Umfataðu sjálfkrafa `pre.MdCode`-kóðablokkur sem eru ritskoðaðar kyrrstætt með umfjöllun og festu `Copy`-afritunartakka, og skilaðu aftur afritunarfalli
