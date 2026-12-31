# Lese Markdown i eit popup-vindauge

Kjør `webc add BoxMd` for å vise brukaravtalar, hjelpedokument og instruksjonssider. Når du kallar, sender du med adresse til Markdown-fila.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` gjenbrukar [Box](https://webc.site/zh/ui/Box) og [Md](https://webc.site/zh/ui/Md). Som standard blir komponenten festa til rotknuten i sida, og ved lukking blir fokusen gjenopprega. `await BoxMd(url)` gir `false`. Popupen er berre til lesing, og ved lukking blir det ikkje sendt inn noko samtykkespost.

- Komponenten sender ein `GET`-forespurnad til dokumentadressa. Når tenesten svarar vellukka, returnerer han Markdown-teksten direkte. Komponenten les hovudteksten med `Response.text()`, og ved nettverksfeil eller ikke-2xx-responsar blir ein knapp for ny forsøk vist.
- `$LANG` i adressa blir erstatta med det gjeldande språket, til dømes `/legal/zh/terms.md`. Når du byter språk i popupen, blir han lasta på nytt, og den tidlegare forespurnaden blir avbroten.
- Den fyrste h1-tittelen i dokumentet blir vist over hovudteksten. Relative lenkjer og bilete tek utgangspunkt i katalogen for dokumentet.
- Popupen tek høgst 76 % av høgda på viewporten, medan rulleområdet for hovudteksten tek høgst 68 %. Korte dokument krympest etter innhaldet, medan lange dokument blir rulla med den virtuelle rullebjørken til [Scroll](https://webc.site/zh/ui/Scroll), som støttar dra, rullhjulsrulling og berøring.
- Når popupen blir opna, blir [Load](https://webc.site/zh/ui/Load) vist med ein gong, samstundes som dokumentet blir henta og rendering- og rullekomponentane blir lasta etter behov. Dersom lastinga mislukkar, kan du prøve på nytt. Ved trykk på `Esc` blir berre den øvste popupen lukka. Dersom du må lukke popupen manuelt, brukar du den namngjevne eksporten `mdDialog(url, dom?)`, som returnerer `[result, close]`. Kall `close()` for å lukke popupen, og `await result` for å vente til popupen er over.
