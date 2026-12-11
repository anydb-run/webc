# webc

Minimalistisk rammefritt funksjonelt Web-komponentsystem og byggverktøykjede.

Kvar komponent vert lagra i ein eigen mappe som inneheld kjeldekode, stilar, fleirspråklege opptekningar og forhåndsvising; byggjefasen støttar utskrift av native ESM-produkt med null npm-avhengigheiter som kan lastast ned og endrast direkte, eller importast via online-URL med `import`.

Basert på [oxc-parser](https://www.npmjs.com/package/oxc-parser) skriv ein om `$i18n`-kall under kompilering til tilgang til språkpakkar ved hjelp av posisjonsindeks, slik at grensesnittsteksten oppdaterast på staden når språket skiftast, utan at sida må lastast på nytt.

Under utvikling lastar ein inn terma på behovsgrunnlag per komponent og støttar varmoppdatering; frittståande publiseringspakkar og komponentdemonstrasjonar lastar kvar for seg dei tilsvarende språkpakkane på behovsgrunnlag per komponent; hovudtekstane for heile staden blir slått saman etter språk til innhaldshashfilar som kan lastast opp til objektlagring eller skrivast til ein lokal katalog.

## Utviklingsrettleiing

- [Komponentutviklingsprosess](./dev.md): firelags gjenbruksarkitektur, skjelettoppsetjing, logikkutvikling og akseptaringsprosess
- [Stil- og sømlaus designrettleiing](./styl.md): `Lg`/`Bg`/`Btn`-grunnsystem, konfliktfrie klassenamn og flytande glas-standarden
- [Vegleiing for skriving og feilsøking av demonstrasjonar](./demo.md): førehandsvising utan backend, fleirspråk på behovsgrunnlag, varmoppdatering og godkjenningsliste for nettlesar
- [Kompilertids-flerspråk og dokumentasjonsreglar](./i18n.md): format for ordbokinnslag, makroen `$i18n`, responsiv oppdatering av dynamiske datakjelder og omsetjing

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

# Bygg og førehandsvis ein frittståande statisk demonstrasjonsstad lokalt (HTML + Islands + demonstrasjonar som lastar språkpakkar på behovsgrunnlag)
webc site --preview

# Første steg: Bygg ein nedlastbar komponent som er lesbar og ikkje krev npm-avhengnader, til dist/dl
webc dl

# Bygg eit todelt pakke med nett-URL-referansar og npm-publisering frå dist/dl og lag han i dist/pub
webc pub

# Last ned komponentar og avhengnader frå CDN eller ein lokal katalog til src/ui utan å endre package.json
webc add Copy Toast -o src/ui
```

Du kan òg importere byggproduktet frå steg to direkte i nettlesaren eller i frontend-koden via ein nett-URL (reine stilkomponentar blir berre importerte for sideeffektane sine):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakkestruktur

- [@webc.site/cli](../../pkg/cli/): kommandolinjeverktøy som integrerer byggjerammeverk, feilsøking, omsetjing, totrinsbygg, null nedlasting frå npm og pakking av statiske stader
- [@webc.site/compile](../../pkg/compile/): kompilator for abstrakt syntakstre for `$i18n`, skannar for importavhengnader og validerer kompilering av språkpakkar i `.nt`-format
- [@webc.site/i18n](../../pkg/i18n/): fleirspråkleg tilstandsstyring, global buss på tvers av instansar, kringkasting mellom faner og behovsstyrt lastar ved køyringstid
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin som integrerer Stylus-validering, generator for felles innleiing og kompileringsomforming av `$i18n`
- [@webc.site/site](../../pkg/site/): motor for statiske stader og demonstrasjonspakkar basert på Pug og Markdown utan regulære uttrykk (med sidemelding, RSS, RealFavicon og historisk tidslinje)

## komponentkatalog

- `ui/<modulnamn>/`: Alle modular som kan refererast og lastast ned sjølvstendig, ligg flatt under [ui/](../../ui/):
  - Reine JS-verktøy (med liten kamelnamngjeving, til dømes [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) osv.): Som standard inneheld dei berre `_.js` og `i18n/<språk>/README.md` (modular som krev interaktiv prøvebruk, til dømes `dom`, kan òg ha med `demo/`), utan `_.styl`
  - Grunnleggjande stilkomponentar (`style`-klasse, med stor kamelnamngjeving): Inneheld berre `_.styl` og ein sideeffekt-inngangsfil `_.js` utan nokon JS-eksport (importerer sin eigen stil og avhengige grunnstil), referert direkte med `import 'https://.../Load.js'`
  - Interaktive og typografiske komponentar (`ui`-klasse, med stor kamelnamngjeving): Inneheld `_.js`, `_.styl`, `i18n/<språk>/README.md` og `demo/`, og eksporterer eit monteringssgrensesnitt for reine funksjonar
  - `i18n/<språk>/_.nt`：Flatte, éinplan nøkkel–verdi-inngångar, med stutt for skabeloninterpolering via [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: frittståande førehandsvisingsinngang og demonstrasjonsspesifikke terma i `demo/i18n/<språk>/_.nt`; blir isolert automatisk ved bygg av komponentpakkar for `dl`/`pub` og språkpakkar for hovudstaden, og blir ikkje pakka inn i startsida
- `site/`: monteringslag for komponentvisingsstaden, sjå [site/](../../site/); byggjer heile staderammen og interaksjonsøyane basert på [site.nt](../../site/site.nt) og Pug-mallar

## Innbygde komponentar

### Grunnstilar

- [Badge](../../ui/Badge/): merkelapp med flytande glas
- [Bg](../../ui/Bg/): Sømlaus bakgrunn med silkeaktig, mjukt lys
- [Btn](../../ui/Btn/): Einingssystem for knappar med flytande glas
- [DocGrid](../../ui/DocGrid/): stil for dokumentrutenett med to eller tre kolonnar
- [Lg](../../ui/Lg/): Grunnmaterialar og designtoken for flytande glas
- [Load](../../ui/Load/): Rein CSS-ringformet lasteanimasjon og plasshaldarkontainer

### Interaktive komponentar

- [Back](../../ui/Back/): Rund tilbakeknapp med matt glas
- [Box](../../ui/Box/): Modalt oppslagvindu (støttar overlag, lukkeknapp og lukking med Esc)
- [Captcha](../../ui/Captcha/): avhengnadsfri binær visuell interaktiv CAPTCHA og popup-prosess
- [Card](../../ui/Card/): Sømlause kort og lister med matt glas
- [CmdTab](../../ui/CmdTab/): behaldar for byte mellom kommandolinje og installasjonskjelde
- [Copy](../../ui/Copy/): Komponent for knapp med ikon for éin-klikks kopiering (med boblevarsel og automatisk tilbakestilling)
- [I18n](../../ui/I18n/): Knapp for byte av språk og oppslagvindu for rulling med virtuell rulling
- [Input](../../ui/Input/): inndatafelt med flytande etikett i flytande glas (støttar RTL og feiltilstand)
- [Menu](../../ui/Menu/): sidepanelmeny med frostet glas
- [Nav](../../ui/Nav/): Gjennomsiktig, svevande navigasjonslinje som festar seg øvst
- [NavMenu](../../ui/NavMenu/): responsivt toppmenypanel og skuffemeny for mobil
- [Pop](../../ui/Pop/): Lett komponent for oppslag med boble og glaseffekt
- [Scroll](../../ui/Scroll/): lettvektig behaldar for virtuell overlagd rullebjelke
- [Search](../../ui/Search/): Komponent for søk i global kommandopanel (støttar språkbyte utan sideoppdatering)
- [Select](../../ui/Select/): Nedtrekksveljar med flytande glas (støttar dynamisk oppdatering av alternativ)
- [Side](../../ui/Side/): skuffpanel med frostet glas som glir ut til venstre eller høgre
- [Tab](../../ui/Tab/): komponent for byte mellom faner (støttar sømlause innskråa hjørne, oppdatering av faner og varigheit)
- [Timeline](../../ui/Timeline/): sidepanel og mobilskuff for ei tidslinje over blogginnlegg grupperte etter år
- [Toast](../../ui/Toast/): Stapla, lett varslingslinje (støttar vanleg og feiltilstand)
- [Toc](../../ui/Toc/): flytande innhaldspanel som følgjer teksten og markerar posisjonen ved rulling

### Innhaldsopplegg

- [Code](../../ui/Code/): Container for vising av kode i lys farge med éin-klikks kopiering
- [H1](../../ui/H1/): Sentrert tittel med metallisk fargeovergang
- [Md](../../ui/Md/): lett og trygg Markdown-renderingskomponent (med knapp for kopiering av hydrerte kodeblokker)
- [O](../../ui/O/): Blå ring for underoverskrifter i seksjonar

### Reine JS-verktøy

- [key](../../ui/key/): Vurdering av tastaturinndata og tilgjengeleg utløysing
- [lazyMount](../../ui/lazyMount/): lastar ressurskrevjande demonstrasjonar eller modular inn på behovsgrunnlag ved kryssing av synsfeltet
- [link](../../ui/link/): blokkerer lenkjer til same domene og markerer eksterne lenkjer med `_blank`
- [markdown](../../ui/markdown/): Markdown-parser basert på ein tilstandsautomat utan regulære uttrykk, med tryggleiksfilter
- [math](../../ui/math/): TeX-til-MathML-kompilerer utan regulære uttrykk som lastar inn på behovsgrunnlag
- [outTap](../../ui/outTap/): Lyttar til klikk utanfor eit element
- [pjax](../../ui/pjax/): glatt byte av hovudområdet på sida utan fullsideoppfrisking
- [rx](../../ui/rx/): Minimalistisk behaldar for responsiv verdi og abonnement på avleidde verdiar
- [scrollHide](../../ui/scrollHide/): Gjemmer ved rulling nedover og viser ved rulling oppover
- [scrollSpy](../../ui/scrollSpy/): følgjer med på rulling og registrerer posisjonen til dokumentoverskrifter
- [store](../../ui/store/): Lokalt lagring og lesing av nøkkel-verdi-par

## Test og verifisering

Køyr `bun test` i rotkatalogen til arkivet for å køyre heile testsamlinga, som dekkjer:

- Omskriving under kompilering av `$i18n`, avhengnadsskanning, isolering av termagrenser i `demo/` og validering av `.nt`
- Køyretid for komponentar utan hode, Markdown- og MathML-parserar utan regulære uttrykk og sanntidsbyte mellom fleire språk
- Totrinns distribusjonsbygging (`dl` -> `pub` -> `add`), CLI-prosess og bygging av sjølvstendig statisk demonstrasjonsside

## Oversetttingsoppsetjing

Når ein køyrer `webc tran` eller sender inn `--tran` i byggjemanninga, vert `.nt`-ord og dokument oversette ved hjelp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Døme i [i18n.nt](../../i18n.nt) i rotkatalogen til arkivet:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: jokkertegn-mønster for katalogar som skal skannast og oversettast
- `from`: kildekode for språket
- `to`: liste over målspråkkodar; vart utlat, vert det oversett til alle innebygde målspråk i verktøyet

Sjå [CLI-dokumentasjonen](../../pkg/cli/i18n/zh/README.md) for fullstendig informasjon om grensesnitt i kvar underpakke og alle kommandolinjeparametrar.
