# WebC

Minimalistiske funksjonelle webkomponentar, fleirspråkleg kompilering utan køyretidsoverhead og ein motor for statisk HTML + dynamiske øy-sider.

## Kjerneutforming

- Ingen køyretidskopling til rammeverk: Komponentane eksporterer berre reine funksjonar `(dom, ...args) => unmount` og styrer den opphavlege DOM-en direkte gjennom finkornete `$`-primitiv
- `$i18n`-makro på kompileringstid: Under bygging blir fleirspråkleg tekst kompilert direkte til numeriske plasshaldarar og språkpakkar som delast opp etter behov, med minimal overhead frå spreidde lukka funksjonar
- Utdeling utan avhengigheiter: `webc dl` og `webc pub` genererer komponentkjeldekode som ikkje krev npm-installasjon, men kan importerast direkte som ESM-URL i nettlesaren eller kopierast lokalt
- Statisk først, dynamiske øyar (SSG + Islands): Kjerndokumentasjon, navigasjon, komponentkatalog og MathML-formlar blir under bygging skrive ut som fullstendig semantisk HTML. Søking, språkskifte, kopiering av kode og komponentsandboxar blir gradvis utvida med lette øyar

> [!TIP]
> Køyr `bun dev` i terminalen for å førehandsvisje nettstaden i sanntid på `http://127.0.0.1:3000`. Støttar varmarekting for `.md`, `.pug` og `.nt`.

## Kom i gang raskt

```sh
bun dev
bun site --ext .html --preview
```
