# Interfejs za izgradnju sajta

Konfiguraciju sajta, Markdown dokumente, demonstracije komponenti i javne resurse izgrađuje u statički sajt koji se može rasporediti, uz istovremeno generisanje interaktivnih ostrva, jezičkih paketa, sajt-mape i ikona koje se učitavaju po potrebi. Podržana su tri režima: `page`, `app` i `s3`.

Uvedite `init` iz `@webc.site/site` i prosledite mu korenski direktorijum projekta. Svaki poziv `init(cwd)` stvara zaseban zadatak. Nakon po potrebi pozvanih metoda `setXxx`, izvršite `await job.build()`. Podrazumevano se čita `site/site.nt`, a režim izgradnje je `page`. Sve metode za podešavanje vraćaju trenutni zadatak, pa se mogu pozivati lančano.

## Korišćenje

Primer je preuzet iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Izgrađuje statičke stranice bez prevođenja i upisivanja istorije
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metode zadatka

### Ulaz i režimi izgradnje

- `init(cwd = process.cwd())` stvara zaseban zadatak izgradnje.
- `setConf(path)` određuje datoteku konfiguracije sajta; ako se izostavi, čita se `site/site.nt`.
- `setSiteDir(dir)` određuje direktorijum sajta, podrazumevano `site`.
- `setUiDir(dir)` određuje direktorijum komponenti; ako se izostavi, koristi se `ui_dir` ili `ui` iz konfiguracije.
- `setFromLang(lang)` određuje izvorni jezik; ako se izostavi, koristi se `from` ili `zh` iz konfiguracije.
- `setMode(mode)` bira `page`, `app` ili `s3`, podrazumevano `page`.
- `setOut(dir)` određuje korenski direktorijum izlaza; ako se izostavi, koristi se `out` iz konfiguracije. Stvarni izlaz nalazi se u `<out>/<mode>`, a u režimu `s3` dodatno u `www` ispod njega. Izgradnja briše direktorijum izlaza trenutnog režima.
- `setCacheDir(dir)` određuje korenski direktorijum keša, podrazumevano `.cache/webc-site`.
- `setExt(ext)` postavlja ekstenziju putanje stranice, podrazumevano prazan niz; režim `app` nikada ne dodaje ekstenziju.
- `setImportmap(enable = true)` kontroliše da li se koristi mapiranje uvoza iz konfiguracije, podrazumevano je omogućeno.
- `setExtensionless(enable)` kontroliše da li se izostavljaju ekstenzije statičkih resursa; ako se izostave, koristi se vrednost iz konfiguracije, a u režimu `s3` su podrazumevano izostavljene.
- `setTran(enable)` kontroliše da li se pre izgradnje poziva funkcija za prevođenje; ako se izostavi, koristi se `tran` iz konfiguracije.
- `setWriteHistory(enable = true)` kontroliše da li se upisuje istorija stranica; kada se isključi, čita se samo postojeća istorija.

### Statički resursi

- `setCdnOut(dir)` postavlja direktorijum izlaza resursa.
- `setCdnPrefix(prefix)` postavlja prefiks adrese resursa i automatski dodaje kose crte na kraju.
- `setSuffix(suffix)` određuje jedinstveni sufiks; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` zasebno prevazilaze podešavanja za odgovarajuće tipove resursa.
- `setEmit(emit)` omogućava prilagođeno upisivanje resursa. `emit(buf, kind, ext, hash)` prima sadržaj resursa, broj tipa, ekstenziju i heš sadržaja, a vraća ključ resursa. Ako se izostavi, resursi se upisuju u direktorijum resursa, dok se u režimu `s3` dodatno poziva `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` postavlja broj istovremenih upisa resursa.

### Pregled i povratni pozivi

- `setPreview(enable)` pokreće lokalni servis za pregled nakon izgradnje.
- `setHost(host)` i `setPort(port)` određuju adresu i port na kojima servis za pregled osluškuje; ako se izostave, koriste se `preview.host` i `preview.port` iz konfiguracije.
- `setTranslate(translate)` registruje funkciju za prevođenje. Kada je prevođenje omogućeno, pre izgradnje se poziva `translate(conf)`.
- `setPublish(publish)` registruje funkciju za objavljivanje komponenti. U režimu `page` poziva se `publish(conf, cacheDir, version)`.

## Rezultati izgradnje

`await job.build()` vraća sažetak ove izgradnje:

- `mode`: trenutni režim izgradnje.
- `out_dir` i `cdn_out_dir`: apsolutne putanje korenskog direktorijuma sajta i direktorijuma statičkih resursa.
- `comp_li`: lista naziva komponenti uključenih u izgradnju.
- `lang_li`: lista jezika za koje je izvršena izgradnja.
- `route_li`: lista putanja izlaznih stranica, bez prefiksa jezika.
- `lang_hash_li`: lista heševa resursa `[i18n_hash, data_hash]` za svaki jezik.
- `pfx_li`: prefiksi za četiri tipa resursa `[asset, data, i18n, font]`.
- `font_math_key`: adresa matematičkog fonta koji se koristi na stranicama sa formulama; ako formula nema, vrednost je prazan niz.
- `emit_cnt` i `dedup_cnt`: broj resursa upisanih, odnosno upisanih nakon uklanjanja duplikata.
- `page_count`: broj standardnih stranica, bez jezičkih kopija i stranica za preusmeravanje.
- `any_math`: da li postoje stranice koje zahtevaju učitavanje matematičkog fonta.
- `favicon_generated`: da li je ikona sajta ponovo generisana tokom ove izgradnje.
- Ako je pregled omogućen, dodatno se vraćaju `url` i `server`; servis se zaustavlja pozivom `server.stop()`.

## Konfiguracija sajta

Podrazumevana konfiguracija dolazi iz `site/site.nt`. Osnovna polja:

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

- `url` je osnovna adresa sajta, dok se `name` i `author` koriste za metapodatke stranica.
- `from`, `out`, `ui_dir` i `ext` zadaju podrazumevane vrednosti za izgradnju, koje se mogu prevazići metodama zadatka.
- `pug`, `view`, `i18n`, `entry`, `history` i `public` predstavljaju putanje relativne prema direktorijumu sajta ili korenskom direktorijumu projekta.
- `doc_comp` određuje komponente koje se koriste za Markdown dokumente, podrazumevano `Code`, `H1`, `Md` i `O`.
- `css` je lista globalnih stilskih tabela, koja se zanemaruje u režimu `app`.
- `math.font` је табела стилова фонтова која се учитава на страницама са формулама, док `md` контролише основне адресе линкова у документу, садржаја и слика, као и понашање спољашњих линкова у новом прозору.
- `favicon` контролише изворну датотеку иконе сајта, позадинску боју, празан простор, назив и темељну боју; режим `app` не генерише икону.
- `preview.host` и `preview.port` представљају подразумеване вредности за услугу прегледа.
- `not_found.view` задаје приказ странице 404; ако се изостави, проверава се да ли постоји `pug/404.pug`.

### Циљна конфигурација и објављивање

Одељци `page`, `app` и `s3` преписују конфигурације одговарајућих режима. JS модул на који указује `publish` подразумевано извози објекат `{ page, app, s3 }`, који се спаја са циљном конфигурацијом.

- `prefix` задаје префикс адресе статичких ресурса; `page` подразумавано користи `/a/`, док `s3` мора бити подешен на адресу која није из истог извора као сајт.
- `cdn_out` задаје директоријум за излазне статичке ресурсе, `suffix` задаје наставке ресурса, а `ext` задаје наставке путања страница.
- `extensionless` контролише да ли се наставци ресурса изостављају.
- `importmap` задаје мапирање спољашњих зависности. Имена и адресе морају да се завршавају са `/` или не смеју да имају `/` на крају. У режиму `app` све зависности морају бити унапред спаковане, не смеју се задржати мапирања увоза.
- `s3.upload` прима кључ ресурса, садржај и MIME тип за отпремање статичких ресурса; ако се изостави, ресурси се само записују у локални директоријум.

### Навигација и рутовање

`nav` дефинише ставке навигације, од којих свака садржи `key`, `href` и опционални `match`. `key` одговара кључу за превод, `href` је излазна путања циљне странице, а `match` служи за одређивање да ли је тренутна ставка истакнута.

`route` дефинише изворе и излазе страница, са следећим пољима:

- `src`: шаблон изворне датотеке, подржава `{lang}`, `{name}` и `{path}`. Ако се изостави, сматра се да је реч о страници само са излазом.
- `out`: шаблон излазне путање, може користити исте ознаке као `src`.
- `view`: назив приказа за рендеровање, подразумевано `doc`.
- `ignore`: листа имена датотека или релативних путања које се занемарују.
- `rss`: ако је подешено на `true`, додаје се подразумевани RSS; може се навести и назив канала.
- `back`: циљ повратка, садржи `out`, кључ за превод `label` и `mode` (`all` или `mob`).
- `href_base`, `dir_base`, `img_base`: преписују основне адресе линкова у документу, садржаја и слика.
- `ext_blank`: преписује да ли се спољашњи линкови отварају у новом прозору.

Markdown странице са `publish: false` у Frontmatter-у се прескачу. Странице се стабилно сортирају по излазној путањи, а за исти излаз задржава се само први подударајући извор.

## Јавне датотеке

Директоријум `public/` у корену пројекта одговара коренској путањи веб-сајта. Током развоја Rsbuild директно испоручује датотеке, а приликом генерисања режима `page` и `s3` копира их у корен сајта. Ванмрежни режим `app` не укључује ове датотеке.

- Икона сајта се подразумевано чита из `site/logo.svg`; `favicon.src` може навести релативну путању у односу на датотеку конфигурације сајта. Приликом генерисања изворна датотека се копира у неизмењеном облику као `public/favicon.svg`, а затим се генеришу `favicon.ico`, PNG и манифест апликације. Прегледач икону картице чита са `/favicon.ico`.
- Развојни сервер прати изворну датотеку иконе. Након чувања икона се аутоматски поново генерише, а страница се обавештава да се освежи. Ако SVG привремено не може да се анализира, задржава се претходна верзија иконе, а након исправке наставља се са ажурирањем.
- Манифест апликације обезбеђује прозирне и иконе које се могу обрезати за величине од 192 и 512 пиксела. За иконе које се могу обрезати и Apple иконе за додир екрана као позадинска боја користи се `favicon.bg`. `favicon.pad` означава једнострани празан простор на платну од 64 јединице, са подразумеваном вредношћу 12. За иконе које се могу обрезати мора се оставити најмање 14, како би сва четири угла квадратног мотива остала унутар [кружне безбедносне зоне](https://www.w3.org/TR/appmanifest/#icon-masks).
- Отпремите изворну датотеку иконе, конфигурацију сајта и ручно одржаване јавне датотеке. Иконе и манифест апликације које се аутоматски генеришу у `public/` не морају се отпремати; имена датотека наведена су у датотеци `.gitignore` у корену пројекта.
- Приликом првог покретања креира се недостајућа датотека `robots.txt`, која се затим задржава уз ручне измене. Ако се промени домен, синхронизовано ажурирајте адресу сајт-мапе у њој.
- Датотеку за верификацију домена можете ставити у `public/`. Сајт-мапа и RSS генеришу се на основу рутовања и не захтевају ручно одржавање.

## Помоћни извози

При увозу по путањи доступни су и следећи помоћни интерфејси за генерисање:

- `confLoad(options)` из `@webc.site/site/conf.js`: параметри обухватају `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` и `importmap`, враћа нормализовану конфигурацију сајта.
- Подразумевани извоз из `@webc.site/site/dev.js` представља функцију за покретање развојног сервера, са параметрима `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` и `host`.
- `routeScan(conf)` из `@webc.site/site/route.js`: враћа `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` из `@webc.site/site/public.js` копира јавне датотеке и генерише Service Worker, док `faviconWatch(conf, cache_dir, reload)` прати изворну датотеку иконе.
- `historyRead(csv_path)` из `@webc.site/site/history.js` чита историју страница, а `historySync(csv_path, item_li, cwd, now_iso?)` спаја и записује историју.
- [Алатка за командну линију](https://www.npmjs.com/package/@webc.site/cli) већ је конфигурисана за повратне позиве приликом превођења и објављивања компоненти.
