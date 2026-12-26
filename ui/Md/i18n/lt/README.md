# Lengvas saugus Markdown atvaizdavimo komponentas

Atvaizduoja Markdown tekstą kaip sklandžiai įkomponuotą drobės maketo elementą, filtruoja pavojingas nuorodų schemas ir integruoja `Code` kodavimo blokus bei kopijavimo mygtukus.

## Prieigos pagrindai

Pateikę konteinerį ir Markdown tekstą galite rodyti pagrindinį turinį; kodų blokus ir kopijavimo mygtuką prijungia komponentas. Jei kviečiantysis kodas jau sugeneravo statinį HTML, naudokite `mdHydrate(root)`, kad perimtų kodų blokus ir išvengtų pagrindinio turinio perteklinio atvaizdavimo.

## Naudojimo pavyzdys

```js
const [setMd, unmount] = Md(host, '# Pavadinimas\n\nPagrindinis turinys')
```

Kodo tekstas rodomas iškart. Aptikus kodų bloką, įkeliami `Code` ir `Copy`, o laukimo metu viršutiniame dešiniajame kampe rodomas mažas `Load`. Net ir įkėlimui nepavykus, tekstą vis tiek galima pasirinkti rankiniu būdu. Sukurkite atvaizdavimo parinktis naudodami [markdown](https://webc.site/zh/ui/markdown) funkciją `mdOptions()` ir perduokite jas kaip ketvirtąjį parametrą. Turiniui atnaujinti kvieskite `setMd(next_md, next_opt)`, o atjungiant – `unmount()`.

## Parametrai ir eksportai

- Numatytasis eksportas `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` prijungia dokumento konteinerį ir grąžina `[setMd, unmount]`. `setMd(next_md, next_opt)` pakeičia pagrindinį turinį ir parinktis.
- `codeMount(host, code, lang)` leidžia pasirinktinai apdoroti kodų blokus. `host` yra kodų bloko vietos užpildymo mazgas, `code` – kodo tekstas, o `lang` – kodavimo blokų kalbos žyma. Antroji grąžinamos vertės dalis naudojama kaip atjungimo funkcija. Jei šis parametras praleidžiamas, naudojami įdiegti `Code` ir kopijavimo mygtukas.
- `opt` priima [markdown](https://webc.site/zh/ui/markdown) atvaizdavimo parinktis, įskaitant `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ir `font_url`.
- Pasirenkama grąžinamoji funkcija `onTitle(title)` pirmojo atvaizdavimo metu ir kiekvieną kartą pakeitus pagrindinį turinį gauna pirmojo lygio antraštę. Jei antraštės nėra, gaunama tuščia eilutė. Ją galima tiesiogiai naudoti iššokančio lango antraštei atnaujinti.
- Jei reikia tik perskaityti antraštę ir metaduomenis, importuokite `mdBrief` iš `@webc.site/ui/markdown.js` – taip išvengsite komponento stilių įkėlimo.
- Vardinis eksportas `mdSplit(md_text = '')` išskiria pirmąją `# ` antraštę kaip santrauką ir grąžina `[brief, body, meta]`.
- Vardinis eksportas `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` tiesiogiai atvaizduoja turinį nurodytame mazge ir grąžina valymo funkciją.
- Pavadinkite eksportuojamą funkciją `mdHydrate(root)`: ji automatiškai apgaubia statiniam atvaizdavimui skirtus `pre.MdCode` kodavimo blokus konteineriais ir prijungia kopijavimo mygtuką „Copy“, o grąžina – atjungimo funkciją.
