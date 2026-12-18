# @webc.site/cli

`webc` je naredbeni alat zadužen za generiranje skeleta komponenti, vruće ažuriranje i debugiranje, izgradnju samostalnih web-komponenti u dva koraka, preuzimanje i instalaciju komponenti bez npm-a, prevođenje i kompilaciju više jezika te izgradnju statičkih prezentacijskih stranica.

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

Pokrenite `webc add api` za instalaciju zadanih postavki za zahtjeve stranice, potvrde i iskačuće prozore za prijavu. Svaki modul uključen u inicijalizaciju zadržava vlastiti `default.js`; nakon lokalnih izmjena ponovna instalacija zadržat će te izmjene. Opcija `--force` prepiše lokalne izmjene. Pogledajte [inicijalizacija cijele stranice](https://webc.site/zh/ui/api).

U dva koraka izgrađuje se nezavisna komponenta i preuzima u ciljni direktorij.

```sh
# Korak 1: Kompajlira ui/ u čitljive komponente sa relativnim putanjama i bez npm ovisnosti, spremne za preuzimanje (dist/dl)
webc dl

# Korak 2: Iz dist/dl generira komprimirane artefakte s online URL importom za CDN/npm objavu (dist/pub)
webc pub

# Preuzima Copy i njegove ovisne komponente s zadanih npm CDN-a u src/ui (ne mijenja package.json)
webc add Copy

# Preuzima samo navedene jezike po potrebi s prilagođenim izvorom ili izlaznim direktorijem
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

U navedenom direktoriju komponente generiraj skelet isključivo funkcionalne komponente te istodobno izradi `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` i `demo/i18n/<from>/_.nt`.

- `<name>`: Obavezni pozicijski parametar, naziv komponente
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: Kod izvornog jezika, zadano `zh`

### `dev [comp]`

Pokreni izolirani server za debugiranje pojedinačne komponente ili server za razvoj prezentacijske stranice.

- `[comp]`: Opcionalni naziv komponente, ako se izostavi pokreće se cijela demo služba
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--site-dir`: Direktorij izvornog koda demo stranice, zadano `site`
- `--conf, -c`: putanja do konfiguracijske datoteke stranice; zadanom se čita `<site-dir>/site.nt`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--ext`: nadomjesti proširenje putanja stranica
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

### `add <comp..>`

Preuzima neovisne komponente bez npm ovisnosti i tranzitivne ovisnosti iz `dl` artefakata prve faze u ciljni direktorij, ne mijenja `package.json` domaćine, te u izlaznom direktoriju održava `cache.csv` radi zaštite ručno izmijenjenih lokalnih datoteka (pronađene lokalne izmjene zadano se preskaču, ne prepišu).

- `<comp..>`: Obavezni pozicijski parametar, podržava naziv komponente (`Copy`), kvalificirani naziv paketa (`@scope/pkg@ver/Comp`) ili online URL
- `--from, --src`: izvor komponente; podržani su naziv npm paketa, lokalni direktorij ili udaljena HTTP adresa; zadan je `@webc.site/ui`
- `-o, --out`: Ciljni direktorij za zapis, zadano `src/ui`
- `--lang`: Popis kodova jezika za preuzimanje (izvorni jezik za povlačenje se uvijek zadržava; ako se izostavi, preuzimaju se svi dostupni jezici)
- `--force`: Prisilno prepisivanje kada postoje lokalno ručno izmijenjene datoteke, zadano `false`

Komponente koje koriste više jezika oslanjaju se na relativni uvoz `$i18n/_.js`. `webc dl` kompajlira ulazne točke komponenti, pomoćne JS module koje one pozivaju te makro `$i18n` u `default.js`. `webc add` automatski instalira taj modul; za zasebnu instalaciju upotrijebite `webc add '$i18n'`, a nakon objavljivanja na CDN-u odgovara mu `$i18n.js`.

### `site [mode]`

Odaberite način izgradnje pomoću `webc site app`, `webc site page` ili `webc site s3`. Ako se ne navede, izgrađuje se `page`. U spremištu `webc site` možete zamijeniti s `bun site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` prikladan je za WebView na mobilnim uređajima. Ulazna točka koristi putanje u obliku `#/zh/doc/dev`. Podaci stranice, demo, pojmovi i ovisnosti koda spajaju se u jednu JS datoteku. Stilovi su ugrađeni u paket, a koriste se sustavni fontovi. Poslovne sučelje i dalje pruža aplikacija.
- `page` raspoređuje cijeli `page/` u korijensku mapu stranice. Svaka ruta prema zadanim postavkama generira `index.html` u odgovarajućem direktoriju, a pristupom `/zh/doc/dev` možete pročitati unaprijed renderirani dokument. Unutar stranice JSON se učitava prema potrebi. Očuvani su 404, RSS, karta stranice, ikone i paket komponenti `/c/`.
- `s3` najprije prenosi objekte iz `assets/` na zasebnu domenu resursa prema Content-Typeu navedenom u `mime.json`, a zatim objavljuje `www/`. Domena resursa mora dopuštati čitanje s glavne stranice, a opseg kolačića glavne stranice mora izuzeti domenu resursa. HTML i SEO datoteke ostaju na glavnoj stranici.

Postavke objavljivanja zapišite u `site/site.nt`; pri promjeni načina prenesite samo naziv načina.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` zajednički je korijenski izlazni direktorij za sva tri načina. `ui_dir` određuje direktorij biblioteke komponenti, a `from` izvorni jezik.
- `page.prefix` određuje putanju resursa, zadano je `/a/`. Ako se promijeni u `/static/`, resursi će se također zapisati u `page/static/`.
- U `s3.prefix` unesite zasebnu domenu resursa i putanju. Prije objavljivanja zamijenite primjernu domenu. Postavljanjem `s3.extensionless` na `false` zadržavaju se izvorne ekstenzije datoteka.
- U oba načina web-stranice možete postaviti `ext: .html` za zadržavanje ekstenzije stranice, a `cdn_out` za određivanje zasebnog izlaznog direktorija za resurse. Izlazni direktorij razrješava se relativno prema radnom direktoriju i briše se tijekom izgradnje, stoga upotrijebite namjenski direktorij.
- Postavljanjem `tran: true` na najvišoj razini omogućuje se pokretanje inkrementalnog prijevoda prije izgradnje; zadano je isključeno.

`publish` upućuje na JS konfiguracijsku datoteku u istom direktoriju kao `site.nt`, koja se učitava tijekom izgradnje. U sljedećem primjeru Page spaja ovisnosti u paket, dok S3 učitava navedenu verziju `icode` s jsDelivra. Ako i Page koristi istu preslikavu, u izvozni objekt dodajte `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Ključevi u `importmap` mogu precizno odgovarati modulima, a mogu se i koristiti prefiksi paketa koji završavaju znakom `/` za podudaranje podputanja. Vrijednosti preslikavanja prefiksa također moraju završavati znakom `/`. Ako preslikavanje izostavite, koriste se lokalne ovisnosti. App uvijek spaja ovisnosti u paket.
- Zadano se samo zapisuje na disk. Za prijenos tijekom izgradnje u JS konfiguraciju dodajte u `s3` metodu `async upload(key, buf, mime)`. `buf` se izvorno zapisuje u objekt na putanji `prefix + key`, a Content-Type postavlja se na `mime`. Alat za izgradnju čeka dovršetak prijenosa; u slučaju neuspjeha treba baciti iznimku. Površna vrijednost ne utječe na imenovanje.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Zadano je `comp` prazan, `port` iznosi `3000`, a `host` je `127.0.0.1`. Vraća `{ web, url }`, dok u načinu cijele web-stranice vraća i normalizirani `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Zadani izlaz je `dist/dl`, a vraća `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Zadano čita iz `dist/dl` i izlazi u `dist/pub`, naziv paketa je `@webc.site/ui`, a vraća `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Zadani izvor je `@webc.site/ui`, a izlaz `src/ui`. `fetchFn` može zamijeniti mrežne zahtjeve, dok `cdn_li` određuje popis CDN poslužitelja. Vraća `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Zadano skenira `['ui']`, koristi način `prod` i izlazi u `dist/i18n`, a vraća `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ako je `clear` istinito, vraća `{ cleared }`; u suprotnom vraća rezultate prevođenja SDK-a. `on_progress(ev)` prima događaje o napretku koji sadržavaju polja `kind`, `done`, `total`, `hit`, `fail`, `out` i `msg`. Modul također izvozi `progressRender(plain, out)`, koji vraća povratnu funkciju za prikaz napretka.
- `cmd/site.js`: `site(cwd)` vraća zadatak izrade web-stranice s konfiguriranim povratnim funkcijama za prevođenje i objavljivanje komponenti; nakon toga se mogu nastaviti postavljati opcije lancem i pozvati `build()`.

Zadane vrijednosti opcija okupljene su u `@webc.site/cli/const.js` i obuhvaćaju `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` i `DEFAULT_RETRY`.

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
