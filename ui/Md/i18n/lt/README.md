# Lengvas saugus Markdown atvaizdavimo komponentas

Atvaizduoja Markdown tekstą kaip sklandžiai įkomponuotą drobės maketo elementą, filtruoja pavojingas nuorodų schemas ir integruoja `Code` kodavimo blokus bei kopijavimo mygtukus.

## Prieigos pagrindai

Pateikę konteinerį ir Markdown tekstą galite rodyti pagrindinį turinį; kodų blokus ir kopijavimo mygtuką prijungia komponentas. Jei kviečiantysis kodas jau sugeneravo statinį HTML, naudokite `mdHydrate(root)`, kad perimtų kodų blokus ir išvengtų pagrindinio turinio perteklinio atvaizdavimo.

## Naudojimo pavyzdys

```js
const [setMd, unmount] = Md(host, '# Pavadinimas\n\nPagrindinis turinys')
```

Kodo tekstas rodomas iškart. Aptikus kodų bloką, įkeliami `Code` ir `Copy`, o laukimo metu viršutiniame dešiniajame kampe rodomas mažas `Load`. Net ir įkėlimui nepavykus, tekstą vis tiek galima pasirinkti rankiniu būdu. Sukurkite atvaizdavimo parinktis naudodami [markdown](https://webc.site/zh/ui/markdown) funkciją `mdOptions()` ir perduokite jas kaip ketvirtąjį parametrą. Turiniui atnaujinti kvieskite `setMd(next_md, next_opt)`, o atjungiant – `unmount()`.

## Keli srauto diagramos viename dokumente

Kiekvieną diagramą rašykite atskirame `mermaid` kodo bloke. Pirmoji diagrama suaktyvina renderio atsisiuntimą, o kitos diagramos naudoja tą patį įkėlimą. Laukimo metu kiekvienos diagramos vietoje rodoma [Load](../Load/). Straipsniuose be srauto diagramų renderio nenusiunčiama.

Pavyzdžiui, toliau pateiktose dviejose diagramose galima naudoti tuos pačius mazgų numerius – jos viena kitai netrukdys.

```mermaid
flowchart LR
  A[Redaguoti straipsnį] ==>|Išsaugoti| B[Sukurti puslapį]
```

```mermaid
graph LR
  A[Atidaryti puslapį] ==>|Įkelti pagal poreikį| B[Rodyti srauto diagramą]
```

Kai modulio įkėlimas nepavyksta, diagramos tipas nepalaikomas arba diagramoje nėra mazgų, atitinkamas šaltinio kodas paliekamas. Atnaujinus pagrindinį tekstą arba pašalinus komponentą, senosios įkėlimo užduotys neperrašys naujo turinio.

## Parametrai ir eksportai

- Numatytasis eksportas `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` prijungia dokumento konteinerį ir grąžina `[setMd, unmount]`. `setMd(next_md, next_opt)` pakeičia pagrindinį turinį ir parinktis.
- `codeMount(host, code, lang)` leidžia pritaikyti kodo blokus. `host` – tai kodo bloko vietą užimantis mazgas, `code` – kodo tekstas, o `lang` – kalbos žyma kodo bloke. Grąžinamos vertės antrasis elementas veikia kaip pašalinimo funkcija. Pateikus šį atgalinį kvietimą, perimami visi kodo blokai, įskaitant srauto diagramas.
- `opt` priima [markdown](https://webc.site/zh/ui/markdown) atvaizdavimo parinktis, įskaitant `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ir `font_url`.
- Pasirenkama grąžinamoji funkcija `onTitle(title)` pirmojo atvaizdavimo metu ir kiekvieną kartą pakeitus pagrindinį turinį gauna pirmojo lygio antraštę. Jei antraštės nėra, gaunama tuščia eilutė. Ją galima tiesiogiai naudoti iššokančio lango antraštei atnaujinti.
- Jei reikia tik perskaityti antraštę ir metaduomenis, importuokite `mdBrief` iš `@webc.site/ui/markdown.js` – taip išvengsite komponento stilių įkėlimo.
- Vardinis eksportas `mdSplit(md_text = '')` išskiria pirmąją `# ` antraštę kaip santrauką ir grąžina `[brief, body, meta]`.
- Vardinis eksportas `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` tiesiogiai atvaizduoja turinį nurodytame mazge ir grąžina valymo funkciją.
- Vardinis eksportas `mdHydrate(root)`: statiniuose puslapiuose esančioms srauto diagramoms bei paprastiems kodo blokams atskirai įkelia renderį ir kopijavimo mygtuką. Grąžinama pašalinimo funkcija atkuria pradinius mazgus.
