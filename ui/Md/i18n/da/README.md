# Letvægtig sikker Markdown-renderingskomponent

Rendrer Markdown-tekst til sømløst layoutede canvasnoder, filtrerer farlige linkprotokoller og indlejrer `Code`-kodeblokke med kopiknapper.

## Nøglepunkter for integration

Overfør blot en container og Markdown-tekst for at vise brødteksten; kodeblokke og kopiknappen monteres af komponenten. Hvis den kaldende part allerede har genereret statisk HTML, skal du bruge `mdHydrate(root)` til at overtage kodeblokkene og undgå gentagen gengivelse af brødteksten.

## Brugseksempel

```js
const [setMd, unmount] = Md(host, '# Titel\n\nBrødtekst')
```

Kodeteksten vises øjeblikkeligt. Når en kodeblok mødes, indlæses `Code` og `Copy`, mens en lille `Load`-indikator vises øverst til højre i ventetiden. Ved indlæsningsfejl kan teksten stadig vælges manuelt. Opret gengivelsesindstillinger med `mdOptions()` fra [markdown](https://webc.site/zh/ui/markdown) og overfør dem som den fjerde parameter. Kald `setMd(next_md, next_opt)` for at opdatere indholdet, og kald `unmount()` ved afinstallation.

## Flere flowcharts i samme dokument

Hvert diagram skrives i en separat `mermaid`-kodeblok. Det første diagram udløser download af rendereren, mens de øvrige diagrammer deler den samme indlæsning. Mens der ventes, vises [Load](../Load/) på hvert diagrams placering. Artikler uden flowcharts downloader ikke rendereren.

Følgende to diagrammer kan eksempelvis bruge de samme nodenumre uden at påvirke hinanden.

```mermaid
flowchart LR
  A[Rediger artikel] ==>|Gem| B[Generer side]
```

```mermaid
graph LR
  A[Åbn side] ==>|Indlæs ved behov| B[Vis flowchart]
```

Hvis modulindlæsningen mislykkes, diagramtypen ikke understøttes, eller der ikke er nogen noder i diagrammet, bevares den tilhørende kildekode. Efter opdatering af brødteksten eller afinstallation af komponenten vil tidligere indlæsningsopgaver ikke overskrive det nye indhold.

## Parametre og eksport

- Standardudførslen er `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Monter dokumentcontaineren og returner `[setMd, unmount]`. `setMd(next_md, next_opt)` erstatter brødteksten og indstillingerne.
- `codeMount(host, code, lang)` kan bruges til at tilpasse kodeblokke. `host` er noden, der fungerer som pladsholder for kodeblokken, `code` er koden, og `lang` er sprogidentifikatoren for kodeblokken. Det andet element i returværdien fungerer som afinstallationsfunktion. Ved at indgive denne callback overtages alle kodeblokke, herunder flowcharts.
- `opt` accepterer gengivelsesindstillinger fra [markdown](https://webc.site/zh/ui/markdown), herunder `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Den valgfrie callback `onTitle(title)` modtager den første niveau-1-overskrift ved den første gengivelse og ved hver erstatning af brødteksten. Hvis der ikke findes nogen overskrift, modtages en tom streng. Den kan bruges direkte til at opdatere titlen i en pop-up.
- Hvis du kun har brug for at læse overskriften og metadataene, skal du importere `mdBrief` fra `@webc.site/ui/markdown.js`. Det undgår indlæsning af komponentens stil.
- Navngivet udførsel `mdSplit(md_text = '')`: Udtræk den første `# `-overskrift som introduktion og returner `[brief, body, meta]`.
- Navngivet udførsel `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Gengiv indholdet direkte i den angivne node og returner oprydningsfunktionen.
- Navngivet eksport `mdHydrate(root)`: Indlæser henholdsvis rendereren og kopiknappen til flowcharts og almindelige kodeblokke på statiske sider. Den returnerede afinstallationsfunktion gendanner de oprindelige noder.
