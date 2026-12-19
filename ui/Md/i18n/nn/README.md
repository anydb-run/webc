# Lettvekta og trygg Markdown-renderingskomponent

Renderer Markdown-tekst til sømlause canvas-oppsettnodar, filtrerer farlege lenkjeprotokollar og byggjer inn `Code`-kodeblokker med kopieringsknapp.

## Viktige punkt for integrering

Send inn ein container og Markdown-tekst for å vise hovudinnhaldet. Kodeblokker og kopieringsknappen blir montert av komponenten. Dersom kalla parten allereie har generert statisk HTML, bruk `mdHydrate(root)` til å ta over kodeblokkene, unngå at hovudinnhaldet blir rendra på nytt.

## Brukardøme

```js
const [setMd, unmount] = Md(host, '# Tittel\n\nHovudinnhald')
```

Kodeteksten blir vist med eitt slag. Når ein kodeblokk treffast, lastar ein `Code` og `Copy`, og i mellomtida visar ein ein liten `Load`-merking øvst til høgre. Dersom innlastinga mislukkast, kan ein framleis velje teksten manuelt. Opprett visingsalternativ med `mdOptions()` frå [markdown](https://webc.site/zh/ui/markdown) og send dei som den fjerde parameteren. Kall `setMd(next_md, next_opt)` for å oppdatere innhaldet, og kall `unmount()` ved avmontering.

## Parametrar og eksportar

- Standardutporteringa `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: monterer dokumentcontaineren og returnerer `[setMd, unmount]`. `setMd(next_md, next_opt)` erstattar hovudinnhaldet og alternativa.
- `codeMount(host, code, lang)` kan brukast til å tilpassa kodeblokkene. `host` er plasshaldarnoden for kodeblokken, `code` er kodeteksten, og `lang` er språkidentifikatoren for kodeblokkavgrensinga. Det andre elementet i returverdien blir brukt som avmonteringsfunksjon. Dersom parameteren utelètast, blir den innebygde `Code`-komponenten og kopieringsknappen brukte.
- `opt` tek imot visingsalternativa frå [markdown](https://webc.site/zh/ui/markdown), mellom anna `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Den valfrie tilbakekallingsfunksjonen `onTitle(title)` får den første hovudtittelen (nivå éi) sendt synkront ved første vising og kvar gong hovudinnhaldet blir erstatta. Dersom det ikkje finst nokon tittel, får han ei tom streng. Han kan brukast direkte til å oppdatere tittelen i eit popup-vindauge.
- Dersom du berre treng å lese tittelen og metadataa, kan du importere `mdBrief` frå `@webc.site/ui/markdown.js` for å sleppe å lasta inn komponentstilen.
- Namngjeven utportering `mdSplit(md_text = '')`: hentar den første `# `-tittelen som innleiing og returnerer `[brief, body, meta]`.
- Namngjeven utportering `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderer innhaldet direkte i den oppgjevne noden og returnerer ein oppryddingsfunksjon.
- Namngjei og eksporter `mdHydrate(root)`: Pakk automatisk inn `pre.MdCode`-kodeblokker som blir statisk rendera i ein behaldar, og fest ein `Copy`-knapp for kopiering. Returner avinstallasjonsfunksjonen.
