# WebC

Minimalistiese funksionele Web-komponente, meertalige kompilering met nul-ooptydkoste en 'n statiese HTML + dinamiese eilandwebwerf-enjin.

## Kernontwerp

- Nul-ooptydraamwerkkoppeling: Komponente exporteer slegs suiwer funksies `(dom, ...args) => unmount` en dryf die oorspronklike DOM direk deur fynkorrelige `$`-primitiewe
- Kompilertyd-`$i18n`-makkro: Tydens die bouproses word meertalige teks direk gekompileer na digitale plekhouers en op aanvraag verdeelde taalpakkette met nul verstrooide sluitings-ooptyk
- Nul-afhanklikheidsverspreidingsketting: `webc dl` en `webc pub` genereer komponentbronkode wat geen npm-installasie vereis nie; dit kan direk as 'n ESM-URL in die blaaier ingevoer of plaaslik gekopieer en gebruik word
- Staties eerste, dinamiese eilande (SSG + Islands): Die kerndokumentasie, navigasie, komponentkatalogus en wiskundige formules in MathML word tydens die bouproses direk as volledige semantiese HTML uitgevoer; soek, taalwisseling, kodekopieëring en komponentsandboxing word deur ligte eilande progressief verbeter

> [!TIP]
> Voer `bun dev` in die terminaal uit om hierdie webwerf regstreeks by `http://127.0.0.1:3000` vooraf te kyk; dit ondersteun warmopdatering vir `.md`, `.pug` en `.nt`.

## Vinnige begin

```sh
bun dev
bun site --ext .html --preview
```
