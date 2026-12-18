# Rozhranie na vytváranie lokality

Konfiguráciu lokality, dokumenty Markdown, ukážky komponentov a verejné zdroje vytvorí do nasaditeľnej statickej lokality. Zároveň vygeneruje interaktívne ostrovy s dynamickým načítavaním, jazykové balíky, mapu lokality a ikony. Podporuje tri režimy: `page`, `app` a `s3`.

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
- `setUiDir(dir)` určí adresár komponentov; pri vynechaní sa použije `ui_dir` alebo `ui` z konfigurácie.
- `setFromLang(lang)` určí zdrojový jazyk; pri vynechaní sa použije `from` alebo `zh` z konfigurácie.
- `setMode(mode)` zvolí `page`, `app` alebo `s3`, predvolene `page`.
- `setOut(dir)` určí koreňový adresár výstupu; pri vynechaní sa použije `out` z konfigurácie. Skutočný výstup sa nachádza v `<out>/<mode>`, pri `s3` navyše v podadresári `www`. Zostavenie vymaže adresár výstupu aktuálneho režimu.
- `setCacheDir(dir)` určí koreňový adresár vyrovnávacej pamäte, predvolene `.cache/webc-site`.
- `setExt(ext)` nastaví príponu cesty stránky, predvolene prázdny reťazec; režim `app` príponu vždy nepoužíva.
- `setImportmap(enable = true)` určuje, či sa použije mapovanie importov z konfigurácie; predvolene je zapnuté.
- `setExtensionless(enable)` určuje, či sa vynechajú prípony statických zdrojov; pri vynechaní sa použije hodnota z konfigurácie, pri `s3` sú prípony predvolene vynechané.
- `setTran(enable)` určuje, či sa pred zostaven
- `setWriteHistory(enable = true)` riadi, či sa zapisuje história stránok; po vypnutí sa načítava iba existujúca história.

### Statické zdroje

- `setCdnOut(dir)` nastavuje výstupný adresár zdrojov.
- `setCdnPrefix(prefix)` nastavuje predponu adries zdrojov a doplní koncové lomítko.
- `setSuffix(suffix)` určuje jednotnú príponu; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` a `setBinSuffix` samostatne prepíšu príslušný typ zdroja.
- `setEmit(emit)` umožňuje vlastné zapisovanie zdrojov. `emit(buf, kind, ext, hash)` prijíma obsah zdroja, číslo typu, príponu a hash obsahu a vracia kľúč zdroja. Ak sa vynechá, zdroje sa zapisujú do adresára zdrojov; v režime `s3` sa navyše volá `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` nastavuje počet súbežne zapisovaných zdrojov.

### Náhľad a spätné volania

- `setPreview(enable)` spustí po zostavení lokálnu službu náhľadu.
- `setHost(host)` a `setPort(port)` určujú adresu a port, na ktorých náhľad počúva; ak sa vynechajú, použijú sa hodnoty `preview.host` a `preview.port` z konfigurácie.
- `setTranslate(translate)` registruje funkciu prekladu. Po aktivovaní prekladu sa pred zostavením volá `translate(conf)`.
- `setPublish(publish)` registruje funkciu publikovania komponentov. V režime `page` sa volá `publish(conf, cacheDir, version)`.

## Výsledky zostavenia

`await job.build()` vracia súhrn aktuálneho zostavenia:

- `mode`: aktuálny režim zostavenia.
- `out_dir` a `cdn_out_dir`: absolútne cesty k koreňovému adresáru webu a adresáru statických zdrojov.
- `comp_li`: zoznam názvov komponentov zapojených do zostavenia.
- `lang_li`: zoznam jazykov použitéch pri zostavení.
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

- `url` je korenná adresa webu, `name` a `author` sa používajú pre metaúdaje stránok.
- `from`, `out`, `ui_dir` a `ext` poskytujú výchozie hodnoty pre zostavenie a môžu byť prepísané metódami úloh.
- `pug`, `view`, `i18n`, `entry`, `history` a `public` sú polohy relatívne voči adresáru webu alebo korennému adresáru projektu.
- `doc_comp` určuje komponenty použité v dokumentoch Markdown, predvolene `Code`, `H1`, `Md`, `O`.
- `css` je zoznam globálnych tabuliek štýlov, ktorý sa v režime `app` ignoruje.
- `math.font` je tabuľka štýlov písma používaná pri načítavaní stránok s matematickými výrazmi, `md` riadi základné adresy odkazov dokumentu, obsahu a obrázkov ako aj správanie externých odkazov pri otváraní v novom okne.
- `favicon` riadi zdrojový súbor ikony stránky, farbu pozadia, okrajové medzery, názov a hlavnú farbu; v režime `app` sa ikona nevytvára.
- `preview.host` a `preview.port` sú predvolené hodnoty náhľadovej služby.
- `not_found.view` určuje zobrazenie stránky 404; ak sa vynechá, overí sa, či existuje súbor `pug/404.pug`.

### Cieľová konfigurácia a publikovanie

Sekcie `page`, `app` a `s3` jednotlivko prepisujú konfiguráciu príslušného režimu; JS modul, na ktorý ukazuje `publish`, predvolene exportuje objekt `{ page, app, s3 }`, ktorý sa zlúči s príslušnou cieľovou konfiguráciou.

- `prefix` nastavuje predponu adresy statických zdrojov; `page` predvolene používa `/a/`, `s3` musí byť nastavená na adresu v inom zdroji než stránka.
- `cdn_out` nastavuje výstupný adresár statických zdrojov, `suffix` nastavuje príponu zdrojov a `ext` nastavuje rozšírenie ciest stránok.
- `extensionless` určuje, či sa prípona zdroja vynechá.
- `importmap` nastavuje mapovanie externých závislostí. Názvy aj adresy musia končiť znakom `/` alebo ani jeden z nich nesmie končiť znakom `/`. Režim `app` musí všetky závislosti vopred zabaliť a nesmie zachovať mapovanie importov.
- `s3.upload` prijíma kľúč zdroja, obsah a MIME typ na nahrávanie statických zdrojov. Ak sa vynechá, zdroje sa zapíšu iba do lokálneho adresára.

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

Stránky Markdown s `publish: false` vo Frontmattere sa preskočia. Stránky sa stabilne zoradia podľa výstupnej cesty a pri rovnakom výstupe sa zachová iba prvý zodpovedajúci zdroj.

## Verejné súbory

Adresár `public/` v koreni projektu zodpovedá koreňovej ceste webu. Počas vývoja súbory priamo poskytuje Rsbuild; pri zostavovaní režimov `page` a `s3` sa kopírujú do koreňa webu. Offline režim `app` tieto súbory neobsahuje.

- Ikona stránky sa predvolene načítava zo `site/logo.svg`; pomocou `favicon.src` možno zadať cestu relatívnu voči konfiguračnému súboru stránky. Počas zostavovania sa zdrojový súbor skopíruje ako `public/favicon.svg` a vytvoria sa súbory `favicon.ico`, PNG a manifest aplikácie. Prehliadač načítava ikonu karty z `/favicon.ico`.
- Vývojový server sleduje zdrojový súbor ikony. Po uložení sa ikona automaticky pregeneruje a stránka sa upozorní na obnovenie. Ak sa SVG dočasne nedá analyzovať, zachová sa predchádzajúca verzia ikony a po oprave sa aktualizácia pokračuje.
- Manifest aplikácie poskytuje pre veľkosti 192 a 512 pixelov priehľadnú aj orezávaciu ikonu. Orezávacia ikona a ikona Apple pre dotykové obrazovky používajú `favicon.bg` ako farbu pozadia. `favicon.pad` označuje jednostrannú medzeru na plátne s rozmerom 64 jednotiek; predvolená hodnota je 12. Orezávacia ikona musí mať aspoň 14 jednotiek medzery, aby všetky štyri rohy štvorcového vzoru zostali v [kruhovej bezpečnostnej oblasti](https://www.w3.org/TR/appmanifest/#icon-masks).
- Odošlite zdrojový súbor ikony, konfiguráciu stránky a ručne udržiavané verejné súbory. Ikony a manifest aplikácie automaticky vygenerované v `public/` sa nemusia odosielať; názvy súborov nájdete v súbore `.gitignore` v koreni projektu.
- Pri prvom spustení sa vytvorí chýbajúci súbor `robots.txt`, ktorý sa následne zachová aj po ručných úpravách. Pri zmene domény aktualizujte v ňom aj adresu mapy webu.
- Do `public/` možno vložiť súbor na overenie domény. Mapa webu a RSS sa generujú podľa smerovania, netreba ich udržiavať ručne.

## Pomocné exporty

Pri importe podľa cesty sa sprístupnia aj tieto pomocné rozhrania na zostavovanie:

- `confLoad(options)` v súbore `@webc.site/site/conf.js`: parametre zahŕňajú `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` a `importmap`; vracia normalizovanú konfiguráciu stránky.
- Predvolený export súboru `@webc.site/site/dev.js` obsahuje funkciu na spustenie vývojového servera s parametrami `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` a `host`.
- `routeScan(conf)` v súbore `@webc.site/site/route.js`: vracia `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` v súbore `@webc.site/site/public.js` kopíruje verejné súbory a zostavuje Service Worker; `faviconWatch(conf, cache_dir, reload)` sleduje zdrojový súbor ikony.
- `historyRead(csv_path)` v súbore `@webc.site/site/history.js` načítava históriu stránok; `historySync(csv_path, item_li, cwd, now_iso?)` históriu zlúči a zapíše.
- [Nástroj príkazového riadka](https://www.npmjs.com/package/@webc.site/cli) už obsahuje nastavené spätné volania pre preklad a publikovanie komponentov.
