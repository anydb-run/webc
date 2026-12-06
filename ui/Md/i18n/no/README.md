# Lettvekts sikker Markdown-renderingskomponent

Rendrer Markdown-tekst til sømløse canvas-layoutnoder, filtrerer farlige lenkeprotokoller og bygger inn `Code`-kodeblokker med kopieringsknapp.

## Brukseksempel

```js
const [setMd, unmount] = Md(host, '# Tittel\n\nHovedinnhold')
```

## Parametere og eksport

- Standardeksport `Md(dom, md_text)`: Monterer dokumentbeholderen og returnerer `[setMd, unmount]`
- Namngitt eksport `mdSplit(md_text)`: Henter den første linjen `# ` som innledning og returnerer `[brief, body]`
- Namngitt eksport `mdRender(host, md_text)`: Rendrer innholdet direkte til den angitte noden og returnerer en opprydningsfunksjon
