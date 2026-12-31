# Gränssnitt för webbplatskonstruktion

Bygg Markdown-dokument och komponentdemonstrationer till en flerspråkig statisk webbplats eller offlineapplikation. Den onlinebaserade webbplatsen erbjuder förrenderade sidor, interaktiva komponenter som laddas vid behov, ett för maskiner läsbart dokumentationsindex och en komprimerad webbplatskarta.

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
- `setUiDir(dir)` anger komponentkatalogen, med `ui` som standard.
- `setFromLang(lang)` anger källspråket; om det utelämnas används `from` eller `zh` från konfigurationen.
- `setMode(mode)` väljer `page`, `app` eller `s3`, med `page` som standard.
- `setOut(dir)` bestämmer `page` och `app` rotkatalog för utdata. Vid bygge skrivs till en tillfällig katalog på samma nivå; `<out>/<mode>` byts ut först när sidor, resurser och komponentpaket är klara. Oberoende resurskataloger växlas ut tillsammans, och vid misslyckad utväxling sker återkallning. I S3-läge skapas eller rensas inte utdatakatalogen.
- `setCacheDir(dir)` anger rotkatalogen för cachelagring, med `.cache/webc-site` som standard.
- `setImportmap(enable = true)` styr om importmappningen från konfigurationen ska användas, med aktivering som standard.
- `setExtensionless(enable)` styr om filändelser för statiska resurser ska utelämnas. Om den utelämnas används värdet från konfigurationen; för `s3` är detta aktiverat som standard.
- `setTran(enable)` styr om översättningsbackanropet anropas innan build. S3-läget hoppar över översättning som standard; andra lägen läser `tran` från konfigurationen.
- `setWriteHistory(enable = true)` styr om sidhistorik skrivs. S3-läget läser alltid historiken i läsläge.

### Statiska resurser

- `setCdnOut(dir)` anger resursutdatakatalogen för lokal build.
- `setCdnPrefix(prefix)` anger prefixet för resursadresser och lägger till ett avslutande snedstreck om det saknas.
- `setSuffix(suffix)` anger ett enhetligt suffix. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` och `setBinSuffix` skriver över suffixet för respektive resurstyp.
- `setEmit(emit)` anpassar skriving av statiska resurser. Backanropet tar emot `(buf, kind, ext, hash)` och returnerar resursnyckeln. Markdown-nycklar måste behålla suffixet `.md`.
- `setS3Hooks(false)` låter en extern publicerare ta över de två objektsgrupperna och hoppar över publiceringsreturkallarna i konfigurationen.
- `setConcurrency(n = 16)` begränsar antalet samtidiga anrop till returkallarna för skrivning av anpassade resurser. Inbyggd skrivning till minne och disk utförs direkt.

### Förhandsgranskning och återkallningar

- `setPreview(enable)` startar en lokal förhandsgranskningstjänst efter byggning.
- `setHost(host)` och `setPort(port)` anger adressen respektive porten som förhandsgranskningstjänsten lyssnar på. Om de utelämnas används `preview.host` och `preview.port` från konfigurationen.
- `setTranslate(translate)` registrerar en översättningsfunktion. När översättning är aktiverad anropas `translate(conf)` före byggning.
- `setPublish(publish)` registrerar komponentpubliceringsfunktion. Anropas endast när `page` har komponentvy aktiverad och det finns formella komponenter, via `publish(conf, comp_li, version, dict_map)`. Skriv till uppgiftens `conf.out_dir`. `dict_map` tillhandahåller tolkade lexikon per komponentkatalog.

## Extern publicering

Importera `release` från `@webc.site/site`. Använd `const [url, compile] = release(cwd)` för att läsa in webbplatsens adress, matcha resursdomänen och anropa sedan `await compile(cdn_prefix, progress)`. Den valfria `progress`-parametern tar emot ett stegnamn och ett antal.

Båda stegen delar samma läsning av `site.nt`. Byggaren returnerar `[assets, pages, lang_li]`, och anroparen ansvarar för uppladdningen. Webbplatsens publiceringscallback hoppas över.

## Byggresultat

Routing, demonstration och ordbok delar samma publiceringsscope. Demonstrationswebbplatsen skannar både formella komponenter och webbplatsens ingångspunkter, medan affärswebbplatser endast samlar in komponenter via webbplatsens referenser. Direkta eller indirekta referenser till utkast genererar ett felmeddelande om beroendekedjan. Server-side rendering och komponentdistribution återanvänder samma ordbokspaket. Produktionsbyggning matar direkt in källkoden från ingångspunkten i packaren och läser skript och stilar från beroendegrafen. Endast utvecklingstjänsten och `webc gen` skriver till `site/.gen`.

`page` och `s3` delar samma process för att generera ikoner, statiska filer och skript för service workers. Statiska filer kontrolleras tillsammans med stilarna i konfigurationen, och mjuka länkar som pekar på resurser i utkast avbryter byggningen. Vid diskbyggning kopieras vanliga statiska filer direkt, och de genererade ikonerna skrivs endast till utdatamappen. Komponentpaketen för `page` använder direkt nedladdningslistan och filerna i minnet. Vanliga affärswebbplatser genererar varken komponentkataloger eller demonstrationsingångar. `app` serialiserar siddata språk för språk och skriver efter packningens slut in datan som parametrar i offline-skriptet, för att undvika att packaren måste tolka hela webbplatsens siddata.

`await job.build()` returnerar en sammanfattning av den aktuella byggningen:

- `mode`: det aktuella byggläget.
- `page` och `app` returnerar `out_dir` och `cdn_out_dir`.
- S3-läget returnerar `s3: [assets, pages]`. De motsvarar i tur och ordning en separat resursdomän och huvudwebbplatsen, och sparar `[Buffer, MIME-typ, komplett hash?]` baserat på objektets nyckel. Den inbyggda resurs-skrivaren tillhandahåller en komplett hash som publiceraren kan återanvända; för sidor och anpassade skrivresultat beräknar publiceraren hashen själv. Nyckeln för startsidan är `index.html`, medan nycklar för språkspecifika startsidor och dokumentation ser ut som `zh` eller `zh/doc/dev`, med typen `text/html; charset=utf-8`.
- `comp_li`: en lista över namnen på de komponenter som ingick i byggningen.
- `lang_li`：En lista över sajtens språk i ordning enligt språkmynyn.
- `route_li`: en lista över sidlänkar utan språkprefix.
- `lang_hash_li`: en lista med `[i18n_hash, data_hash]` för resurshashar per språk.
- `cdn_prefix` är det gemensamma resursadressprefixet för skript, data, lexikon och typsnitt.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` är webbplatsens rotadress, medan `name` och `author` används för sidornas metadata.
- `from` anger källspråket. Byggverktyget hittar sidor i katalogen för det språket, läser publiceringsstatus och registrerar ändringstiden för originaltexten.
- `lang.default` anger vilket språk som används när besökaren inte har något matchande språk, standard är `en`, och språket måste finnas i webbplatsens språklista. När en sida utan språkprefix besöks matchas först det sparade valet, sedan webbläsarens språk och slutligen används `lang.default`.
- `lang.order` anger vilka språk som ska fästas överst i listordning. I exemplet ovan fästs engelska och förenklad kinesiska överst, samma språk kan bara anges en gång, och inaktiverade språk hoppas över.
- Övriga språk ordnas efter den inbyggda ordningen, och anpassade språk sorteras sist efter kod. Om `lang.order` utelämnas följer alla språk den inbyggda ordningen. Byggaren genererar direkt den sorterade `LANG_LI`, och sorteringen ändrar inte `lang.default`.
- `out` anger rotkatalogen för utdata.
- `li` Konfigurera externa länkar i toppfältet i skrivordning. Nyckelnamn börjar med en liten bokstav och kan innehålla små bokstäver, siffror, bindestreck och understreck, och motsvarar ikonklassnamnen i [LinkMenu](https://webc.site/zh/ui/LinkMenu). Värdet är en komplett HTTP- eller HTTPS-adress. Om fältet lämnas tomt döljs länken, och om det bara finns ett element öppnas länken direkt.
- Mallar, ordböcker, ingångspunkter och historik finns i respektive `pug/`, `i18n/`, `entry/` och `history.csv` under webbplatskatalogen.
- `doc_comp` anger de komponenter som används för Markdown-dokument, med `Code`, `H1`, `Md` och `O` som standard.
- `css` är en lista över globala stilblad och ignoreras i läget `app`.
- `math.font` är typsnittsstilark som laddas på sidor med formler. `md` styr basadresser för dokumentlänkar, innehållsförteckning och bilder samt beteendet för externa länkar i nya fönster.
- `favicon` styr källfilen för webbplatsens ikon, bakgrundsfärg, marginaler, namn och temanfärg. I `app`-läge genereras ingen ikon.
- `preview.host` och `preview.port` är standardvärden för förhandsvisningstjänsten.
- Som standard används den inbyggda `pug/404.pug` och `view/http404.js` för att rendera 404-sidan; de kan skrivas över lokalt i `site/pug/404.pug` eller `site/view/http404.js`, eller stängas av genom att sätta `not_found: false` i `site.nt`.

### Målkonfiguration och publicering

`page`, `app` och `s3`-sektionerna täcker konfigurationen för respektive läge. `publish.js` i sittdatalogen exporterar som standard ett objekt `{ page, app, s3 }`, som slås ihop med den motsvarande målkonfigurationen.

- `prefix` ställer in prefixet för statiska resursadresser. `page` använder `/a/` som standard, medan `s3` måste ställas in på en adress som ligger på en annan ursprung än webbplatsen.
- `cdn_out` anger lokal resurskatalog och används endast för lokal utdata. `suffix` anger resurssuffix. Markdown behåller alltid `.md`.
- `extensionless` styr om resursändelser ska utelämnas.
- `importmap` ställer in mappning för externa beroenden. Både namn och adresser måste antingen sluta på `/` eller inte sluta på `/` alls. I `app`-läge måste alla beroenden paketeras i förväg; importmappning får inte finnas kvar.
- Konfigurera `s3.publish(assets, pages)` i `publish.js`. Byggverktyget samlar en komplett lista i minnet och väntar på att publiceringsreturkallen ska slutföras. I båda objektsgrupperna används sökvägen som nyckel och `[Buffer, MIME-typ]` som värde. Om ingen returkall konfigureras sker endast byggning.
- S3 genererar och komprimerar HTML för varje språk. Länkar till flera språk skrivs till webbplatskartan.
- Startskärmens grafiks underhålls i [wait.svg](../../src/svg/wait.svg). Vid bygget inlinas endast en SVG; `.W:before` och `.W:after` delar samma `data:`-adress, utan extra bildanfrågningar. Två ringar roterar med olika hastigheter och skapar en flödande känsla längs inre kanten. Att ändra grafiken påverkar all HTML där den används.
- Den fasta inmatningspunkten `/B.js` registrerar först importmappningen och laddar sedan stilar och modulskript parallellt. När alla anfrågningar är slutförda tas `W`-klassen bort från `body`. Vid systeminställning för reducerad rörelse förblir grafiken statisk, och om skript är inaktiverade visas statisk text direkt.
- Vid publicering anges `Content-Type` efter objekttyp. Ladda först upp de hashade resurserna. Vid första anslutningen skrivs först `B.js`, sedan vanliga sidor och startsidan. Vid senare publiceringar byts `B.js` ut efter startsidan. Ange `Cache-Control: no-store` för `/B.js` och se till att CDN och serviceworker hoppas över cachet.
- `webc site s3 --preview` tillhandahåller sidor och statiska resurser direkt från minnet och hoppar över publiceringsreturkallarna. Förutom rotvägen omdirigeras adresser som slutar med ett snedstreck med 301 till motsvarande adress utan avslutande snedstreck, samtidigt som frågeparametrar bevaras.

### Navigering och länkning

Vid intern omdirigering bestäms det sidofält som krävs utifrån routningen, och huvudinnehållet samt sidofältet läses parallellt. För samma adress delar sidofältet och sökningen den pågående begäran, och begäran avbryts först efter att den sista läsaren har lämnat. Offlineappar läser inbäddad data direkt.

`nav` och `route` använder båda utdatastigen `out` som nyckel; poster i `nav` visas i toppbaren i skrivningsordning, och markeringsmatchningen använder `out`'s statiska prefix (t.ex. `doc/{path}` matchar `doc` och `doc/*`). `nav`-poster med platshållare måste ha `href` uttryckligen angiven (t.ex. `href: doc`).

Följande fält stöds för varje post:

- `i18n`: Används enbart i `nav`, motsvarande översättningstangent, standardvärdet är `out`.
- `href`: Används enbart i `nav`, målstigen för navigeringslänken, standardvärdet är `out`.
- `src`: Mall för källfil, stödjer `{lang}`, `{name}` och `{path}`. När utelämnad behandlas den som en virtuell sida med endast utdata.
- `view`: namn på vyn som ska renderas, med `doc` som standard.
- `ignore`: lista över filnamn eller relativa sökvägar som ska ignoreras.
- `rss`: om den sätts till `true` läggs standard-RSS till. Man kan även ange ett kanalnamn.
- `back`: Återkomsttarget, innehåller `out`, översättningstangent `i18n` och `mode` (`all` eller `mob`).
- `href_base`, `dir_base`, `img_base`: skriver över basadresserna för dokumentlänkar, innehållsförteckning respektive bilder.
- `ext_blank`: skriver över om externa länkar ska öppnas i ett nytt fönster.

Dokumentsrutter använder enhetligt `doc/{path}` och `href: doc`:

- `README.md` integreras i katalogruttar (rootkatalogens `README.md` ger `doc` som utdata, underkatalogens `<dir>/README.md` ger `doc/<dir>` som utdata).
- Om sajten definierar en `doc/*`-rutt som innehåller `{lang}`, måste en icke-tom sidofältsekvens deklareras i `<doc_root>/index.nt` (platta listor eller nästlade mappningar stöds, poster kan utelämna `.md`-suffix). Vid frånvaro eller tomt avbryts bygget direkt.
- När `index.nt` utelämnar `README` placeras dokumentets startsida `doc` alltid först; sidor som inte listas tillägs i slutet i stigenhetlig alfabetisk ordning.
- En `name.md` i en underkatalog som, efter borttagning av frontmatter, endast innehåller en H1-rubrik (`# Rubrik`), används som gruppletikett för katalogen och genererar ingen egen sida; vid frånvaro av översättning används källspråkets rubrik. En `name.md` med brödtext behandlas som vanlig sida.

Sidorna sorteras stabilt efter utdataväg; endast den första matchande källan behålls för samma utdata.

- Vid publicering utesluter `publish: false` i källtextens sidhuvud motsvarande rutt, komponent, lexikon och flerspråkindex. När en publik komponent eller dess demonstration refererar till ett utkast direkt eller indirekt, listar bygget beroendekedjan och stoppar.
- När en publicerad sidas översättning saknas, är tom eller separat är märkt som utkast, sammanställer bygget felmeddelanden och behåller den ursprungliga publiceringskatalogen. Saknade ord i lexikonet förhindrar också publicering.
- Utvecklingsläge (`webc dev`): Sidor och komponenter markerade som `publish: false` visar fortfarande sammanfattning, brödtext och demonstrationer, med etiketten »Opublikerad« på kort och titlar, men tas inte med i `llms.txt`, `sitemap.xml` eller RSS. Saknade översättningar påverkar inte bläddring i befintliga språk; åtkomst av icke-översatta dokument- eller bloggspråksvägar ger 404.

## Flerspråkigt index

I `site.nt` ställs `url` in på den officiella webbplatsens fullständiga adress, till exempel `https://webc.site`. Både `page` och `s3` publicerar språkindex och webbplatskarta på huvudwebbplatsen. Utvecklingsservern använder sökvägarna för `page`. Offlineapplikationen exporterar endast `index.html` och `app.js`.

- `/llms.txt` listar indexets ingångspunkter per språk, där språket som används som standard listas först.
- `/zh/llms.txt` grupperar efter dokumentation, blogg och komponenter samt listar rubrik, introduktion och Markdown-adress. För andra språk ersätts `zh` med motsvarande språkkod.
- `/sitemap.xml` är det övergripande index som skickas till sökmotorer. För varje språk börjar man med en fil som `/zh/sitemap.xml.gz` och när antalet URL:er överstiger 50 000 eller filens dekomprimerade storlek överstiger 50 MiB fortsätter man med delade filer som `sitemap-2.xml.gz`. Vid driftsättning tillhandahålls gzip-filerna oförändrade för att undvika ytterligare komprimering.
- Varje sitemap-post innehåller endast den kanoniska webbadressen och listar tillgängliga översättningar samt `x-default` som pekar på `lang.default`. Om källtexten har historik skrivs `lastmod` in. Översättningar har inga separata ändringsloggar, så fältet utelämnas.

### Markdownhuvudinnehåll

Endast sidor med källfil exporterar huvudinnehåll. Bygget tar bort metadata i sidhuvudet, och arkivfiler samt bilder återanvänder `md`-basadressen.

- `page` tillhandahåller direkt filer som `/zh/index.md`, `/zh/doc/dev.md` m.fl. Huvudinnehållet kan länka till varandra via dessa sökvägar.
- I S3-läget placeras sidinnehållet i resursmängden med nyckeln `<hash>.md` och typen `text/markdown; charset=utf-8`. Byggverktyget fastställer först adressen till sidinnehållet och genererar därefter sidor och index som refererar till den adressen.
- I `s3`-läge pekar dokumentlänkar i huvudinnehållet till den motsvarande webbsidan på respektive språk, så att filnamnen för två dokument inte blir ömsesidigt beroende. Webbsidan tillhandahåller Markdown-adressen för den aktuella versionen.

Den första skärmen och efterföljande navigationer delar moduluppladdningsjobb per vynummer. Vid artikelbyten återanvänds redan laddad vykod, medan sidinnehåll och monteringsstatus fortfarande hanteras av aktuell sida. Efter ett laddningsfel begärs modulen igen vid nästa navigation.

Webbsidor pekar via `rel="describedby"` mot språkindexet och via `rel="alternate" type="text/markdown"` mot huvudtexten. När sida eller språk byts uppdateras den kanoniska adressen, de ömsesidiga språklänkarna, delningssammanfattningen och strukturerad data synkront. 404-sidan markeras som `noindex`.

För formatreferens, se [llms.txt-förslaget](https://llmstxt.org/), [webbplatskartans protokoll](https://www.sitemaps.org/protocol.html) och [Googles riktlinjer för flerspråkiga webbsidor](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Offentliga filer

`public/` i projektrotkatalogen motsvarar sajtens rotstig. Vid utveckling tillhandahåller Rsbuild filerna, `page` kopierar dem till utdatakatalogen, och S3-läget läser dem in i huvudsajtens objektsamling. Offline-appar innehåller inte dessa filer.

- Sajtens ikon läses från `logo.svg` i sajtens katalog.
- När utvecklingsservern skannar rutter läser den enbart källtexten; översättningar för respektive språk läses först när en sida, katalog eller index besöks. Både översättningar och resultat från saknade översättningar cachas till nästa skanning. Innan publicering kontrolleras översättningarna för alla sidor ändå.
- Utvecklingsservern slår ihop sparande som sker inom en kort tidsram i webbplats-, komponent- och tilläggsdirekterier till en enda skanning. Skanningen exekveras sekventiellt, och ruttväxling sker efter framgång. Vid felaktig konfiguration behålls befintliga sidor; spara efter korrigerandet för att försöka igen.
- Utvecklingsservern övervakar källfilen för ikonen. Vid sparande genereras ikonen automatiskt på nytt och sidan meddelas om att uppdateras. Om SVG-filen tillfälligt inte kan tolkas behålls den föregående versionen av ikonen, och uppdateringen fortsätter när felet har åtgärdats.
- Applikationsmanifestet tillhandahåller genomskinliga ikoner och ikoner som kan beskäras i storlekarna 192 respektive 512 pixlar. För ikoner som kan beskäras samt Apple Touch-iconer används `favicon.bg` som bakgrundsfärg. `favicon.pad` anger marginalen på ena sidan i en 64-enheters duk, med 12 som standard. För ikoner som kan beskäras måste marginalen vara minst 14 för att säkerställa att alla fyra hörn av det fyrkantiga motivet hamnar inom det [runda säkerhetsområdet](https://www.w3.org/TR/appmanifest/#icon-masks).
- Commita källfilen för ikonen, webbplatskonfigurationen samt de offentliga filer som underhålls manuellt. De ikoner och applikationsmanifest som genereras automatiskt under `public/` behöver inte commitas; filnamnen anges i `.gitignore` i projektets rotmapp.
- Vid första start skapas en saknad `robots.txt`, som därefter behålls om den ändras manuellt. Om domänen ändras bör sökartabellens adress uppdateras i filen.
- Verifieringsfiler för domänen kan placeras i `public/`. Sökartabell och RSS genereras utifrån länkningarna och behöver inte underhållas manuellt.

## Hjälpexporter

Vid import via sökväg exponeras även följande hjälpgränssnitt för bygget:

- `confLoad(options)` i `@webc.site/site/conf.js`: parametrarna inkluderar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` och `importmap`. Funktionen returnerar en normaliserad webbplatskonfiguration.
- `@webc.site/site/dev.js` exporterar som standard en funktion för att starta utvecklingsservern. Parametrarna inkluderar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` och `host`.
- `@webc.site/site/route.js` – `routeScan(conf)` returnerar `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Sidor med källfil läser huvudinnehållet via `page.source.text(lang)`. De ställen som tidigare anropade `text.get(lang)` ändras till att anropa denna funktion, och vid kontroll av om en översättning finns jämförs värdet mot `undefined`.
- [Kommandoradsverktyget](https://www.npmjs.com/package/@webc.site/cli) har konfigurerats med anrop för översättning och komponentpublicering.
