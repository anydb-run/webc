# @webc.site/cli

Instrumentul de linie de comandă `webc`, responsabil pentru generarea scheletelor de componente, depanarea cu hot-reload, construirea în două pași a componentelor Web independente, sincronizarea componentelor pe baza Git-ului și a legăturilor simbolice cu rute relative, compilarea traducerilor multilingve și construirea de site-uri de prezentare statice.

Scriptul de build utilizează interfața site-ului prin `@webc.site/site`. Configurația de verificare a proiectului este importată din `@webc.site/cli/knip.js`.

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

Construiește componente independente în două pași sau sincronizează componente prin legături simbolice din depozitul `webc` din directorul părinte.

```sh
# Pasul 1: Compilarea lui `ui/` într-un component descărcabil (dist/dl), lizibil, cu căi relative și cu păstrarea dependențelor externe necesare
webc dl

# Pasul 2: Generarea din dist/dl a artefactelor minificate și importabile prin URL online, destinate publicării pe CDN/npm (dist/pub)
webc pub

# Clonează sau actualizează ../webc în directorul părinte, scanează referințele proiectului și creează legături simbolice pentru componente și dependențele lor tranzitive în ext/webc
webc add

# Creează legături simbolice explicite pentru componente specificate sau omete git pull pentru a reutiliza depozitul local
webc add Copy --no-pull
```

Traduce și construiește site-ul de prezentare sau pachetul lingvistic：

```sh
# Validare sintaxa .nt și execuția traducerii incrementale prin @i18n.site/sdk
webc tran

# Compilați doar pachetele de limbă în dist/i18n
webc i18n

# Compilare și previzualizare a site-ului static
webc site --preview
```

## Parametri de linie de comandă

### Crearea site-ului

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Asociați un pachet local cu `--local /path/to/webc`. Componentele sunt conectate prin legături simbolice din aceeași sursă; în modul offline, rulați `bun run add --no-pull`. Dacă aveți nevoie de lista de componente și paginile de detaliu, adăugați `ui` la `--pages`. Componentele noi sunt în mod implicit în stare de schiță și pot fi testate mai întâi cu `webc dev Alert`.

### `new <name>`

Litera inițială determină tipul de scaffold. Directoarele existente nu vor fi suprascrise.

- Utilizează numele în camelCase, generează intrarea de script pură `_.js` și `i18n/<from>/README.md` pentru publicare amânată.
- Utilizează numele în PascalCase, generează intrarea componentei, stilurile, documentația, termenul componentei și demonstrația independentă.

- `<name>`: parametru pozițional obligatoriu, numele componentei
- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--from`: limba sursă; implicit se folosește valoarea `from` a site-ului; dacă nu este configurată, se folosește `zh`
- `--cat`: scrie numele categoriei în `site/compGroup.js`. Implicit, instrumentele în camelCase mic sunt incluse în `cat_js`, iar componentele în CamelCase mare în `cat_ui`. Adaptorii `.api` urmează componenta cu același nume.

### `check`

`webc check` și hook-ul de commit partajează aceleași unități de stil, standarde de codificare, dependențe de componente, legături simbolice și verificări Knip. Site-ul de prezentare a componentelor verifică dacă componentele publice și demonstrațiile lor depind de schițe. Atât la crearea, cât și la verificarea componentelor, se citește tabloul `GROUP_LI` din `site/compGroup.js`; numele din comentarii nu sunt considerate înregistrate.

- `import-cycle` listează buclele închise formate din importuri statice și reexporturi. Importurile dinamice, apelurile `require` și resursele citite conform numelui original sau al adresei nu sunt incluse în evaluare.
- `import-layer` indică referințele între straturi. Componentele nu pot face referire la site, backend sau instrumente de build; site-ul nu poate face referire directă la backend; pachetele de instrumente nu pot face referire la proiectul site-ului sau la backend. Aceste limite se aplică și importurilor dinamice.

`knip.config.js` din rădăcina proiectului importă configurația comună din `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` înregistrează punctele de intrare ale compilării care există efectiv și vederile activate prin rutare. Knip identifică testele prin `bun test` din `package.json`. Componentele și punctele de intrare pentru demonstrație sunt listate ca module independente doar după ce afișarea componentelor este activată. Funcțiile utilitare trebuie să aibă un apelant efectiv.

### `dev [comp]`

Pornește un server de dezvoltare pentru depanarea izolată a unei singure componente sau pentru site-ul de prezentare. Dacă nu se specifică `--from`, se păstrează limba sursă a site-ului; bibliotecile de componente independente folosesc implicit `zh`.

- `[comp]`: nume opțional de componentă; la omisiune se pornește serviciul de prezentare a întregului site
- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--site-dir`: directorul sursă al site-ului de prezentare, implicit `site`
- `--conf, -c`：calea către fișierul de configurare al site-ului; implicit se citește `<site-dir>/site.nt`
- `--from`: limba sursă; implicit se folosește valoarea `from` a site-ului; dacă nu este configurată, se folosește `zh`
- `--port`: Portul de depanare Web, implicit `3000`
- `--host`: adresa gazdei de ascultare, implicit `127.0.0.1`

### `dl`

Starea de publicare se determină pe baza `i18n/<from>/README.md` din limba sursă. Componentele cu `publish: false` nu sunt incluse în pachetul de descărcare. Dacă o componentă publică depinde, direct sau indirect, de o schiță, comanda va raporta o eroare înainte de curățarea directorului de ieșire și va lista lanțul de dependențe.

Compilarea componentelor publicabile într-un director ESM independent, lizibil, care păstrează dependențele externe necesare (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime-ul partajat `_/` și `manifest.json`).

- `--ui-dir`: directorul rădăcină al bibliotecii de componente, implicit `ui`
- `--from`: limba sursă; implicit se folosește valoarea `from` a site-ului; dacă nu este configurată, se folosește `zh`
- `--out`: directorul de ieșire, implicit `dist/dl`
- `--tran`: execuție anterioară a traducerii incrementale `tran` înainte de compilare, implicit `false`

### `pub`

Citiți pachetul de descărcare pe baza numelui fișierului și a rezumatului din `dl/manifest.json`, ignorând fișierele neincluse în manifest. Procesul se oprește dacă un fișier lipsește, calea este invalidă sau rezumatul nu corespunde. Se generează un pachet de publicare pe două niveluri: un director rădăcină care conține `<Comp>.js` comprimat (CSS inline, `svg/<hash>.js` deduplicat și separat, `i18n/<Comp>/<lang>.js` pentru fiecare componentă) și subdirectorul `dl/`.

- `--dl`: directorul rezultat al construcției din pasul 1, implicit `dist/dl`
- `--out`: directorul de ieșire al pachetului de publicare, implicit `dist/pub`
- `--name`: numele pachetului din `package.json` generat, implicit `@webc.site/ui`
- `--ver`: specificarea numărului de versiune a pachetului; la omisiune, se citește `package.json` din directorul de lucru curent sau se aplică valoarea implicită `0.1.0`

### `add [comp..]`

În directorul-părinte al proiectului-gazdă se clonează automat sau se actualizează (fast-forward) depozitul `webc` (implicit `../webc`). Se scanează sursa proiectului, stilurile configurate și vederile încorporate activate, iar componentele necesare împreună cu dependențele lor transitive sunt conectate prin legături simbolice cu rute relative în directorul `ext` al `site.nt`. Curățarea legăturilor simbolice folosește același set de intrări. Dacă există modificări necomise în zona de lucru, actualizarea se omite. Eșecul actualizării generează o eroare; se poate folosi `--no-pull` pentru a selecta explicit copia locală.

- `[comp..]`: parametru pozițional opțional; dacă este omis, se scanează automat referințele proiectului; dacă este specificat, se creează legături simbolice pentru componentele date și dependențele lor tranzitive
- `--ext, --out`: directorul de destinație; suprascrie `ext`-ul site-ului; dacă nu este configurat, se folosește `ext/webc`
- `--from`: specifică direct directorul local `ui`, omitând `git clone` și `git pull`
- `--repo`: adresa depozitului Git utilizată la clonarea `webc`, implicit `https://atomgit.com/anydb/webc.git`
- `--site-dir`: directorul de configurare a site-ului și de intrare pentru scanarea vederilor încorporate activate, implicit `site`
- `--pull` / `--no-pull`: dacă se execută `git pull` când depozitul `webc` există deja în directorul părinte, implicit `true`
- `--list`: listează componentele deja legate prin legătură symbolică și starea acestora
- `--check`: verifică dacă există legături simbolice suspendate, eronate sau în conflict; în caz de anomalie, termină cu un cod de stare diferit de zero
- `--prune`: curăță legăturile simbolice care nu mai sunt referințate de sursa proiectului sau de dependențele tranzitive

Componentele care utilizează mai multe limbi depind de `$i18n/_.js` prin importuri relative. `webc dl` compilează punctul de intrare al componentei, modulele JS auxiliare referințate de punctul de intrare și macro-urile `$i18n` din `default.js`. `webc add` leagă automat acest modul și dependențele sale tranzitive; pentru legare individuală se folosește `webc add '$i18n'`, iar după publicarea pe CDN corespunde `$i18n.js`.

### `site [mode]`

Selectați modul de construire cu `webc site app`, `webc site page` sau `webc site s3`. În lipsa unei specificări, se construiește `page`. În interiorul depozitului puteți folosi `bun site` în loc de `webc site`.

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

- `app` este potrivit pentru WebView-uri pe mobil. Intrarea utilizează rute de forma `#/zh/doc/dev`. Datele paginii, demonstrațiile, intrările de glossar și dependențele de cod sunt incluse într-un singur fișier JS. Stilurile sunt încorporate în pachet, cu fonturi de sistem. Interfețele de business sunt furnizate în continuare de aplicație.
- `page` implementează întregul director `page/` în rădăcina site-ului. Serverul trebuie să
- `s3` este construit doar în memorie. Domeniul de resurse oferă resurse cu hash și conținutul `<hash>.md`, iar situl principal oferă pagini web, indexuri și harta sitului. Domeniul de resurse trebuie să permită sitului principal citirea interdomeniu. Pagina de start folosește `index.html`, iar celelalte pagini folosesc direct chei de obiect precum `zh`, `zh/doc/dev` etc. Linkurile vechi `/zh/` redirecționează cu 301 către `/zh`, păstrând parametrii de interogare.

Ambele moduri online publică [llms.txt](https://llmstxt.org/) și `sitemap.xml` în rădăcina site-ului. Modelul selectează limba din `/llms.txt`, apoi găsește conținutul Markdown corespunzător în `/zh/llms.txt`. Motoarele de căutare trebuie doar să trimită `/sitemap.xml`, care listează fragmentele gzip pe limbi. Adresa conținutului pentru `page` are forma `/zh/doc/dev.md`, iar adresa pentru `s3` este formată din `s3.prefix` și numele fișierului. Asigurați-vă că conținutul este citibil public.

Scrieți setările de publicare în `site/site.nt`, unde `url` este folosit pentru generarea adresei canonice și a linkurilor absolute din index.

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

- `out` specifică directorul rădăcină de ieșire pentru `page` și `app`. `from` specifică limba sursă folosită pentru scanarea paginilor și traducere.
- `lang.default` este limba folosită când limba vizitatorului nu corespunde, implicit `en`, trebuie să fie o limbă suportată de site; `lang.order` specifică ordinea de prioritate a meniului de limbi.
- Când traducerea paginilor publicate lipsește, este goală sau este marcată ca ciornă, construcția listează toate elementele lipsă deodată și păstrează directorul de publicare anterior.
- `page.prefix` specifică calea resurselor, implicit `/a/`. Dacă se schimbă în `/static/`, resursele se scriu și în `page/static/`.
- Completați `s3.prefix` cu domeniul și calea resurselor independente. Înlocuiți domeniul de exemplu înainte de publicare. Setarea `s3.extensionless` la `false` păstrează extensiile originale ale diferitelor fișiere.
- `page` poate seta `cdn_out` pentru a specifica un director de ieșire separat pentru resurse. Directorul de ieșire se rezolvă relativ la directorul de lucru. Utilizați un director dedicat; după o construcție reușită, acesta va fi înlocuit integral.
- Configurarea `tran: true` la nivel de top rulează traducerea incrementală înainte de compilarea locală. Mod S3 citește doar traduceri existente.

`publish.js` și `site.nt` se află în același director și sunt încărcate în timpul construirii. Exemplul de mai jos permite Page să împacheteze dependențele, iar S3 să încarce versiunea specificată a `lang` de la jsDelivr. Dacă Page folosește, de asemenea, aceeași mapare, adăugați `page: { importmap }` în obiectul exportat.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Cheile din `importmap` pot potrivi module exact sau un prefix de pachet care se termină cu `/` pentru a potrivi subcăi. Valoarea mapării prefixului trebuie de asemenea să se termine cu `/`. Dacă maparea este omisă, se folosește încorporarea dependențelor locale. App încorporează întotdeauna dependențele.
- Se configurează `s3.publish(assets, pages)` în `publish.js`. Builder-ul colectează în memorie lista completă de obiecte și așteaptă finalizarea callback-ului de publicare. Ambele grupe de obiecte folosesc căile ca chei și `[Buffer, tip MIME]` ca valori. Fără callback configurat, se execută doar build-ul.
- S3 generează și comprimă HTML pe limbi. Paginile încarcă stilurile, mapa de importuri și scripturile de business prin fișierul fix `/B.js`. Legăturile multilingve sunt incluse în site map.
- La publicare, setați `Content-Type` în funcție de tipul de obiect. Încărcați mai întâi resursele cu hash. La prima integrare, scrieți mai întâi `B.js`, apoi scrieți paginile obișnuite și pagina de start. La publicările ulterioare, comutați `B.js` după pagina de start. Pentru `/B.js`, setați `Cache-Control: no-store` și configurați CDN-ul și worker-ul de serviciu să ocolească cache-ul.
- `webc site s3 --preview` servește paginile și resursele statice direct din memorie, ocolind callback-ul de publicare. Cu excepția rădăcinii, adresele care se termină cu bară oblică sunt redirectate cu 301 la adresele fără bară oblică finală, păstrându-se parametrii de interogare.
- Numele resurselor derivă din hash-ul conținutului final. Constructorul procesează mai întâi fișierele referențiate, apoi rescrie referințele și calculează hash-ul fișierelor de nivel superior. Dacă fragmentarea formează un ciclu, construirea eșuează și se listează lanțul de referințe.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` sau `-c` specifică fișierul de configurare al site-ului; implicit se citește `site/site.nt`.
- `--preview` pornește un serviciu de previzualizare după construire; adresa de ascultare este determinată de `preview.host` și `preview.port`.

### `i18n`

La compilarea finală, componentele locale și externe sunt filtrate conform specificației limbii sursă; scanarea directorului-rădăcină exclude de asemenea schițele. Specificarea explicită a unui director de schițe produce o eroare. Glosarul de dezvoltare poate conține schițe, dar nu poate fi încărcat. Comanda afișează corespondența dintre limbile și numele fișierelor.

- `--dir`: matrice de directoare de scanat, implicit `['ui']`
- `--from`: limba sursă; implicit se folosește valoarea `from` a site-ului; dacă nu este configurată, se folosește `zh`
- `--mode`: modul de compilare; acceptă `prod`, `comp` și `dev`; implicit `prod`
- `--suffix`: sufixul numelui fișierului pentru pachetul de producție; la configurarea ca șir gol, se emite numele de hash nesufixat, implicit `.js`
- `--out`: director local de ieșire; în modul de dezvoltare, valoarea implicită este `.cache/i18n`, în celelalte moduri este `dist/i18n`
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

La rularea `webc i18n --s3`, pachetele lingvistice sunt încărcate pe baza hash-ului conținutului prin [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). `--suffix` determină dacă se scrie un obiect cu extensie sau fără extensie.
