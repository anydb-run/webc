# webc

Eit rammeverkfri funksjonelt komponentsystem og ein byggjeverktøjskjede over Web og Lynx.

Kvar komponent vert lagra i ein eigen mappe som inneheld kjeldekode, stilar, fleirspråklege opptekningar og forhåndsvising; byggjefasen støttar utskrift av native ESM-produkt med null npm-avhengigheiter som kan lastast ned og endrast direkte, eller importast via online-URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) skriv ein om `$i18n`-kall under kompilering til tilgang til språkpakkar ved hjelp av posisjonsindeks, slik at grensesnittsteksten oppdaterast på staden når språket skiftast, utan at sida må lastast på nytt.

Under utviklinga blir termane lasta inn komponentvis ved behov, med støtte for varmoppdatering; i frittståande publiseringspakkar blir det aktuelle språket lasta inn komponentvis ved behov; ved bygging av heile nettstaden blir dei derimot slått saman etter språk til innhaldsfilar med hash, som anten kan lastast opp til objektlagring eller skrivast til ein lokal katalog.

## Installer

Global installering av kommandolinjeverktøyet (krev at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

## Bruk

Opprett komponenten, start førehandsvisinga av visingsstasjonen, bygg ein frittståande komponentpakke i to steg og last han ned til forbruksprosjektet:

```sh
# Lag opp eit nytt komponentstillas
webc new Alert

# Start førehandsvising av heile komponentvisingsstasjonen
webc dev

# Start isolert feilsøking av éin komponent (valfritt: slå på Lynx-feilsøkingstraum)
webc dev Copy --lynx

# Første steg: Bygg ein nedlastbar komponent som er lesbar og ikkje krev npm-avhengnader, til dist/dl
webc dl

# Bygg eit todelt pakke med nett-URL-referansar og npm-publisering frå dist/dl og lag han i dist/pub
webc pub

# Last ned komponentar og avhengnader frå CDN eller ein lokal katalog til src/ui utan å endre package.json
webc add Copy Toast -o src/ui

# Bygg språkpakkar med hashar for produksjonsressursar og innhald for heile nettstaden
webc build --target all
```

Du kan òg importere resultatet frå steg to direkte i nettlesaren eller frontend-koden via ein nettbasert URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakkestruktur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): kommandolinjeverktøy som integrerer oppstartsramme, feilsøking, omsetjing, to-stegs bygging, null npm-nedlasting og heilskapleg pakkeprosess
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): abstrakt syntaksjauktre-kompilar for `$i18n`, importavhengheitsskannar og kompilar og validerar for `.nt`-språkpakkar
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)：Flerspråkleg tilstandsforvalting, global instanskryssande buss, kringkasting mellom flikkar og to-ende-kjøretidsladdar
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/)-plugin og mellomvare for visingsnettstad som standardiserer byggjekonfigurasjonar for både Web og [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Operasjonar på native nettlesarnodar, stilinjeksjon, hendingstilkopling, utklippstavle og opphavlege element for virtuell rulling
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Node-primitiv for tosidig justering basert på Lynx Element PAPI og totrådsbro mellom hovud- og bakgrunnsdelar
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx)：Eit minimalistisk, funksjonelt og reaktivt behaldarobjekt for verdiar og ein primitiv for deriverte abonnement

## komponentkatalog

Kvar komponent ligg under `ui/<komponentnamn>/` og er sjølvforsynt med alle køyretids- og dokumentasjonsressursar:

- `_.js`: Hovudinngangen til komponenten, eksporterer monteringsfunksjonen `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/) stilar, skrive i verknadsområdet til rotklassen til komponenten, utan krysskomponent-`@import`
- `i18n/<språk>/_.nt`：Flatte, éinplan nøkkel–verdi-inngångar, med stutt for skabeloninterpolering via [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<språk>/README.md`：Dokumentasjon for komponenten, tittelen i første linje blir brukt for indekssamanfatting på visingsstasjonen
- `demo/`：Separat forhandsvising, automatisk ignorert ved byggjing av uavhengig nedlastingspakke

## Innbygde komponentar

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：Containerkort med etikett og fleirinjas beskriving
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：éin-knapp-kopieringsknapp, med statusindikator og automatisk nullstilling
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): nedtrekksmeny for språk
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): plattformuavhengig behaldar for eiga flyttande rullbjørn
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): flikpane for statusbyting
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): lette varsling øvst i skjerma, støttar automatisk stenging, kø-ersetting og at ein trykkar Esc for å lukke

## Oversetttingsoppsetjing

Når ein køyrer `webc tran` eller sender inn `--tran` i byggjemanninga, vert `.nt`-ord og dokument oversette ved hjelp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Døme på `i18n.nt` i rotmappen i lageret:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: jokkertegn-mønster for katalogar som skal skannast og oversettast
- `from`: kildekode for språket
- `to`: liste over målspråkkodar; vart utlat, vert det oversett til alle innebygde målspråk i verktøyet

Fullstendig parameterliste for kommandolinja og skildring av grensesnittet for kvar underpakke finst i dokumentasjonen til [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
