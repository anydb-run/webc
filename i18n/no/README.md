# webc

Minimalistisk rammeverksløst funksjonelt webkomponentsystem og byggeverktøykjede.

Hver komponent lagrer kildekode, stiler, flerspråklige oppføringer og forhåndsvisningsinngang i en egen katalog; byggetrinnet støtter utdata av native ESM-produkter uten npm-avhengigheter, som kan lastes ned og endres direkte eller importeres via URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) for å omskrive `$i18n`-kall på kompileringstid; i utvikling hentes tekst etter nøkkelnavn, ved utgivelse hentes tekst etter array-indeks, og ved språkbytte oppdateres grensesnittsteksten på stedet uten å laste siden på nytt.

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

# Last ned komponenter og avhengigheter fra CDN eller lokal mappe til ext/webc uten npm (endrer ikke package.json)
webc add Copy Toast
```

Du kan også importere byggproduktet fra steg to direkte i nettleseren eller frontend-koden via en nett-URL (rene stilkomponenter importeres kun for sideeffekter):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakkestruktur

- [@webc.site/3d](../../pkg/3d/): WGSL-shaderkompressor, Rspack-laster og WebGPU-valideringsverktøy for benchmarking, se [3D-verktøydokumentasjon](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Kommandolinjeverktøy som integrerer generering av komponentgrunnstruktur, feilsøking, oversettelse, bygging i to trinn, nedlasting uten npm og pakking av statiske nettsteder
- `$i18n`-kompilator for abstrakte syntakstrær, skanner for importerte avhengigheter og validator for kompilering av `.nt`-språkpakker
- [@webc.site/pugc](../../pkg/pugc/)：Pug-malingskompiler, genererer server-side HTML-renderingsfunksjoner og klient-side moduler for inkrementell DOM
- [Rsbuild](https://rsbuild.dev/)-plugin som integrerer Stylus-validering, generator for felles oppstart og kompilering og transformering av `$i18n`
- [@webc.site/site](../../pkg/site/): Motor for statiske nettsteder og demopakking basert på Pug og Markdown, se [nettstedsbyggingssgrensesnitt](../../pkg/site/i18n/zh/README.md) for detaljer

## Komponentkatalog

- `ui/<modulnavn>/`: alle førsteklasses moduler som kan refereres og lastes ned uavhengig, ligger flatt under [ui/](../../ui/):
  - Rene JS-verktøy (lower camelCase-namngivning, f.eks. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) osv.): inneholder som standard bare `_.js` og `i18n/<språk>/README.md` (moduler som krever interaktiv testing, f.eks. `dom`, kan også inneholde `demo/`), ingen `_.styl`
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
- [Hero](../../ui/Hero/): Responsivt layout for første skjermbilde på forsiden
- [Lg](../../ui/Lg/): grunnmateriale og design-tokens i flytende glass
- [Load](../../ui/Load/): Ren CSS-ringlasteanimasjon og plassholderbeholder

### Interaksjonskomponenter

- [Bar](../../ui/Bar/) Topplasteprosessstolke med forsinket visning
- [Back](../../ui/Back/): rund tilbakeknapp i mattslept glass
- [Box](../../ui/Box/): modalt popup-vindu (støtter overlegg, lukkeknapp og lukking med Esc)
- [BoxMd](../../ui/BoxMd/) Viser flerspråklige Markdown-dokumenter i et popup-vindu
- [Auth](../../ui/Auth/) Administrerer sessjoner for flere kontoer og kobler inn e-post, mobil, tredjepartslogging, registrering og passordgjenopprettelse etter behov
- [Captcha](../../ui/Captcha/) Integrer klikkbasert captcha via callback, støtter innebygd, popup og offline-demo
- [Captcha.api](../../ui/Captcha.api/) Integrer captcha via binær HTTP, med tilhørende eksempler for Bun-server
- [Card](../../ui/Card/): sømløse kort og lister i mattslept glass
- [CmdTab](../../ui/CmdTab/): Beholder for fanebryting mellom kommandolinje og installasjonskilde
- [Copy](../../ui/Copy/): Komponent for én-klikks kopieringsknap i ikonform (med boblehint og automatisk tilbakestilling)
- [Http404](../../ui/Http404/) Tilbyr en interaktiv 404-sida og en tilbake-lenke
- [I18n](../../ui/I18n/): Knapp for språkbytte og valgpopup med virtuell rulling
- [Input](../../ui/Input/): Inndatafelt i flytende glass med flytende etikett (støtter RTL og feiltilstand)
- [InputCode](../../ui/InputCode/) Sender verifikasjonskode og administrerer gjenutsend-tidtellere per konto
- [InputPassword](../../ui/InputPassword/) Passordfelt som kan veksle mellom synlig og skjult visning
- [Menu](../../ui/Menu/): Navigasjonsmeny i sidepanelet med frostet glass
- [Nav](../../ui/Nav/): Gjennomsiktig, flytende og fastnålt navigasjonsfelt
- [NavMenu](../../ui/NavMenu/): Responsivt toppnavigasjonsfelt og uttrekkbar meny for mobil
- [LinkMenu](../../ui/LinkMenu/) Toppnavigasjonsmeny for eksterne lenker, støtter plattformikoner og direkte lenke til enkeltmål
- [Pop](../../ui/Pop/): Lettvektskomponent for flytende boblehint i glassutseende
- [Scroll](../../ui/Scroll/): Lettvektsbeholder for rullefelt med virtuell overlapping
- [Search](../../ui/Search/): Komponent for søk i det globale kommandopanelet (støtter språkbytte uten sideoppdatering)
- [DropMenu](../../ui/DropMenu/) Utbreder handlinger via en triangelknapp, med støtte for tastaturnavigasjon og rullbar beholder
- [DropChoice](../../ui/DropChoice/) Enkeltvelg nedtrekkmeny med pil til venstre som markerer gjeldende valg
- [DropGrid](../../ui/DropGrid/) Utbreder en automatisk organisert ikonmeny via en triangelknapp
- [DropBar](../../ui/DropBar/) Samler ikonknapper som ikke får plass i linjebredden inn i en meny
- [Select](../../ui/Select/): Nedtrekksvelger i flytende glass (støtter dynamisk oppdatering av alternativer)
- [Side](../../ui/Side/): Uttrekkbare paneler i frostet glass som glir ut fra venstre eller høyre
- [Tab](../../ui/Tab/): Fanebrytingskomponent (støtter sømløse innbuktete hjørner, oppdatering av faner og persistens)
- [TagFilter](../../ui/TagFilter/) Filtrerer tidslinjekort etter tags
- [Timeline](../../ui/Timeline/): Sidemeny for tidslinje over blogginnlegg gruppert etter år, samt uttrekkbar meny for mobil
- [Toast](../../ui/Toast/): Stablede lette varslingslinjer (støtter normal og feiltilstand)
- [Toc](../../ui/Toc/): Flytende innholdsfortegnelsespanel som følger teksten og markerer punkter ved rulling

### Innholdslayout

- [Code](../../ui/Code/): Beholder for visning av kode i lys stil med én-klikks kopiering
- [H1](../../ui/H1/): Sentrert tittel med metallisk gradient
- [Md](../../ui/Md/): Lettvekts og sikker Markdown-gjengivelseskomponent (med knapp for kopiering av hydrerte kodeblokker)
- [O](../../ui/O/): Blå sirkel som deler inn underoverskrifter

### 3D-ressurser

- [Logo3d](../../ui/Logo3d/): 3D-logo på forsiden med innfarts-skjær, fjær-hover og gjenoppspill ved klikk
- [Stage3d](../../ui/Stage3d/): Beholder for å bytte mellom 3D-canvas og statisk reservebilde
- [Text3d](../../ui/Text3d/): Flerspråklig 3D-tekstrendering
- [TextReveal](../../ui/TextReveal/): Tekstvisningsanimasjon bokstav for bokstav og ord for ord
- [Word3d](../../ui/Word3d/): 3D-ordlogo synkronisert med ikon

### Verktøy i ren JS

- [$i18n](../../ui/$i18n/) Laster inn språkpakker, bytter språk og abonnerer på endringer i ordlager, se [flerspråklig runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Gjenbruk av noder, hendelser og fjernelsesfunksjoner
- [ease](../../ui/ease/): Animasjonsprogresjon, interpolasjon og easing-funksjoner
- [key](../../ui/key/): Vurdering av tastaturinndata og tilgjengelighetsutløsing
- [lazyMount](../../ui/lazyMount/): Lat montering ved kryssing av synsfeltet for ressurskrevende demonstrasjoner eller moduler
- [link](../../ui/link/): Blokkering av lenker til samme domene og merking av eksterne lenker med `_blank`
- [markdown](../../ui/markdown/): Markdown-parser basert på tilstandsautomat uten regulære uttrykk, med sikkerhetsfilter
- [math](../../ui/math/): TeX-til-MathML-kompiler som lastes ved behov, uten regulære uttrykk
- [net](../../ui/net/): Konfigurerer nettstedets API-prefiks, overføringsfunksjoner og HTTP-feilkallbacker
- [outTap](../../ui/outTap/): Lytter til klikk utenfor et element
- [router](../../ui/router/) Behandler klientrute, sidoslasting og visningsskifte
- [rx](../../ui/rx/): Minimalistisk beholder for reaktive verdier og deriverte abonnementer
- [scrollHide](../../ui/scrollHide/): Skjuler ved rulling nedover og viser ved rulling oppover
- [scrollSpy](../../ui/scrollSpy/): Overvåker posisjonen til dokumentoverskrifter under rulling
- [store](../../ui/store/): Lokal persistens for lesing og skriving av nøkkel-verdi-par
- [textFit](../../ui/textFit/): Måling på offscreen-canvas og dynamisk skriftstørrelsetilpasning
- [textSegment](../../ui/textSegment/): Tekstdeling etter ord og grafemer
- [wgpu](../../ui/wgpu/): Lette WebGPU-runtimeprimitiver og delte shader-segmenter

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
