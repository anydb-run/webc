# @webc.site/cli

`webc` CLI alat, zadužen za generiranje kostura komponenti, hot-reload debugiranje, dvokoračnu izgradnju samostalnih Web komponenti, sinkronizaciju komponenti putem Git i relativnih putanja simboličkih veza, kompilaciju višejezičnih prijevoda i izgradnju statičkih prezentacijskih web stranica.

Svaka podkomanda istovremeno se izvozi kao modul prema putanju i može se programski pozvati u Node ili Bun skripti.

## Instalacija

Instalacija globalnog CLI alata (prethodno je potrebna instalacija [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Korištenje

Stvorite i pregledajte pojedinu komponentu ili cjelovitu demo stranicu:

```sh
# Generiraj komponentu, stilove, jezične stavke i predložak demonstracije u ui/Alert
webc new Alert

# Pokreće dev server za cjelovitu demo stranicu s kompletnom knjižnicom
webc dev

# Pokreni server za debugiranje pojedinačne komponente
webc dev Copy
```

Dvokoračna izgradnja samostalnih komponenti ili sinkronizacija komponenti s simboličkim vezama iz `webc` repozitorija u nadređenom direktoriju.

```sh
# Korak 1: Kompajlira ui/ u čitljive komponente sa relativnim putanjama i bez npm ovisnosti, spremne za preuzimanje (dist/dl)
webc dl

# Korak 2: Iz dist/dl generira komprimirane artefakte s online URL importom za CDN/npm objavu (dist/pub)
webc pub

# U nadređenom direktoriju klonira ili ažurira ../webc, skenira reference projekta i spaja komponente i njihove tranzitivne ovisnosti simboličkim vezama u ext/webc
webc add

# Eksplicitno spaja navedene komponente simboličkim vezama ili preskače git pull i ponovno koristi lokalni repozitorij
webc add Copy --no-pull
```

Prevedi i izgradi prezentacijsku stranicu ili paket jezika:

```sh
# Validira .nt sintaksu i izvršava inkrementalno prevođenje putem @i18n.site/sdk
webc tran

# Kompiliraj samo jezične pakete u dist/i18n
webc i18n

# Izgradi samostalnu prezentacijsku stranicu (istodobno izvezi paket internih komponenti /c/ i paket jezika za demonstraciju s lenjivim učitavanjem po komponenti); može se pokrenuti lokalni pregled
webc site --preview
```

## Parametri komandne linije

### `new <name>`

Početno slovo određuje vrstu skele. Postojeći direktoriji neće biti prepisani.

- `webc new motionCurve` koristi lowerCamelCase imenovanje i generira čisti skriptni ulaz `_.js` i `i18n/<from>/README.md` s odgođenim objavljivanjem.
- `webc new Alert` koristi UpperCamelCase imenovanje i generira ulaz komponente, stilove, dokumentaciju, unose komponente i samostalnu demonstraciju.

- `<name>`: Obavezni pozicijski parametar, naziv komponente
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--cat`: naziv kategorije koji se upisuje u `site/compGroup.js` (lowerCamelCase po zadanoj se svrstava u `cat_js`)

### `check`

Jednoliko se izvode provjera jedinica stilova, statički nadzor konvencija repozitorija, provjera simboličkih veza za `ext/webc` (ako postoji, provjerava se prema roditeljskoj direktoriji `../webc/ui`) i `knip`. U slučaju pogreške, prekida se s nenultim statusom.

### `dev [comp]`

Pokreni izolirani server za debugiranje pojedinačne komponente ili server za razvoj prezentacijske stranice.

- `[comp]`: Opcionalni naziv komponente, ako se izostavi pokreće se cijela demo služba
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--site-dir`: Direktorij izvornog koda demo stranice, zadano `site`
- `--conf, -c`: putanja do konfiguracijske datoteke stranice; zadanom se čita `<site-dir>/site.nt`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--port`: port za web-debugiranje, zadan `3000`
- `--host`: Adresa domaćina za slušanje, zadano `127.0.0.1`

### `dl`

Prva faza izgradnje: Kompajlira direktorij komponente u čitljiv, neovisan ESM direktorij bez npm ovisnosti (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, zajednički runtime `_/` i `manifest.json`).

- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--out`: Izlazni direktorij, zadano `dist/dl`
- `--tran`: Prije izgradnje izvršava `tran` inkrementalno prevođenje, zadano `false`

### `pub`

Druga faza izgradnje: Čita isključivo `dl` izlazni direktorij i generira dvoslojni publikacijski paket u kojem korijenski direktorij sadrži komprimirani `<Comp>.js` (inline CSS, deduplikacijski razdvojeni `svg/<hash>.js`, direktorij pojedinačne komponente `i18n/<Comp>/<lang>.js`) te `dl/` poddirektorij.

- `--dl`: Direktorij rezultata prve faze izgradnje, zadano `dist/dl`
- `--out`: Izlazni direktorij publikacijskog paketa, zadano `dist/pub`
- `--name`: Naziv paketa u generiranom `package.json`, zadano `@webc.site/ui`
- `--ver`: Naznačena verzija paketa, ako se izostavi čita se `package.json` iz trenutnog radnog direktorija ili se koristi `0.1.0`

### `add [comp..]`

U nadređenom direktoriju host projekta automatski klonira ili vrši fast-forward pull `webc` repozitorija (zadano `../webc`), skenira izvorni kod projekta i ugrađene poglede omogućene u `site.nt`, zatim spaja potrebne komponente i njihove tranzitivne ovisnosti relativnim putanjama simboličkih veza u `ext/webc`. Ako radni prostor ima izmjene koje nisu predane ili nema internetskog povezivanja, zadržava lokalnu kopiju i nastavlja sinkronizaciju simboličkih veza.

- `[comp..]`: opcionalni pozicijski parametar; ako se ne navede, automatski se skenira reference projekta, a ako se navedu, simboličke veze se stvaraju za navedene komponente i njihove tranzitivne ovisnosti
- `--ext, --out`: ciljni direktorij vanjskih komponenti, zadano `ext/webc`
- `--from`: izravno specificira lokalni `ui` direktorij, preskačući `git clone` i `git pull`
- `--repo`: adresa Git repozitorija za kloniranje `webc`, zadano `https://atomgit.com/anydb/webc.git`
- `--site-dir`: direktorij za konfiguraciju stranice i ulazne točke za skeniranje ugrađenih pogleda koji su omogućeni, zadano `site`
- `--pull` / `--no-pull`: treba li izvršiti `git pull` ako `webc` repozitorij već postoji u nadređenom direktoriju, zadano `true`
- `--list`: ispisuje spojene simboličke veze komponenti i njihov status
- `--check`: provjerava postoje li prekinute, pogrešne ili konfliktirajuće simboličke veze, u slučaju anomalije završava s nenultim statusom
- `--prune`: uklanja simboličke veze koje izvorni kod projekta niti tranzitivne ovisnosti više ne reference-iraju

Komponente koje koriste višejezičnost ovise o relativnom uvozu `$i18n/_.js`. `webc dl` kompilira ulaznu točku komponente, pomoćne JS module na koje ulazna točka reference-ira i `$i18n` makro u `default.js`. `webc add` automatski spaja taj modul i njegove tranzitivne ovisnosti, a za pojedinačno spajanje koristi se `webc add '$i18n'`, nakon objave na CDN odgovara `$i18n.js`.

### `site [mode]`

Odaberite način izgradnje pomoću `webc site app`, `webc site page` ili `webc site s3`. Ako se ne navede, izgrađuje se `page`. U spremištu `webc site` možete zamijeniti s `bun site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` prikladan je za WebView na mobilnim uređajima. Ulazna točka koristi putanje u obliku `#/zh/doc/dev`. Podaci stranice, demo, pojmovi i ovisnosti koda spajaju se u jednu JS datoteku. Stilovi su ugrađeni u paket, a koriste se sustavni fontovi. Poslovne sučelje i dalje pruža aplikacija.
- `page` raspoređuje cijeli `page/` u korijen web stranice. Server mora mapirati `/zh/doc/dev` na `/zh/doc/dev.html`. Interna preskakivanja učitavaju JSON po potrebi. Zadržite 404, RSS, mapu sajta, ikone i pakete komponenti na `/c/`.
- `s3` se izgrađuje samo u memoriji. Domena resursa pruža hashirane resurse i sadržaj datoteka `<hash>.md`, dok glavna stranica pruža web-stranice, indeks i mapu stranice. Domena resursa mora dopuštati čitanje s glavne stranice putem CORS-a. Početna stranica koristi `index.html`, dok se za ostale stranice izravno koriste ključevi objekata poput `zh` i `zh/doc/dev`. Stare poveznice `/zh/` preusmjeravaju se kodom 301 na `/zh`, uz očuvanje upitnih parametara.

Oba online modusa objavljuju [llms.txt](https://llmstxt.org/) i `sitemap.xml` u root direktoriju stranice. Model iz `/llms.txt` bira jezik, a zatim iz `/zh/llms.txt` pronalazi odgovarajući Markdown sadržaj. Pretraživači moraju samo poslati `/sitemap.xml`, koji nabraja gzip fragmente za svaki jezik. Adresa sadržaja za `page` ima oblik `/zh/doc/dev.md`, dok se adresa sadržaja za `s3` sastoji od `s3.prefix` i imena datoteke. Osigurajte da sadržaj bude javno dostupan za čitanje.

Postavke objave upišite u `site/site.nt`, pri čemu se `url` koristi za generiranje kanonskih adresa i apsolutnih linkova u indeksu.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` određuje korijenski direktorij izlaza za `page` i `app`. `from` određuje izvorni jezik koji se koristi pri skeniranju stranica i prijevodu.
- `lang.default` je jezik koji se koristi kada jezik posjetitelja nije prepoznat, zadano `en`, mora biti jezik koji web-mjesto podržava; `lang.order` određuje prioritetni redoslijed u izborniku jezika.
- Ako prijevod objavljene stranice nedostaje, prazan je ili je označen kao skica, proces izgradnje odjednom navodi sve nedostajeće stavke i zadržava zadnji objavljeni direktorij.
- `page.prefix` određuje putanju resursa, zadano je `/a/`. Ako se promijeni u `/static/`, resursi će se također zapisati u `page/static/`.
- U `s3.prefix` unesite zasebnu domenu resursa i putanju. Prije objavljivanja zamijenite primjernu domenu. Postavljanjem `s3.extensionless` na `false` zadržavaju se izvorne ekstenzije datoteka.
- `page` omogućuje postavljanje `cdn_out` za odvojeni direktorij izlaza resursa. Direktorij izlaza riješava se u odnosu na radni direktorij te se čisti tijekom gradnje – koristite posvećeni direktorij.
- Postavljanjem `tran: true` na vrhovnoj razini pokreće se inkrementalni prijevod prije lokalne gradnje. U načinu S3 čitaju se samo postojeći prijevodi.

`publish.js` i `site.nt` nalaze se u istom direktoriju te se učitavaju tijekom izgradnje. U sljedećem primjeru `Page` se pakira s ovisnostima, a `S3` učitava zadanu verziju `lang` s `jsDelivra`. Ako i `Page` koristi istu mapu, dodajte `page: { importmap }` u izvozni objekt.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Ključevi u `importmap` mogu precizno odgovarati modulima, a mogu se i koristiti prefiksi paketa koji završavaju znakom `/` za podudaranje podputanja. Vrijednosti preslikavanja prefiksa također moraju završavati znakom `/`. Ako preslikavanje izostavite, koriste se lokalne ovisnosti. App uvijek spaja ovisnosti u paket.
- U `publish.js` konfigurirajte `s3.publish(assets, pages)`. Graditelj u memoriji prikuplja potpuni popis i čeka dovršavanje callbacka za objavu. Oba seta objekata koriste putanje kao ključeve, s vrijednostima u obliku `[Buffer, MIME tip]`. Ako callback nije konfiguriran, izvršava se samo gradnja.
- S3 generira i komprimira HTML po jeziku. Stranice učitavaju stilove, mapu uvoza i poslovne skripte putem fiksne `/B.js`. Višejezične poveznice upisuju se u site map.
- Pri objavljivanju postavite `Content-Type` prema vrsti objekta. Prvo učitajte heširane resurse. Pri prvom uključivanju prvo izradite `B.js`, zatim obične stranice i početnu stranicu. Pri kasnijim objavljivanjima nakon početne stranice zamijenite `B.js`. Za `/B.js` postavite `Cache-Control: no-store` i omogućite CDN-u i radnicima usluge da preskoče keš.
- `webc site s3 --preview` izravno iz memorije poslužuje stranice i statičke resurse, preskačući callback za objavu. Osim korijenog puta, adrese s krajnjom koso crtom preusmjeravaju se na 301 na odgovarajuću adresu bez krajnje koso crte, uz zadržavanje parametara upita.
- Imena resursa izračunavaju se na temelju heša konačnog sadržaja. Alat za izgradnju najprije obrađuje referencirane datoteke, zatim ponovno ispisuje reference i izračunava heš datoteka višeg razine. Ako se fragmenti stvore u prsten, izgradnja završava neuspjehom i navodi se lanac referenci.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ili `-c` određuje konfiguracijsku datoteku stranice; zadano se čita `site/site.nt`.
- `--preview` nakon izgradnje pokreće uslugu pregleda; presluškivana adresa određena je postavkama `preview.host` i `preview.port`.

### `i18n`

Skenira sve stihove komponenti u direktoriju te generira jezičke pakete: u dev načinu po modulu komponente, u prod načinu kao sažetak prema hash sadržaja.

- `--dir`: Niz direktorija za skeniranje, zadano `['ui']`
- `--from`: Kod izvornog jezika za povlačenje, zadano `zh`
- `--mode`: Način kompajliranja, podržava `prod` i `dev`, zadano `prod`
- `--suffix`: Sufix imena datoteke produkcijskog paketa, postavljanje na prazan niz ispisuje samo hash naziv, zadano `.js`
- `--out`: Lokalni izlazni direktorij, zadano `dist/i18n`
- `--s3`: Učitava produkcijske jezičke pakete na sustav za pohranu objekata i upisuje vraćene linkove u `lang_map`, zadano `false`
- `--tran`: Prije kompajliranja poziva `tran` za prevođenje stihova, zadano `false`
- `--include-demo`: Uključuje li stihove iz `demo` direktorija, zadano `false`

### `tran`

Prvo se [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) koristi za validaciju sintakse jednorazinskog `.nt` i interpolacijskih varijabli, zatim se poziva [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) za prevođenje stihova i dokumentacije.

- `--dir`: Niz direktorija za prevođenje, ako je prazan i postoji `i18n.nt`, izvodi se prema pravilima konfiguracijske datoteke
- `-c, --conf`: Putanja do konfiguracijske datoteke za zadatak
- `--from`: Kod izvornog jezika, zadano `zh`
- `-t, --to`: Naimenovani niz kodova ciljnih jezika, podržava odvajanje zarezom ili ponovljene parametre
- `--api-conf`: Putanja do konfiguracijske datoteke modela API-ja (zadano čita `I18N_API_CONF` ili sistemski konfiguracijski direktorij `i18n.site/api.nt`)
- `-j, --jobs`: Globalno ograničenje paralelnog prevođenja
- `--theirs`: Kada postoje Git konflikt oznake, prioritetno se koristi strana spajanja, zadano `false`
- `--purge`: Ispraznjuje gotove prijevode u ciljnem direktoriju i izlazi, ne poziva API za prevođenje, zadano `false`
- `--check`: Ispituje `.nt` strukturu prije prevođenja, može se preskočiti s `--no-check`, zadano `true`
- `--plain`：Prisilno ispisuje napredak prijevoda red po red, zadano se u terminalu automatski osvježava traka napredka, zadano `false`
- `--quiet`: Onemogućuje prikaz napretka prijevoda u stvarnom vremenu, zadano `false`
- `--retry`：broj krugova automatskog ponovnog prijevoda u slučaju neuspjeha dijela datoteka, zadano `3`

## Programski sučelji

Moduli podkomandi nalaze se u `@webc.site/cli/cmd/`. Zadano izvožene funkcije primaju objekt s opcijama ili parametre navedene po položaju, a nazivi parametara odgovaraju nazivima opcija na naredbenoj liniji zapisanima u obliku snake_case.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` stvara direktorij komponente i vraća njegov apsolutni put.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, zadano je da je `comp` prazno, `port` je `3000`, a `host` je `127.0.0.1`. Vraća `{ web, url }`; mod cjelokupne stranice uključuje i normalizirani `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Zadani izlaz je `dist/dl`, a vraća `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Zadano čita iz `dist/dl` i izlazi u `dist/pub`, naziv paketa je `@webc.site/ui`, a vraća `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klonira ili vuče `webc` repozitorij u nadređenom direktoriju i spaja komponente i tranzitivne ovisnosti relativnim putanjama simboličkih veza, vraća `{ created, skipped, repo, action }`; također izvozi `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` te statusne konstante `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Zadano skenira `['ui']`, koristi način `prod` i izlazi u `dist/i18n`, a vraća `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ako je `clear` istinito, vraća `{ cleared }`; u suprotnom vraća rezultate prevođenja SDK-a. `on_progress(ev)` prima događaje o napretku koji sadržavaju polja `kind`, `done`, `total`, `hit`, `fail`, `out` i `msg`. Modul također izvozi `progressRender(plain, out)`, koji vraća povratnu funkciju za prikaz napretka.
- `cmd/site.js`: `site(cwd)` vraća zadatak izrade web-stranice s konfiguriranim povratnim funkcijama za prevođenje i objavljivanje komponenti; nakon toga se mogu nastaviti postavljati opcije lancem i pozvati `build()`.

Zadane vrijednosti opcija grupirane su u `@webc.site/cli/const.js`, uključujući `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` i `DEFAULT_RETRY`.

## Konfiguracijske datoteke

### Konfiguracija prevođenja `i18n.nt`

Kada se izvrši `webc tran` bez navedenog `--dir`, u radnom direktoriju se traži `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Putanja do `i18n` direktorija za skeniranje ili uzorak s uopćenicama
- `from`: Kod izvornog jezika
- `to`: Popis kodova ciljnih jezika, ako se izostavi prevođenje se provodi u sva podržana jezika

Konfiguracija modela API-ja `api.nt`, terminološki priručnik `i18n.term.nt` i mehanizam predmemoriranja prijevoda zajednički upravlja [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Varijable okruženja za učitavanje na sustav pohrane objekata

pri pokretanju `webc i18n --s3` jezični paketi prenose se prema hešu sadržaja putem [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Opcija `--suffix` određuje hoće li se zapisivati objekti s ekstenzijom ili bez ekstenzije.
