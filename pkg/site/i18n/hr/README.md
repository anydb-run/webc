# Sučelje za izgradnju web-mjesta

Izgradite vijezične statične stranice ili aplikacije za rad izvan mreže iz Markdown dokumenata i demonstracija komponenti. Internetske stranice nude unaprijed renderirane stranice, interaktivne komponente učitane po potrebi, indeks dokumentacije čitljiv za modele i komprimirane mape stranica.

Uvedite `init` iz `@webc.site/site` i proslijedite mu korijenski direktorij projekta. Svaki poziv `init(cwd)` stvara zaseban zadatak. Nakon po potrebi pozvanih metoda `setXxx` izvršite `await job.build()`. Zadan se čita `site/site.nt`, a način izgradnje je `page`. Sve metode za postavljanje vraćaju trenutačni zadatak, pa se mogu pozivati lančano.

## Korištenje

Demonstracija je preuzeta iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Izgradi izlaz statičkih stranica bez provođenja prijevoda i zapisivanja povijesti
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metode zadatka

### Ulaz i načini izgradnje

- `init(cwd = process.cwd())` stvara zaseban zadatak izgradnje.
- `setConf(path)` određuje datoteku konfiguracije web-mjesta; ako se izostavi, čita se `site/site.nt`.
- `setSiteDir(dir)` određuje direktorij web-mjesta, sa zadanom vrijednošću `site`.
- `setUiDir(dir)` određuje direktorij komponenti, zadano `ui`.
- `setFromLang(lang)` određuje izvorni jezik; ako se izostavi, koristi se `from` ili `zh` iz konfiguracije.
- `setMode(mode)` odabire `page`, `app` ili `s3`, sa zadanom vrijednošću `page`.
- `setOut(dir)` postavlja korijenski izlazni direktorij za `page` i `app`. Tijekom izgradnje podaci se zapisuju u privremeni direktorij iste razine, a zamjena `<out>/<mode>` odvija se tek nakon što su dovršene stranice, resursi i paketi komponenti. Direktoriji neovisnih resursa prebacuju se zajedno, a u slučaju neuspjeha vrši se povrat na prethodno stanje. Način S3 ne stvara niti čisti izlazni direktorij.
- `setCacheDir(dir)` određuje korijenski direktorij predmemorije, sa zadanom vrijednošću `.cache/webc-site`.
- `setImportmap(enable = true)` upravlja uporabom preslikavanja uvoza iz konfiguracije, sa zadanom vrijednošću uključeno.
- `setExtensionless(enable)` upravlja izostavljanjem nastavaka statičkih resursa; ako se izostavi, koristi se vrijednost iz konfiguracije, a u načinu `s3` zadan je izostavljen.
- `setTran(enable)` upravlja poziva li se povratna funkcija za prijevod prije izgradnje. S3 način zadano preskače prijevod, a drugi načini čitaju `tran` iz postavki.
- `setWriteHistory(enable = true)` upravlja zapisuje li se povijest stranica. S3 način uvijek pristupa povijesti u načinu samo za čitanje.

### Statički resursi

- `setCdnOut(dir)` postavlja izlazni direktorij resursa za lokalnu izgradnju.
- `setCdnPrefix(prefix)` postavlja prefiks adresa resursa i dodaje završni kosi crtu.
- `setSuffix(suffix)` određuje jedinstveni nastavak, dok `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` zasebno nadjačavaju nastavke za odgovarajuće vrste resursa.
- `setEmit(emit)` prilagođava zapisivanje statičkih resursa. Povratna funkcija prima `(buf, kind, ext, hash)` i vraća ključ resursa. Markdown ključevi moraju zadržati nastavak `.md`.
- `setS3Hooks(false)` omogućuje vanjskom izdavaču preuzimanje dviju skupova objekata te preskače povratne pozive za objavljivanje iz konfiguracije.
- `setConcurrency(n = 16)` ograničava broj istodobnih izvršavanja povratnih poziva za zapisivanje prilagođenih resursa. Ugrađena zapisivanja u memoriju i na disk izvršavaju se izravno.

### Pregled i povratne funkcije

- `setPreview(enable)` pokreće lokalnu uslugu pregleda nakon izgradnje.
- `setHost(host)` i `setPort(port)` određuju adresu i port za preslušavanje pregleda; ako se izostave, koriste se `preview.host` i `preview.port` iz konfiguracije.
- `setTranslate(translate)` registrira funkciju za prijevod. Ako je prijevod uključen, prije izgradnje poziva se `translate(conf)`.
- `setPublish(publish)` registrira funkciju za objavljivanje komponenti. `publish(conf, comp_li, version, dict_map)` poziva se samo ako je `page` omogućio prikaz komponenti i ako postoje službene komponente. Navedite `conf.out_dir` za ovaj zadatak. `dict_map` prema direktorijima komponenti pruža razriješene rječnike.

## Vanjsko objavljivanje

Uvozite `release` iz `@webc.site/site`. S `const [url, compile] = release(cwd)` pročitajte adresu stranice, a nakon usklađivanja s domenom resursa pozovite `await compile(cdn_prefix, progress)`. Opcioni `progress` prima naziv faze i njezin broj.

Oba koraka koriste isti pročitani `site.nt`. Generator vraća `[assets, pages, lang_li]`, a pozivatelj je zadužen za prijenos, preskačući povratni poziv za objavu stranice.

## Rezultati izgradnje

Routing, demonstracija i rječnik dijele isti raspon objave. Demonstracijska stranica skenira službene komponente i ulazne točke stranice, dok poslovna stranica prikuplja komponente samo putem referenci stranice. Izravne ili neizravne reference na nacrt prikazat će lanac ovisnosti. Ispunjavanje na poslužitelju i distribucija komponenti koriste isti skup rječnika. Proizvodna izgradnja izravno predaje ulazni izvorni kod pakiraču te iz grafa ovisnosti ulazne točke čita skripte i stilove. Samo razvojna usluga i `webc gen` zapisuju u `site/.gen`.

`page` i `s3` dijele isti postupak generiranja ikona, statičkih datoteka i skripti za radne niti. Statičke datoteke provjeravaju se zajedno sa stilovima iz konfiguracije, a simbolične poveznice koje upućuju na resurse u nacrtu prekidaju izgradnju. Izgradnja na disku izravno kopira obične statičke datoteke, a generirane ikone zapisuju se samo u izlazni direktorij. Paket komponenti `page` izravno koristi popis preuzimanja i datoteke pohranjene u memoriji. Obične poslovne stranice ne generiraju direktorij komponenti ni ulaznu točku demonstracije. `app` serijalizira podatke stranica po jeziku, a nakon završetka pakiranja zapisuje te podatke kao parametre u skriptu za izvanmrežni rad, čime se pakiraču sprječava parsiranje podataka svih stranica na stranici.

`await job.build()` vraća sažetak trenutačne izgradnje:

- `mode`: trenutačni način izgradnje.
- `page` i `app` vraćaju `out_dir` i `cdn_out_dir`.
- Način rada S3 vraća `s3: [assets, pages]`. Redom odgovaraju zasebnoj domeni resursa i glavnoj stranici, a pohranjuju se prema ključu objekta kao `[Buffer, MIME tip, potpuni sažetak?]`. Ugrađeni zapisivač resursa pruža potpuni sažetak koji objavljivač može ponovno upotrijebiti, dok objavljivač izračunava sažetke za stranice i rezultate vlastitih zapisivanja. Ključ početne stranice je `index.html`, a ključevi jezičnih početnih stranica i dokumenata imaju oblik `zh` odnosno `zh/doc/dev`, uz tip `text/html; charset=utf-8`.
- `comp_li`: popis naziva komponenti uključenih u izgradnju.
- `lang_li`: Popis jezika ove stranice, poređanih u redoslijedu izbornika jezika.
- `route_li`: popis putanja izlaznih stranica bez prefiksa jezika.
- `lang_hash_li`: popis heševa resursa `[i18n_hash, data_hash]` za svaki jezik.
- `cdn_prefix` je zajednički prefiks adresa resursa za skripte, podatke, rječnike i fontove.
- `font_math_key`: adresa matematičkog fonta koji se koristi na stranicama s formulama; ako formula nema, vrijednost je prazan niz.
- `emit_cnt` i `dedup_cnt`: broj zapisanih odnosno de-duplikiranih resursa.
- `page_count`: broj standardnih stranica, bez jezičnih kopija i stranica s preusmjeravanjima.
- `any_math`: označava postoje li stranice koje zahtijevaju učitavanje matematičkog fonta.
- `favicon_generated`: označava je li ikona web-mjesta ponovno generirana u ovoj izgradnji.
- Ako je pregled uključen, dodatno se vraćaju `url` i `server`; uslugu zatvorite pozivom `server.stop()`.

## Konfiguracija web-mjesta

Zadana konfiguracija dolazi iz `site/site.nt`. Osnovna polja:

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

- `url` je korijenska adresa web-mjesta, a `name` i `author` koriste se za metapodatke stranice.
- `from` određuje izvorni jezik. Sustav za izgradnju pronalazi stranice u direktoriju tog jezika, čita status objavljivanja i bilježi vrijeme posljednje izmjene izvornog teksta.
- `lang.default` određuje jezik koji se koristi kada posjetitelj nema odgovarajući jezik; zadano je `en`, a mora biti u popisu jezika web-lokacije. Pri pristupu stranicama bez jezičnog prefiksa, prvo se trači spremljeni odabir, zatim jezik preglednika, a na kraju se koristi `lang.default`.
- `lang.order` po redoslijedu popisa određuje jezike na vrhu. U gore navedenom primjeru engleski i pojednostavljeni kineski su poredani na vrh; isti jezik može se navesti samo jednom, a neaktivni jezici preskaču se.
- Ostali jezici poredani su u ugrađenom redoslijedu, a prilagođeni jezici po kodu dolaze na kraj. Ako se izostavi `lang.order`, svi jezici prate ugrađeni redoslijed. Izgraditelj izravno generira sortirani `LANG_LI`; sortiranje ne utječe na `lang.default`.
- `out` određuje korijenski direktorij izlaza.
- `li` Konfigurira vanjske poveznice u gornjoj traci redoslijedom unosa. Ključevi počinju malim slovima i mogu sadržavati mala slova, brojke, crte i donje crte, a odgovaraju nazivima ikona u [LinkMenu](https://webc.site/zh/ui/LinkMenu). Vrijednost je puna HTTP ili HTTPS adresa. Ako je prazna, stavka se skriva; ako postoji samo jedna stavka, poveznica se otvara izravno.
- Predlošci, rječnici, ulazne točke i povijest nalaze se u direktoriju stranice u `pug/`, `i18n/`, `entry/` odnosno `history.csv`.
- `doc_comp` određuje komponente koje se koriste za Markdown dokumente, sa zadanom vrijednošću `Code`, `H1`, `Md` i `O`.
- `css` je popis globalnih stilskih datoteka, koji se u načinu rada `app` zanemaruje.
- `math.font` je CSS tablica stilova za fontove koja se učitava na stranicama s formulama; `md` upravlja adresama temelja za poveznice dokumentacije, sadržaj i slike te ponašanjem vanjskih poveznica u novom prozoru.
- `favicon` upravlja izvornom datotekom ikone, pozadinskom bojom, razmacima, nazivom i tematskom bojom; u načinu `app` ikona se ne generira.
- `preview.host` i `preview.port` su zadane vrijednosti za poslužitelj pregleda.
- Zadano se koristi ugrađeni `pug/404.pug` i `view/http404.js` za prikaz 404 stranice; mogu se prepisati lokalnim `site/pug/404.pug` ili `site/view/http404.js`, ili se može isključiti postavljanjem `not_found: false` u `site.nt`.

### Ciljna konfiguracija i objavljivanje

`page`, `app` i `s3` segmenti odvojeno prekrivaju konfiguracije odgovarajućih načina rada; `publish.js` u direktoriju stranice zadano izvozi objekt `{ page, app, s3 }` koji se spaja s odgovarajućom ciljnom konfiguracijom.

- `prefix` postavlja prefiks adresa statičkih resursa; za `page` zadano je `/a/`, a za `s3` mora se postaviti na adresu koja nije na istom izvoru kao stranica.
- `cdn_out` postavlja lokalni direktorij resursa, koristi se isključivo za lokalni izlaz. `suffix` postavlja nastavak resursa. Markdown uvijek zadržava `.md`.
- `extensionless` određuje hoće li se izostavljati nastavci resursa.
- `importmap` postavlja preslikavanje vanjskih ovisnosti. I nazivi i adrese moraju završavati znakom `/` ili nijedan od njih ne smije završavati znakom `/`. U načinu `app` sve ovisnosti moraju se unaprijed paketirati; preslikavanje uvoza ne može se zadržati.
- U `publish.js` konfigurirajte `s3.publish(assets, pages)`. Generator prikuplja cjeloviti popis u memoriji i čeka dovršetak povratnih poziva za objavljivanje. U oba skupa objekata ključ je putanja, a vrijednost je `[Buffer, MIME tip]`. Ako povratni pozivi nisu konfigurirani, izvršava se samo izrada.
- S3 generira i komprimira HTML za svaki jezik. Višejezične poveznice zapisuju se u sitemap.
- Grafiku početnog ekrana održavamo u [wait.svg](../../src/svg/wait.svg). Pri izgradnji ugrađuje se samo jedna SVG kopija; `.W:before` i `.W:after` dijele istu `data:` adresu, pa nije potreban dodatni zahtjev za sliku. Dva koncentrična prstena rotiraju različitim brzinama, čime se na unutarnjem rubu stvara osjećaj toka. Promjena grafičkog elementa utječe na sve HTML datoteke koje ga koriste.
- Statični ulaz `/B.js` prvo registrira mape uvoza, zatim istovremeno učitava stilove i skripte modula. Nakon završetka svih zahtjeva uklanja se klasa `W` s elementa `body`. Kada je u sustavu postavljeno smanjivanje dinamičkih efekata, grafika stoji; ako su skripte onemogućene, odmah se prikazuje statični sadržaj.
- Pri objavi postavite `Content-Type` prema vrsti objekta. Najprije prenesite resurs s hashom. Pri prvom povezivanju najprije napišite `B.js`, a zatim običnu stranicu i početnu stranicu. Pri naknadnim objavama, nakon početne stranice, prebacite `B.js`. Za `/B.js` postavite `Cache-Control: no-store` te navedite CDN-u i radnim nitima poslužitelja da preskoče predmemoriranje.
- `webc site s3 --preview` izravno isporučuje stranice i statičke resurse iz memorije, preskačući povratne pozive za objavljivanje. Osim korijenske putanje, adrese koje završavaju kosem crtom preusmjeravaju se kodom 301 na adresu bez završne kose crte, uz očuvanje upitnih parametara.

### Navigacija i usmjeravanje

Unutarnji prijelazi prema rutama određuju potrebnu bočnu traku, a glavni sadržaj i bočna traka čitaju se paralelno. Za istu adresu bočna traka i pretraga dijele upit u tijeku, a upit se prekida tek kad posljednji čitalac završi. Aplikacije izvan mreže izravno čitaju ugrađene podatke.

`nav` i `route` koriste izlaznu stazu `out` kao ključ; stavke u `nav` pojavljuju se u gornjoj trabi redoslijedom zapisivanja, a istaknuta stavka odgovara statičkom prefiksu iz `out` (primjerice, `doc/{path}` odgovara `doc` i `doc/*`). Stavke `nav` s mjesto-zamjenskim znacima moraju eksplicitno navesti `href` (primjerice `href: doc`).

Podržana polja za svaku stavku su sljedeća:

- `i18n`: koristi se samo u `nav` i odgovara ključu prijevoda; zadano se uzima `out`.
- `href`: koristi se samo u `nav` i označava izlaznu stazu odredišta navigacijske poveznice; zadano se uzima `out`.
- `src`: predložak izvorne datoteke, uz podršku za `{lang}`, `{name}` i `{path}`. Ako se izostavi, smatra se da je riječ o virtualnoj stranici bez izvora.
- `view`: naziv prikaza za renderiranje, zadano `doc`.
- `ignore`: popis naziva datoteka ili relativnih putanja koje se zanemaruju.
- `rss`: ako je postavljeno na `true`, dodaje se zadani RSS; može se navesti i naziv kanala.
- `back`: odredište povratka, koje obuhvaća `out`, ključ prijevoda `i18n` i `mode` (`all` ili `mob`).
- `href_base`, `dir_base`, `img_base`: nadjačavaju adrese temelja za poveznice dokumentacije, sadržaj i slike.
- `ext_blank`: nadjačava postavku otvaranja vanjskih poveznica u novom prozoru.

Za rute dokumentacije dosljedno se koriste `doc/{path}` i `href: doc`:

- `README.md` spajat će se s rutom kataloga (`README.md` u korijenskom katalogu izlazi kao `doc`, a `<dir>/README.md` u podkatalogu izlazi kao `doc/<dir>`).
- Ako je na web-mjestu definirana ruta `doc/*` koja sadrži `{lang}`, u `<doc_root>/index.nt` mora se navesti nenulta redoslijed bočne trake (podržani su ravni popisi ili ugniježđene mape, a stavkama se može izostaviti nastavak `.md`). Ako je izostavljena ili prazna, izrada se izravno prekida.
- Ako se u `index.nt` izostavi `README`, početna stranica dokumentacije `doc` i dalje se fiksno postavlja na prvo mjesto; stranice koje nisu navedene dodaju se na kraj po abecednom redoslijedu staza.
- Ako `name.md` u podkatalogu nakon uklanjanja frontmattera sadržava samo jedan naslov prve razine (`# Naslov`), on služi kao oznaka grupiranja za taj katalog i ne generira zasebnu stranicu; ako prijevod nedostaje, koristi se naslov izvornog jezika. `name.md` koji sadržava tekst i dalje se obrađuje kao obična stranica.

Stranice se stabilno sortiraju prema putanji izlaza, a za isti izlaz zadržava se samo prvi podudarni izvor.

- Tijekom objavljivanja `publish: false` u zaglavlju izvornika isključuje odgovarajuće rutove, komponente, rječnike i višeznačne indekse. Ako javno dostupna komponenta ili njezina demonstracija izravno ili neizravno pozivaju nacrt, izgradnja prikazuje lanac ovisnosti i prekid.
- Ako prijevod objavljene stranice nedostaje, prazan je ili je zasebno označen kao nacrt, izgradnja prikazuje sažetak pogrešaka i zadržava prethodni direktorij za objavljivanje. Nedostatak riječi u rječniku također sprječava objavljivanje.
- Razvojni način rada (`webc dev`): stranice i komponente označene s `publish: false` i dalje prikazuju sažetak, glavni tekst i demonstracije, uz oznaku „Nije objavljeno" na karticama i naslovima, ali se ne uključuju u `llms.txt`, `sitemap.xml` ni RSS. Nedostatak prijevoda ne utječe na pregled dostupnih jezika; pristup neprevedenom dokumentu ili jezičnoj putanji bloga vraća 404.

## Vijezični indeks

U `site.nt` postavite `url` na punu adresu produkcijskog poslužitelja, npr. `https://webc.site`. I `page` i `s3` objavljuju jezični indeks i mapu stranice na glavnom poslužitelju. Razvojni poslužitelj koristi putanje iz `page`. Izvanmrežna aplikacija izlaže samo `index.html` i `app.js`.

- `/llms.txt` nabraja ulazne točke indeksa po jezicima, pri čemu je jezik koji se zadano koristi postavljen na prvo mjesto.
- `/zh/llms.txt` grupira sadržaj prema dokumentaciji, blogu i komponentama te nabraja naslove, sažetke i Markdown adrese. Za druge jezike `zh` zamjenjuje se odgovarajućim jezičnim kodom.
- `/sitemap.xml` ukupni je indeks koji se šalje tražilicama. Za svaki jezik izgradnja počinje datotekom poput `/zh/sitemap.xml.gz` te, kada broj URL-ova premaši 50,000 ili dekomprimirana datoteka premaši 50 MiB, nastavlja s dijelovima poput `sitemap-2.xml.gz`. Tijekom uvođenja gzip datoteke dostavljaju se bez izmjena kako bi se izbjeglo ponovno komprimiranje.
- Svaki zapis u sitemap sadrži samo kanonsku web adresu, navodi dostupne prijevode i `x-default` koji pokazuje na `lang.default`. Ako izvorni tekst ima povijest izmjena, upisuje se `lastmod`. Prijevod nema vlastiti zapis o izmjenama, pa se to polje izostavlja.

### Glavni tekst u Markdownu

Samo stranice koje imaju izvorne datoteke izvoze glavni tekst. Izgradnja uklanja metapodatke iz zaglavlja; datoteke iz skladišta i slike ponovno koriste temeljnu adresu postavke `md`.

- `page` izravno pruža datoteke poput `/zh/index.md` i `/zh/doc/dev.md`. Glavni tekstovi mogu se međusobno povezivati putem ovih putanja.
- U S3 načinu sadržaj se smješta u skup resursa, s ključem `<hash>.md` i tipom `text/markdown; charset=utf-8`. Generator najprije utvrđuje adresu sadržaja, a zatim generira stranice i indeks koji upućuju na tu adresu.
- Na načinu `s3` međudokumentačne poveznice u glavnom tekstu upućuju na web-stranicu odgovarajućeg jezika, čime se izbjegava međusovisnost imena datoteka dvaju dokumenata. Web-stranica navodi adresu Markdowna za aktualnu verziju.

Početni prikaz i kasnije navigacije dijele zadatke za učitavanje modula prema numeraciji prikaza. Pri promjeni članka ponovno se iskorištava već učitani kôd prikaza, a sadržaj stranice i stanje montiranja i dalje upravlja trenutna stranica. Nakon neuspjelog učitavanja sljedeća navigacija ponovno zahtijeva modul.

Internetske stranice putem `rel="describedby"` upućuju na jezični indeks, a putem `rel="alternate" type="text/markdown"` na glavni tekst. Prilikom promjene stranice ili jezika standardna adresa, međusobne veze između jezika, sažetak za dijeljenje i strukturirani podaci ažuriraju se sinkronizirano. Stranica 404 označena je kao `noindex`.

Za format pogledajte [prijedlog llms.txt](https://llmstxt.org/), [protokol mapa stranica](https://www.sitemaps.org/protocol.html) i [Googleove smjernice za vijezične internetske stranice](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Javne datoteke

`public/` u korijenskom direktoriju projekta odgovara korijenskoj putanji web mjesta. Tijekom razvoja datoteke pruža Rsbuild, `page` ih kopira u izlazni direktorij, a S3 način učitava ih u skup objekata glavne stranice. Offline aplikacija ne uključuje ove datoteke.

- Ikona web mjesta čita se iz `logo.svg` u direktoriju mjesta. Lokalna izgradnja kopira izvornu datoteku kao `public/favicon.svg`. S3 način generira istozimni objekt u memoriji. Obje metode generiraju `favicon.ico`, PNG i manifest aplikacije. Preglednik čita ikonu kartice s `/favicon.ico`.
- Tijekom skeniranja ruta razvojni poslužitelj čita samo izvorni tekst, a prijevod odgovarajućeg jezika čita tek pri pristupu stranici, imeniku ili indeksu. I prijevod i rezultat izostavljenog prijevoda pohranjuju se u predmemoriju do sljedećeg skeniranja. Prije objavljivanja prijevod se i dalje provjerava na svim stranicama.
- Razvojni poslužitelj spaja spremanja odvojena kratkim razmakom u direktorijima mjesta, komponenti i proširenja u jedno skeniranje. Skeniranja se izvršavaju redom, a nakon uspjeha preusmjerava se na rutu. Ako je konfiguracija netočna, zadržava se postojeća stranica; nakon ispravke i ponovnog spremanja može se ponoviti.
- Razvojni poslužitelj prati izvorne datoteke ikone. Nakon spremanja ikona se automatski ponovno generira, a stranica se obavještava da se osvježi. Ako se SVG privremeno ne može analizirati, zadržava se prethodna verzija ikone, a ažuriranje se nastavlja nakon ispravke.
- Manifest aplikacije pruža prozirne ikone i ikone koje se mogu izrezati u veličinama od 192 odnosno 512 piksela. Ikone koje se mogu izrezati te Appleove ikone za dodirni zaslon koriste `favicon.bg` kao pozadinsku boju. `favicon.pad` označava jednostrani razmak na platnu od 64 jedinice, a zadano iznosi 12. Ikone koje se mogu izrezati moraju imati najmanje 14 jedinica razmaka kako bi sva četiri kuta kvadratnog uzorka ostala unutar [kružne sigurne zone](https://www.w3.org/TR/appmanifest/#icon-masks).
- Pošaljite izvorne datoteke ikone, konfiguraciju stranice i ručno održavane javne datoteke. Ikone i manifest aplikacije koje se automatski generiraju u `public/` ne treba slati; nazive datoteka potražite u `.gitignore` u korijenu projekta.
- Prilikom prvog pokretanja izradit će se nedostajući `robots.txt`, a nakon toga zadržat će se ručne izmjene. Ako se promijeni domena, sinkronizirano ažurirajte adresu kartice stranice u toj datoteci.
- Datoteku za provjeru domene možete staviti u `public/`. Kartica stranice i RSS generiraju se na temelju usmjeravanja te ih nije potrebno ručno održavati.

## Pomoćni izvozi

Uvozom prema putanji dostupni su i sljedeći pomoćni interfejsi za izgradnju:

- `@webc.site/site/conf.js`, funkcija `confLoad(options)`: parametri uključuju `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` i `importmap`, a vraća se normalizirana konfiguracija stranice.
- `@webc.site/site/dev.js` zadano izlučuje funkciju za pokretanje razvojnog poslužitelja, s parametrima `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` i `host`.
- `routeScan(conf)` u `@webc.site/site/route.js`: vraća `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Stranice s izvornim datotekama čitaju glavni sadržaj putem `page.source.text(lang)`. Mjesta koja su ranije pozivala `text.get(lang)` sada pozivaju tu funkciju, a provjera postoji li prijevod uspoređuje se s `undefined`.
- [Alat za naredbeni redak](https://www.npmjs.com/package/@webc.site/cli) već je konfiguriran s povratnim pozivima za prijevod i objavljivanje komponenti.
