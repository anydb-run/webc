# Lehká bezpečná komponenta pro vykreslování Markdownu

Vykresluje text Markdownu jako uzly sazby na plynulém plátně, filtruje nebezpečné protokoly odkazů a vkládá bloky kódu `Code` s tlačítkem pro kopírování.

## Příklad použití

```js
const [setMd, unmount] = Md(host, '# Nadpis\n\nHlavní obsah')
```

## Parametry a exporty

- Výchozí export `Md(dom, md_text)`: připojí kontejner dokumentu a vrátí `[setMd, unmount]`
- Pojmenovaný export `mdSplit(md_text)`: extrahuje první řádek `# ` jako úvod a vrátí `[brief, body]`
- Pojmenovaný export `mdRender(host, md_text)`: přímo vykreslí obsah do zadaného uzlu a vrátí funkci pro úklid
- Pojmenovaný export `mdHydrate(root)`: automaticky obalí staticky renderované bloky kódu `pre.MdCode` kontejnerem a připojí tlačítko `Copy` pro kopírování, vrací funkci pro odpojení
