# Lettvekts sikker Markdown-renderingskomponent

Rendrer Markdown-tekst til sømløse canvas-layoutnoder, filtrerer farlige lenkeprotokoller og bygger inn `Code`-kodeblokker med kopieringsknapp.

## Viktige punkter for integrering

Overfør beholderen og Markdown-teksten for å vise hovedinnholdet. Kodeblokker og kopieringsknappen monteres av komponenten. Hvis anropenden allerede har generert statisk HTML, bruker du `mdHydrate(root)` til å overta kodeblokkene og unngå gjentatt gjengivelse av hovedinnholdet.

## Brukseksempel

```js
const [setMd, unmount] = Md(host, '# Tittel\n\nHovedinnhold')
```

Kodeteksten vises umiddelbart. Når en kodeblokk møtes, lastes `Code` og `Copy`. Mens det lastes, vises en liten `Load` øverst til høyre. Ved lastefeil kan teksten fortsatt velges manuelt. Opprett gjengivelsesalternativer med `mdOptions()` fra [markdown](https://webc.site/zh/ui/markdown) og overfør dem som den fjerde parameteren. Bruk `setMd(next_md, next_opt)` til å oppdatere innholdet, og `unmount()` ved avmontering.

## Flere flytskjemaer i samme dokument

Hvert diagram skrives i en egen `mermaid`-kodeblokk. Det første diagrammet utløser nedlasting av rendereren, mens de øvrige deler samme innlasting. Under ventetiden vises [Load](../Load/) i hvert diagram sin plassering. Artikler uten flytskjemaer laster ikke ned rendereren.

For eksempel kan de to diagrammene nedenfor bruke de samme nodenummerene uten å påvirke hverandre.

```mermaid
flowchart LR
  A[Rediger artikkel] ==>|Lagre| B[Generer side]
```

```mermaid
graph LR
  A[Åpne side] ==>|Last inn ved behov| B[Vis flytskjema]
```

Hvis modulinnlastinga mislykkes, diagramtypen ikke støttes, eller det ikke finnes noder i diagrammet, beholdes den tilhørende kildekoden. Etter at hovedteksten er oppdatert eller komponenten er avinstallert, skriver ikke gamle innlastingsoppgaver over nytt innhold.

## Parametere og eksport

- Standardeksporten `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Monterer dokumentbeholderen og returnerer `[setMd, unmount]`. `setMd(next_md, next_opt)` erstatter hovedinnholdet og alternativene.
- `codeMount(host, code, lang)` kan brukes til å tilpasse kodeblokker. `host` er plassholder-noden for kodeblokken, `code` er kodeteksten, og `lang` er språkidentifikatoren for kodeblokken. Det andre elementet i returverdien brukes som avinstalleringsfunksjon. Ved å overlevere denne tilbakekallingen overtas alle kodeblokker, inkludert flytskjemaer.
- `opt` godtar gjengivelsesalternativer fra [markdown](https://webc.site/zh/ui/markdown), blant annet `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Den valgfrie tilbakekallingsfunksjonen `onTitle(title)` mottar den første nivå 1-overskriften ved første gjengivelse og hver gang hovedinnholdet erstattes. Hvis det ikke finnes noen overskrift, mottas en tom streng. Den kan brukes direkte til å oppdatere tittelen i et popup-vindu.
- Hvis du bare trenger å lese overskriften og metadataene, importerer du `mdBrief` fra `@webc.site/ui/markdown.js`. Da slipper du å laste komponentens stilark.
- Nomeksport `mdSplit(md_text = '')`: Henter den første `# `-overskriften som innledning og returnerer `[brief, body, meta]`.
- Nomeksport `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: Gjengir innholdet direkte i den angitte noden og returnerer en oppryddingsfunksjon.
- Navnemerket eksport `mdHydrate(root)`: laster inn rendereren og kopieringsknappen for henholdsvis flytskjemaer og vanlige kodeblokker på statiske sider. Den returnerte avinstalleringsfunksjonen gjenoppretter de originale nodene.
