# Lichtgewicht, veilige Markdown-rendercomponent

Rendert Markdown-tekst naar naadloze canvas-layoutknooppunten, filtert gevaarlijke linkprotocollen en integreert ingebouwde `Code`-codeblokken met kopieerknop.

## Gebruiksvoorbeeld

```js
const [setMd, unmount] = Md(host, '# Titel\n\nHoofdtekst')
```

## Parameters en exports

- Standaardexport `Md(dom, md_text)`: koppel een documentcontainer en retourneert `[setMd, unmount]`
- Export met naam `mdSplit(md_text)`: extraheert de eerste regel `# ` als samenvatting en retourneert `[brief, body]`
- Export met naam `mdRender(host, md_text)`: rendert de inhoud rechtstreeks naar het opgegeven knooppunt en retourneert een opruimfunctie
- Exporteer de functie `mdHydrate(root)` met een naam: wikkel de statisch gerenderde `pre.MdCode`-codeblokken automatisch in een container en bevestig er een `Copy`-knop aan. Geef de ontkoppelingsfunctie terug.
