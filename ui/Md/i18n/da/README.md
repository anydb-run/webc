# Letvægtig sikker Markdown-renderingskomponent

Rendrer Markdown-tekst til sømløst layoutede canvasnoder, filtrerer farlige linkprotokoller og indlejrer `Code`-kodeblokke med kopiknapper.

## Brugseksempel

```js
const [setMd, unmount] = Md(host, '# Titel\n\nBrødtekst')
```

## Parametre og eksport

- Standardeksport `Md(dom, md_text)`: Monterer dokumentbeholderen og returnerer `[setMd, unmount]`
- Navngivet eksport `mdSplit(md_text)`: Udtrækker den første linje `# ` som introduktion og returnerer `[brief, body]`
- Navngivet eksport `mdRender(host, md_text)`: Renderer indholdet direkte til den angivne node og returnerer oprydningsfunktionen
