# Les Markdown i en popupvindu

Kjør `webc add BoxMd` for å vise brukeravtaler, hjelpedokumentasjon og informasjonssider. Når komponenten kalles, sender du med adressen til Markdown-filen.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` gjenbruker [Box](https://webc.site/zh/ui/Box) og [Md](https://webc.site/zh/ui/Md). Som standard festes den til sidens rotnode, og ved lukking gjenopprettes den opprinnelige fokusplassen. `await BoxMd(url)` returnerer `false`. Popuppen er bare til lesing, og lukking registrerer ikke godkjenning.

- Komponenten bruker en `GET`-forespørsel til dokumentadressen, og når serveren svarer vellykket returneres Markdown-teksten direkte. Komponenten leser hovedinnholdet med `Response.text()`. Ved nettverksfeil eller responskoder som ikke er 2xx vises en knapp for å prøve igjen.
- `$LANG` i adressen erstattes med gjeldende språk, for eksempel `/legal/zh/terms.md`. Når språket skiftes i popuppen, lastes den på nytt og den forrige forespørselen avbrytes.
- Den første H1-overskriften i dokumentet vises over hovedinnholdet. Relative lenker og bilder tar utgangspunkt i dokumentets mappe.
- Popuppen bruker maksimalt 76 % av vinduets høyde, mens rulleområdet for hovedinnholdet maksimalt bruker 68 %. Korte dokumenter skrummes etter innholdet, mens lange dokumenter rulles med den virtuelle rullelisten til [Scroll](https://webc.site/zh/ui/Scroll), som støtter sleping, hjulrulling og berøringskontroll.
- Når popuppen åpnes vises [Load](https://webc.site/zh/ui/Load) umiddelbart, samtidig som dokumentet hentes og komponenter for visning og rulling lastes etter behov. Ved lasting feil kan du prøve igjen. `Esc` lukker bare den øverste popuppen. Hvis du må lukke den manuelt, bruker du den navngitte eksporten `mdDialog(url, dom?)`, som returnerer `[result, close]`. Kall `close()` for å lukke popuppen, og bruk `await result` for å vente til popuppen er avsluttet.
