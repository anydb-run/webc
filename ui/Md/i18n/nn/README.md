# Lettvekta og trygg Markdown-renderingskomponent

Renderer Markdown-tekst til sømlause canvas-oppsettnodar, filtrerer farlege lenkjeprotokollar og byggjer inn `Code`-kodeblokker med kopieringsknapp.

## Viktige punkt for integrering

Send inn ein container og Markdown-tekst for å vise hovudinnhaldet. Kodeblokker og kopieringsknappen blir montert av komponenten. Dersom kalla parten allereie har generert statisk HTML, bruk `mdHydrate(root)` til å ta over kodeblokkene, unngå at hovudinnhaldet blir rendra på nytt.

## Brukardøme

```js
const [setMd, unmount] = Md(host, '# Tittel\n\nHovudinnhald')
```

Kodeteksten blir vist med eitt slag. Når ein kodeblokk treffast, lastar ein `Code` og `Copy`, og i mellomtida visar ein ein liten `Load`-merking øvst til høgre. Dersom innlastinga mislukkast, kan ein framleis velje teksten manuelt. Opprett visingsalternativ med `mdOptions()` frå [markdown](https://webc.site/zh/ui/markdown) og send dei som den fjerde parameteren. Kall `setMd(next_md, next_opt)` for å oppdatere innhaldet, og kall `unmount()` ved avmontering.

## Fleire flytdiagram i same dokument

Kvar diagram vert skrive einskild i ein `mermaid`-kodeblokk. Det første diagrammet utløyser nedlasting av rendereren, og dei andre delar same last. Medan ein ventar visast [Lasta](../Load/) ved kvar sin plass. Artiklar utan flytdiagram lastar ikkje ned rendereren.

Til dømes kan dei to diagramma nedanfor bruke same node-ID-ar utan å påverkje kvarandre.

```mermaid
flowchart LR
  A[Redigere artikkel] ==>|Lagre| B[Generere side]
```

```mermaid
graph LR
  A[Opne side] ==>|Last inn etter behov| B[Vis flytdiagram]
```

Viss modullasten feilar, diagramtypen ikkje er støtta eller diagrammet ikkje har noder, vert tilhørande kjeldekode bevart. Etter oppdatering av hovudteksten eller fjerning av komponenten, vil gamle lasteoppgaver ikkje endre nytt innhald.

## Parametrar og eksportar

- Standardutporteringa `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: monterer dokumentcontaineren og returnerer `[setMd, unmount]`. `setMd(next_md, next_opt)` erstattar hovudinnhaldet og alternativa.
- `codeMount(host, code, lang)` kan brukast for å tilpasse kodeblokkar. `host` er plassenoden for kodeblokka, `code` er kodeteksten, og `lang` er språkmærket for gjerdet. Den andre verten i returveddien fungerer som fjerningsfunksjon. Ved å halde denne tilbakemeldingsfunksjonen tek ein over alle kodeblokkar, inkludert flytdiagram.
- `opt` tek imot visingsalternativa frå [markdown](https://webc.site/zh/ui/markdown), mellom anna `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` og `font_url`.
- Den valfrie tilbakekallingsfunksjonen `onTitle(title)` får den første hovudtittelen (nivå éi) sendt synkront ved første vising og kvar gong hovudinnhaldet blir erstatta. Dersom det ikkje finst nokon tittel, får han ei tom streng. Han kan brukast direkte til å oppdatere tittelen i eit popup-vindauge.
- Dersom du berre treng å lese tittelen og metadataa, kan du importere `mdBrief` frå `@webc.site/ui/markdown.js` for å sleppe å lasta inn komponentstilen.
- Namngjeven utportering `mdSplit(md_text = '')`: hentar den første `# `-tittelen som innleiing og returnerer `[brief, body, meta]`.
- Namngjeven utportering `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderer innhaldet direkte i den oppgjevne noden og returnerer ein oppryddingsfunksjon.
- Namngiven eksport `mdHydrate(root)`: lastar rendereren for flytdiagram og kopierknappen for vanlege kodeblokkar i statiske sider, kvar for seg. Fjerningsfunksjonen i returveddien gjenopprettar opphavlege noder.
