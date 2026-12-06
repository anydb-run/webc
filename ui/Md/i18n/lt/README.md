# Lengvas saugus Markdown atvaizdavimo komponentas

Atvaizduoja Markdown tekstą kaip sklandžiai įkomponuotą drobės maketo elementą, filtruoja pavojingas nuorodų schemas ir integruoja `Code` kodavimo blokus bei kopijavimo mygtukus.

## Naudojimo pavyzdys

```js
const [setMd, unmount] = Md(host, '# Pavadinimas\n\nPagrindinis turinys')
```

## Parametrai ir eksportai

- Numatytasis eksportas `Md(dom, md_text)`: prijungia dokumento talpyklą ir grąžina `[setMd, unmount]`
- Vardinis eksportas `mdSplit(md_text)`: išskiria pirmąją eilutę su `# ` kaip santrauką ir grąžina `[brief, body]`
- Vardinis eksportas `mdRender(host, md_text)`: tiesiogiai atvaizduoja turinį nurodytame elemente ir grąžina valymo funkciją
