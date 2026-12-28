# Lättviktskomponent för säker Markdown-rendering

Renderar Markdown-text till sömlösa canvaslayoutnoder, filtrerar bort farliga länkprotokoll och bäddar in `Code`-kodblock med kopieringsknapp.

## Nyckelpunkter vid integrering

Det räcker att skicka in en behållare och Markdown-text för att visa huvudinnehållet; kodblock och kopieringsknappar monteras av komponenten. Om anroparen redan har genererat statisk HTML, använd `mdHydrate(root)` för att ta över kodblocken och undvika att rendera huvudinnehållet på nytt.

## Användningsexempel

```js
const [setMd, unmount] = Md(host, '# Rubrik\n\nInnehåll')
```

Kodtext visas omedelbart. När ett kodblock upptäcks laddas `Code` och `Copy`; under laddningen visas en liten `Load`-indikator i övre högra hörnet. Även om laddningen misslyckas kan text väljas manuellt. Skapa renderingsalternativ via `mdOptions()` från [markdown](https://webc.site/zh/ui/markdown) och skicka dem som fjärde argumentet. Anropa `setMd(next_md, next_opt)` för att uppdatera innehållet och `unmount()` vid avmontering.

## Parametrar och export

- Standardexporten `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` monterar dokumentbehållaren och returnerar `[setMd, unmount]`. `setMd(next_md, next_opt)` ersätter huvudinnehållet och alternativen.
- `codeMount(host, code, lang)` gör det möjligt att anpassa kodblock. `host` är kodblockets platshållarnod, `code` är kodtexten och `lang` är språkidentifierare för stängseln. Returneringsvärdets andra element fungerar som avmonteringsfunktion. Vid utelämnande används inbyggda `Code` och kopieringsknappen.
- `opt` accepterar renderingsalternativ från [markdown](https://webc.site/zh/ui/markdown), inklusive `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` och `font_url`.
- Valfri kallback `onTitle(title)` tar synkront emot H1-rubriken på den första raden vid initial renderering samt vid varje substitution av huvudinnehållet. Om det saknas rubrik tar den emot en tom sträng. Kan användas direkt för att uppdatera dialogrutans titel.
- Om du enbart behöver läsa rubrik och metadata, importera `mdBrief` från `@webc.site/ui/markdown.js` för att undvika laddning av komponentens stilar.
- Nämnad export `mdSplit(md_text = '')`: extraherar den första `# `-rubriken som sammanfattning och returnerar `[brief, body, meta]`.
- Nämnad export `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderar innehållet direkt i den angivna noden och returnerar en rensningsfunktion.
- Namngiven export `mdHydrate(root)`: omsluter automatiskt en behållare kring statiskt renderade `pre.MdCode`-kodblock och fäster en `Copy`-knapp för kopiering, returnerar en avmonteringsfunktion
