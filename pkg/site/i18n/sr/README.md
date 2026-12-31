# Interfejs za izgradnju sajta

Изградите Markdown документе и демонстрације компоненти у вишејезичку статичку веб-локацију или апликацију за рад ван мреже. Онлајн локација нуди унапред рендероване странице, интерактивне компоненте које се учитавају по потреби, индекс докумената који модели могу да читају и компримовану мапу сајта.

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
- `setUiDir(dir)` задаје директоријум компоненти; подразумевано је `ui`.
- `setFromLang(lang)` određuje izvorni jezik; ako se izostavi, koristi se `from` ili `zh` iz konfiguracije.
- `setMode(mode)` bira `page`, `app` ili `s3`, podrazumevano `page`.
- `setOut(dir)` поставља коренске директоријуме за излаз `page` и `app`. Током изградње подаци се уписују у привремени директоријум истог нивоа, а `<out>/<mode>` се замењује тек када буду завршени странице, ресурси и пакети компоненти. Директоријуми независних ресурса мењају се заједно, а у случају неуспеха врши се враћање на претходно стање. S3 режим не креира нити чисти излазни директоријум.
- `setCacheDir(dir)` određuje korenski direktorijum keša, podrazumevano `.cache/webc-site`.
- `setImportmap(enable = true)` kontroliše da li se koristi mapiranje uvoza iz konfiguracije, podrazumevano je omogućeno.
- `setExtensionless(enable)` kontroliše da li se izostavljaju ekstenzije statičkih resursa; ako se izostave, koristi se vrednost iz konfiguracije, a u režimu `s3` su podrazumevano izostavljene.
- `setTran(enable)` контролише да ли се пре градње позива повратна функција за превођење. S3 режим по подразумеваном прескаче превођење, остали режими читају `tran` из подешавања.
- `setWriteHistory(enable = true)` контролише да ли се уписује историја страница. S3 режим увек само чита историју.

### Statički resursi

- `setCdnOut(dir)` подеша
- `setCdnPrefix(prefix)` postavlja prefiks adrese resursa i automatski dodaje kose crte na kraju.
- `setSuffix(suffix)` određuje jedinstveni sufiks; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` zasebno prevazilaze podešavanja za odgovarajuće tipove resursa.
- `setEmit(emit)` задаје прилагођено исписивање статичких ресурса. Повратни позив прима аргументе `(buf, kind, ext, hash)` и враћа кључ ресурса. Кључеви за Markdown морају задржати наставак `.md`.
- `setS3Hooks(false)` omogućava spoljašnjem izdavaču da preuzme upravljanje nad dve grupe objekata i preskoči povratne pozive za objavljivanje iz konfiguracije.
- `setConcurrency(n = 16)` ograničava broj istovremenih povratnih poziva za upis prilagođenih resursa. Ugrađeni upisi u memoriju i na disk izvršavaju se neposredno.

### Pregled i povratni pozivi

- `setPreview(enable)` pokreće lokalni servis za pregled nakon izgradnje.
- `setHost(host)` i `setPort(port)` određuju adresu i port na kojima servis za pregled osluškuje; ako se izostave, koriste se `preview.host` i `preview.port` iz konfiguracije.
- `setTranslate(translate)` registruje funkciju za prevođenje. Kada je prevođenje omogućeno, pre izgradnje se poziva `translate(conf)`.
- `setPublish(publish)` региструје функцију за објављивање компоненти. Само када је приказ компоненти омогућен у `page` и постоје званичне компоненте, позива се `publish(conf, comp_li, version, dict_map)`. Упишите `conf.out_dir` за ову поруку. `dict_map` пружа разрешене речнике према директоријумима компоненти.

## Спољашње објављивање

Uvezi `release` iz `@webc.site/site`. Pomoću `const [url, compile] = release(cwd)` pročitaj adresu sajta, a nakon poklapanja domene resursa pozovi `await compile(cdn_prefix, progress)`. Opcioni `progress` prima naziv faze i broj.

Oba koraka dele isto čitanje `site.nt`. Graditelj vraća `[assets, pages, lang_li]`; pozivač je odgovoran za prenos, preskačući callback za objavljivanje sajta.

## Rezultati izgradnje

Rute, demo i rečnici dele isti opseg objavljivanja. Izložbeni sajt skenira zvanične komponente i ulaznu tačku sajta, a poslovni sajt prikuplja komponente isključivo duž referenci na sajt. Direktna ili indirektna referenca na nacrt prijavljuje lanac zavisnosti. Server-side renderiranje i distribucija komponenti ponovo koriste isti skup rečnika. Produkcijski build direktno isporučuje izvorni kod ulaznih tačaka bundleru, a iz grafa zavisnosti ulazne tačke čita skripte i stilove. U `site/.gen` pišu isključivo razvojni servis i `webc gen`.

`page` i `s3` dele proces generisanja ikonica, statičkih datoteka i skripte servisne niti. Statičke datoteke i stilovi u konfiguraciji proveravaju se zajedno, a simbolički linkovi koji pokazuju na resurse nacrta prekidaju build. Build na disku direktno kopira obične statičke datoteke, dok se generisane ikonice upisuju samo u izlazni direktorijum. Paket komponenti za `page` direktno koristi listu preuzimanja i datoteke u memoriji. Običan poslovni sajt ne generiše direktorijum komponenti ni demo ulaz. `app` serijalizuje podatke stranice po jeziku, a nakon završetka pakovanja te podatke upisuje kao parametre u offline skriptu, čime se izbegava da bundler parsira podatke stranica celog sajta.

`await job.build()` vraća sažetak ove izgradnje:

- `mode`: trenutni režim izgradnje.
- `page` и `app` враћају `out_dir` и `cdn_out_dir`.
- S3 režim vraća `s3: [assets, pages]`. Oni redom odgovaraju nezavisnom domenu resursa i glavnom sajtu, a po ključu objekta čuvaju `[Buffer, MIME tip, pun digest?]`. Ugrađeni upisivač resursa obezbeđuje pun digest za ponovnu upotrebu od strane objavljivača, dok digest za stranice i prilagođene rezultate upisa računa objavljivač. Ključ početne stranice je `index.html`, a ključevi jezičkih početnih stranica i dokumentacije izgledaju kao `zh`, `zh/doc/dev`, sa tipom `text/html; charset=utf-8`.
- `comp_li`: lista naziva komponenti uključenih u izgradnju.
- `lang_li`: списак језика ове веб локације распоређених по редоследу језичког менија.
- `route_li`: lista putanja izlaznih stranica, bez prefiksa jezika.
- `lang_hash_li`: lista heševa resursa `[i18n_hash, data_hash]` za svaki jezik.
- `cdn_prefix` је заједнички префикс адресе ресурса за скрипте, податке, речнике и фонтове.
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

- `url` je osnovna adresa sajta, dok se `name` i `author` koriste za metapodatke stranica.
- `from` задаје изворни језик. Градитељ проналази странице у директоријуму тог језика, чита статус објављивања и бележи време измене изворног текста.
- `lang.default` одређује језик који се користи када посетилац нема одговарајући језик; подразумевана вредност је `en`, а језик мора бити на листи језика сајта. Када се приступа страницама без језичког префикса, прво се проверава сачувани избор, затим језик прегледача, а на крају се користи `lang.default`.
- `lang.order` према редоследу листе одређује језике који се стављају на врх. Горњи пример ставља енглески и поједностављени кинески на врх; исти језик се може навести само једном, а неактивни језици се прескачу.
- Остали језици се поређају уграђеним редоследом, а прилагођени језици према коду на крају. Када се `lang.order` изостави, сви језици прате уграђени редослед. Градитељ директно генерише поређану листу `LANG_LI`; поређање не мења `lang.default`.
- `out` задаје коренски директоријум излаза.
- `li` Konfiguriše spoljne linkove u gornjoj traci redosledom pisanja. Nazivi ključeva počinju malim slovima i mogu sadržati mala slova, cifre, crte i donje crte, a odgovaraju nazivima ikona u [LinkMenu](https://webc.site/zh/ui/LinkMenu). Vrednost predstavlja punu HTTP ili HTTPS adresu. Ako je prazna, ulaz se skriva; ako postoji samo jedna stavka, link se otvara direktno.
- Шаблони, речници, улазне тачке и историја налазе се у директоријуму сајта — у `pug/`, `i18n/`, `entry/` и `history.csv`, редом.
- `doc_comp` određuje komponente koje se koriste za Markdown dokumente, podrazumevano `Code`, `H1`, `Md` i `O`.
- `css` je lista globalnih stilskih tabela, koja se zanemaruje u režimu `app`.
- `math.font` је табела стилова фонтова која се учитава на страницама са формулама, док `md` контролише основне адресе линкова у документу, садржаја и слика, као и понашање спољашњих линкова у новом прозору.
- `favicon` контролише изворну датотеку иконе сајта, позадинску боју, празан простор, назив и темељну боју; режим `app` не генерише икону.
- `preview.host` и `preview.port` представљају подразумеване вредности за услугу прегледа.
- Подразумевано се 404 страница приказује помоћу уграђених `pug/404.pug` и `view/http404.js`; може се преписати локалним `site/pug/404.pug` или `site/view/http404.js`, или искључити постављањем `not_found: false` у `site.nt`.

### Циљна конфигурација и објављивање

Segmenti `page`, `app` i `s3` prekrivaju konfiguraciju odgovarajućeg moda, a `publish.js` u direktorijumu sajt podrazumevano izvozi objekat `{ page, app, s3 }` koji se spaja na odgovarajuću ciljnu konfiguraciju.

- `prefix` задаје префикс адресе статичких ресурса; `page` подразумавано користи `/a/`, док `s3` мора бити подешен на адресу која није из истог извора као сајт.
- `cdn_out` задаје локални директоријум ресурса и користи се само при локалном испису. `suffix` задаје наставак ресурса. Markdown увек задржава наставак `.md`.
- `extensionless` контролише да ли се наставци ресурса изостављају.
- `importmap` задаје мапирање спољашњих зависности. Имена и адресе морају да се завршавају са `/` или не смеју да имају `/` на крају. У режиму `app` све зависности морају бити унапред спаковане, не смеју се задржати мапирања увоза.
- U `publish.js` konfigurisati `s3.publish(assets, pages)`. Konstruktor u memoriji prikuplja celokupan spisak i čeka završetak povratnih poziva za objavljivanje. U obe grupe objekata ključ je putanja, a vrednost `[Buffer, MIME tip]`. Ako povratni pozivi nisu konfigurisani, obavlja se samo izgradnja.
- S3 generiše i komprimuje HTML za svaki jezik. Višjezične veze upisuju se u sajtmapu.
- Графика на почетном екрану одржава се у датотеци [wait.svg](../../src/svg/wait.svg). Током компилације инлайнује се само једна SVG датотека, док `.W:before` и `.W:after` деле исту `data:` адресу, па није потребан додатан захтев за слику. Два прстена ротирају различитим брзинама, чиме се на унутрашњој ивици ствара утисак кретања. Промена графике утицаће на сваки HTML који је користи.
- Стална улазна тачка `/B.js` најпре региструје мапу увоза, а затим истовремено учитава стилове и модуларне скрипте. Након завршетка свих захтева уклања се класа `W` са елемента `body`. Када је систем подешен да смањи динамичке ефекте, графика је непомична, а када су скрипте онемогућене, директно се приказује статички текст.
- При објављивању подесите `Content-Type` у складу са типом објекта. Најпре отпремите ресурс са хешем. При првом повезивању најпре напишите `B.js`, а затим обичну страницу и почетну страницу. При наредним објављивањима, након почетне странице, пребаците на `B.js`. За `/B.js` подесите `Cache-Control: no-store` и омогућите CDN-у и раднај нити сервиса да прескоче кеширање.
- `webc site s3 --preview` direktno isporučuje stranice i statičke resurse iz memorije, preskačući povratne pozive za objavljivanje. Osim za korensku putanju, adrese koje se završavaju kosem crtom preusmeravaju se statusnim kodom 301 na adresu bez završne kose crte, uz očuvanje upitnih parametara.

### Навигација и рутовање

Унутрашње прелазење одређује потребну бочну траку на основу рутирања, а главни садржај и бочна трака читају се паралелно. Бочне траке и претрага за исту адресу деле упите у току, а упит се прекида тек када последњи читалац напусти страницу. Апликације ван мреже директно читају уграђене податке.

И `nav` и `route` користе излазни пут `out` као кључ; ставке у `nav` појављују се у горњој траци редоследом у којем су записане, а истакнута ставка одговара статичком префиксу пута `out` (на пример, `doc/{path}` одговара и `doc` и `doc/*`). Ставке `nav` са замаеним ознакама морају експлицитно навести `href` (на пример, `href: doc`).

Подржана поља за сваку ставку су следећа:

- `i18n`: користи се само у `nav`, одговара кључу превода; подразумевано се користи `out`.
- `href`: користи се само у `nav`, одређује излазни пут одредишта навигације; подразумевано се користи `out`.
- `src`: шаблон изворне датотеке, подржава `{lang}`, `{name}` и `{path}`. Ако се изостави, сматра се виртуелна страница са само излазом.
- `view`: назив приказа за рендеровање, подразумевано `doc`.
- `ignore`: листа имена датотека или релативних путања које се занемарују.
- `rss`: ако је подешено на `true`, додаје се подразумевани RSS; може се навести и назив канала.
- `back`: одредиште повратка, обухвата `out`, кључ превода `i18n` и `mode` (`all` или `mob`).
- `href_base`, `dir_base`, `img_base`: преписују основне адресе линкова у документу, садржаја и слика.
- `ext_blank`: преписује да ли се спољашњи линкови отварају у новом прозору.

Документационе руте уједињено користе `doc/{path}` и `href: doc`:

- `README.md` се спаја са рутом директоријума (`README.md` у коренском директоријуму излази као `doc`, а `<dir>/README.md` у поддиректоријуму излази као `doc/<dir>`).
- Ако сајт дефинише било коју руту `doc/*` која садржи `{lang}`, у `<doc_root>/index.nt` мора бити наведена непразна подредност бочне траке (дозвољене су и равне листе и уложене мапе, а ставке могу изоставити наставак `.md`). Ако је изостављена или празна, изградња се одмах прекида.
- Ако се у `index.nt` изостави `README`, почетна страница докумената `doc` и даље се фиксира на прво место; странице које нису наведене додају се на крај по азбучном редоследу путева.
- Ако `name.md` у поддиректоријуму, након уклањања frontmatter-а, садржи само један наслов првог нивоа (`# Наслов`), он служи као ознака групе за тај директоријум и не генерише засебну страницу; ако превод недостаје, користи се наслов из изворног језика. `name.md` који садржи текст и даље се обрађује као обична страница.

Stranice se stabilno sortiraju po izlaznoj putanji, a za istu izlaznu destinaciju zadržava se samo prvi odgovarajući izvor.

- Током објављивања, `publish: false` у заглављу изворног текста искључује одговарајуће руте, компоненте, речнике и вишејезичке индексе. Ако јавно доступна компонента или њена демонстрација директно или индиректно позива нацрт, изградња ће навести ланац зависности и зауставити се.
- Ако превод објављене странице недостаје, празан је или је засебно означен као нацрт, изградња ће сажети грешке и задржати претходни објављени директоријум. Недостајући појмови у речнику такође спречавају објављивање.
- Mod razvoja (`webc dev`): stranice i komponente označene kao `publish: false` i dalje prikazuju uvod, tekst i demo primere, uz oznaku „Nepublikovano" na karticama i naslovima, ali ne ulaze u `llms.txt`, `sitemap.xml` ni RSS. Nedostatak prevoda ne utiče na pregledanje postojećih jezika, a pristup neprevedenim putanjama dokumenata ili blog jezika vraća 404.

## Вишејезички индекси

U `site.nt` postavite `url` na potpunu adresu zvaničnog sajta, npr. `https://webc.site`. I `page` i `s3` objavljuju jezičke indekse i mape sajta na glavnoj domeni. Razvojni server usvaja putanje iz `page`. Offline aplikacija izlazi isključivo `index.html` i `app.js`.

- `/llms.txt` наводи улазне тачке индекса по језицима, при чему је подразумевани језик на првом месту.
- `/zh/llms.txt` групише садржај по документима, блоговима и компонентама и наводи наслове, кратке описе и Markdown адресе. За друге језике `zh` се замењује одговарајућим кодом језика.
- `/sitemap.xml` је укупни индекс који се доставља претраживачима. За сваки језик изградња почиње датотеком попут `/zh/sitemap.xml.gz` и, када број адреса пређе 50,000 или декомпримована величина достигне 50 MiB, наставља генерисање делова попут `sitemap-2.xml.gz`. Приликом деплоирања gzip датотеке се достављају непромењене како би се избегло поновно компримовање.
- Сваки запис у мапи сајта садржи само канонске веб адресе, наводи доступне преводе и `x-default` који указује на `lang.default`. Када изворни текст има историју измена, уписује се `lastmod`. Преводи немају засебне записе измена, па се то поље изоставља.

### Telo Markdown-a

Telo se izvozi samo za strane koje imaju izvornu datoteku. Prilikom gradnje, metapodaci zaglavlja se uklanjaju, a datoteke repozitorijuma i slike ponovo koriste baznu adresu iz `md`.

- `page` direktno obezbeđuje datoteke poput `/zh/index.md`, `/zh/doc/dev.md`. Telo može međusobno da se povezuje putem ovih putanja.
- U S3 režimu, glavni sadržaj se smešta u kolekciju resursa, sa ključem `<hash>.md` i tipom `text/markdown; charset=utf-8`. Konstruktor najpre određuje adresu glavnog sadržaja, a zatim generiše stranice i indeks koji upućuju na tu adresu.
- U režimu `s3`, međusobne veze između dokumenata u telu ukazuju na web-strane odgovarajućeg jezika, čime se izbegava uzajamna zavisnost imena datoteka dva dokumenta. Web-strana dostavlja adresu Markdown-a za trenutnu verziju.

Почетни екран и наредне навигације деле заједнички задатак за учитавање модула према броју приказа. При преласку на други чланак, претходно учитани код приказа поново се користи, док садржину странице и стање прикључења и даље води тренутна страница. После неуспешног учитавања, наредна навигација поново захтева модул.

Веб-странице преко `rel="describedby"` указују на језичке индексе, а преко `rel="alternate" type="text/markdown"` на главни текст. Приликом промене странице или језика синхроне се ажурирају канонска адреса, међусобне везе између језика, сажетак за дељење и структурирани подаци. Страница 404 означава се са `noindex`.

За формат погледати [предлог за llms.txt](https://llmstxt.org/), [протокол за мапе сајтова](https://www.sitemaps.org/protocol.html) и [Google-ова упутства за вишејезичке веб-странице](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Јавне датотеке

Директоријум `public/` у корену пројекта одговара коренској путањи веб-сајта. Током развоја, Rsbuild обезбеђује датотеке, `page` их копира у излазни директоријум, а режим S3 их учитава у колекцију објеката главног сајта. Апликације ван мреже не садрже ове датотеке.

- Иконе сајта учитавају се из датотеке `logo.svg` у директоријуму сајта. Локална израда копира изворну датотеку као `public/favicon.svg`. Режим S3 у меморији генерише објекат истог имена. Оба режима генеришу `favicon.ico`, PNG верзију и листу апликације. Прегледач учитава икону картице са `/favicon.ico`.
- Приликом скенирања рутирања развојни сервер чита само изворни текст, а превод на одговарајући језик чита тек при приступу страници, директоријуму или индексу. И преводи и резултати изостављених превода чувају се у кешу до следећег скенирања. Пре објављивања се ипак проверавају преводи свих страница.
- Развојни сервер споја чувања у директоријумима сајта, компоненти и екстензија у кратком временском року у једно скенирање. Скенирање се извршава редом, а после успеха мења се рута. Ако постоји грешка у поставкама, постојећа страница се задржава; по исправци је довољно поново сачувати да би се покушао поново.
- Развојни сервер прати изворну датотеку иконе. Након чувања икона се аутоматски поново генерише, а страница се обавештава да се освежи. Ако SVG привремено не може да се анализира, задржава се претходна верзија иконе, а након исправке наставља се са ажурирањем.
- Манифест апликације обезбеђује прозирне и иконе које се могу обрезати за величине од 192 и 512 пиксела. За иконе које се могу обрезати и Apple иконе за додир екрана као позадинска боја користи се `favicon.bg`. `favicon.pad` означава једнострани празан простор на платну од 64 јединице, са подразумеваном вредношћу 12. За иконе које се могу обрезати мора се оставити најмање 14, како би сва четири угла квадратног мотива остала унутар [кружне безбедносне зоне](https://www.w3.org/TR/appmanifest/#icon-masks).
- Отпремите изворну датотеку иконе, конфигурацију сајта и ручно одржаване јавне датотеке. Иконе и манифест апликације које се аутоматски генеришу у `public/` не морају се отпремати; имена датотека наведена су у датотеци `.gitignore` у корену пројекта.
- Приликом првог покретања креира се недостајућа датотека `robots.txt`, која се затим задржава уз ручне измене. Ако се промени домен, синхронизовано ажурирајте адресу сајт-мапе у њој.
- Датотеку за верификацију домена можете ставити у `public/`. Сајт-мапа и RSS генеришу се на основу рутовања и не захтевају ручно одржавање.

## Помоћни извози

При увозу по путањи доступни су и следећи помоћни интерфејси за генерисање:

- `confLoad(options)` из `@webc.site/site/conf.js`: параметри обухватају `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` и `importmap`; враћа се нормализована конфигурација сајта.
- `@webc.site/site/dev.js` подразумевано извози функцију за покретање развојног сервера, са параметрима `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` и `host`.
- Функција `routeScan(conf)` у `@webc.site/site/route.js` враћа `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. За странице које имају изворне датотеке, главни текст се чита кроз `page.source.text(lang)`. Места која су раније позивала `text.get(lang)` сада позивају ову функцију, а при провери да ли постоји превод резултат се пореди са `undefined`.
- [Алатка за командну линију](https://www.npmjs.com/package/@webc.site/cli) већ је конфигурисана за повратне позиве приликом превођења и објављивања компоненти.
