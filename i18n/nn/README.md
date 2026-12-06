# webc

Eit rammeverkfri funksjonelt komponentsystem og ein byggjeverktøjskjede over Web og Lynx.

Kvar komponent vert lagra i ein eigen mappe som inneheld kjeldekode, stilar, fleirspråklege opptekningar og forhåndsvising; byggjefasen støttar utskrift av native ESM-produkt med null npm-avhengigheiter som kan lastast ned og endrast direkte, eller importast via online-URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) skriv ein om `$i18n`-kall under kompilering til tilgang til språkpakkar ved hjelp av posisjonsindeks, slik at grensesnittsteksten oppdaterast på staden når språket skiftast, utan at sida må lastast på nytt.

Under utviklinga blir termane lasta inn komponentvis ved behov, med støtte for varmoppdatering; i frittståande publiseringspakkar blir det aktuelle språket lasta inn komponentvis ved behov; ved bygging av heile nettstaden blir dei derimot slått saman etter språk til innhaldsfilar med hash, som anten kan lastast opp til objektlagring eller skrivast til ein lokal katalog.

## Utviklingsrettleiing

- [Komponentutviklingsprosess](./dev.md): firelags gjenbruksarkitektur, skjelettoppsetjing, logikkutvikling og akseptaringsprosess
- [Stil- og sømlaus designrettleiing](./styl.md): `Lg`/`Bg`/`Btn`-grunnsystem, konfliktfrie klassenamn og flytande glas-standarden
- [Demonstrasjonsskriving og feilsøking](./demo.md): førehandsvising utan backend, varm oppdatering og godkjenningsliste for nettlesaren
- [Kompilertids-flerspråk og dokumentasjonsreglar](./i18n.md): format for ordbokinnslag, makroen `$i18n`, responsiv oppdatering av dynamiske datakjelder og omsetjing
- [Lynx kryssplattform-feilsøking](./lynx.md): mapping av primitive operasjonar på begge plattformar, automatisk CSS-kompatibilitetsbehandling, SSE-varm oppdatering og førehandsvising på skrivebord/ekthandapparat

## Installer

Global installering av kommandolinjeverktøyet (krev at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

Når du utviklar i kjeldekoden til dette lageret, kan du etter installasjon av avhengigleikar køyre raskt via skript:

```sh
bun i
bun dev
bun test
```

## Bruk

Opprett komponenten, start førehandsvisinga av visingsstasjonen, bygg ein frittståande komponentpakke i to steg og last han ned til forbruksprosjektet:

```sh
# Lag opp eit nytt komponentstillas
webc new Alert

# Start førehandsvising av heile komponentvisingsstaden (opne http://127.0.0.1:3000 i nettlesaren)
webc dev

# Start isolert feilsøking av éin komponent (opne http://127.0.0.1:3000 i nettlesaren)
webc dev Copy

# Start sanntidsbygging og feilsøking for Web + Lynx
webc dev Copy --lynx

# Opne samstundes Lynxtron-vindauget på skrivebordsplattforma og aktiver varm oppdatering
webc dev Copy --desktop

# Bygg og førehandsvis ein frittståande statisk visingsstad lokalt
webc site --preview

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

## Lynx-førehandsvising og feilsøking

Etter at du køyrer `webc dev <komponentnamn> --lynx`, startar terminalen samstundes Web-utviklingstenesta og Lynx-bundle-tenesta:

- `http://127.0.0.1:3000` er Web-førehandsvisingssida for komponenten, og kan opnast direkte i nettlesaren for å samanlikne stil og interaksjon.
- `http://127.0.0.1:3001/main.lynx.bundle` er eit binært produkt for den opphavlege Lynx-renderingsmotoren. Vanlege nettlesarar lastar filen ned direkte; han må lastast av Lynx-kontainaren for førehandsvising:
  - Lynxtron på skrivebordet (støttar automatisk oppdatering via SSE-kanalen `/_webc_reload`; sjå opphavspunktet i [main.js](../../desktop/lynxtron/main.js)):
    - Installer først avhengnadene til skrivebordsverten ved første bruk: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Kjør deretter direkte `webc dev Copy --desktop` (eller `bun dev Copy --desktop` i arkivet) for automatisk å opne skrivebordsvindauget
    - Dersom `--lynx`-tenesta allereie køyrer, kan du òg starte og kople til manuelt: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer på mobil eller emulator: Opne den lokale nettadressa som terminalen skriv ut samstundes, `http://<lokalt-IP-adresse>:3001/main.lynx.bundle` (ekte einingar kan ikkje bruke `127.0.0.1`), eller lag ein QR-kode med den lokale nettadressa og skann han for førehandsvising:
- Når du byggjer mot målet `lynx`, lastar verktøykjeda adapterar dynamisk etter mål, utvidar kortforma `inset` til posisjonering på alle fire sider og fjernar `-webkit-*`, Web-eigenskapar for gradvis forbetring og selektorane `:focus-within`/`::-webkit-*` som Lynx ikkje støttar. Slik får du eit pakkeprodukt utan åtvaringar. Sjå [Lynx-rettleiing for kryssplattformfeilsøking](./lynx.md) for detaljar.

## Pakkestruktur

- [@webc.site/cli](../../pkg/cli/): kommandolinjeverktøy som integrerer skjelett, feilsøking, omsetjing, totrinsbygging, nedlasting utan npm og heilsidepakking
- [@webc.site/compile](../../pkg/compile/): kompilator for abstrakt syntakstre for `$i18n`, skannar for importavhengnader og validerer kompilering av språkpakkar i `.nt`-format
- [@webc.site/i18n](../../pkg/i18n/): fleirspråkleg tilstandsstyring, global samla buss på tvers av instansar, kringkasting mellom faner og lastar for køyretid på begge plattformar
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin for samla byggekonfigurasjon for Web og [Lynx](https://lynxjs.org/), dynamisk adapterlasting etter mål, Lynx-kompatibilitetsprosessor for CSS og mellomvare for demonstrasjonssida
- [@webc.site/web](../../pkg/web/): opphavlege nettlesarprimitivar baserte på `classList`, opphavlege `<button>`, `AbortController` og passive lyttarar, samt utklippstavle og virtuell rulling
- [@webc.site/lynx](../../pkg/lynx/): nodeprimitivar for synkronisering mellom plattformane baserte på Lynx Element PAPI (inkludert mapping av tilstandsklassar på begge plattformar) og totrådsbro mellom hovudfront- og bakside

## komponentkatalog

- `ui/<modulnamn>/`: Alle modular som kan refererast og lastast ned sjølvstendig, ligg flatt under [ui/](../../ui/):
  - Reine JS-verktøy (med kamelnamn, til dømes [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/) og [store](../../ui/store/)): Berre inneheld `_.js` og `i18n/<språk>/README.md`, utan `_.styl` eller `demo/`. Installasjonsmåte og dokumentasjon kan sjåast direkte på demonstrasjonssida
  - Grunnstilar (`Lg`, `Bg`, `Btn`): `_.js` importerer berre sin eigen `_.styl` og dei nødvendige grunnsstilane, utan å vere avhengig av `@webc.site/web`
  - Interaktive komponentar og oppsettskomponentar (med stor bokstav i byrjinga): Inneheld `_.js`, `_.styl`, `i18n/<språk>/README.md` og `demo/`. Eksporterer eit grensesnitt med reine funksjonar for montering: `(dom, ...args) => unmount`
  - `i18n/<språk>/_.nt`：Flatte, éinplan nøkkel–verdi-inngångar, med stutt for skabeloninterpolering via [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: Sjølvstendig inngang for førehandsvising, som automatisk blir ignorert ved bygging av sjølvstendige nedlastingspakkar. Reine JS-modular tilbyr ingen demonstrasjon
- `site/`: Samlingslag for demonstrasjonssida for komponentar, sjå [site/](../../site/). Berre inneheld ruting, datahenting for `/ls` og `/doc` samt sidestruktur; all generell interaksjon og tilstand blir henta frå `ui/`

## Innbygde komponentar

### Grunnstilar

- [Bg](../../ui/Bg/): Sømlaus bakgrunn med silkeaktig, mjukt lys
- [Btn](../../ui/Btn/): Einingssystem for knappar med flytande glas
- [Lg](../../ui/Lg/): Grunnmaterialar og designtoken for flytande glas

### Interaktive komponentar

- [Back](../../ui/Back/): Rund tilbakeknapp med matt glas
- [Box](../../ui/Box/): Modalt oppslagvindu (støttar overlag, lukkeknapp og lukking med Esc)
- [Card](../../ui/Card/): Sømlause kort og lister med matt glas
- [Copy](../../ui/Copy/): Komponent for knapp med ikon for éin-klikks kopiering (med boblevarsel og automatisk tilbakestilling)
- [I18n](../../ui/I18n/): Knapp for byte av språk og oppslagvindu for rulling med virtuell rulling
- [Nav](../../ui/Nav/): Gjennomsiktig, svevande navigasjonslinje som festar seg øvst
- [Pop](../../ui/Pop/): Lett komponent for oppslag med boble og glaseffekt
- [Scroll](../../ui/Scroll/): Lett container med overlagde virtuelle rullefelt på begge plattformar
- [Search](../../ui/Search/): Komponent for søk i global kommandopanel (støttar språkbyte utan sideoppdatering)
- [Select](../../ui/Select/): Nedtrekksveljar med flytande glas (støttar dynamisk oppdatering av alternativ)
- [Tab](../../ui/Tab/): Komponent for byte mellom faner (støttar sømlause inndragne hjørne og varig tilstand)
- [Toast](../../ui/Toast/): Stapla, lett varslingslinje (støttar vanleg og feiltilstand)

### Innhaldsopplegg

- [Code](../../ui/Code/): Container for vising av kode i lys farge med éin-klikks kopiering
- [H1](../../ui/H1/): Sentrert tittel med metallisk fargeovergang
- [Md](../../ui/Md/): Lett og trygg Markdown-renderingskomponent
- [O](../../ui/O/): Blå ring for underoverskrifter i seksjonar

### Reine JS-verktøy

- [key](../../ui/key/): Vurdering av tastaturinndata og tilgjengeleg utløysing
- [outTap](../../ui/outTap/): Lyttar til klikk utanfor eit element
- [route](../../ui/route/): Lett éinsidesruting med History API
- [rx](../../ui/rx/): Minimalistisk behaldar for responsiv verdi og abonnement på avleidde verdiar
- [scrollHide](../../ui/scrollHide/): Gjemmer ved rulling nedover og viser ved rulling oppover
- [store](../../ui/store/): Lokalt lagring og lesing av nøkkel-verdi-par

## Test og verifisering

Køyr `bun test` i rotkatalogen til arkivet for å køyre heile testsamlinga, som dekkjer:

- Omskriving under kompilering av `$i18n`, skanning av avhengnader og validering av `.nt`
- Køyretid for komponentar utan skjerm på både Web og Lynx (inkludert språkbyte mellom trådar og varig tilstandsklasse)
- Nullvarsel-portal for Lynx-pakking av `main.lynx.bundle` for alle `ui/`-komponentar
- Totrinns distribusjonsbygging (`dl` -> `pub` -> `add`), CLI-prosess og bygging av sjølvstendig statisk demonstrasjonsside

## Oversetttingsoppsetjing

Når ein køyrer `webc tran` eller sender inn `--tran` i byggjemanninga, vert `.nt`-ord og dokument oversette ved hjelp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Døme i [i18n.nt](../../i18n.nt) i rotkatalogen til arkivet:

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

Sjå [CLI-dokumentasjonen](../../pkg/cli/i18n/zh/README.md) for fullstendig informasjon om grensesnitt i kvar underpakke og alle kommandolinjeparametrar.
