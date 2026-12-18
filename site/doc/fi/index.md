# WebC

Erittäin minimalistiset funktionaaliset web-komponentit, nolla ajonaikaista kuormitusta, käännösaikainen monikielisyys sekä staattinen HTML + dynaamiset saarekkeet -sivustomoottori.

## Ydinsuunnittelu

- Nolla ajonaikaista kehysriippuvuutta: komponentit tuottavat ainoastaan puhtaita funktioita `(dom, ...args) => unmount`, jotka ohjaavat natiivia DOMia suoraan hienojakoisten `$`-primitiivien avulla
- Käännösaikainen `$i18n`-makro: rakennusvaiheessa monikieliset tekstit käännetään suoraan numeroituiksi paikoiksi ja tarpeen mukaan jaetuiksi kielipaketeiksi, joissa on minimaalinen suljetun funktion kustannus
- Riippumaton jakeluketju: `webc dl` ja `webc pub` tuottavat komponenttilähteitä, joita ei tarvitse asentaa npm:llä, vaan ne voidaan tuoda suoraan selaimen ESM-URL-osoitteesta tai kopioida paikallisesti käytettäväksi
- Staattisuus etusijalla, dynaamiset saarekkeet (SSG + Islands): keskeiset asiakirjat, navigointi, komponenttihakemisto ja kaavat MathML-muodossa tuotetaan rakennusvaiheessa suoraan täydellisen merkityksellisen HTML-muodon muodossa; haku, kielten vaihtaminen, koodin kopiointi ja komponenttien hiekkalaatikko parannetaan asteittain kevyillä saarekkeilla

> [!TIP]
> Suorita terminaalissa `bun dev` esikatsellaksesi sivustoa reaaliajassa osoitteessa `http://127.0.0.1:3000`; tukee `.md`-, `.pug`- ja `.nt`-tiedostojen kuumapäivitystä.

## Nopea aloitus

```sh
bun dev
bun site --ext .html --preview
```
