# @webc.site/cli

Instrumentul de linie de comandă `webc`, responsabil pentru generarea de schelete de componente, depanarea prin actualizare la cald, construirea în doi pași a componentelor Web independente, descărcarea și instalarea componentelor fără npm, compilarea traducerilor multilingve și construirea de site-uri statice de prezentare.

Fiecare subcomandă este exportată simultan ca modul pe cale, putând fi apelată programatic în scripturi Node sau Bun.

## Instalare

Instalare utilitar global de linie de comandă (necesită instalarea anterioară a [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilizare

Creare și previzualizare a unei componente individuale sau a site-ului complet de prezentare:

```sh
# Generează componentă, stiluri, intrări de text și șablon de demonstrație sub ui/Alert
webc new Alert

# Pornire server de dezvoltare pentru site-ul complet de prezentare
webc dev

# Porniți serverul de depanare pentru o singură componentă
webc dev Copy
```

Rulați `webc add api` pentru a instala configurațiile implicite pentru cererile site-ului, codurile de verificare și fereastra pop-up de autentificare. Fiecare modul implicat în inițializare își păstrează propriul `default.js`; modificările locale se păstrează la reinstalare. Utilizarea `--force` suprascrie modificările locale. Pentru detalii, consultați [Inițializarea întregului site](https://webc.site/zh/ui/api).

Construiește un component independent în doi pași și îl descarcă în directorul țintă.

```sh
# Pasul 1: Compilarea ui/ în componente descărcabile, lizibile, cu căi relative și fără dependențe npm (dist/dl)
webc dl

# Pasul 2: Generarea din dist/dl a artefactelor minificate și importabile prin URL online, destinate publicării pe CDN/npm (dist/pub)
webc pub

# Descărcarea componentei Copy și a componentelor dependente din CDN npm implicit în src/ui (fără modificare a package.json)
webc add Copy

# Descărcarea doar a limbilor specificate la cerere, cu sursă sau director de ieșire personalizate
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Traduce și construiește site-ul de prezentare sau pachetul lingvistic：

```sh
# Validare sintaxa .nt și execuția traducerii incrementale prin @i18n.site/sdk
webc tran

# Compilați doar pachetele de limbă în dist/i18n
webc i18n

# Construiește un site de prezentare independent (exportă simultan pachetul de componente online din /c/ și pachetul lingvistic de demonstrație încărcat leneș pe componente); poate porni previzualizarea locală
webc site --preview
```

## Parametri de linie de comandă

### `new <name>`

Generează un schelet de componentă pur funcțională în directorul componentei specificate, creând totodată `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` și `demo/i18n/<from>/_.nt`.

- `<name>`: parametru pozițional obligatoriu, numele componentei
- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--from`: codul limbii sursă, implicit `zh`

### `dev [comp]`

Pornește serverul de depanare izolat pentru o singură componentă sau serverul de dezvoltare al site-ului de prezentare.

- `[comp]`: nume opțional de componentă; la omisiune se pornește serviciul de prezentare a întregului site
- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--site-dir`: directorul sursă al site-ului de prezentare, implicit `site`
- `--conf, -c`：calea către fișierul de configurare al site-ului; implicit se citește `<site-dir>/site.nt`
- `--from`: codul limbii sursă, implicit `zh`
- `--ext`：suprascrie extensia rutelor site-ului
- `--port`: Portul de depanare Web, implicit `3000`
- `--host`: adresa gazdei de ascultare, implicit `127.0.0.1`

### `dl`

Construcție pas 1: compilarea directorului de componente într-un director ESM independent, lizibil, fără dependențe npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime partajat `_/` și `manifest.json`).

- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--from`: codul limbii sursă, implicit `zh`
- `--out`: directorul de ieșire, implicit `dist/dl`
- `--tran`: execuție anterioară a traducerii incrementale `tran` înainte de compilare, implicit `false`

### `pub`

Construcție pas 2: citire exclusiv a directorului de ieșire `dl`, generarea unui pachet de publicare în două niveluri: directorul rădăcină conține `<Comp>.js` minificat (CSS inline, despachetare deduplizată `svg/<hash>.js`, director unic de componentă `i18n/<Comp>/<lang>.js`) și subdirectorul `dl/`.

- `--dl`: directorul rezultat al construcției din pasul 1, implicit `dist/dl`
- `--out`: directorul de ieșire al pachetului de publicare, implicit `dist/pub`
- `--name`: numele pachetului din `package.json` generat, implicit `@webc.site/ui`
- `--ver`: specificarea numărului de versiune a pachetului; la omisiune, se citește `package.json` din directorul de lucru curent sau se aplică valoarea implicită `0.1.0`

### `add <comp..>`

Descărcare din artefactele `dl` ale pasului 1 a componentelor fără dependențe npm și a dependențelor transitive în directorul țintă, fără modificare a `package.json` al gazdei, cu menținerea fișierului `cache.csv` în directorul de ieșire pentru protecția fișierelor modificate manual local (la detectarea modificărilor locale se omite implicit, fără suprascriere).

- `<comp..>`: parametru pozițional obligatoriu, acceptă nume de componentă (`Copy`), nume de pachet cu arogat (`@scope/pkg@ver/Comp`) sau URL online
- `--from, --src`：sursa componentei; acceptă nume de pachet npm, director local sau adresă HTTP la distanță; implicit `@webc.site/ui`
- `-o, --out`: directorul de scriere țintă, implicit `src/ui`
- `--lang`: lista de coduri de limbă de descărcat (limba sursă de rezervă este păstrată întotdeauna; la omisiune se descarcă toate limbile disponibile)
- `--force`: suprascriere forțată atunci când există fișiere modificate manual local, implicit `false`

Componentele multilingve depind prin import relativ de `$i18n/_.js`. `webc dl` compilează punctul de intrare al componentei, modulele JS auxiliare referințate de acesta și macro-ul `$i18n` din `default.js`. `webc add` instalează automat acest modul; pentru instalare individuală, folosiți `webc add '$i18n'`. După publicarea pe CDN, fișierul corespunzător este `$i18n.js`.

### `site [mode]`

Selectați modul de construire cu `webc site app`, `webc site page` sau `webc site s3`. În lipsa unei specificări, se construiește `page`. În interiorul depozitului puteți folosi `bun site` în loc de `webc site`.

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

- `app` este potrivit pentru WebView-uri pe mobil. Intrarea utilizează rute de forma `#/zh/doc/dev`. Datele paginii, demonstrațiile, intrările de glossar și dependențele de cod sunt incluse într-un singur fișier JS. Stilurile sunt încorporate în pachet, cu fonturi de sistem. Interfețele de business sunt furnizate în continuare de aplicație.
- `page` implementează întregul director `page/` în directorul rădăcină al site-ului. Fiecare rută generează implicit un `index.html` în directorul corespunzător; accesând `/zh/doc/dev` puteți citi documentația pre-randată. Navigarea internă încarcă JSON la cerere. Se păstrează paginile 404, RSS, harta site-ului, pictogramele și pachetul de componente `/c/`.
- `s3` încarcă mai întâi obiectele din `assets/` pe un domeniu de resurse independent, conform Content-Type specificat în `mime.json`, apoi publică `www/`. Domeniul de resurse trebuie să permită citirea cross-origin de către site-ul principal, iar domeniul de acoperire al cookie-urilor site-ului principal trebuie să excludă domeniul de resurse. Fișierele HTML și SEO rămân pe site-ul principal.

Scrieți setările de publicare în `site/site.nt`; la schimbarea modului, transmiteți doar numele modului.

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

- `out` este directorul rădăcină de ieșire comun celor trei moduri. `ui_dir` specifică directorul bibliotecii de componente, iar `from` specifică limba sursă.
- `page.prefix` specifică calea resurselor, implicit `/a/`. Dacă se schimbă în `/static/`, resursele se scriu și în `page/static/`.
- Completați `s3.prefix` cu domeniul și calea resurselor independente. Înlocuiți domeniul de exemplu înainte de publicare. Setarea `s3.extensionless` la `false` păstrează extensiile originale ale diferitelor fișiere.
- Ambele moduri web pot seta `ext: .html` pentru a păstra extensia paginilor și `cdn_out` pentru a specifica un director separat de ieșire a resurselor. Directorul de ieșire se rezolvă relativ la directorul de lucru și este curățat în timpul construirii; utilizați un director dedicat.
- Setarea `tran: true` la nivel superior activează traducerea incrementală înainte de construire; este dezactivată implicit.

`publish` indică un fișier de configurare JS din același director cu `site.nt`, încărcat în timpul construirii. Exemplul de mai jos face ca Page să încorporeze dependențele și ca S3 să încarce o versiune specifică de `icode` de pe jsDelivr. Dacă și Page utilizează aceeași mapare, adăugați `page: { importmap }` în obiectul de export.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Cheile din `importmap` pot potrivi module exact sau un prefix de pachet care se termină cu `/` pentru a potrivi subcăi. Valoarea mapării prefixului trebuie de asemenea să se termine cu `/`. Dacă maparea este omisă, se folosește încorporarea dependențelor locale. App încorporează întotdeauna dependențele.
- Implicit se salvează doar pe disc. Pentru a încărca în timpul construirii, adăugați `async upload(key, buf, mime)` la configurația JS `s3`. Scrieți `buf` neschimbat în obiectul corespunzător lui `prefix + key`, cu Content-Type setat la `mime`. Constructorul așteaptă finalizarea încărcării; în caz de eșec, aruncați o excepție. Valoarea returnată nu participă la denumire.
- Numele resurselor derivă din hash-ul conținutului final. Constructorul procesează mai întâi fișierele referențiate, apoi rescrie referințele și calculează hash-ul fișierelor de nivel superior. Dacă fragmentarea formează un ciclu, construirea eșuează și se listează lanțul de referințe.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` sau `-c` specifică fișierul de configurare al site-ului; implicit se citește `site/site.nt`.
- `--preview` pornește un serviciu de previzualizare după construire; adresa de ascultare este determinată de `preview.host` și `preview.port`.

### `i18n`

Scanarea tuturor termenilor de componentă din director, cu compilare și generare a pachetelor de limbă pe modul de componentă (mod dezvoltare) sau pe agregare de hash de conținut (mod producție).

- `--dir`: matrice de directoare de scanat, implicit `['ui']`
- `--from`: codul limbii sursă de rezervă, implicit `zh`
- `--mode`: modul de compilare, acceptă `prod` și `dev`, implicit `prod`
- `--suffix`: sufixul numelui fișierului pentru pachetul de producție; la configurarea ca șir gol, se emite numele de hash nesufixat, implicit `.js`
- `--out`: directorul de ieșire local, implicit `dist/i18n`
- `--s3`: încărcare a pachetelor de limbă de producție în stocarea de obiecte și scrierea linkurilor returnate în `lang_map`, implicit `false`
- `--tran`: apelul anterior al traducerii termenilor prin `tran` înainte de compilare, implicit `false`
- `--include-demo`: includerea termenilor din directorul `demo`, implicit `false`

### `tran`

Validare anterioară a sintaxei `.nt` pe un singur nivel și a variabilelor de interpolare prin [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), urmată de apelul [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) pentru traducerea termenilor și a documentației.

- `--dir`: matrice de directoare de tradus; la golire, dacă există `i18n.nt`, se execută conform regulilor din fișierul de configurare
- `-c, --conf`: specificarea căii fișierului de configurare al sarcinii
- `--from`: codul limbii sursă, implicit `zh`
- `-t, --to`: specificarea matricei de coduri de limbă țintă, acceptă separare prin virgulă sau parametri repetate
- `--api-conf`: calea fișierului de configurare pentru interfața modelului (implicit se citește `I18N_API_CONF` sau fișierul de sistem `i18n.site/api.nt`)
- `-j, --jobs`: limita superioară de concurență pentru traducere la nivel global
- `--theirs`: la prezența marcărilor de conflict Git, prioritare pentru latura de fuziune, implicit `false`
- `--purge`: golirea cache-ului de traduceri din directorul țintă și ieșire, fără solicitare către interfața de traducere, implicit `false`
- `--check`: validare a structurii `.nt` înainte de traducere, poate fi omisă cu `--no-check`, implicit `true`
- `--plain`: forțează afișarea progresului de traducere linie cu linie; implicit, bara de progres este reîmprospătată automat în terminal; valoarea implicită: `false`
- `--quiet`: dezactivează afișarea în timp real a progresului de traducere; valoarea implicită: `false`
- `--retry`: numărul de runde de reîncercare automată a traducerii parțiale atunci când anumite fișiere eșuează, implicit `3`

## Interfață de programare

Modulele subcomenzilor se află în `@webc.site/cli/cmd/`. Funcția exportată implicit primește un obiect de opțiuni sau parametri poziționali, numele parametrilor fiind forma snake-case a opțiunilor corespunzătoare din linia de comandă.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, generează directorul componentei și returnează calea sa absolută.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, implicit `comp` este vid, `port` este `3000`, iar `host` este `127.0.0.1`. Returnează `{ web, url }`; în modul site complet include și `conf` normalizat.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, ieșirea implicită este `dist/dl`, returnează `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, implicit citește din `dist/dl` și scrie în `dist/pub`, numele pachetului este `@webc.site/ui`, returnează `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, sursa implicită este `@webc.site/ui`, ieșirea este `src/ui`. `fetchFn` poate înlocui cererile de rețea, iar `cdn_li` specifică lista de gazde CDN. Returnează `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, implicit scanează `['ui']`, modul `prod`, ieșire `dist/i18n`, returnează `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Dacă `clear` este adevărat, returnează `{ cleared }`; altfel, returnează rezultatul traducerii din SDK. `on_progress(ev)` primește evenimente de progres cu câmpurile `kind`, `done`, `total`, `hit`, `fail`, `out` și `msg`. Modulul exportă de asemenea `progressRender(plain, out)`, care returnează un callback de randare a progresului.
- `cmd/site.js`: `site(cwd)` returnează o sarcină de construcție a site-ului cu callback-urile de traducere și de publicare a componentelor deja configurate, pe care o puteți extinde prin lanțuire și apoi apelați `build()`.

Valorile implicite pentru opțiuni sunt centralizate în `@webc.site/cli/const.js`, inclusiv `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` și `DEFAULT_RETRY`.

## Fișiere de configurare

### Configurare sarcină de traducere `i18n.nt`

La executarea `webc tran` fără specificarea `--dir`, se caută `i18n.nt` în directorul de lucru:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: calea sau modelul cu caractere joker pentru directoarele `i18n` de scanat
- `from`: codul limbii sursă
- `to`: lista de coduri de limbă țintă; la omisiune, se traduce în toate limbile suportate

Configurarea interfeței modelului `api.nt`, glossarul `i18n.term.nt` și mecanismul de cache pentru traduceri sunt administrate uniform de [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variabile de mediu pentru încărcarea în stocarea de obiecte

La rularea `webc i18n --s3`, pachetele lingvistice sunt încărcate pe baza hash-ului conținutului prin [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). `--suffix` determină dacă se scrie un obiect cu extensie sau fără extensie.
