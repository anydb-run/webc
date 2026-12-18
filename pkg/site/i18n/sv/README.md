# Gränssnitt för webbplatskonstruktion

Bygg webbplatskonfigurationer, Markdown-dokument, komponentdemonstrationer och publika resurser till en distribuerbar statisk webbplats och lägg samtidigt ut interaktiva öar, språkpaket, webbplatskartor och ikoner som laddas vid behov. Stöder lägena `page`, `app` och `s3`.

Importera `init` från `@webc.site/site` och skicka med projektets rotkatalog. Varje anrop av `init(cwd)` skapar en oberoende uppgift. Anropa `setXxx` vid behov och kör sedan `await job.build()`. Som standard läses `site/site.nt` och byggläget är `page`. Alla inställningsmetoder returnerar den aktuella uppgiften, vilket möjliggör kedjeanrop.

## Användning

Demonstrationen kommer från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Bygg statiska sidutdata utan att utföra översättning eller skriva historik
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Uppgiftsmetoder

### Indata och byggläge

- `init(cwd = process.cwd())` skapar en oberoende bygguppgift.
- `setConf(path)` anger webbplatsens konfigurationsfil; om den utelämnas läses `site/site.nt`.
- `setSiteDir(dir)` anger webbplatskatalogen, med `site` som standard.
- `setUiDir(dir)` anger komponentkatalogen; om den utelämnas används `ui_dir` eller `ui` från konfigurationen.
- `setFromLang(lang)` anger källspråket; om det utelämnas används `from` eller `zh` från konfigurationen.
- `setMode(mode)` väljer `page`, `app` eller `s3`, med `page` som standard.
- `setOut(dir)` anger rotkatalogen för utdata; om den utelämnas används `out` från konfigurationen. De faktiska utdatan placeras i `<out>/<mode>` och för `s3` dessutom i `www` under den. Byggprocessen rensar utdatakatalogen för det aktuella läget.
- `setCacheDir(dir)` anger rotkatalogen för cachelagring, med `.cache/webc-site` som standard.
- `setExt(ext)` anger filändelsen för sidlänkar, med en tom sträng som standard. Läget `app` lägger aldrig till någon filändelse.
- `setImportmap(enable = true)` styr om importmappningen från konfigurationen ska användas, med aktivering som standard.
- `setExtensionless(enable)` styr om filändelser för statiska resurser ska utelämnas. Om den utelämnas används värdet från konfigurationen; för `s3` är detta aktiverat som standard.
- `setTran(enable)` styr om översättningsåterkallningen ska anropas före byggning. Om den utelämnas används `tran` från konfigurationen.
- `setWriteHistory(enable = true)` styr om sidhistorik ska skrivas. När den inaktiveras läses endast befintlig historik.

### Statiska resurser

- `setCdnOut(dir)` anger utdatakatalogen för resurser.
- `setCdnPrefix(prefix)` anger prefixet för resursadresser och lägger till ett avslutande snedstreck om det saknas.
- `setSuffix(suffix)` anger ett enhetligt suffix. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` och `setBinSuffix` skriver över suffixet för respektive resurstyp.
- `setEmit(emit)` anpassar skrivningen av resurser. `emit(buf, kind, ext, hash)` tar emot resursinnehåll, resurstypnummer, filändelse och innehållshash och returnerar resursnyckeln. Om den utelämnas skrivs resursen till resurskatalogen; i läget `s3` anropas även `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` anger antalet samtidiga skrivoperationer för resurser.

### Förhandsgranskning och återkallningar

- `setPreview(enable)` startar en lokal förhandsgranskningstjänst efter byggning.
- `setHost(host)` och `setPort(port)` anger adressen respektive porten som förhandsgranskningstjänsten lyssnar på. Om de utelämnas används `preview.host` och `preview.port` från konfigurationen.
- `setTranslate(translate)` registrerar en översättningsfunktion. När översättning är aktiverad anropas `translate(conf)` före byggning.
- `setPublish(publish)` registrerar en funktion för komponentpublicering. I läget `page` anropas `publish(conf, cacheDir, version)`.

## Byggresultat

`await job.build()` returnerar en sammanfattning av den aktuella byggningen:

- `mode`: det aktuella byggläget.
- `out_dir` och `cdn_out_dir`: de absoluta sökvägarna till webbplatsens rotkatalog respektive katalogen för statiska resurser.
- `comp_li`: en lista över namnen på de komponenter som ingick i byggningen.
- `lang_li`: en lista över de språk som byggdes för.
- `route_li`: en lista över sidlänkar utan språkprefix.
- `lang_hash_li`: en lista med `[i18n_hash, data_hash]` för resurshashar per språk.
- `pfx_li`: prefixen för de fyra resurstyperna `[asset, data, i18n, font]`.
- `font_math_key`: adressen till matematiktypsnittet som används på sidor med formler; en tom sträng om inga sådana sidor finns.
- `emit_cnt` och `dedup_cnt`: antalet resurser som skrivits respektive efter avduplisering.
- `page_count`: antalet normaliserade sidor, exklusive språkkopior och omdirigeringssidor.
- `any_math`: om det finns sidor som kräver laddning av matematiktypsnitt.
- `favicon_generated`: om webbplatsens ikon genererades på nytt under denna byggning.
- När förhandsgranskning är aktiverad returneras även `url` och `server`. Använd `server.stop()` för att stänga av tjänsten.

## Webbplatskonfiguration

Standardkonfigurationen kommer från `site/site.nt`. Grundläggande fält:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` är webbplatsens rotadress, medan `name` och `author` används för sidornas metadata.
- `from`, `out`, `ui_dir` och `ext` tillhandahåller standardvärden för byggningen, vilka kan skrivas över av uppgiftsmetoderna.
- `pug`, `view`, `i18n`, `entry`, `history` och `public` är sökvägar relativt webbplatskatalogen eller projektets rotkatalog.
- `doc_comp` anger de komponenter som används för Markdown-dokument, med `Code`, `H1`, `Md` och `O` som standard.
- `css` är en lista över globala stilblad och ignoreras i läget `app`.
- `math.font` är typsnittsstilark som laddas på sidor med formler. `md` styr basadresser för dokumentlänkar, innehållsförteckning och bilder samt beteendet för externa länkar i nya fönster.
- `favicon` styr källfilen för webbplatsens ikon, bakgrundsfärg, marginaler, namn och temanfärg. I `app`-läge genereras ingen ikon.
- `preview.host` och `preview.port` är standardvärden för förhandsvisningstjänsten.
- `not_found.view` anger vyn för 404-sidan. Om den utelämnas kontrolleras om `pug/404.pug` existerar.

### Målkonfiguration och publicering

Avsnitten `page`, `app` och `s3` skriver över konfigurationen för respektive läge. JS-modulen som `publish` pekar på exporterar som standard objektet `{ page, app, s3 }`, vilket slås samman med den motsvarande målkonfigurationen.

- `prefix` ställer in prefixet för statiska resursadresser. `page` använder `/a/` som standard, medan `s3` måste ställas in på en adress som ligger på en annan ursprung än webbplatsen.
- `cdn_out` ställer in utdatamappen för statiska resurser, `suffix` ställer in resursändelsen och `ext` ställer in filändelsen för sidlänkar.
- `extensionless` styr om resursändelser ska utelämnas.
- `importmap` ställer in mappning för externa beroenden. Både namn och adresser måste antingen sluta på `/` eller inte sluta på `/` alls. I `app`-läge måste alla beroenden paketeras i förväg; importmappning får inte finnas kvar.
- `s3.upload` tar emot resursnyckel, innehåll och MIME-typ för att ladda upp statiska resurser. Om den utelämnas skrivs resurserna endast till den lokala mappen.

### Navigering och länkning

`nav` definierar navigeringspunkter. Varje punkt innehåller `key`, `href` och en valfri `match`. `key` motsvarar en översättningsnyckel, `href` är den exporterade sökvägen till målsidan och `match` används för att avgöra om den aktuella punkten ska markeras.

`route` definierar sidors källor och utdata. Fälten per punkt är följande:

- `src`: mall för källfilen som stöder `{lang}`, `{name}` och `{path}`. Om den utelämnas antas det att det endast finns en utdatasyida.
- `out`: mall för utdatasökvägen, där samma platshållare som i `src` kan användas.
- `view`: namn på vyn som ska renderas, med `doc` som standard.
- `ignore`: lista över filnamn eller relativa sökvägar som ska ignoreras.
- `rss`: om den sätts till `true` läggs standard-RSS till. Man kan även ange ett kanalnamn.
- `back`: återgångsmål som innehåller `out`, översättningsnyckeln `label` och `mode` (antingen `all` eller `mob`).
- `href_base`, `dir_base`, `img_base`: skriver över basadresserna för dokumentlänkar, innehållsförteckning respektive bilder.
- `ext_blank`: skriver över om externa länkar ska öppnas i ett nytt fönster.

Markdown-sidor med `publish: false` i frontmatter hoppas över. Sidor sorteras stabilt efter utdatasökväg, och för samma utdata behålls endast den första matchande källan.

## Offentliga filer

Mappen `public/` i projektets rotmapp motsvarar webbplatsens rot. Under utveckling tillhandahålls filerna direkt av Rsbuild. Vid bygge av `page` och `s3` kopieras de till webbplatsens rotmapp. I offline-läget `app` ingår dessa filer inte.

- Webbplatsens ikon läses som standard från `site/logo.svg`. Man kan ange en relativ sökväg från konfigurationsfilen med `favicon.src`. Vid bygge kopieras källfilen oförändrad till `public/favicon.svg` och `favicon.ico`, PNG samt en applikationsmanifest genereras. Webbläsaren läser flikikonen från `/favicon.ico`.
- Utvecklingsservern övervakar källfilen för ikonen. Vid sparande genereras ikonen automatiskt på nytt och sidan meddelas om att uppdateras. Om SVG-filen tillfälligt inte kan tolkas behålls den föregående versionen av ikonen, och uppdateringen fortsätter när felet har åtgärdats.
- Applikationsmanifestet tillhandahåller genomskinliga ikoner och ikoner som kan beskäras i storlekarna 192 respektive 512 pixlar. För ikoner som kan beskäras samt Apple Touch-iconer används `favicon.bg` som bakgrundsfärg. `favicon.pad` anger marginalen på ena sidan i en 64-enheters duk, med 12 som standard. För ikoner som kan beskäras måste marginalen vara minst 14 för att säkerställa att alla fyra hörn av det fyrkantiga motivet hamnar inom det [runda säkerhetsområdet](https://www.w3.org/TR/appmanifest/#icon-masks).
- Commita källfilen för ikonen, webbplatskonfigurationen samt de offentliga filer som underhålls manuellt. De ikoner och applikationsmanifest som genereras automatiskt under `public/` behöver inte commitas; filnamnen anges i `.gitignore` i projektets rotmapp.
- Vid första start skapas en saknad `robots.txt`, som därefter behålls om den ändras manuellt. Om domänen ändras bör sökartabellens adress uppdateras i filen.
- Verifieringsfiler för domänen kan placeras i `public/`. Sökartabell och RSS genereras utifrån länkningarna och behöver inte underhållas manuellt.

## Hjälpexporter

Vid import via sökväg exponeras även följande hjälpgränssnitt för bygget:

- `confLoad(options)` i `@webc.site/site/conf.js`: parametrarna inkluderar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` och `importmap`. Funktionen returnerar en normaliserad webbplatskonfiguration.
- `@webc.site/site/dev.js` exporterar som standard en funktion för att starta utvecklingsservern. Parametrarna inkluderar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` och `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: returnerar `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` i `@webc.site/site/public.js` kopierar offentliga filer och bygger en Service Worker. `faviconWatch(conf, cache_dir, reload)` övervakar källfilen för ikonen.
- `historyRead(csv_path)` i `@webc.site/site/history.js` läser sidhistoriken. `historySync(csv_path, item_li, cwd, now_iso?)` slår samman och skriver historiken.
- [Kommandoradsverktyget](https://www.npmjs.com/package/@webc.site/cli) har konfigurerats med anrop för översättning och komponentpublicering.
