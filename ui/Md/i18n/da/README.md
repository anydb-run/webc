# Letvægtig sikker Markdown-renderingskomponent

Rendrer Markdown-tekst til sømløst layoutede canvasnoder, filtrerer farlige linkprotokoller og indlejrer `Code`-kodeblokke med kopiknapper.

## Nøglepunkter for integration

Overfør blot en container og Markdown-tekst for at vise brødteksten; kodeblokke og kopiknappen monteres af komponenten. Hvis den kaldende part allerede har genereret statisk HTML, skal du bruge `mdHydrate(root)` til at overtage kodeblokkene og undgå gentagen gengivelse af brødteksten.

## Brugseksempel

```js
const [setMd, unmount] = Md(host, '# Titel\n\nBrødtekst')
```

Kodeteksten vises øjeblikkeligt. Når en kodeblok mødes, indlæses `Code` og `Copy`, mens en lille `Load`-indikator vises øverst til højre i ventetiden. Ved indlæsningsfejl kan teksten stadig vælges manuelt. Opret gengivelsesindstillinger med `mdOptions()` fra [markdown](https://webc.site/zh/ui/markdown) og overfør dem som den fjerde parameter. Kald `setMd(next_md, next_opt)` for at opdatere indholdet, og kald `unmount()` ved afinstallation.

## Parametre og eksport

- Standardudførslen er `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Monter dokumentcontaineren og returner `[setMd, unmount]`. `setMd(next_md, next_opt)` erstatter brødteksten og indstillingerne.
- `codeMount(host, code, lang)` kan bruges til at tilpasse kodeblokke. `host` er pladsholdernoden for kodeblokken, `code` er kodeteksten, og `lang` er sprogidentifikatoren for kodelågen. Den anden del af returværdien fungerer som afinstallationsfunktion. Hvis den udelades, bruges den indbyggede `Code`-komponent og kopiknappen.
- `opt` accepterer gengivelsesindstillinger fra [markdown](https://webc.site/zh/ui/markdown), herunder `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Den valgfrie callback `onTitle(title)` modtager den første niveau-1-overskrift ved den første gengivelse og ved hver erstatning af brødteksten. Hvis der ikke findes nogen overskrift, modtages en tom streng. Den kan bruges direkte til at opdatere titlen i en pop-up.
- Hvis du kun har brug for at læse overskriften og metadataene, skal du importere `mdBrief` fra `@webc.site/ui/markdown.js`. Det undgår indlæsning af komponentens stil.
- Navngivet udførsel `mdSplit(md_text = '')`: Udtræk den første `# `-overskrift som introduktion og returner `[brief, body, meta]`.
- Navngivet udførsel `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Gengiv indholdet direkte i den angivne node og returner oprydningsfunktionen.
- Navngiv og eksporter `mdHydrate(root)`: Indpak automatisk en container omkring statisk renderede `pre.MdCode`-kodeblokke, og monter en `Copy`-knap. Returnér afinstallationsfunktionen.
