# @webc.site/cli

Unelaj `webc` de linie de comandă, responsabil cu generarea schelelor de componente, depanarea cu reîncărcare caldă, construirea în două pași a componentelor Web independente, descărcarea și instalarea componentelor fără dependențe npm, compilarea traducerii multilingve și împachetarea de producție pentru Web și Lynx.

Fiecare subcomandă este exportată simultan ca modul pe cale, putând fi apelată programatic în scripturi Node sau Bun.

## Instalare

Instalare utilitar global de linie de comandă (necesită instalarea anterioară a [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilizare

Creare și previzualizare a unei componente individuale sau a site-ului complet de prezentare:

```sh
# Generare componentă, stiluri, termeni și șablon de previzualizare sub ui/Alert
webc new Alert

# Pornire server de dezvoltare pentru site-ul complet de prezentare
webc dev

# Pornire server de depanare pentru o componentă individuală, cu serviciu de bundle Lynx și container desktop
webc dev Copy --lynx --desktop
```

Construire în două pași a componentelor independente fără dependențe npm, cu descărcare în directorul țintă:

```sh
# Pasul 1: Compilarea ui/ în componente descărcabile, lizibile, cu căi relative și fără dependențe npm (dist/dl)
webc dl

# Pasul 2: Generarea din dist/dl a artefactelor minificate și importabile prin URL online, destinate publicării pe CDN/npm (dist/pub)
webc pub

# Descărcarea componentei Copy și a componentelor dependente din CDN npm implicit în src/ui (fără modificare a package.json)
webc add Copy

# Descărcarea doar a limbilor specificate la cerere, cu sursă sau director de ieșire personalizate
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Traducere și compilare a întregului site sau a aplicației dual-platform:

```sh
# Validare sintaxa .nt și execuția traducerii incrementale prin @i18n.site/sdk
webc tran

# Compilarea doar a pachetelor de limbă dual-platform în dist/i18n
webc i18n --target all

# Compilarea pachetelor de limbă și generarea artefactelor de producție Web și Lynx
webc build --target all

# Generarea site-ului de prezentare independent (cu export sincron al pachetelor de componente online /c/), cu posibilitatea pornirii unui serviciu de previzualizare locală
webc site --preview
```

## Parametri de linie de comandă

### `new <name>`

Generare schelet de componentă funcțională pură în directorul de componentă specificat.

- `<name>`: parametru pozițional obligatoriu, numele componentei
- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--from`: codul limbii sursă, implicit `zh`

### `dev [comp]`

Pornire server de dezvoltare pentru o componentă individuală sau pentru site-ul complet de prezentare.

- `[comp]`: nume opțional de componentă; la omisiune se pornește serviciul de prezentare a întregului site
- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--from`: codul limbii sursă, implicit `zh`
- `--port`: portul de depanare Web, implicit `3000` (serviciul Lynx utilizează `port + 1`)
- `--host`: adresa gazdei de ascultare, implicit `127.0.0.1`
- `--lynx`: pornire simultană a serverului de dezvoltare cu compilare Lynx și a canalului de reîncărcare automată `/_webc_reload`, implicit `false`
- `--desktop`: activare depanare Lynx și pornire gazda de depanare desktop `desktop/lynxtron`, implicit `false`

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
- `--from`: sursa componentelor, acceptă nume de pachet npm, director local sau adresă HTTP remotă, implicit `@webc.site/ui`
- `-o, --out`: directorul de scriere țintă, implicit `src/ui`
- `--lang`: lista de coduri de limbă de descărcat (limba sursă de rezervă este păstrată întotdeauna; la omisiune se descarcă toate limbile disponibile)
- `--force`: suprascriere forțată atunci când există fișiere modificate manual local, implicit `false`

### `site`

Generarea unui site static de prezentare a componentelor, publicabil, cu ieșire a listelor JSON de componente și a documentației Markdown pentru fiecare limbă, și montare a pachetului de publicare independent (inclusiv `/c/dl/`) la `/c/`.

- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--site-dir`: directorul sursă al site-ului de prezentare, implicit `site`
- `--from`: codul limbii sursă, implicit `zh`
- `--out`: directorul de ieșire, implicit `dist/site`
- `--suffix`: sufixul numelui fișierului pentru pachetul de limbă pe hash de conținut, implicit `.js`
- `--s3`: încărcare a pachetelor de limbă de producție în stocarea de obiecte prin [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), implicit `false`
- `--tran`: execuție anterioară a traducerii incrementale `tran` înainte de compilare, implicit `false`
- `--preview`: pornire a unui serviciu local HTTP de previzualizare după compilare (cu SPA fallback), implicit `false`
- `--port`: portul de previzualizare locală, implicit `4173`
- `--host`: adresa gazdei pentru previzualizarea locală, implicit `127.0.0.1`

### `i18n`

Scanarea tuturor termenilor de componentă din director, cu compilare și generare a pachetelor de limbă pe modul de componentă (mod dezvoltare) sau pe agregare de hash de conținut (mod producție).

- `--dir`: matrice de directoare de scanat, implicit `['ui']`
- `--from`: codul limbii sursă de rezervă, implicit `zh`
- `--target`: ținta de compilare, acceptă `web`, `lynx` sau `all`, implicit `web`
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

### `build`

Execuția compilării pachetelor de limbă de producție, înlocuirea arborelui sintactic abstract `$i18n` și generarea dual-platform cu Rsbuild.

- `--entry`: calea fișierului de intrare; la omisiune, se caută automat `demo/_.js` sau `_.js` din prima componentă
- `--dir`: matrice de directoare pentru scanarea termenilor, implicit `['ui']`
- `--from`: codul limbii sursă, implicit `zh`
- `--target`: ținta de generare, acceptă `web`, `lynx` sau `all`, implicit `web`
- `--suffix`: sufixul pachetului de limbă de producție, implicit `.js`
- `--out`: directorul rădăcină de ieșire, implicit `dist`
- `--s3`: încărcare a pachetelor de limbă în stocarea de obiecte și injectare a URL-urilor online în configurația de intrare, implicit `false`
- `--tran`: execuție automată a `tran` înainte de generare, implicit `false`
- `--desktop`: generare sincronă a artefactelor Lynx și copierea `main.lynx.bundle` în `desktop/lynxtron`, implicit `false`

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

La activarea `--s3`, pachetele de limbă sunt încărcate pe hash de conținut prin [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), iar `--suffix` determină dacă se scrie un obiect cu extensie sau un obiect fără sufix.
