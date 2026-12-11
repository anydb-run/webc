# webc

Minimalistisk rammeverksløst funksjonelt webkomponentsystem og byggeverktøykjede.

Hver komponent lagrer kildekode, stiler, flerspråklige oppføringer og forhåndsvisningsinngang i en egen katalog; byggetrinnet støtter utdata av native ESM-produkter uten npm-avhengigheter, som kan lastes ned og endres direkte eller importeres via URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) skrives `$i18n`-kall om ved kompilering til oppslag i språkpakker etter posisjonsindeks; ved språkbytte oppdateres grensesnittteksten på stedet uten å laste siden på nytt.

I utviklingsfasen lastes oppføringer per komponent etter behov, med støtte for hot-oppdatering; uavhengige publiseringspakker og komponentdemoer laster dovent de tilhørende språkpakkene per komponent etter behov; hovedtekstene for hele nettstedet slås sammen per språk til innholdshash-filer, som valgfritt kan lastes opp til objektlagring eller skrives til en lokal katalog.

## Utviklingsguide

- [Komponentutviklingsflyt](./dev.md): firesjikts gjenbruksarkitektur, oppretting med scaffold, logikkutvikling og godkjenningsflyt
- [Stil og sømløs designspesifikasjon](./styl.md): `Lg`/`Bg`/`Btn` grunnsystem, kollisjonssikre klassenavn og retningslinjer for flytende glass
- [Veiledning for demo-utvikling og feilsøking](./demo.md): forhåndsvisning uten backend, flerspråklighet ved behov, hot-oppdatering og sjekkliste for nettleserverifisering
- [Retningslinjer for flerspråklighet ved kompilering og dokumentasjon](./i18n.md): oppføringsformat, `$i18n`-makro, responsiv oppdatering av dynamiske datakilder og oversettelse

## Installasjon

Installer kommandolinjeverktøyet globalt (forutsetter at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

Når du utvikler i kildekoden til dette repositoriet, kan du etter å ha installert avhengighetene kjøre det raskt via et skript:

```sh
bun i
bun dev
bun test
```

## Bruk

Opprett komponenter, start forhåndsvisning av komponentgalleriet, bygg en frittstående komponentpakke i to trinn, og last den ned til prosjektet som skal bruke den:

```sh
# Generer grunnstruktur for en ny komponent
webc new Alert

# Start forhåndsvisning av komponentgalleriet med alle komponenter (åpne http://127.0.0.1:3000 i nettleseren)
webc dev

# Start isolert feilsøking av én komponent (åpne http://127.0.0.1:3000 i nettleseren)
webc dev Copy

# Bygg og forhåndsvis et frittstående, statisk komponentgalleri lokalt (HTML + Islands + demonstrasjon av utsatt innlasting av språkpakker)
webc site --preview

# Trinn 1: Bygg en lesbar og nedlastbar komponent uten npm-avhengigheter til dist/dl
webc dl

# Trinn 2: Bygg en todelt pakke med nettbaserte URL-referanser og npm-publisering fra dist/dl til dist/pub
webc pub

# Last ned komponenten og avhengighetene dens fra et CDN eller en lokal katalog til src/ui uten bruk av npm (uten å endre package.json)
webc add Copy Toast -o src/ui
```

Du kan også importere byggproduktet fra steg to direkte i nettleseren eller frontend-koden via en nett-URL (rene stilkomponenter importeres kun for sideeffekter):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakkestruktur

- [@webc.site/cli](../../pkg/cli/): Kommandolinjeverktøy som integrerer generering av komponentgrunnstruktur, feilsøking, oversettelse, bygging i to trinn, nedlasting uten npm og pakking av statiske nettsteder
- `$i18n`-kompilator for abstrakte syntakstrær, skanner for importerte avhengigheter og validator for kompilering av `.nt`-språkpakker
- flerspråklig tilstandsadministrasjon, global buss på tvers av instanser, kringkasting på tvers av faner og behovslaster ved kjøretid
- [Rsbuild](https://rsbuild.dev/)-plugin som integrerer Stylus-validering, generator for felles oppstart og kompilering og transformering av `$i18n`
- motor for statiske nettsteder og demonstrasjonsunderpakker basert på Pug og Markdown uten regulære uttrykk (inkludert nettstedskart, RSS, RealFavicon og historisk tidslinje)

## Komponentkatalog

- `ui/<modulnavn>/`: alle førsteklasses moduler som kan refereres og lastes ned uavhengig, ligger flatt under [ui/](../../ui/):
  - Reine JS-verktøy (liten kamelnavngivning, f.eks. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) osv.): Inneholder som standard kun `_.js` og `i18n/<språk>/README.md` (moduler som krever interaktiv testing, f.eks. `dom`, kan også inkludere `demo/`), ingen `_.styl`
  - Grunnleggende stilkomponenter (`style`-klasse, stor kamelnavngivning): Inneholder kun `_.styl` og en sideeffekt-inngangsfil `_.js` uten noen JS-eksport (importerer sin egen stil og avhengige grunnstiler), refereres direkte via `import 'https://.../Load.js'`
  - Interaktive og typografiske komponenter (`ui`-klasse, stor kamelnavngivning): Inneholder `_.js`, `_.styl`, `i18n/<språk>/README.md` og `demo/`, eksporterer et monteringssnitt for rene funksjoner
  - `i18n/<språk>/_.nt`: ettlags flate nøkkel-verdi-oppføringer som støtter malinterpolering med [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: uavhengig forhåndsvisningsinngang og demonstrasjonsspesifikke `demo/i18n/<språk>/_.nt`-oppføringer, isoleres automatisk ved bygging av `dl`/`pub`-komponentpakker og språkpakker for hovednettstedet, og pakkes ikke inn i forsiden
- `site/`: sammenstillingslag for komponentvisningsnettstedet, se [site/](../../site/), bygger hele nettstedets skjelett og interaksjonsøyer basert på [site.nt](../../site/site.nt) og Pug-maler

## Innebygde komponenter

### Grunnstiler

- [Badge](../../ui/Badge/): merkelapper i flytende glass
- [Bg](../../ui/Bg/): bakgrunnslerret med sømløst, silkeaktig mykt lys
- [Btn](../../ui/Btn/): enhetlig knappesystem i flytende glass
- [DocGrid](../../ui/DocGrid/): Stil for dokumentnett i to eller tre kolonner
- [Lg](../../ui/Lg/): grunnmateriale og design-tokens i flytende glass
- [Load](../../ui/Load/): Ren CSS-ringlasteanimasjon og plassholderbeholder

### Interaksjonskomponenter

- [Back](../../ui/Back/): rund tilbakeknapp i mattslept glass
- [Box](../../ui/Box/): modalt popup-vindu (støtter overlegg, lukkeknapp og lukking med Esc)
- [Captcha](../../ui/Captcha/): avhengighetsfri binær visuell interaktiv captcha og popup-flyt
- [Card](../../ui/Card/): sømløse kort og lister i mattslept glass
- [CmdTab](../../ui/CmdTab/): Beholder for fanebryting mellom kommandolinje og installasjonskilde
- [Copy](../../ui/Copy/): Komponent for én-klikks kopieringsknap i ikonform (med boblehint og automatisk tilbakestilling)
- [I18n](../../ui/I18n/): Knapp for språkbytte og valgpopup med virtuell rulling
- [Input](../../ui/Input/): Inndatafelt i flytende glass med flytende etikett (støtter RTL og feiltilstand)
- [Menu](../../ui/Menu/): Navigasjonsmeny i sidepanelet med frostet glass
- [Nav](../../ui/Nav/): Gjennomsiktig, flytende og fastnålt navigasjonsfelt
- [NavMenu](../../ui/NavMenu/): Responsivt toppnavigasjonsfelt og uttrekkbar meny for mobil
- [Pop](../../ui/Pop/): Lettvektskomponent for flytende boblehint i glassutseende
- [Scroll](../../ui/Scroll/): Lettvektsbeholder for rullefelt med virtuell overlapping
- [Search](../../ui/Search/): Komponent for søk i det globale kommandopanelet (støtter språkbytte uten sideoppdatering)
- [Select](../../ui/Select/): Nedtrekksvelger i flytende glass (støtter dynamisk oppdatering av alternativer)
- [Side](../../ui/Side/): Uttrekkbare paneler i frostet glass som glir ut fra venstre eller høyre
- [Tab](../../ui/Tab/): Fanebrytingskomponent (støtter sømløse innbuktete hjørner, oppdatering av faner og persistens)
- [Timeline](../../ui/Timeline/): Sidemeny for tidslinje over blogginnlegg gruppert etter år, samt uttrekkbar meny for mobil
- [Toast](../../ui/Toast/): Stablede lette varslingslinjer (støtter normal og feiltilstand)
- [Toc](../../ui/Toc/): Flytende innholdsfortegnelsespanel som følger teksten og markerer punkter ved rulling

### Innholdslayout

- [Code](../../ui/Code/): Beholder for visning av kode i lys stil med én-klikks kopiering
- [H1](../../ui/H1/): Sentrert tittel med metallisk gradient
- [Md](../../ui/Md/): Lettvekts og sikker Markdown-gjengivelseskomponent (med knapp for kopiering av hydrerte kodeblokker)
- [O](../../ui/O/): Blå sirkel som deler inn underoverskrifter

### Verktøy i ren JS

- [key](../../ui/key/): Vurdering av tastaturinndata og tilgjengelighetsutløsing
- [lazyMount](../../ui/lazyMount/): Lat montering ved kryssing av synsfeltet for ressurskrevende demonstrasjoner eller moduler
- [link](../../ui/link/): Blokkering av lenker til samme domene og merking av eksterne lenker med `_blank`
- [markdown](../../ui/markdown/): Markdown-parser basert på tilstandsautomat uten regulære uttrykk, med sikkerhetsfilter
- [math](../../ui/math/): TeX-til-MathML-kompiler som lastes ved behov, uten regulære uttrykk
- [outTap](../../ui/outTap/): Lytter til klikk utenfor et element
- [pjax](../../ui/pjax/): Smidig bytter for hovedområdet på siden uten full sideoppdatering
- [rx](../../ui/rx/): Minimalistisk beholder for reaktive verdier og deriverte abonnementer
- [scrollHide](../../ui/scrollHide/): Skjuler ved rulling nedover og viser ved rulling oppover
- [scrollSpy](../../ui/scrollSpy/): Overvåker posisjonen til dokumentoverskrifter under rulling
- [store](../../ui/store/): Lokal persistens for lesing og skriving av nøkkel-verdi-par

## Testing og validering

Kjør `bun test` i rotmappen for depotet for å kjøre hele testsuiten, som dekker:

- `$i18n`-overskriving under kompilering, avhengighetsskanning, isolering av grenser for oppføringer i `demo/` og validering av `.nt`
- Kjøretid for hodeløse komponenter, Markdown- og MathML-parsere uten regulære uttrykk samt sanntids språkbytte
- To-trinns distribusjonsbygging (`dl` -> `pub` -> `add`), CLI-prosess og bygging av uavhengig statisk visningsside

## Oversettelseskonfigurasjon

Når du kjører `webc tran` eller sender med `--tran` i byggkommandoen, oversettes `.nt`-oppføringer og dokumenter ved hjelp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Eksempel på [i18n.nt](../../i18n.nt) i rotmappen for depotet:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Wildcard for kataloger som skal skannes for oversettelser
- `from`: Koden for kildespråket
- `to`: Liste over koder for målspråkene; hvis utelatt, oversettes til alle målspråkene innebygd i verktøyet

Se [CLI-dokumentasjonen](../../pkg/cli/i18n/zh/README.md) for detaljert informasjon om grensesnittene i hver underpakke og fullstendig liste over kommandolinjeparametere.
