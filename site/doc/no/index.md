# WebC

Minimalistiske funksjonelle webkomponenter, flerspråklig kompilering uten kjøretidskostnad, samt en motor for statisk HTML + dynamiske øyer.

## Kjerndesign

- Null binding til kjøretidsrammeverk: Komponentene eksporterer bare rene funksjoner `(dom, ...args) => unmount` og styrer native DOM direkte via finkornede `$`-primitiver
- `$i18n`-makro på kompileringstidspunktet: Byggefaseten kompilerer flerspråklig tekst direkte til språkpakker delt opp på forespørsel med numeriske slots og minimal overhead fra spredte lukkede funksjoner
- Avhengighetsfri distribusjonskjede: `webc dl` og `webc pub` genererer komponentkildekode som kan importeres direkte via ESM-URL i nettleseren eller kopieres lokalt, uten behov for npm-installasjon
- Statisk først, dynamiske øyer (SSG + Islands): Kjerndokumentasjon, navigasjon, komponentkatalog og matematiske formler i MathML utgjøres som fullstendig semantisk HTML ved bygging, mens søk, språkbytte, kodekopiering og komponentsandboxer gradvis forsterkes av lette øyer

> [!TIP]
> Kjør `bun dev` i terminalen for å forhåndsvise nettstedet i sanntid på `http://127.0.0.1:3000`, med varmelasting for `.md`, `.pug` og `.nt`.

## Kom raskt i gang

```sh
bun dev
bun site --ext .html --preview
```
