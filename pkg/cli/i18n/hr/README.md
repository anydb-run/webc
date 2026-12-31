# @webc.site/cli

`webc` CLI alat, zadužen za generiranje kostura komponenti, hot-reload debugiranje, dvokoračnu izgradnju samostalnih Web komponenti, sinkronizaciju komponenti putem Git i relativnih putanja simboličkih veza, kompilaciju višejezičnih prijevoda i izgradnju statičkih prezentacijskih web stranica.

Skripti za izgradnju koriste sučelje web-mjesta putem `@webc.site/site`. Konfiguracija provjere projekta uvozi se iz `@webc.site/cli/knip.js`.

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
# Prvi korak: kompajlirajte ui/ u preuzimljive komponente koje su čitljive, koriste relativne putanje i zadržavaju potrebne vanjske ovisnosti (dist/dl)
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

# Izgradite i pregledajte statičko web-mjesto
webc site --preview
```

## Parametri komandne linije

### Izradite web-mjesto

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Povežite lokalni alatni paket pomoću `--local /path/to/webc`. Komponente se povezuju mekim poveznicama iz istog izvornog koda; u izvanmrežnom načinu pokrenite `bun run add --no-pull`. Ako trebate popis komponenti i stranice s pojedinostima, dodajte `ui` u `--pages`. Nove komponente zadano su u nacrtu, pa ih prvo možete testirati pomoću `webc dev Alert`.

### `new <name>`

Početno slovo određuje vrstu skele. Postojeći direktoriji neće biti prepisani.

- `webc new motionCurve` koristi lowerCamelCase imenovanje i generira čisti skriptni ulaz `_.js` i `i18n/<from>/README.md` s odgođenim objavljivanjem.
- `webc new Alert` koristi UpperCamelCase imenovanje i generira ulaz komponente, stilove, dokumentaciju, unose komponente i samostalnu demonstraciju.

- `<name>`: Obavezni pozicijski parametar, naziv komponente
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: izvorni jezik; podrazumijevano se preuzima postavka `from` sajtа, a ako nije konfigurirano, koristi se `zh`
- `--cat`: upisuje naziv kategorije u `site/compGroup.js`. Zasadno alate u stilu malog kameljeg pisanja svrstava u `cat_js`, a komponente u stilu velikog kameljeg pisanja u `cat_ui`. Adapterski moduli s nastavkom `.api` prate komponente istog naziva.

### `check`

`webc check` i hook za commit dijele provjere mjernih jedinica za stil, pravila kodiranja, ovisnosti komponenti, simboličkih poveznica i Knipa. Stranica za prikaz komponenti provjerava ovise li javne komponente i njihove demonstracije o nacrtima. Pri stvaranju i provjeri komponenti čita se niz `GROUP_LI` iz `site/compGroup.js`; nazivi u komentarima ne računaju se kao registrirani.

- `import-cycle` navodi zatvorene cikluse koje tvore statički uvozi i ponovni izvozi. Dinamički uvozi, pozivi `require` i resursi učitani prema izvornom tekstu ili adresi ne sudjeluju u provjeri.
- `import-layer` označava reference preko slojeva. Komponente ne smiju referencirati stranicu, backend ni alate za izgradnju, stranica ne smije izravno referencirati backend, a paketi alata ne smiju referencirati projekt stranice ni backend. Dinamički uvozi također poštuju te granice.

U korijenskom direktoriju projekta `knip.config.js` iz `@webc.site/cli/knip.js` uvozi zajedničku konfiguraciju. `siteKnip(import.meta.dirname)` registrira stvarno postojeće ulazne točke gradnje i prikaze omogućene rutiranjem. Knip prepoznaje testove putem `bun test` u `package.json`. Tek nakon uključivanja prikazivanja komponenti komponente i demo ulazne točke bilježe se kao nezavisni moduli. Pomoćne funkcije i dalje moraju imati stvarne pozive.

### `dev [comp]`

Pokreće izolirani debug poslužitelj za jednu komponentu ili development poslužitelj stranice za prikaz. Ako se ne prenese `--from`, koristi se izvorni jezik stranice; za samostalne biblioteke komponenti zadano je `zh`.

- `[comp]`: Opcionalni naziv komponente, ako se izostavi pokreće se cijela demo služba
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--site-dir`: Direktorij izvornog koda demo stranice, zadano `site`
- `--conf, -c`: putanja do konfiguracijske datoteke stranice; zadanom se čita `<site-dir>/site.nt`
- `--from`: izvorni jezik; podrazumijevano se preuzima postavka `from` sajtа, a ako nije konfigurirano, koristi se `zh`
- `--port`: port za web-debugiranje, zadan `3000`
- `--host`: Adresa domaćina za slušanje, zadano `127.0.0.1`

### `dl`

Status objavljivanja određuje se prema `i18n/<from>/README.md` izvornog jezika. Komponente s `publish: false` ne ulaze u preuzetni paket. Ako javne komponente izravno ili neizravno ovise o nacrtima, naredba prije čišćenja izlaznog imenika prijavljuje pogrešku i navodi lanac ovisnosti.

Kompilira objavljive komponente u čitljiv, samostalan ESM imenik koji zadržava nužne vanjske ovisnosti (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, zajednički runtime `_/` i `manifest.json`).

- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: izvorni jezik; podrazumijevano se preuzima postavka `from` sajtа, a ako nije konfigurirano, koristi se `zh`
- `--out`: Izlazni direktorij, zadano `dist/dl`
- `--tran`: Prije izgradnje izvršava `tran` inkrementalno prevođenje, zadano `false`

### `pub`

Na temelju naziva datoteke i sažetka iz `dl/manifest.json` čita preuzetni paket, zanemarujući datoteke izvan popisa. Pri nedostatku datoteke, nevaljanoj putanji ili nepodudarajućem sažetku postupak se prekida. Generira se dvoslojni paket za objavljivanje: u korijenskom imeniku komprimirani `<Comp>.js` (s integriranim CSS-om, uklonjenim duplikatima, podijeljenim `svg/<hash>.js` i imenikom `i18n/<Comp>/<lang>.js` po komponenti) te podimenik `dl/`.

- `--dl`: Direktorij rezultata prve faze izgradnje, zadano `dist/dl`
- `--out`: Izlazni direktorij publikacijskog paketa, zadano `dist/pub`
- `--name`: Naziv paketa u generiranom `package.json`, zadano `@webc.site/ui`
- `--ver`: Naznačena verzija paketa, ako se izostavi čita se `package.json` iz trenutnog radnog direktorija ili se koristi `0.1.0`

### `add [comp..]`

U roditeljskom direktoriju domaćinskog projekta automatski se klonira ili fast-forward povlače repozitorij `webc` (zadano `../webc`), skenira se izvorni kod projekta, konfigurirani stilovi i uključeni ugrađeni prikazi, a potrebne komponente i njihove tranzitivne ovisnosti povezuju se kao relativne simboličke veze u direktorij `ext` za `site.nt`. Prilikom čišćenja simbolskih veza koristi se isti skup ulaznih točaka. Ako radni prostor ima nepodnesene izmjene, povlačenje se preskače. Neuspjelo povlačenje uzrokuje pogrešku; može se eksplicitno koristiti lokalna kopija pomoću `--no-pull`.

- `[comp..]`: opcionalni pozicijski parametar; ako se ne navede, automatski se skenira reference projekta, a ako se navedu, simboličke veze se stvaraju za navedene komponente i njihove tranzitivne ovisnosti
- `--ext, --out`: cilj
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
- `page` raspoređuje cijeli `page/` u korijenski imenik stranice. Poslužitelj mora preslikati `/zh/doc/dev` na `/zh/doc/dev.html`. Unutar stranice JSON se učitava po potrebi. Očuvavaju se 404, RSS, karta stranice i ikone. Paket komponenti `/c/` generira se samo ako je omogućen prikaz komponenti i postoje objavljive komponente.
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
- `page` omogućava postavljanje `cdn_out` za označavanje zasebnog izlaznog imenika resursa. Izlazni imenik razrješava se relativno prema radnom imeniku. Upotrijebite posvećeni imenik jer će se nakon uspješne izgradnje u cijelosti zamijeniti.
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

Formalna izgradnja filtrira lokalne i vanjske komponente prema uputama izvornog jezika, a pri skeniranju korijenskog direktorija projekta također izostavlje nacrt. Izričito navođenje direktorija s nacrtima dovest će do pogreške. Razvojni rječnik može sadržavati nacrte, ali ih nije moguće prenijeti. Preslikavanje jezika izlaza naredbe i naziva datoteka.

- `--dir`: Niz direktorija za skeniranje, zadano `['ui']`
- `--from`: Izvorni jezik; zadanice se koristi `from` postavka stranice, a ako nije konfigurirana, koristi se `zh`
- `--mode`: Način kompajliranja; podržani su `prod`, `comp` i `dev`, a zadanice je `prod`
- `--suffix`: Sufix imena datoteke produkcijskog paketa, postavljanje na prazan niz ispisuje samo hash naziv, zadano `.js`
- `--out`: lokalni izlazni imenik; u razvojnom načinu zadano je `.cache/i18n`, u ostalim načinima `dist/i18n`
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
