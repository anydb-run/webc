# Ľahká bezpečná komponenta na vykresľovanie Markdownu

Vykresľuje Markdownový text ako uzly rozloženia na plynulom plátne, odfiltruje nebezpečné protokoly odkazov a integruje bloky kódu `Code` s tlačidlom na kopírovanie.

## Príklad použitia

```js
const [setMd, unmount] = Md(host, '# Nadpis\n\nHlavný obsah')
```

## Parametre a exporty

- Predvolený export `Md(dom, md_text)`: pripojí kontajner dokumentu a vráti `[setMd, unmount]`
- Názvový export `mdSplit(md_text)`: extrahuje prvý riadok `# ` ako stručný úvod a vráti `[brief, body]`
- Názvový export `mdRender(host, md_text)`: priamo vykreslí obsah do určeného uzla a vráti funkciu na čistenie
- Pomenovaný export `mdHydrate(root)`: automaticky obaliť staticky renderované bloky kódu `pre.MdCode` kontajnerom a namontovať tlačidlo `Copy` na kopírovanie, vrátiť odmontovaciu funkciu
