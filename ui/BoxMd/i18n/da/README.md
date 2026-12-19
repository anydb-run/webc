# Læs Markdown i en popopvindue

Kør `webc add BoxMd` til at vise brugerbetingelser, hjælpedokumentation og informationssider. Overfør adressen til Markdown-filen ved kald.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` genbruger [Box](https://webc.site/zh/ui/Box) og [Md](https://webc.site/zh/ui/Md). Standardmonteringen sker på sidens rodnod, og ved lukning gendannes det oprindelige fokus. `await BoxMd(url)` returnerer `false`. Popopvinduet er kun til læsning; lukning registrerer ikke accept.

- Komponenten sender en `GET`-forespørgsel til dokumentets adresse. Hvis serveren besvarer den med succes, returneres Markdown-teksten direkte. Komponenten læser brødteksten via `Response.text()`. Ved netværksfejl eller en responskode, der ikke er 2xx, vises en genindlæsningsknap.
- `$LANG` i adressen erstattes med det aktuelle sprog, f.eks. `/legal/zh/terms.md`. Ved sprogskift i popopvinduet indlæses dokumentet igen, og den foregående forespørgsel afbrydes.
- Dokumentets første H1-overskrift vises over brødteksten. Relative links og billeder refererer til dokumentets mappe.
- Popopvinduet optager højst 76 % af skærmhøjden, og rulleområdet for brødteksten optager højst 68 %. Korte dokumenter tilpasses efter indholdet, mens lange dokumenter rulles via den virtuelle rullebjælke i [Scroll](https://webc.site/zh/ui/Scroll), som understøtter træk, hjul og berøring.
- Ved åbning af popopvinduet vises [Load](https://webc.site/zh/ui/Load) med det samme, mens dokumentet hentes og komponenterne til rendering og rulling indlæses efter behov. Ved fejl under indlæsning kan der forsøges igen. `Esc` lukker kun det øverste popopvindue. Ved behov for manuel lukning anvendes den navngivne eksport `mdDialog(url, dom?)`, som returnerer `[result, close]`. Kald `close()` for at lukke popopvinduet, og brug `await result` til at vente på, at popopvinduet er afsluttet.
