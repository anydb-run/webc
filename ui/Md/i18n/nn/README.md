# Lettvekta og trygg Markdown-renderingskomponent

Renderer Markdown-tekst til sømlause canvas-oppsettnodar, filtrerer farlege lenkjeprotokollar og byggjer inn `Code`-kodeblokker med kopieringsknapp.

## Brukardøme

```js
const [setMd, unmount] = Md(host, '# Tittel\n\nHovudinnhald')
```

## Parametrar og eksportar

- Standardeksporten `Md(dom, md_text)`：festar dokumentbehaldaren og returnerer `[setMd, unmount]`
- Namneksporten `mdSplit(md_text)`：hentar den første linja `# ` som innleiing og returnerer `[brief, body]`
- Namneksporten `mdRender(host, md_text)`：renderar innhaldet direkte til den oppgitte noden og returnerer ein oppryddingsfunksjon
- Namngjei og eksporter `mdHydrate(root)`: Pakk automatisk inn `pre.MdCode`-kodeblokker som blir statisk rendera i ein behaldar, og fest ein `Copy`-knapp for kopiering. Returner avinstallasjonsfunksjonen.
