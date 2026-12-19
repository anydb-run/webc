# Lichtgewicht, veilige Markdown-rendercomponent

Rendert Markdown-tekst naar naadloze canvas-layoutknooppunten, filtert gevaarlijke linkprotocollen en integreert ingebouwde `Code`-codeblokken met kopieerknop.

## Belangrijke punten voor integratie

Geef een container en Markdown-tekst door om de hoofdtekst weer te geven; codeblokken en de kopieerknop worden door het component gemount. Als de aanroeper al statische HTML heeft gegenereerd, gebruik dan `mdHydrate(root)` om de codeblokken over te nemen en dubbele rendering van de hoofdtekst te voorkomen.

## Gebruiksvoorbeeld

```js
const [setMd, unmount] = Md(host, '# Titel\n\nHoofdtekst')
```

De codetekst wordt onmiddellijk weergegeven. Pas wanneer een codeblok wordt tegengekomen, worden `Code` en `Copy` geladen; gedurende de wachttijd verschijnt rechtsboven een kleine `Load`. Zelfs bij een laadfout kan de tekst handmatig worden geselecteerd. Creëer renderingopties via `mdOptions()` van [markdown](https://webc.site/zh/ui/markdown) en geef deze door als vierde parameter. Roep `setMd(next_md, next_opt)` aan om de inhoud bij te werken en `unmount()` bij het verwijderen.

## Parameters en exports

- Standaard wordt `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` geëxporteerd: deze mount de documentcontainer en retourneert `[setMd, unmount]`. `setMd(next_md, next_opt)` vervangt de hoofdtekst en de opties.
- `codeMount(host, code, lang)` stelt u in staat codeblokken aan te passen. `host` is de placeholder-node van het codeblok, `code` is de codetekst en `lang` de taalidentificatie van de code fence. Het tweede element van de retourwaarde dient als unmount-functie. Wordt dit weggelaten, dan worden de ingebouwde `Code` en kopieerknop gebruikt.
- `opt` accepteert de renderingopties van [markdown](https://webc.site/zh/ui/markdown), waaronder `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` en `font_url`.
- De optionele callback `onTitle(title)` ontvangt bij de eerste rendering en bij elke vervanging van de hoofdtekst synchronisch de eerste h1-kop. Ontbreekt er een kop, dan wordt een lege string ontvangen. Deze kan direct worden gebruikt om de titel van een pop-up bij te werken.
- Indien u uitsluitend de kop en metadata wilt lezen, importeer dan `mdBrief` uit `@webc.site/ui/markdown.js` om het laden van de componentstijlen te vermijden.
- De genaamde export `mdSplit(md_text = '')` extraheert de eerste `# `-kop als samenvatting en retourneert `[brief, body, meta]`.
- De genaamde export `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` rendert de inhoud rechtstreeks naar het opgegeven node en retourneert een opruimfunctie.
- Exporteer de functie `mdHydrate(root)` met een naam: wikkel de statisch gerenderde `pre.MdCode`-codeblokken automatisch in een container en bevestig er een `Copy`-knop aan. Geef de ontkoppelingsfunctie terug.
