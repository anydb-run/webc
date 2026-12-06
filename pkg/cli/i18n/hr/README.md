# @webc.site/cli

`webc` CLI alat, zadužen za generiranje skeleta komponenti, hot-update debugiranje, dvofaznu izgradnju neovisnih Web komponenti, preuzimanje i instalaciju komponenti bez npm ovisnosti, višejezično kompajliranje prijevoda te produkcijsko pakiranje za Web i Lynx.

Svaka podkomanda istovremeno se izvozi kao modul prema putanju i može se programski pozvati u Node ili Bun skripti.

## Instalacija

Instalacija globalnog CLI alata (prethodno je potrebna instalacija [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Korištenje

Stvorite i pregledajte pojedinu komponentu ili cjelovitu demo stranicu:

```sh
# Generira komponentu, stilove, stihove i predložak za pregled u ui/Alert
webc new Alert

# Pokreće dev server za cjelovitu demo stranicu s kompletnom knjižnicom
webc dev

# Pokreće debug server za jednu komponentu uz Lynx bundle servis i desktop kontejner
webc dev Copy --lynx --desktop
```

Dvofazna izgradnja neovisnih komponenti bez npm ovisnosti uz preuzimanje u ciljni direktorij:

```sh
# Korak 1: Kompajlira ui/ u čitljive komponente sa relativnim putanjama i bez npm ovisnosti, spremne za preuzimanje (dist/dl)
webc dl

# Korak 2: Iz dist/dl generira komprimirane artefakte s online URL importom za CDN/npm objavu (dist/pub)
webc pub

# Preuzima Copy i njegove ovisne komponente s zadanih npm CDN-a u src/ui (ne mijenja package.json)
webc add Copy

# Preuzima samo navedene jezike po potrebi s prilagođenim izvorom ili izlaznim direktorijem
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Prevodi i gradi cijelu stranicu ili aplikaciju za obje platforme:

```sh
# Validira .nt sintaksu i izvršava inkrementalno prevođenje putem @i18n.site/sdk
webc tran

# Kompajlira samo jezičke pakete za obje platforme u dist/i18n
webc i18n --target all

# Kompajlira jezičke pakete i gradi produkcijske artefakte za Web i Lynx
webc build --target all

# Gradi neovisnu demo stranicu (istovremeno izvozi /c/ online paket komponenti), može pokrenuti i lokalni pregledni servis
webc site --preview
```

## Parametri komandne linije

### `new <name>`

Generira čisti funkcionalni skelet komponente u navedenom direktoriju komponente.

- `<name>`: Obavezni pozicijski parametar, naziv komponente
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: Kod izvornog jezika, zadano `zh`

### `dev [comp]`

Pokreće dev server za jednu komponentu ili cijelu demo stranicu.

- `[comp]`: Opcionalni naziv komponente, ako se izostavi pokreće se cijela demo služba
- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--port`: Web debug port, zadano `3000` (Lynx servis koristi `port + 1`)
- `--host`: Adresa domaćina za slušanje, zadano `127.0.0.1`
- `--lynx`: Istovremeno pokreće Lynx kompilacijski dev server i `/_webc_reload` kanal za automatsko osvježavanje, zadano `false`
- `--desktop`: Uključuje Lynx debug i pokreće `desktop/lynxtron` desktop debug domaćina, zadano `false`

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
- `--from`: Izvor komponenti, podržava naziv npm paketa, lokalni direktorij ili remote HTTP adresu, zadano `@webc.site/ui`
- `-o, --out`: Ciljni direktorij za zapis, zadano `src/ui`
- `--lang`: Popis kodova jezika za preuzimanje (izvorni jezik za povlačenje se uvijek zadržava; ako se izostavi, preuzimaju se svi dostupni jezici)
- `--force`: Prisilno prepisivanje kada postoje lokalno ručno izmijenjene datoteke, zadano `false`

### `site`

Gradi statičnu demo stranicu komponenti za publikaciju, za svaki jezik izlazno generira JSON popis komponenti i Markdown dokumentaciju te u `/c/` montira neovisni publikacijski paket (uključujući `/c/dl/`).

- `--ui-dir`: Korijenski direktorij knjižnice komponenti, zadano `ui`
- `--site-dir`: Direktorij izvornog koda demo stranice, zadano `site`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--out`: Izlazni direktorij, zadano `dist/site`
- `--suffix`: Sufix imena datoteke jezičkog paketa na temelju hash vrijednosti sadržaja, zadano `.js`
- `--s3`: Učitava produkcijske jezičke pakete putem [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) na sustav za pohranu objekata, zadano `false`
- `--tran`: Prije izgradnje izvršava `tran` inkrementalno prevođenje, zadano `false`
- `--preview`: Nakon izgradnje pokreće lokalni HTTP pregledni servis (uključujući SPA fallback), zadano `false`
- `--port`: Port lokalnog pregleda, zadano `4173`
- `--host`: Adresa lokalnog preglednog domaćina, zadano `127.0.0.1`

### `i18n`

Skenira sve stihove komponenti u direktoriju te generira jezičke pakete: u dev načinu po modulu komponente, u prod načinu kao sažetak prema hash sadržaja.

- `--dir`: Niz direktorija za skeniranje, zadano `['ui']`
- `--from`: Kod izvornog jezika za povlačenje, zadano `zh`
- `--target`: Cilj kompajliranja, podržava `web`, `lynx` ili `all`, zadano `web`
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

### `build`

Izvodi kompajliranje produkcijskih jezičkih paketa, zamjenu `$i18n` apstraktne sintaktičke stab te Rsbuild dvostranu izgradnju.

- `--entry`: Putanja do ulazne datoteke, ako se izostavi automatski se traži `demo/_.js` ili `_.js` pod prvom komponentom
- `--dir`: Niz direktorija za skeniranje stihova, zadano `['ui']`
- `--from`: Kod izvornog jezika, zadano `zh`
- `--target`: Cilj izgradnje, podržava `web`, `lynx` ili `all`, zadano `web`
- `--suffix`: Sufix produkcijskog jezičkog paketa, zadano `.js`
- `--out`: Korijenski izlazni direktorij, zadano `dist`
- `--s3`: Učitava jezičke pakete na sustav za pohranu objekata i ubaca online URL u ulaznu konfiguraciju, zadano `false`
- `--tran`: Automatski izvršava `tran` prije izgradnje, zadano `false`
- `--desktop`: Istovremeno gradi Lynx artefakte i kopira `main.lynx.bundle` u `desktop/lynxtron`, zadano `false`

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

Kada je uključen `--s3`, jezički paketi učitavaju se putem [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) prema hash sadržaja, pri čem `--suffix` određuje piše li se objekt s ekstenzijom ili bez sufiksa.
