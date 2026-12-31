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
- `setOut(dir)` nastaví koreňové adresáre výstupu pre `page` a `app`. Pri zostavovaní sa zapisuje do dočasného adresára na rovnakej úrovni a `<out>/<mode>` sa nahradí až po dokončení stránok, zdrojov a balíkov komponentov. Nezávislé adresáre zdrojov sa prepínajú spoločne; pri zlyhaní prepínaní sa vykoná návrat. V režime S3 sa výstupný adresár nevytvára ani nečistí.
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
- `setPublish(publish)` registruje funkciu uverejnenia komponentov. Volá sa `publish(conf, comp_li, version, dict_map)` iba vtedy, ak je v `page` povolené zobrazenie komponentov a existujú oficiálne komponenty. Zapíšte hodnotu do `conf.out_dir` tejto úlohy. `dict_map` poskytuje analyzované slovníky podľa adresárov komponentov.

## Vonkajšie uverejnenie

Z `@webc.site/site` importujte `release`. Pomocou `const [url, compile] = release(cwd)` načítajte adresu webu, po zhodnotení domény zdrojov zavolajte `await compile(cdn_prefix, progress)`. Voliteľný parameter `progress` prijíma názov fázy a počet.

Oba kroky zdieľajú rovnaké jednorazové načítanie `site.nt`. Tvorca vráti `[assets, pages, lang_li]`, za ich nahratie zodpovedá volajúca strana; spätné volanie publikovania webu sa preskočí.

## Výsledky zostavenia

Smerovanie, ukážky a slovník zdieľajú rovnaký rozsah publikovania. Prezentovaný web sa skenuje z oficiálnych komponentov a vstupných bodov webu, prevádzkový web zhromažďuje komponenty iba podľa odkazov na web. Priame alebo nepriame odkazy na návrhy vyvolajú reťaz závislostí. Vykresľovanie na strane servera a distribúcia komponentov využívajú rovnakú sadu slovníkov. Produkčná kompilácia priamo poskytne balíkovaciemu nástroju vstupný zdrojový kód a načíta skripty a štýly z grafu závislostí vstupného bodu. Iba vývojová služba a `webc gen` zapisujú do `site/.gen`.

`page` a `s3` zdieľajú rovnaký postup generovania ikon, statických súborov a skriptov servisných vlákien. Statické súbory sa kontrolujú spolu so štýlmi z konfigurácie; symbolické odkazy na zdroje v návrhoch kompiláciu zastavia. Kompilácia na disk priamo kopíruje bežné statické súbory a vygenerované ikony sa zapisujú iba do výstupného adresára. Balík komponentov `page` priamo využíva zoznam stiahnutých súborov a súbory v pamäti. Bežný prevádzkový web nevytvára adresár komponentov ani vstupný bod ukážok. `app` serializuje údaje stránok jazyk po jazyku a po skončení balenia ich ako parametre zapisuje do offline skriptu, čím sa zabráni tomu, aby balíkovací nástroj analyzoval údaje všetkých stránok webu.

`await job.build()` vracia súhrn aktuálneho zostavenia:

- `mode`: aktuálny režim zostavenia.
- `page` a `app` poskytujú `out_dir` a `cdn_out_dir`.
- Režim S3 vracia `s3: [assets, pages]`. Obe položky zodpovedajú nezávislej doméne zdrojov a hlavnej doméne webu; ukladajú sa podľa kľúča objektu ako `[Buffer, typ MIME, úplný súhrn?]`. Vstavaný zapisovač zdrojov poskytuje úplný súhrn na opätovné použitie publikátorom; súhrny stránok a vlastných výsledkov zapisovania vypočítava publikátor. Kľúč domovskej stránky je `index.html`, kľúče jazykových domovských stránok a dokumentácie majú tvar `zh`, `zh/doc/dev` a typ `text/html; charset=utf-8`.
- `comp_li`: zoznam názvov komponentov zapojených do zostavenia.
- `lang_li`: Zoznam jazykov tohto webu usporiadaných podľa poradia v ponuke jazykov.
- `route_li`: zoznam výstupných ciest stránok bez jazykovej predpony.
- `lang_hash_li`: zoznam hashov zdrojov `[i18n_hash, data_hash]` pre každý jazyk.
- `cdn_prefix` je spoločná predpona adries zdrojov pre skripty, údaje, slovníky a písma.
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

Vnútorné presmerovanie podľa routingu určuje potrebný bočný panel; hlavný obsah a bočný panel sa načítavajú paralelne. Bočný panel a vyhľadávanie pre rovnakú adresu zdieľajú prebiehajúci dopyt, ktorý sa preruší až po odchode posledného čitateľa. Offline aplikácie načítavajú priamo vložené údaje.

`nav` aj `route` používajú výstupnú cestu `out` ako kľúč; položky v `nav` sa v hornej lište zobrazujú v poradí, v akom sú zapísané, zvýraznenie zodpovedania berie statický prefix `out` (napr. `doc/{path}` zodpovedá `doc` aj `doc/*`). Položky `nav` obsahujúce zástupné symboly musia mať explicitne špecifikované `href` (napr. `href: doc`).

Každá položka podporuje tieto polia:

- `i18n`: používa sa len v `nav`, zodpovedá kľúču pre preklad, predvolene sa berie `out`.
- `href`: používa sa len v `nav`, cieľová výstupná cesta navigačného odkazu, predvolene sa berie `out`.
- `src`: šablóna zdrojového súboru, podporuje `{lang}`, `{name}` a `{path}`. Ak sa vynechá, považuje sa za virtuálnu stránku s jediným výstupom.
- `view`: názov zobrazenia na vykreslenie, predvolene `doc`.
- `ignore`: zoznam názvov súborov alebo relatívnych ciest, ktoré sa majú ignorovať.
- `rss`: ak je nastavené na `true`, pridá sa predvolené RSS; možno uviesť aj názov kanála.
- `back`: cieľ návratu, obsahuje `out`, kľúč pre preklad `i18n` a `mode` (`all` alebo `mob`).
- `href_base`, `dir_base`, `img_base`: prepisujú základné adresy odkazov dokumentu, obsahu a obrázkov.
- `ext_blank`: prepisuje nastavenie, či sa externé odkazy otvárajú v novom okne.

Dokumentačné routy jednotne používajú `doc/{path}` a `href: doc`:

- `README.md` sa zlúči do routy adresára (`README.md` v koreni sa vygeneruje ako `doc`, `README.md` v podadresári `<dir>/README.md` sa vygeneruje ako `doc/<dir>`).
- Ak je na webovej lokalite definovaná `doc/*` routa obsahujúca `{lang}`, je potrebné v `<doc_root>/index.nt` vyhlásiť nenulové poradie položiek bočného panela (podporuje sa plochý zoznam alebo vnorené mapovanie, položky môžu vynechať príponu `.md`). Ak chýba alebo je prázdne, build sa okamžite ukončí.
- Ak `index.nt` vynecháva `README`, úvodná dokumentačná stránka `doc` zostáva pevne na prvom mieste; nezahrnuté stránky sa pripojia na koniec v abecednom poradí podľa cesty.
- Ak `name.md` v podadresári po odstránení frontmatteru obsahuje len jeden nadpis 1. úrovne (`# 标题`), slúži ako skupinová etiketa pre daný adresár a nevytvorí samostatnú stránku; ak chýba preklad, použije sa nadpis v jazyku zdrojového obsahu. `name.md` s textovým obsahom sa nadálej spracováva ako bežná stránka.

Stránky sa stabilne zoradia podľa výstupnej cesty; pre rovnaký výstup sa zachová len prvý zhodný zdroj.

- Pri uverejňovaní hodnota `publish: false` v hlavičke zdrojového textu vylúči príslušné trasy, komponenty, slovníky a indexy viacerých jazykov. Ak verejne dostupný komponent alebo jeho ukážka priamo alebo nepriamo odkazuje na koncept, zostavovanie vypíše reťazec závislostí a zastaví sa.
- Ak preklad uverejnenej stránky chýba, je prázdny alebo je samostatne označený ako koncept, zostavovanie zhromaždí chyby a zachová pôvodný uverejnený adresár. Chýbajúce slová v slovníku tiež zabránia uverejneniu.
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

Úvodná obrazovka a nasledujúca navigácia zdieľajú úlohy načítania modulov podľa čísla pohľadu. Pri prepínaní článkov sa opäť používa už načítaný kód pohľadu. Obsah stránky a stav pripojenia stále spravuje aktuálna stránka. Po zlyhaní načítania nasledujúca navigácia opäť vyžiada modul.

Webová stránka odkazuje na jazykový index pomocou `rel="describedby"` a na hlavný obsah pomocou `rel="alternate" type="text/markdown"`. Pri prepnutí stránky alebo jazyka sa synchronizovane aktualizujú štandardná adresa, vzájomné odkazy medzi jazykmi, zhrnutie na zdieľanie a štruktúrované údaje. Stránka 404 je označená ako `noindex`.

Formát je uvedený v [návrhu llms.txt](https://llmstxt.org/), [protokole sitemaps](https://www.sitemaps.org/protocol.html) a [pokynoch Google pre viacjazyčné webové stránky](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Verejné súbory

Adresár `public/` v koreni projektu zodpovedá koreňovej ceste webu. Pri vývoji sú súbory poskytnuté prostredníctvom Rsbuild, `page` ich skopíruje do výstupného adresára a režim S3 ich načíta do zbierky objektov hlavnej stránky. Offline aplikácie tieto súbory neobsahujú.

- Ikona webu načítava `logo.svg` z adresára webu. Lokálny build kopíruje zdrojový súbor ako `public/favicon.svg`. Režim S3 vytvorí objekt so stejným menom v pamäti. Oba režimy generujú `favicon.ico`, PNG a manifest aplikácie. Prehliadač číta ikonu záložky z `/favicon.ico`.
- Vývojový server pri skenovaní routingu načítava iba zdrojový text; preklad v zodpovedajúcom jazyku sa načíta až pri prístupe k stránke, adresáru alebo indexu. Preklady aj výsledky chýbajúcich prekladov sa ukladajú do vyrovnávacej pamäte až do nasledujúceho skenovania. Pred vydaním sa preklady na všetkých stránkach stále kontrolujú.
- Vývojový server spája uloženia vykonané v krátkom čase v priečincoch lokality, komponentov a rozšírení do jedného skenovania. Skenovania sa vykonávajú postupne a po úspechu sa prepína smerovanie. Ak je nastavenie nesprávne, existujúce stránky sa zachovajú – po oprave stačí uložiť a skúsiť znova.
- Vývojový server sleduje zdrojový súbor ikony. Po uložení sa ikona automaticky pregeneruje a stránka sa upozorní na obnovenie. Ak sa SVG dočasne nedá analyzovať, zachová sa predchádzajúca verzia ikony a po oprave sa aktualizácia pokračuje.
- Manifest aplikácie poskytuje pre veľkosti 192 a 512 pixelov priehľadnú aj orezávaciu ikonu. Orezávacia ikona a ikona Apple pre dotykové obrazovky používajú `favicon.bg` ako farbu pozadia. `favicon.pad` označuje jednostrannú medzeru na plátne s rozmerom 64 jednotiek; predvolená hodnota je 12. Orezávacia ikona musí mať aspoň 14 jednotiek medzery, aby všetky štyri rohy štvorcového vzoru zostali v [kruhovej bezpečnostnej oblasti](https://www.w3.org/TR/appmanifest/#icon-masks).
- Odošlite zdrojový súbor ikony, konfiguráciu stránky a ručne udržiavané verejné súbory. Ikony a manifest aplikácie automaticky vygenerované v `public/` sa nemusia odosielať; názvy súborov nájdete v súbore `.gitignore` v koreni projektu.
- Pri prvom spustení sa vytvorí chýbajúci súbor `robots.txt`, ktorý sa následne zachová aj po ručných úpravách. Pri zmene domény aktualizujte v ňom aj adresu mapy webu.
- Do `public/` možno vložiť súbor na overenie domény. Mapa webu a RSS sa generujú podľa smerovania, netreba ich udržiavať ručne.

## Pomocné exporty

Pri importe podľa cesty sa sprístupnia aj tieto pomocné rozhrania na zostavovanie:

- `@webc.site/site/conf.js` a `confLoad(options)`: parametre zahŕňajú `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` a `importmap`. Funkcia vracia normalizovanú konfiguráciu lokality.
- `@webc.site/site/dev.js` predvolene exportuje funkciu na spustenie vývojového servera s parametrami `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` a `host`.
- V `@webc.site/site/route.js` funkcia `routeScan(conf)` vráti `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Stránky so zdrojovým súborom načítavajú hlavný obsah cez `page.source.text(lang)`. Miesta, kde sa predtým volalo `text.get(lang)`, teraz volajú túto funkciu; pri overovaní prítomnosti prekladu sa porovnáva s `undefined`.
- [Nástroj príkazového riadka](https://www.npmjs.com/package/@webc.site/cli) už obsahuje nastavené spätné volania pre preklad a publikovanie komponentov.
