# WebC

Ultra-minimalistiske funktionelle Web-komponenter, flersprog med nul runtime-overhead på kompileringsstidspunktet samt statisk HTML + dynamisk ø-baseret webstillesætsmotor.

## Kerne-design

- Nul runtime-rammebinding: Komponenter eksporterer udelukkende rene funktioner `(dom, ...args) => unmount`, der driver det native DOM direkte via finkornede `$`-primitiver
- `$i18n`-makro på kompileringsstidspunktet: Under bygningen kompileres flersproget tekst direkte til numeriske slots og sprogpakker, der splittes efter behov med minimal closure-overhead
- Afhængighedsfri distributionskæde: `webc dl` og `webc pub` genererer komponentkildekode, der ikke kræver npm-installation – kan importeres direkte via ESM-URL i browseren eller kopieres lokalt til brug
- Statisk først, dynamiske øer (SSG + Islands): Kerne-dokumentation, navigation, komponentkatalog og MathML-formler udgives som komplet semantisk HTML ved bygningen, mens søgning, sprogskift, kodekopiering og komponent-sandbox forbedres progressivt via letvægtsøer

> [!TIP]
> Kør `bun dev` i terminalen for at forhåndsvise dette websted i realtid på `http://127.0.0.1:3000` – understøtter liveopdatering af `.md`, `.pug` og `.nt`.

## Kom hurtigt i gang

```sh
bun dev
bun site --ext .html --preview
```
