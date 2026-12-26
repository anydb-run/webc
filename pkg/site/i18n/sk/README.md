# Rozhranie na vytváranie lokality

Dokumenty Markdown a ukážky komponentov zostavte do viacjazyčnej statickej webovej lokality alebo offline aplikácie. Online lokalita ponúka vopred renderované stránky, interaktívne komponenty načítavané podľa potreby, dokumentačný index zrozumiteľný pre modely a komprimovanú mapu lokality.

Z modulu `@webc.site/site` importujte `init` a odovzdajte mu koreňový adresár projektu. Každé volanie `init(cwd)` vytvorí samostatnú úlohu. Podľa potreby zavolajte `setXxx` a následne vykonajte `await job.build()`.

## Použitie

Ukážka pochádza z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Vytvorí výstup statickej stránky, bez prekladu a zápisu histórie
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metódy úloh

### Vstup a režimy zostavenia

- `init(cwd = process.cwd())` vytvorí samostatnú úlohu zostavenia.
- `setConf(path)` určí konfiguračný súbor webu; pri vynechaní sa načíta `site/site.nt`.
- `setSiteDir(dir)` určí adresár webu, predvolene `site`.
- `setUiDir(dir)` určuje adresár komponentov, pričom predvolenou hodnotou je `ui`.
- `setFromLang(lang)` určí zdrojový jazyk; pri vynechaní sa použije `from` alebo `zh` z konfigurácie.
- `setMode(mode)` zvolí `page`, `app` alebo `s3`, predvolene `page`.
- `setOut(dir)` nastavuje koreňový výstupný adresár pre `page` a `app`. Pred buildom sa vyčistí príslušný `<out>/<mode>`. Režim S3 nevytvára ani nečistí výstupné adresáre.
- `setCacheDir(dir)` určí koreňový adresár vyrovnávacej pamäte, predvolene `.cache/webc-site`.
- `setImportmap(enable = true)` určuje, či sa použije mapovanie importov z konfigurácie; predvolene je zapnuté.
- `setExtensionless(enable)` určuje, či sa vynechajú prípony statických zdrojov; pri vynechaní sa použije hodnota z konfigurácie, pri `s3` sú prípony predvolene vynechané.
- `setTran(enable)` určuje, či sa pred buildom zavolá callback pre preklad. Režim S3 preklad predvolene preskakuje, iné režimy čítajú `tran` z konfigurácie.
- `setWriteHistory(enable = true)` určuje, či sa zapisuje história stránok. Režim S3 má históriu vždy len na čítanie.

### Statické zdroje

- `setCdnOut(dir)` nastavuje výstupný adresár pre aktívy pri lokálnom buildovaní.
- `setCdnPrefix(prefix)` nastavuje predponu adries zdrojov a doplní koncové lomítko.
- `setSuffix(suffix)` určuje jednotnú príponu; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` a `setBinSuffix` samostatne prepíšu príslušný typ zdroja.
- `setEmit(emit)` umožňuje prispôsobiť zápis statických aktív. Callback prijíma `(buf, kind, ext, hash)` a vráti kľúč aktívy. Kľúče Markdown musia zachovať príponu `.md`.
- `setS3Hooks(false)` umožní externému publikátorovi prevziať kontrolu nad dvomi skupinami objektov a preskočí publikovacie spätné volania v konfigurácii.
- `setConcurrency(n = 16)` obmedzí počet súbežných volaní pri zapisovaní vlastných zdrojov. Vstavané zápisy do pamäte a na disk sa vykonávajú priamo.

### Náhľad a spätné volania

- `setPreview(enable)` spustí po zostavení lokálnu službu náhľadu.
- `setHost(host)` a `setPort(port)` určujú adresu a port, na ktorých náhľad počúva; ak sa vynechajú, použijú sa hodnoty `preview.host` a `preview.port` z konfigurácie.
- `setTranslate(translate)` registruje funkciu prekladu. Po aktivovaní prekladu sa pred zostavením volá `translate(conf)`.
- `setPublish(publish)` registruje funkciu publikovania komponentov. V režime `page` sa volá `publish(conf, cacheDir, version)`.

## Výsledky zostavenia

`await job.build()` vracia súhrn aktuálneho zostavenia:

- `mode`: aktuálny režim zostavenia.
- `page` a `app` poskytujú `out_dir` a `cdn_out_dir`.
- Režim S3 vráti `s3: [assets, pages]`. Oba sú `Map<kľúč objektu, [Buffer, MIME typ]>`, ktoré zodpovedajú nezávislej doméne aktív a hlavnej stránke. Kľúč pre úvodnú stránku je `index.html`, kľúče pre jazykovú úvodnú stránku a dokumentáciu majú tvar `zh`, `zh/doc/dev` a sú typu `text/html; charset=utf-8`.
- `comp_li`: zoznam názvov komponentov zapojených do zostavenia.
- `lang_li`: Zoznam jazykov tohto webu usporiadaných podľa poradia v ponuke jazykov.
- `route_li`: zoznam výstupných ciest stránok bez jazykovej predpony.
- `lang_hash_li`: zoznam hashov zdrojov `[i18n_hash, data_hash]` pre každý jazyk.
- `pfx_li`: predpony štyroch kategórií zdrojov `[asset, data, i18n, font]`.
- `font_math_key`: adresa matematic
- `emit_cnt` a `dedup_cnt`: počet zdrojov po zapísaní a odstránení duplicít.
- `page_count`: počet kanonických stránok, bez jazykových kópií a presmerovacích stránok.
- `any_math`: či existuje stránka, ktorá vyžaduje načítanie matematických fontov.
- `favicon_generated`: či sa pri tomto spustení znova vygenerovala favicon.
- Ak je náhľad zapnutý, navyše sa vrátia `url` a `server`; službu ukončíte volaním `server.stop()`.

## Konfigurácia webu

Výchozia konfigurácia pochádza z `site/site.nt`. Základné polia:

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

- `url` je korenná adresa webu, `name` a `author` sa používajú pre metaúdaje stránok.
- `from` určuje zdrojový jazyk. Nástroj na zostavovanie nájde stránky v adresári tohto jazyka, prečíta stav publikovania a zaznamená čas poslednej úpravy pôvodného textu.
- `lang.default` určuje jazyk, ktorý sa použije, ak jazyk navštevovateľa nezodpovedá žiadnemu z jazykov lokality; predvolená hodnota je `en` a musí byť zahrnutá v zozname jazykov lokality. Pri prístupe na stránku bez jazykovej predpony sa najprv overí uložená voľba, potom jazyk prehliadača a napokon sa použije `lang.default`.
- `lang.order` podľa poradania v zozname určuje jazyky s prioritou. V uvedenom príklade sa angličtina a zjednodušená čínština umiestnia na začiatok; ten istý jazyk možno uviesť iba raz, neaktívne jazyky sa preskočia.
- Ostatné jazyky sa zoradia podľa zabudovaného poradania, vlastné jazyky sa podľa kódu umiestnia na koniec. Ak sa `lang.order` vynechá, všetky jazyky zostanú v zabudovanom poradí. Generátor vytvorí hotové zoradené `LANG_LI`; zoradenie nemení `lang.default`.
- `out` určuje koreňový adresár výstupu.
- `li` nastavuje externé odkazy v hornom paneli v poradí, v akom sú napísané. Názvy kľúčov začínajú malým písmenom a môžu obsahovať malé písmena, číslice, pomlčky a podčiarkovníky; zodpovedajú názvom ikonových tried v [LinkMenu](https://webc.site/zh/ui/LinkMenu). Hodnotou je úplná adresa HTTP alebo HTTPS. Ak je hodnota prázdna, položka sa nezobrazí; ak existuje iba jedna položka, odkaz sa otvorí priamo.
- Šablóny, slovníky, vstupné súbory a história sa nachádzajú v adresári lokality v priečinkoch `pug/`, `i18n/`, `entry/` a v súbore `history.csv`.
- `doc_comp` určuje komponenty použité v dokumentoch Markdown, predvolene `Code`, `H1`, `Md`, `O`.
- `css` je zoznam globálnych tabuliek štýlov, ktorý sa v režime `app` ignoruje.
- `math.font` je tabuľka štýlov písma používaná pri načítavaní stránok s matematickými výrazmi, `md` riadi základné adresy odkazov dokumentu, obsahu a obrázkov ako aj správanie externých odkazov pri otváraní v novom okne.
- `favicon` riadi zdrojový súbor ikony stránky, farbu pozadia, okrajové medzery, názov a hlavnú farbu; v režime `app` sa ikona nevytvára.
- `preview.host` a `preview.port` sú predvolené hodnoty náhľadovej služby.
- Predvolene sa stránka 404 vykresľuje zabudovanými šablónami `pug/404.pug` a `view/http404.js`; v lokálnom súbore `site/pug/404.pug` alebo `site/view/http404.js` ich možno prepísať, v `site.nt` ich možno vypnúť nastavením `not_found: false`.

### Cieľová konfigurácia a publikovanie

Sekcie `page`, `app` a `s3` pokrývajú konfigurácie pre príslušné režimy; súbor `publish.js` v adresári strán defaultne exportuje objekt `{ page, app, s3 }`, ktorý sa slúči do príslušnej cieľovej konfigurácie.

- `prefix` nastavuje predponu adresy statických zdrojov; `page` predvolene používa `/a/`, `s3` musí byť nastavená na adresu v inom zdroji než stránka.
- `cdn_out` nastavuje lokálny adresár pre aktívy, používa sa len pri lokálnom výstupe. `suffix` nastavuje príponu aktív. Markdown vždy zachováva `.md`.
- `extensionless` určuje, či sa prípona zdroja vynechá.
- `importmap` nastavuje mapovanie externých závislostí. Názvy aj adresy musia končiť znakom `/` alebo ani jeden z nich nesmie končiť znakom `/`. Režim `app` musí všetky závislosti vopred zabaliť a nesmie zachovať mapovanie importov.
- V súbore `publish.js` nakonfigurujte `s3.publish(assets, pages)`. Tvorca zhromaždí v pamäti kompletný zoznam a počká na dokončenie publikovacích spätných volaní. Obe skupiny objektov používajú cestu ako kľúč a `[Buffer, typ MIME]` ako hodnotu. Ak nie je nastavené žiadne spätné volanie, vykoná sa len tvorba.
- S3 generuje a komprimuje HTML podľa jazyka. Odkazy pre viaceré jazyky sa zapíšu do mapy webu.
- Úvodná grafika sa udržiava v [wait.svg](../../src/svg/wait.svg). Pri budovaní sa vloží iba jedno SVG – pseudoelementy `.W:before` a `.W:after` používajú spoločnú adresu `data:`, nie je teda potrebné žiadne ďalšie načítanie obrázka. Dve kruhové vrstvy rotujú rôznou rýchlosťou, vďaka čomu vnútorný okraj pôsobí plynulo. Zmena grafiky ovplyvní všetku HTML, ktorá ju používa.
- Pevný vstupný bod `/B.js` najprv registruje mapovanie importov a potom súčasne načíta štýly aj skripty modulov. Po dokončení všetkých požiadaviek sa z elementu `body` odstráni trieda `W`. Ak je v systéme nastavené obmedzenie pohyblivých efektov, grafika zostane v pokoji; ak sú skripty zakázané, zobrazí sa statický text.
- Pri publikácii nastavte `Content-Type` podľa typu objektu. Najprv nahrajte zdroje s hashom. Pri prvej integrácii najprv vytvorte `B.js`, potom bežné stránky a domovskú stránku. Pri ďalších publikáciách prepnite `B.js` až po domovskej stránke. Pre `/B.js` nastavte `Cache-Control: no-store` a zabezpečte, aby CDN aj service workery preskočili cache.
- `webc site s3 --preview` poskytuje stránky a statické zdroje priamo z pamäte a preskočí publikovacie spätné volania. Okrem koreňovej cesty sa všetky adresy s koncovou lomkou presmerujú kódom 301 na adresu bez koncového lomku a parametre dopytu sa zachovajú.

### Navigácia a smerovanie

`nav` definuje položky navigácie, pričom každá obsahuje `key`, `href` a voliteľné `match`. `key` zodpovedá prekladovému kľúču, `href` je výstupná cesta cieľovej stránky a `match` slúži na určenie, či je aktuálna položka zvýraznená.

`route` definuje zdroj a výstup stránok; polia jednotlivých položiek sú:

- `src`: šablóna zdrojového súboru, ktorá podporuje `{lang}`, `{name}` a `{path}`. Ak sa vynechá, považuje sa to za stránku s výstupom bez zdrojového súboru.
- `out`: šablóna výstupnej cesty, v ktorej možno použiť tie isté zástupné znaky ako v `src`.
- `view`: názov zobrazenia na vykreslenie, predvolene `doc`.
- `ignore`: zoznam názvov súborov alebo relatívnych ciest, ktoré sa majú ignorovať.
- `rss`: ak je nastavené na `true`, pridá sa predvolené RSS; možno uviesť aj názov kanála.
- `back`: cieľ návratu, ktorý obsahuje `out`, prekladový kľúč `label` a `mode` (`all` alebo `mob`).
- `href_base`, `dir_base`, `img_base`: prepisujú základné adresy odkazov dokumentu, obsahu a obrázkov.
- `ext_blank`: prepisuje nastavenie, či sa externé odkazy otvárajú v novom okne.

Stránky sa stabilne zoradia podľa výstupnej cesty; pre rovnaký výstup sa zachová len prvý zhodný zdroj.

- Režim publikácie (`page`, `app`, `s3`): nastavenie `publish: false` v hlavičke zdroja preskočí celú trasu a úplne ju vylúči z katalógu komponentov, demonstratívneho slovníka, viacjazyčného indexu aj výstupných artefaktov. Publikované stránky musia mať doplnené preklady do všetkých cieľových jazykov; ak preklad chýba, je prázdny alebo je samostatne označený ako koncept, zostavovanie sa zastaví pred vyčistením adresára publikácie a shrnie všetky chyby. Pred zostavovaním sa navyše kontrolujú jazykové balíky a chýbajúce položky slovníka.
- Režim vývoja (`webc dev`): stránky a komponenty označené ako `publish: false` stále zobrazujú úvod, text a demo, pričom na karte aj v názve sa pridáva štítok „Nezverejnené", no tieto prvky sa nezahŕňajú do `llms.txt`, `sitemap.xml` ani RSS. Chýbajúce preklady neovplyvňujú prehliadanie dostupných jazykov; prístup k nepreloženým jazykovým cestám dokumentácie alebo blogu vráti 404.

## Viacjazyčný index

V súbore `site.nt` nastavte `url` na kompletnú adresu produkčného webu, napr. `https://webc.site`. Oba režimy `page` aj `s3` publikujú index jazykov a mapu webu na hlavnom webe. Vývojový server používa cesty z `page`. Offline aplikácia vygeneruje len `index.html` a `app.js`.

- `/llms.txt` uvádza vstupné body indexu podľa jazykov, pričom jazyk predvoleného prístupu je uvedený na prvom mieste.
- `/zh/llms.txt` rozdeľuje obsah podľa dokumentácie, blogu a komponentov a uvádza názvy, stručné opisy a adresy Markdown. V iných jazykoch sa `zh` nahradí príslušným jazykovým kódom.
- `/sitemap.xml` je hlavný index určený na odoslanie vyhľadávačom. Pre každý jazyk sa začína súborom, napríklad `/zh/sitemap.xml.gz`. Keď počet adries prekročí 50 000 alebo veľkosť po rozbalení 50 MiB, pokračuje sa vytváraním ďalších častí, napríklad `sitemap-2.xml.gz`. Pri nasadení sa súbory gzip poskytujú bez úprav, aby sa zabránilo ďalšej kompresii.
- Každý záznam v mape lokality obsahuje len kanonickú webovú adresu, uvádza dostupné preklady a `x-default` smerujúce na `lang.default`. Ak má zdrojový dokument históriu, zapíše sa `lastmod`. Preklady bez samostatného záznamu o úpravách toto pole neobsahujú.

### Hlavný text Markdownu

Hlavný text sa exportuje len pre stránky so zdrojovým súborom. Pri buildovaní sa odstráni metadata v hlavičke; súbory v repozitáriu a obrázky opäť využijú základnú adresu z `md`.

- `page` priamo poskytuje súbory ako `/zh/index.md`, `/zh/doc/dev.md` a pod. Medzi hlavnými textmi sa dá odkazovať pomocou týchto ciest.
- Režim S3 umiestňuje hlavný text do kolekcie zdrojov s kľúčom `<hash>.md` a typom `text/markdown; charset=utf-8`. Tvorca najprv určí adresu hlavného textu a potom vygeneruje stránky a index, ktoré na túto adresu odkazujú.
- V režime `s3` odkazy medzi dokumentmi v hlavnom texte smerujú na webové stránky príslušného jazyka, čím sa vyhnú vzájomnej závislosti na názvoch súborov dvoch dokumentov. Webové stránky poskytujú adresu Markdownu aktuálnej verzie.

Webová stránka odkazuje na jazykový index pomocou `rel="describedby"` a na hlavný obsah pomocou `rel="alternate" type="text/markdown"`. Pri prepnutí stránky alebo jazyka sa synchronizovane aktualizujú štandardná adresa, vzájomné odkazy medzi jazykmi, zhrnutie na zdieľanie a štruktúrované údaje. Stránka 404 je označená ako `noindex`.

Formát je uvedený v [návrhu llms.txt](https://llmstxt.org/), [protokole sitemaps](https://www.sitemaps.org/protocol.html) a [pokynoch Google pre viacjazyčné webové stránky](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Verejné súbory

Adresár `public/` v koreni projektu zodpovedá koreňovej ceste webu. Pri vývoji sú súbory poskytnuté prostredníctvom Rsbuild, `page` ich skopíruje do výstupného adresára a režim S3 ich načíta do zbierky objektov hlavnej stránky. Offline aplikácie tieto súbory neobsahujú.

- Ikona webu načítava `logo.svg` z adresára webu. Lokálny build kopíruje zdrojový súbor ako `public/favicon.svg`. Režim S3 vytvorí objekt so stejným menom v pamäti. Oba režimy generujú `favicon.ico`, PNG a manifest aplikácie. Prehliadač číta ikonu záložky z `/favicon.ico`.
- Vývojový server sleduje zdrojový súbor ikony. Po uložení sa ikona automaticky pregeneruje a stránka sa upozorní na obnovenie. Ak sa SVG dočasne nedá analyzovať, zachová sa predchádzajúca verzia ikony a po oprave sa aktualizácia pokračuje.
- Manifest aplikácie poskytuje pre veľkosti 192 a 512 pixelov priehľadnú aj orezávaciu ikonu. Orezávacia ikona a ikona Apple pre dotykové obrazovky používajú `favicon.bg` ako farbu pozadia. `favicon.pad` označuje jednostrannú medzeru na plátne s rozmerom 64 jednotiek; predvolená hodnota je 12. Orezávacia ikona musí mať aspoň 14 jednotiek medzery, aby všetky štyri rohy štvorcového vzoru zostali v [kruhovej bezpečnostnej oblasti](https://www.w3.org/TR/appmanifest/#icon-masks).
- Odošlite zdrojový súbor ikony, konfiguráciu stránky a ručne udržiavané verejné súbory. Ikony a manifest aplikácie automaticky vygenerované v `public/` sa nemusia odosielať; názvy súborov nájdete v súbore `.gitignore` v koreni projektu.
- Pri prvom spustení sa vytvorí chýbajúci súbor `robots.txt`, ktorý sa následne zachová aj po ručných úpravách. Pri zmene domény aktualizujte v ňom aj adresu mapy webu.
- Do `public/` možno vložiť súbor na overenie domény. Mapa webu a RSS sa generujú podľa smerovania, netreba ich udržiavať ručne.

## Pomocné exporty

Pri importe podľa cesty sa sprístupnia aj tieto pomocné rozhrania na zostavovanie:

- `@webc.site/site/conf.js` a `confLoad(options)`: parametre zahŕňajú `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` a `importmap`. Funkcia vracia normalizovanú konfiguráciu lokality.
- `@webc.site/site/dev.js` predvolene exportuje funkciu na spustenie vývojového servera s parametrami `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` a `host`.
- `routeScan(conf)` v `@webc.site/site/route.js`: vráti `{ comp_li, lang_li, page_li, draft_comp_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` v súbore `@webc.site/site/public.js` kopíruje verejné súbory a zostavuje Service Worker; `faviconWatch(conf, cache_dir, reload)` sleduje zdrojový súbor ikony.
- `historyRead(csv_path)` v súbore `@webc.site/site/history.js` načítava históriu stránok; `historySync(csv_path, item_li, cwd, now_iso?)` históriu zlúči a zapíše.
- [Nástroj príkazového riadka](https://www.npmjs.com/package/@webc.site/cli) už obsahuje nastavené spätné volania pre preklad a publikovanie komponentov.
