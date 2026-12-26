# webc

Minimalistiskt, ramverksfritt, funktionellt webbkomponentsystem och byggverktygskedja.

Varje komponent lagras i en egen katalog med källkod, stilar, flerspråksfält och förhandsvisning; byggstadiet stödjer utmatning av nativa ESM-artefakter med noll npm-beroenden som kan laddas ner och modifieras direkt eller importeras via online-URL med `import`.

Baserat på [oxc-parser](https://www.npmjs.com/package/oxc-parser) skrivs `$i18n`-anrop om i kompileringsskedet. Under utveckling hämtas termer via nyckelnamn, vid publicering via arrayindex. Vid språkbyte uppdateras gränssnittstexten på plats utan att sidan behöver laddas om.

Vid utvecklingstid laddas fält efter behov per komponent med stöd för heta uppdateringar; oberoende publiceringspaket och komponentdemonstrationer laddar respektive språkpack lat efter behov per komponent; huvudtexter för hela sajten slås ihop per språk till innehållshashade filer, valfritt uppladdade till objectskrivhjälp eller skrivna till lokal katalog.

## Utvecklingsguide

- [Komponentutvecklingsflöde](./dev.md): fyrsätts återanvändningsarkitektur, ställningssken, logikskrivning och verifieringsflöde
- [Stilar och sömlös designstandard](./styl.md): `Lg`/`Bg`/`Btn`-bassystem, klassnamnskollisionsförebyggande och liquid glass-standard
- [Demonstrationsskrivning och felsökningsguide](./demo.md): bakgrundsfri förhandsvisning, flerspråkligt efter behov, heta uppdateringar och webbläsarverifieringslista
- [Kompileringstidsflerspråksspecifikation och dokumentation](./i18n.md): fältformat, `$i18n`-makro, reaktiv uppdatering av dynamiska datakällor och översättning

## Installation

Global installation av kommandotolken (kräver att [Bun](https://bun.sh/) installeras först):

```sh
bun i -g @webc.site/cli
```

Vid källkodsutveckling i det här repo:s kan man, efter installation av beroenden, köra snabbt via skript:

```sh
bun i
bun dev
bun test
```

## Användning

Skapa komponenter, starta förhandsvisning av visningssajten, bygg oberoende komponentpaket i två steg och ladda ner till konsumentprojektet:

```sh
# Skapa ställningssken för ny komponent
webc new Alert

# Starta förhandsvisning av visningssajten med alla komponenter (besök http://127.0.0.1:3000 i webbläsaren)
webc dev

# Starta isolerad felsökning av en enskild komponent (besök http://127.0.0.1:3000 i webbläsaren)
webc dev Copy

# Bygg och förhandsvisa oberoende statisk visningssajt lokalt (HTML + Islands + demonstriingsspråkpack med lat laddning)
webc site --preview

# Steg ett: bygg läsbara, laddbara komponenter utan npm-beroenden till dist/dl
webc dl

# Steg två: bygg tvålagspaket med online-URL-referens och npm-publicering från dist/dl till dist/pub
webc pub

# Hämta komponenter och deras beroenden från CDN eller lokal katalog till ext/webc utan npm-nedladdning (ändra inte package.json)
webc add Copy Toast
```

Du kan också importera byggartefakten från steg två direkt i webbläsaren eller i frontendkoden via en online-URL (rena stilkomponenter importeras endast som sidoeffekter):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Paketstruktur

- [@webc.site/3d](../../pkg/3d/)：WGSL-shaderkompressor, Rspack-laddare och WebGPU-valideringsbenchmarkverktyg, se [3D-verktygdokumentation](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Kommandotolken, integrerar ställningssken, felsökning, översättning, tvåstegsbygge, noll-npm-laddning och statiskt sajtbyggeflöde
- [@webc.site/compile](../../pkg/compile/): `$i18n`-abstrakt-syntaxträd-kompilator, importberoendeskanner och `.nt`-språkpackkompileringsvaliderare
- [@webc.site/pugc](../../pkg/pugc/): Pug-mallkompilator som genererar server-side HTML-renderingsfunktioner och klient-side moduler för inkrementell DOM-uppdatering
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin som integrerar Stylus-validering, publik bootstrapgenerator och `$i18n`-kompileringsomvandling
- [@webc.site/site](../../pkg/site/): Motor för statiska webbplatser och demonstrationspaket baserad på Pug och Markdown. Se [gränssnitt för webbplatsbyggning](../../pkg/site/i18n/zh/README.md) för detaljer.

## Komponentkatalog

- `ui/<modulnamn>/`: Alla förstklassmoduler som kan refereras och laddas ner oberoende ligger enhetligt platt under [ui/](../../ui/):
  - Verktyg i ren JS (camelCase-namn, t.ex. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Innehåller som standard endast `_.js` och `i18n/<språk>/README.md` (moduler som kräver interaktiv testning, t.ex. `dom`, kan även inkludera `demo/`). Inga `_.styl`-filer.
  - Grundläggande stilkomponenter (klassen `style`, PascalCase-namngivning): innehåller endast `_.styl` samt en sidoeffekt-ingång `_.js` utan några JS-exporter (importerar sin egen stil och de grundstilar den är beroende av), refereras direkt via `import 'https://.../Load.js'`
  - Interaktiva komponenter och layoutkomponenter (klassen `ui`, PascalCase-namngivning): innehåller `_.js`, `_.styl`, `i18n/<språk>/README.md` och `demo/`, och exporterar ett monteringsgränssnitt som ren funktion
  - `i18n/<språk>/_.nt`: Enhetslager platta nyckel-värde-fält, stödjer [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-mallinterpolation
  - `demo/`: Oberoende förhandsvisningsingång och demonstrationsspecifika `demo/i18n/<språk>/_.nt`-fält, automatiskt isolerade vid bygge av `dl`/`pub`-komponentpaket och huvudsaajtens språkpack, ingår ej i startsajten
- `site/`: Sammansättningslager för komponentvisningssajt, se [site/](../../site/), bygger samman hel sajtens ryggrygg och interaktiva öar baserade på [site.nt](../../site/site.nt) och Pug-mallar

## Inbyggda komponenter

### Basstilar

- [Badge](../../ui/Badge/): Liquid glass armband och etikett
- [Bg](../../ui/Bg/): Sömlös silke mjukljus canvas-bakgrund
- [Btn](../../ui/Btn/): Liquid glass enad knappsystem
- [DocGrid](../../ui/DocGrid/): Layoutstilar för dokument med två eller tre kolumner
- [Hero](../../ui/Hero/)：Responsivt layoutmönster för startsidans första skärm
- [Lg](../../ui/Lg/): Liquid glass basmaterial och designtokens
- [Load](../../ui/Load/): cirkulär laddningsanimation i ren CSS och platshållarbehållare

### Interaktiva komponenter

- [Bar](../../ui/Bar/): Laddningsfält i toppen med fördröjd visning.
- [Back](../../ui/Back/): Rund frostig glas tillbaka-knapp
- [Box](../../ui/Box/): Modalt popurruta (stödjer overlay, stäng-knapp och Esc för att stänga)
- [BoxMd](../../ui/BoxMd/): Visar flerspråkiga Markdown-dokument i en popup.
- [Auth](../../ui/Auth/): Hanterar sessioner för flera konton med integrering av e-post, mobilnummer, tredjepartsinloggning, registrering och lösenordsåterställning efter behov.
- [Captcha](../../ui/Captcha/) Anslut en klickcaptcha via callback, stöder inbäddad, popup och offlinedemo
- [Captcha.api](../../ui/Captcha.api/) Anslut en captcha via binär HTTP, med tillhörande exempel på Bun-server
- [Card](../../ui/Card/): Sömlös frostig glas kort och listor
- [CmdTab](../../ui/CmdTab/): Behållare för växling mellan kommandorad- och installationskällflikar
- [Copy](../../ui/Copy/): Komponent för klicka-och-kopiera-ikonknapp (med bubbelnotis och automatisk återställning)
- [Http404](../../ui/Http404/): Tillhandahåller en interaktiv 404-sida med återgångslänkar.
- [I18n](../../ui/I18n/): Knapp för språkväxling och popup med virtuellt rullningsval
- [Input](../../ui/Input/): Inmatningsruta med flytande etikett och glasliknande design (stödjer RTL och felstatus)
- [InputCode](../../ui/InputCode/): Skickar verifieringskoder och hanterar nedräkning för omförsändning per konto.
- [InputPassword](../../ui/InputPassword/): Lösenfält där visning och döljning kan växlas.
- [Menu](../../ui/Menu/): Sidomeny för navigering i frostat glas
- [Nav](../../ui/Nav/): Transparent, flytande och fäst navigeringsfält
- [NavMenu](../../ui/NavMenu/): Responsivt övre navigeringsfält och lådmeny för mobiler
- [LinkMenu](../../ui/LinkMenu/) Toppmeny för externa länkar, stöder plattformsikoner och direktlänk till en enskild länk
- [Pop](../../ui/Pop/): Lättviktskomponent för flytande glasliknande bubbelnotiser
- [Scroll](../../ui/Scroll/): Lättviktsbehållare med virtuella överlagrade rullningsfält
- [Search](../../ui/Search/): Global sökkomponent i kommandopanelen (stödjer språkväxling utan sidouppdatering)
- [DropMenu](../../ui/DropMenu/): Fäller ut åtgärder med en triangelknapp, stöder tangentbordsnavigering och rullningsbar behållare.
- [DropChoice](../../ui/DropChoice/): Enkelvalsrullgardinsmeny med pil till vänster som markerar det aktuella alternativet.
- [DropGrid](../../ui/DropGrid/): Fäller ut en automatiskt arrangerad ikonmeny med en triangelknapp.
- [DropBar](../../ui/DropBar/): Fäller in ikonknappar som inte får plats i menyn baserat på radbredd.
- [Select](../../ui/Select/): Rullgardinsmeny med glasliknande design (stödjer dynamisk uppdatering av alternativ)
- [Side](../../ui/Side/): Frostat glas-panel som dras ut från vänster eller höger
- [Tab](../../ui/Tab/): Komponent för flikväxling (stödjer sömlösa inåtbuktande hörn, flikuppdateringar och persistent lagring)
- [TagFilter](../../ui/TagFilter/): Filtrerar tidslinjekort efter taggar.
- [Timeline](../../ui/Timeline/): Sidomeny med tidslinje för blogginlägg grupperade efter år, samt lådstil för mobiler
- [Toast](../../ui/Toast/): Staplad lättviktskomponent för meddelanderader (stödjer vanliga meddelanden och felstatus)
- [Toc](../../ui/Toc/): Flytande innehållsförteckning som följer med texten och markerar aktuellt avsnitt

### Innehållslayout

- [Code](../../ui/Code/): Behållare för visning av kod i ljus stil med klicka-och-kopiera-funktion
- [H1](../../ui/H1/): Centrerad rubrik med metallisk gradient
- [Md](../../ui/Md/): Lättviktskomponent för säker Markdown-rendering (med knapp för att kopiera hydrerade kodblock)
- [O](../../ui/O/): Blå ring som avgränsar underrubriker

### 3D-resurser

- [Logo3d](../../ui/Logo3d/)：3D-logotyp på webbplatsens startsida, med inkommand snett klipp, studsande hover och återuppspelning vid klick
- [Stage3d](../../ui/Stage3d/)：Växlingscontainer för 3D-kanvas och statisk fallback-bild
- [Text3d](../../ui/Text3d/)：3D-textrendering med flerspråkstöd
- [TextReveal](../../ui/TextReveal/)：Tecken- och ordvis avtäckningsanimation
- [Word3d](../../ui/Word3d/)：3D-ordmärke synkroniserat med ikon

### Rena JS-verktyg

- [$i18n](../../ui/$i18n/): Laddar språkpaket, byter språk och prenumererar på ändringar i översättningstermer. Se [flerspråkig runtime](../../ui/$i18n/i18n/zh/README.md) för detaljer.

- [dom](../../ui/dom/): Återanvänder noder, händelister och avregistreringsfunktioner.
- [ease](../../ui/ease/)：Animationsprogress, interpolation och easing-funktioner
- [key](../../ui/key/): Bedömning av tangentbordsinmatning och tillgänglighetsanpassad aktivering
- [lazyMount](../../ui/lazyMount/): Laddning vid korsning av viewport för resurskrävande demonstrationer eller moduler
- [link](../../ui/link/): Avlyssning av länkar inom samma domän och markering av externa länkar med `_blank`
- [markdown](../../ui/markdown/): Markdown-parser baserad på tillståndsmaskin utan reguljära uttryck, samt säkerhetsfilter
- [math](../../ui/math/): TeX-till-MathML-kompilator som laddas vid behov och inte använder reguljära uttryck
- [net](../../ui/net/): Konfigurerar webbplatsens API-prefix, överföringsfunktioner och HTTP-felåterkoppling.
- [outTap](../../ui/outTap/): Avlyssning av klick utanför ett element
- [router](../../ui/router/): Hanterar klientbaserad routing, sidladdning och vyväxling.
- [rx](../../ui/rx/): Minimalistisk behållare för reaktiva värden med härledda prenumerationer
- [scrollHide](../../ui/scrollHide/): Döljs vid nedåtrullning, visas vid uppåtrullning
- [scrollSpy](../../ui/scrollSpy/): Avlyssning av skrollpositioner för rubriker i dokumentet
- [store](../../ui/store/): Lokal persistent läsning/skrivning av nyckel-värde-par
- [textFit](../../ui/textFit/)：Mätning på avskild kanvas och dynamisk programmetod för anpassning av teckenstorlek
- [textSegment](../../ui/textSegment/)：Delar text efter ord och grafemen
- [wgpu](../../ui/wgpu/)：Lättviktiga WebGPU-runtimeprimitiver och delade shaderfragment

## Testning och verifiering

Kör `bun test` i rotmappen för att köra hela testsviten, som täcker:

- `$i18n`-omskrivning under kompilering, skanning av beroenden, isolering av gränser för poster i `demo/` och validering av `.nt`
- Körtid för huvudlösa komponenter, Markdown-/MathML-parser utan reguljära uttryck samt realtidsväxling mellan flera språk
- Tvåstegs distribution (`dl` -> `pub` -> `add`), CLI-flöde och byggning av en fristående statisk presentationswebbplats

## Översättningskonfiguration

När du kör `webc tran` eller skickar med `--tran` i byggkommandot översätts `.nt`-poster och dokument med hjälp av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exempel på [i18n.nt](../../i18n.nt) i rotmappen:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: Jämförelsetecken för kataloger som ska skannas för översättning
- `from`: Källspråkets kod
- `to`: Lista över målspråkskoder; om den utelämnas översätts till alla inbyggda målspråk i verktyget

För beskrivningar av gränssnitt i varje underpaket och en komplett lista över kommandoradsparametrar, se [CLI-dokumentationen](../../pkg/cli/i18n/zh/README.md).
