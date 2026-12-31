# Lichtgewicht, veilige Markdown-rendercomponent

Rendert Markdown-tekst naar naadloze canvas-layoutknooppunten, filtert gevaarlijke linkprotocollen en integreert ingebouwde `Code`-codeblokken met kopieerknop.

## Belangrijke punten voor integratie

Geef een container en Markdown-tekst door om de hoofdtekst weer te geven; codeblokken en de kopieerknop worden door het component gemount. Als de aanroeper al statische HTML heeft gegenereerd, gebruik dan `mdHydrate(root)` om de codeblokken over te nemen en dubbele rendering van de hoofdtekst te voorkomen.

## Gebruiksvoorbeeld

```js
const [setMd, unmount] = Md(host, '# Titel\n\nHoofdtekst')
```

De codetekst wordt onmiddellijk weergegeven. Pas wanneer een codeblok wordt tegengekomen, worden `Code` en `Copy` geladen; gedurende de wachttijd verschijnt rechtsboven een kleine `Load`. Zelfs bij een laadfout kan de tekst handmatig worden geselecteerd. Creëer renderingopties via `mdOptions()` van [markdown](https://webc.site/zh/ui/markdown) en geef deze door als vierde parameter. Roep `setMd(next_md, next_opt)` aan om de inhoud bij te werken en `unmount()` bij het verwijderen.

## Meerdere stroomdiagrammen in één document

Elk diagram staat in een apart `mermaid`-codeblok. Het eerste diagram triggert de download van de renderer; de overige diagrammen delen dezelfde laadactie. Tijdens het wachten wordt op elke diagramlocatie [Load](../Load/) weergegeven. Artikelen zonder stroomdiagrammen downloaden de renderer niet.

Zo kunnen bijvoorbeeld de onderstaande twee diagrammen dezelfde knooppuntnummering gebruiken zonder elkaars werking te beïnvloeden.

```mermaid
flowchart LR
  A[Artikel bewerken] ==>|Opslaan| B[Pagina genereren]
```

```mermaid
graph LR
  A[Pagina openen] ==>|Laden op aanvraag| B[Stroomdiagram weergeven]
```

Als de modulelading mislukt, het diagramtype niet wordt ondersteund of het diagram geen knooppunten bevat, wordt de desbetreffende broncode behouden. Na een update van de tekst of het verwijderen van een component herschrijft een oude laadtaak de nieuwe inhoud niet.

## Parameters en exports

- Standaard wordt `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` geëxporteerd: deze mount de documentcontainer en retourneert `[setMd, unmount]`. `setMd(next_md, next_opt)` vervangt de hoofdtekst en de opties.
- `codeMount(host, code, lang)` biedt de mogelijkheid om codeblokken aan te passen. `host` is de placeholderknoop van het codeblok, `code` is de codetext en `lang` is de fence-taalindicator. Het tweede item van de retourwaarde dient als ontkoppelingsfunctie. Het doorgeven van deze callback neemt alle codeblokken over, inclusief stroomdiagrammen.
- `opt` accepteert de renderingopties van [markdown](https://webc.site/zh/ui/markdown), waaronder `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` en `font_url`.
- De optionele callback `onTitle(title)` ontvangt bij de eerste rendering en bij elke vervanging van de hoofdtekst synchronisch de eerste h1-kop. Ontbreekt er een kop, dan wordt een lege string ontvangen. Deze kan direct worden gebruikt om de titel van een pop-up bij te werken.
- Indien u uitsluitend de kop en metadata wilt lezen, importeer dan `mdBrief` uit `@webc.site/ui/markdown.js` om het laden van de componentstijlen te vermijden.
- De genaamde export `mdSplit(md_text = '')` extraheert de eerste `# `-kop als samenvatting en retourneert `[brief, body, meta]`.
- De genaamde export `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` rendert de inhoud rechtstreeks naar het opgegeven node en retourneert een opruimfunctie.
- Genaamde export `mdHydrate(root)`: laadt respectievelijk de renderer en de knop voor kopiëren voor stroomdiagrammen en gewone codeblokken in statische pagina's. De teruggegeven ontkoppelingsfunctie herstelt de oorspronkelijke knooppunten.
