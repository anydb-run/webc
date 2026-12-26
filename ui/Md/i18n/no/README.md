# Lettvekts sikker Markdown-renderingskomponent

Rendrer Markdown-tekst til sømløse canvas-layoutnoder, filtrerer farlige lenkeprotokoller og bygger inn `Code`-kodeblokker med kopieringsknapp.

## Viktige punkter for integrering

Overfør beholderen og Markdown-teksten for å vise hovedinnholdet. Kodeblokker og kopieringsknappen monteres av komponenten. Hvis anropenden allerede har generert statisk HTML, bruker du `mdHydrate(root)` til å overta kodeblokkene og unngå gjentatt gjengivelse av hovedinnholdet.

## Brukseksempel

```js
const [setMd, unmount] = Md(host, '# Tittel\n\nHovedinnhold')
```

Kodeteksten vises umiddelbart. Når en kodeblokk møtes, lastes `Code` og `Copy`. Mens det lastes, vises en liten `Load` øverst til høyre. Ved lastefeil kan teksten fortsatt velges manuelt. Opprett gjengivelsesalternativer med `mdOptions()` fra [markdown](https://webc.site/zh/ui/markdown) og overfør dem som den fjerde parameteren. Bruk `setMd(next_md, next_opt)` til å oppdatere innholdet, og `unmount()` ved avmontering.

## Parametere og eksport

- Standardeksporten `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Monterer dokumentbeholderen og returnerer `[setMd, unmount]`. `setMd(next_md, next_opt)` erstatter hovedinnholdet og alternativene.
- `codeMount(host, code, lang)` lar deg tilpasse kodeblokker. `host` er plassholdernoden for kodeblokken, `code` er kodeteksten, og `lang` er språkidentifikatoren for koderammeden. Det andre elementet i returverdien brukes som avmonteringsfunksjon. Hvis den utelates, brukes den innebygde `Code`-komponenten og kopieringsknappen.
- `opt` godtar gjengivelsesalternativer fra [markdown](https://webc.site/zh/ui/markdown), blant annet `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Den valgfrie tilbakekallingsfunksjonen `onTitle(title)` mottar den første nivå 1-overskriften ved første gjengivelse og hver gang hovedinnholdet erstattes. Hvis det ikke finnes noen overskrift, mottas en tom streng. Den kan brukes direkte til å oppdatere tittelen i et popup-vindu.
- Hvis du bare trenger å lese overskriften og metadataene, importerer du `mdBrief` fra `@webc.site/ui/markdown.js`. Da slipper du å laste komponentens stilark.
- Nomeksport `mdSplit(md_text = '')`: Henter den første `# `-overskriften som innledning og returnerer `[brief, body, meta]`.
- Nomeksport `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Gjengir innholdet direkte i den angitte noden og returnerer en oppryddingsfunksjon.
- Eksporterer `mdHydrate(root)` som en funksjon: Pakker automatisk inn `pre.MdCode`-kodeblokker som renderes statisk i en beholder og legger til en `Copy`-knapp for kopiering. Returnerer en avinstalleringsfunksjon.
