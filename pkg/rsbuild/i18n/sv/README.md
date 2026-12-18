# @webc.site/rsbuild

En kompileringsutökning, stilinspektor och gemensam bootstrappningsgenerator för [Rsbuild](https://rsbuild.dev/) riktad mot webc.

Ansvarar för att montera Stylus-kompilering och stilbegränsningskontroll mellan komponenter, skriva om `$i18n`-makron enligt komponent-/demonstrationsgränser, tillhandahålla språkpaket vid behov under utvecklingsfasen samt SSE-gränssnitt för het uppdatering, och generera körningstidssökvägsmappning och bootstrappningskod.

## Användning

Exempel från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generera konfiguration med WebC Stylus- och $i18n-kompileringsutökningar
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Verifierar komponentstilsregler (förbjuder korskomponent-@import i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Gränssnitt

### rsbuildConf

`rsbuildConf(opts = {})` genererar ett komplett Rsbuild-konfigurationsobjekt:

- `cwd`: projektets rotkatalog, standard `process.cwd()`.
- `entry`: Rsbuilds ingångspunkt, till exempel `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: utdatakatalog, relativt `cwd`, standard `'dist'`.
- `html_template`: sökväg till sidmall, gäller endast om HTML-pluginet inte är inaktiverat.
- `asset_prefix`: prefix för resursadresser; om det utelämnas används Rsbuilds standardvärde.
- `clean_dist`: om utdatakatalogen ska rensas före byggning, aktiveras standard i produktionsläge.
- `flat_hash`: om `true` placeras resurserna ut i rotkatalogen för utdatan med 12 teckens innehållshash och suffix enligt `flat_ext_li`. Detta läge används för demonstrationsförhandsgranskning och webbplatsbyggning.
- `single_bundle`: om `true` inaktiveras asynkrona kodblock, inbäddas stilar och bilder samt andra resurser konverteras till Data URL för att skapa en enda offline-paketfil.
- `imports`: Extern beroendekartläggning, där nycklarna är modulnamn eller prefix med avslutande `/`. Matchande import bevaras som naturliga ESM-externa import.
- `flat_ext_li`: Suffixlista `[js, css, font, svg, png]` i `flat_hash`-läge, standard är `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Källspråk, standard `zh`.
- `is_prod`: Anger om produktionsläge ska aktiveras, standard `false`. Vid aktivering ställs `mode: 'production'` och skickas vidare till tillägget.
- `manifest` och `demo_manifest`: Språkpaketslistor för produktionsläge, används för att generera `i18nReg` och `i18nDemo`.
- `define`: Tabell för ersättning av konstanter under kompilering.
- `disable_html`: Inaktiverar HTML-pluginet när värdet är `true`.
- `emit_manifest`: Genererar en Rsbuild-manifestfil när värdet är `true`.
- `onI18n`: Återkallningsfunktion för ordboksuppdateringar `onI18n(comp_key)`. Om den utelämnas sker uppdateringen via SSE-broadcast.
- `extra_plugins`: Lista över Rsbuild-plugins som läggs till efter WebC-plugins.
- `extra_alias`: Sökvägsalias som läggs till efter körningstidsalias och som kan skriva över inbyggda mappningar.

Konfigurationen använder alltid `web`-miljön. Vid övervakning ignoreras `.git`, `node_modules` samt `i18n`-kataloger på alla nivåer.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` exporteras från standardingången. Alla fält kan utelämnas: `cwd` är som standard `process.cwd()`, `from_lang` är som standard `zh`, `is_prod` är som standard `false` och manifestet är som standard ett tomt objekt.

Utvecklingsprefixet `DEV_I18N_PREFIX` och händelseströmsvägen `I18N_WATCH_PATH` exporteras från `@webc.site/rsbuild/const.js` och har värdena `/_i18n/` respektive `/_i18n_watch`. Pluginets beteende inkluderar:

- `stylCheck` körs innan `.styl`-filer konverteras, därefter kompileras de med `@1-/stylus`.
- Kompilerar `.pug`-mallar till DOM-uppdateringsmoduler för webbläsarsidan.
- Med `i18nFile` från `@webc.site/compile` konverteras moduler som importerar `$i18n`-makrot. Sökvägen söker uppåt efter den närmaste `i18n/<from_lang>/_.nt`-filen och trunkerar automatiskt vid gränsen till `demo/`-katalogen för att förhindra att demonstrationsfiler oavsiktligt använder komponentens egna termer.
- I produktionsläge kompileras huvudpaketets termer via `manifest` till `i18nReg`, medan demonstrationspaketets termer kompileras via `demo_manifest` till `i18nDemo`.
- Utvecklingsservern tillhandahåller gränssnittet `/_i18n/<comp_key>/<lang>.js` för kompileringsbaserad-vid-behov samt SSE-push via `/_i18n_watch`. Vid ändringar i `.nt`-filer anropas `onI18n(comp_key)`. Om den utelämnas skickas en broadcast till SSE-klienter.

### boot och runtimeMapBuild

Importera från `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Läser in de faktiska sökvägarna för `@webc.site/rsbuild/css.js` och `@webc.site/pugc/rt.js` och returnerar `{ alias, dl_map }`. `alias` används av Rsbuild för att tolka runtime-importer, `dl_map` mappar modulnamn till `[nedladdningsfilnamn, absolut sökväg]`.
- `i18nBootCode(opts)`: Genererar en sträng med språkinitieringskod. `opts` stöder följande fält:
  - `ui_root`: Komponentkatalogen som används för att lokalisera `ui/$i18n/_.js`.
  - `lang_li`: Listan över tillgängliga språk.
  - `from_lang`: Källspråket, standardvärdet är en tom sträng.
  - `lang_expr`: En uttryckssträng som skickas med som initialt språk; om den utelämnas detekteras den av runtime.
  - `lang_hash_li`: En lista med hashvärden för webbplatsens språkpaket. När den skickas med genereras `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: Prefixet för språkpaket, standardvärdet är `'/'`.
  - `dev_watch`: När den sätts till `true` importeras `devWatch` från `$i18n/dev.js` och ansluts till strömmen för heta uppdateringar.

### stylCheck och stylCompile

Importeras från `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollerar om alla filer som slutar på `/_.styl` innehåller `@import`-regler. Om referenser mellan komponenter upptäcks kastas ett strukturerat fel i formatet `[10, message]` och en anvisning ges om att importera det i `_.js`.
- `stylCompile(code, file_path)`: Utför först `stylCheck` och kompilerar sedan med `@1-/stylus` till en CSS-sträng som bevarar den ursprungliga nästlingen. Denna ingångspunkt används gemensamt för förhandsgranskning i utveckling, webbplatsbyggning och komponentdistribution.

### Stilinjektion och händelseströmmar

- `css(txt, root = globalThis.document)`: Importeras från `@webc.site/rsbuild/css.js`. Injicerar stiltext i ett angivet dokument eller Shadow Root, deduplicerar efter behållare och returnerar det injicerade `CSSStyleSheet`-objektet eller `<style>`-elementet. Returnerar `null` vid dubblett eller ogiltig input.
- `cssLoad(url, doc = globalThis.document)`: Injicerar en stilbläddslänk till `url` i dokumentet, deduplicerar efter adress och returnerar `<link>`-elementet eller `null`.
- `sseHub()`: Importeras från `@webc.site/rsbuild/sse.js` och returnerar `{ serve, broadcast, close }`. `serve(req, res)` tar över SSE-svaret, `broadcast(data = 'reload')` sänder ut ett meddelande till alla klienter, och `close()` avslutar och rensar alla anslutna klienter.
