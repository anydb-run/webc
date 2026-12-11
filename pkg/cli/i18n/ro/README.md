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

Construire în două pași a componentelor independente fără dependențe npm, cu descărcare în directorul țintă:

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

### `site`

Construiește un site static publicabil de prezentare a componentelor, generând HTML multilingv, `/ls/<lang>.json`, pachete lingvistice independente de demonstrație ale componentelor `/i18n/demo/<Comp>/<lang>.js` și pachetul de publicare online a componentelor `/c/`.

- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--site-dir`: directorul sursă al site-ului de prezentare, implicit `site`
- `--conf, -c`：calea către fișierul de configurare al site-ului; implicit se citește `<site-dir>/site.nt`
- `--from`: codul limbii sursă, implicit `zh`
- `--ext`：extensia linkurilor de rutare (de exemplu, `.html` sau șirul gol)
- `--out`: directorul de ieșire, implicit `dist/site`
- `--suffix`: sufixul numelui fișierului pentru pachetul de limbă pe hash de conținut, implicit `.js`
- `--s3`：încarcă pachetul lingvistic de producție al site-ului principal în stocarea de obiecte prin [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); implicit `false`
- `--tran`：înainte de construire, execută traducerea incrementală `tran` (dacă există `i18n.nt` în directorul rădăcină, efectuează o traducere completă conform regulilor sale); implicit `false`
- `--preview`：după construire, pornește un serviciu local de previzualizare HTTP (inclusiv redirecționare 404); implicit `false`
- `--port`: portul de previzualizare locală, implicit `4173`
- `--host`: adresa gazdei pentru previzualizarea locală, implicit `127.0.0.1`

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
