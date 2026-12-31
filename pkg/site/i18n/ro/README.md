# Interfața de construcție a site-ului

Construiește documente Markdown și demonstrații de componente într-un site static multilingv sau într-o aplicație offline. Site-ul online oferă pagini pre-randate, componente interactive încărcate la cerere, un index de documentație lizibil de către modele și o hartă a site-ului comprimată.

Importă `init` din `@webc.site/site` și transmite-i directorul rădăcină al proiectului. Fiecare apel `init(cwd)` creează o sarcină independentă. După apelarea opțională a `setXxx`, execută `await job.build()`. În mod implicit se citește `site/site.nt`, iar modul de construcție este `page`. Toate metodele de configurare returnează sarcina curentă, permițând apeluri în lanț.

## Utilizare

Demonstrația provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Construiește ieșirea paginilor statice, fără a executa traducerea sau scrierea istoricului
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metodele sarcinii

### Intrare și mod de construcție

- `init(cwd = process.cwd())` creează o sarcină de construcție independentă.
- `setConf(path)` specifică fișierul de configurație al site-ului; dacă este omis, se citește `site/site.nt`.
- `setSiteDir(dir)` specifică directorul site-ului, implicit `site`.
- `setUiDir(dir)` specifică directorul componentelor; valoarea implicită este `ui`.
- `setFromLang(lang)` specifică limba sursă; dacă este omis, se utilizează `from` sau `zh` din configurație.
- `setMode(mode)` selectează `page`, `app` sau `s3`, valoarea implicită fiind `page`.
- `setOut(dir)` stabilește directorul rădăcină de ieșire pentru `page` și `app`. La compilare se scrie într-un director temporar de același nivel, iar înlocuirea `<out>/<mode>` are loc doar după ce paginile, resursele și pachetele de componente sunt finalizate. Directoarele de resurse independente sunt commutate împreună; în caz de eșec se execută un rollback. Modul S3 nu creează și nu curăță directorul de ieșire.
- `setCacheDir(dir)` specifică directorul rădăcină al cache-ului, valoarea implicită fiind `.cache/webc-site`.
- `setImportmap(enable = true)` controlează dacă se utilizează maparea de import din configurație, fiind activată implicit.
- `setExtensionless(enable)` controlează dacă se omite sufixul resurselor statice. Dacă este omis, se folosește valoarea din configurație. Pentru `s3` este omis implicit.
- `setTran(enable)` controlează dacă se apelează funcția de apelare a traducerii înainte de construcție. Modul S3 omite implicit traducerea, iar celelalte moduri citesc `tran` din configurație.
- `setWriteHistory(enable = true)` controlează dacă se scrie istoricul paginilor. Modul S3 accesează istoricul întotdeauna doar în mod citire.

### Resurse statice

- `setCdnOut(dir)` setează directorul de ieșire pentru resursele construite local.
- `setCdnPrefix(prefix)` setează prefixul adreselor de resurse, completând automat barra finală.
- `setSuffix(suffix)` specifică un sufix unitar. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` și `setBinSuffix` suprascriu individual tipurile de resurse corespunzătoare.
- `setEmit(emit)` permite personalizarea scrierii resurselor statice. Funcția de apelare primește `(buf, kind, ext, hash)` și returnează cheia resursei. Cheile Markdown trebuie să păstreze sufixul `.md`.
- `setS3Hooks(false)` face ca publicatorul extern să preia controlul asupra celor două seturi de obiecte, sărind peste callback-urile de publicare din configurație.
- `setConcurrency(n = 16)` limitează gradul de concurență al callback-urilor de scriere pentru resursele personalizate. Scrierile integrate în memorie și pe disc se execută direct.

### Previzualizare și callback-uri

- `setPreview(enable)` pornește un serviciu local de previzualizare după build.
- `setHost(host)` și `setPort(port)` specifică adresa și portul de ascultare pentru previzualizare. Dacă sunt omise, se folosesc `preview.host` și `preview.port` din configurație.
- `setTranslate(translate)` înregistrează funcția de traducere. Când traducerea este activată, se apelează `translate(conf)` înainte de build.
- `setPublish(publish)` înregistrează funcția de publicare a componentelor. Se apelează `publish(conf, comp_li, version, dict_map)` doar când `page` are activată vederea de componente și există componente oficiale. Scrieți în `conf.out_dir` pentru sarcina curentă. `dict_map` furnizează dicționarele analizate, grupate pe directorul componentei.

## Publicare externă

Importați `release` din `@webc.site/site`. Citiți adresa site-ului cu `const [url, compile] = release(cwd)`, iar după potrivirea domeniului de resurse, apelați `await compile(cdn_prefix, progress)`. Parametrul opțional `progress` primește numele etapei și cantitatea.

Ambele etape partajează aceeași citire a fișierului `site.nt`. Constructorul returnează `[assets, pages, lang_li]`; încarcarea revine apelantului, omițându-se callback-ul de publicare al site-ului.

## Rezultatele build-ului

Rutarea, demonstrația și dicționarul partajează același domeniu de publicare. Site-ul de prezentare scanează componentele oficiale și punctul de intrare al site-ului; site-urile de afaceri colectează componente doar pe traseul referințelor de site. O referință directă sau indirectă la o schiță va semnala lanțul de dependențe. Randarea pe server și distribuirea componentelor reutilizează același set de dicționare. Construcția de producție furnizează direct sursa de intrare pachetatorului și citește scripturile și stilurile din graful de dependențe al punctului de intrare. Doar serviciul de dezvoltare și `webc gen` scriu în `site/.gen`.

`page` și `s3` partajează același flux de generare pentru pictograme, fișiere statice și scripturi pentru firele de serviciu. Fișierele statice sunt verificate împreună cu stilurile din configurație; o legătură simbolică care indică resurse din schițe va opri construcția. Construcția pe disc copiază direct fișierele statice obișnuite, iar pictogramele generate se scriu doar în directorul de ieșire. Pachetul de componente al `page` consumă direct lista de descărcări și fișierele din memorie. Site-urile de afaceri obișnuite nu generează un director de componente sau un punct de intrare pentru demonstrație. `app` serializează datele paginilor limbă cu limbă și, după finalizarea împachetării, scrie datele ca parametri în scriptul offline, evitând ca pachetatorul să parcurgă datele tuturor paginilor site-ului.

`await job.build()` returnează un rezumat al build-ului curent:

- `mode`: modul curent de build.
- `page` și `app` returnează `out_dir` și `cdn_out_dir`.
- Modul S3 returnează `s3: [assets, pages]`. Acestea corespund respectiv unui domeniu de resurse independent și site-ului principal, fiind salvate după cheia obiectului sub forma `[Buffer, tip MIME, rezumat complet?]`. Scriitorul de resurse încorporat furnizează rezumatul complet pentru reutilizare de către publicator; rezumatele pentru pagini și pentru rezultatele scriitorilor personalizați sunt calculate de publicator. Cheia paginii principale este `index.html`, iar cheile pentru pagini principale pe limbi și documente au forma `zh`, `zh/doc/dev`, cu tipul `text/html; charset=utf-8`.
- `comp_li`: lista numelor de componente implicate în build.
- `lang_li`：listă de limbaje ale site-ului, ordonată conform ordinii din meniul de limbă.
- `route_li`: lista căilor de ieșire pentru pagini, fără prefixul de limbă.
- `lang_hash_li`: lista de hash-uri de resurse pentru fiecare limbă, sub forma `[i18n_hash, data_hash]`.
- `cdn_prefix` este prefixul de adresă a resurselor, comun scripturilor, datelor, dicționarelor și fonturilor.
- `font_math_key`: adresa fontului matematic folosit pe paginile cu formule; șir gol dacă nu există formule.
- `emit_cnt` și `dedup_cnt`: numărul de resurse scrise, respectiv după deduplicare.
- `page_count`: numărul de pagini canonice, excluzând duplicatele lingvistice și paginile de redirecționare.
- `any_math`: indică dacă există pagini care necesită încărcarea fontului matematic.
- `favicon_generated`: indică dacă pictograma site-ului a fost regenerată la acest build.
- Când previzualizarea este activată, se returnează suplimentar `url` și `server`; serviciul se oprește prin `server.stop()`.

## Configurația site-ului

Configurația implicită provine din `site/site.nt`. Câmpurile de bază:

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

- `url` este adresa rădăcină a site-ului, iar `name` și `author` sunt folosite pentru metainformațiile paginilor.
- `from` specifică limba sursă. Constructorul descoperă paginile din directorul corespunzător acestei limbi, citește starea de publicare și înregistrează ora modificării textului original.
- ``lang.default`` specifică limba utilizată când vizitatorul nu are nicio limbă corespunzătoare; valoarea implicită este `en` și trebuie să fie inclusă în lista de limbi a site-ului. La accesarea paginilor fără prefix de limbă, se verifică mai întâi selecția salvată, apoi limba browserului, iar la final se utilizează `lang.default`.
- ``lang.order`` specifică limbile fixate în partea de sus, în ordinea listei. Exemplul de mai sus fixează engleza și chineza simplificată; aceeași limbă poate fi specificată o singură dată, iar limbile neactivate se ocolesc.
- Celelalte limbi sunt aranjate în ordinea internă, iar limbile personalizate sunt plasate la final, sortate după cod. Omiterea `lang.order` face ca toate limbile să rămână în ordinea internă. Constructorul generează direct `LANG_LI` sortat; sortarea nu modifică `lang.default`.
- `out` specifică directorul rădăcină de ieșire.
- `li` Configurează legăturile externe din bara de sus în ordinea în care sunt scrise. Numele cheilor încep cu o literă mică și pot conține litere mici, cifre, cratime și underscore; corespund claselor de icoane din [LinkMenu](https://webc.site/zh/ui/LinkMenu). Valoarea este o adresă completă HTTP sau HTTPS. Dacă se lasă gol, intrarea este ascunsă; dacă există un singur element, legătura se deschide direct.
- Șabloanele, dicționarele, punctele de intrare și istoricul se află, respectiv, în `pug/`, `i18n/`, `entry/` și `history.csv` din directorul site-ului.
- `doc_comp` specifică componentele folosite pentru documentele Markdown, valorile implicite fiind `Code`, `H1`, `Md`, `O`.
- `css` este lista de foi de stil globale, ignorată în modul `app`.
- `math.font` este foaia de stil a fonturilor încărcate pe paginile cu formule, iar `md` controlează adresele de bază pentru linkurile documentului, cuprins și imagini, precum și comportamentul deschiderii linkurilor externe într-o fereastră nouă.
- `favicon` controlează fișierul sursă al pictogramei site-ului, culoarea de fundal, spațiul liber, numele și culoarea temei; modul `app` nu generează pictograme.
- `preview.host` și `preview.port` sunt valorile implicite pentru serviciul de previzualizare.
- Paginile 404 sunt redate implicit cu fișierele integrate `pug/404.pug` și `view/http404.js`; pot fi suprascrise în `site/pug/404.pug` sau `site/view/http404.js` locale, iar funcția se poate dezactiva configurând `not_found: false` în `site.nt`.

### Configurații țintă și publicare

Segmentele `page`, `app` și `s3` acoperă, respectiv, configurarea modului corespunzător. Fișierul `publish.js` din directorul site-ului exportă implicit obiectul `{ page, app, s3 }`, fuzionat în configurația-țintă corespunzătoare.

- `prefix` setează prefixul adresei resurselor statice; `page` folosește implicit `/a/`, iar `s3` trebuie setat la o adresă dintr-o sursă diferită de cea a site-ului.
- `cdn_out` setează directorul local pentru resurse, utilizat doar pentru ieșirea locală. `suffix` setează sufixul resurselor. Markdown păstrează întotdeauna `.md`.
- `extensionless` controlează dacă sufixul resurselor este omis.
- `importmap` setează maparea dependențelor externe. Atât numele, cât și adresele trebuie să se termine cu `/` sau niciunul dintre ele nu trebuie să se termine cu `/`. Modul `app` trebuie să împacheteze în avans toate dependențele și nu poate păstra maparea importurilor.
- În `publish.js`, configurați `s3.publish(assets, pages)`. Constructorul colectează lista completă în memorie și așteaptă finalizarea callback-urilor de publicare. Ambele seturi de obiecte folosesc calea drept cheie și `[Buffer, tip MIME]` drept valoare. Când nu este configurat niciun callback, se realizează doar construcția.
- S3 generează și comprimă HTML-ul pe limbi. Linkurile multilingve sunt scrise în harta site-ului.
- Grafica de pe primul ecran este gestionată în [wait.svg](../../src/svg/wait.svg). La compilare, se inlinează o singură instanță de SVG; `.W:before` și `.W:after` partajează aceeași adresă `data:`, fără cereri suplimentare de imagine. Două inele se rotesc cu viteze diferite, creând un aspect fluid pe marginea interioară. Orice modificare a graficii afectează HTML-ul tuturor paginilor care o utilizează.
- Punctul de intrare fix `/B.js` înregistrează mai întâi mapările de import, apoi încarcă în paralel stilurile și scripturile de module. După terminarea tuturor cererilor, clasa `W` este eliminată de pe `body`. Când sistemul este configurat pentru a reduce efectele animate, grafica rămâne statică; cu scripturile dezactivate, se afișează direct conținutul static.
- La publicare, setați `Content-Type` în funcție de tipul obiectului. Încărcați mai întâi resursa hash. La prima conectare, scrieți mai întâi `B.js`, apoi pagina obișnuită și pagina principală. La publicările ulterioare, comutați `B.js` după pagina principală. Setați `Cache-Control: no-store` pentru `/B.js` și faceți ca CDN-ul și firele de lucru ale serviciului să ignore cache-ul.
- `webc site s3 --preview` furnizează direct din memorie paginile și resursele statice, sărind peste callback-urile de publicare. Cu excepția căii rădăcină, adresele care se termină cu slash sunt redirecționate cu 301 către adresele fără slash final, păstrând parametrii de interogare.

### Navigare și rutare

Redirecționarea internă determină bara laterală necesară pe baza rutării, iar conținutul principal și bara laterală sunt citite în paralel. Bara laterală și căutarea pentru aceeași adresă partajează cererile în curs, iar cererea este anulată doar după ce ultimul consumator se retrage. Aplicațiile offline citesc direct datele încorporate.

`nav` și `route` folosesc ambele calea de ieșire `out` ca cheie; intrările din `nav` apar în bara de sus în ordinea în care sunt scrise, iar evidențierea potrivirii folosește prefixul static al lui `out` (de ex. `doc/{path}` se potrivește cu `doc` și `doc/*`). Intrările `nav` care conțin placeholder-i trebuie să specifice explicit `href` (de exemplu `href: doc`).

Câmpurile acceptate pentru fiecare intrare sunt următoarele:

- `i18n`: utilizat doar de `nav`, cheie de traducere corespunzătoare, valoarea implicită este `out`.
- `href`: utilizat doar de `nav`, calea de ieșire țintă a linkului de navigare, valoarea implicită este `out`.
- `src`: șablon de fișier sursă, acceptă `{lang}`, `{name}` și `{path}`. Dacă este omis, se tratează ca pagină virtuală doar de ieșire.
- `view`: numele vizualizării de randare, implicit `doc`.
- `ignore`: listă de nume de fișiere sau căi relative de ignorat.
- `rss`: dacă este setat la `true`, se adaugă fluxul RSS implicit; se poate specifica și numele canalului.
- `back`: ținta de revenire, conține `out`, cheia de traducere `i18n` și `mode` (`all` sau `mob`).
- `href_base`, `dir_base`, `img_base`: suprascriu adresele de bază pentru linkurile documentului, cuprins și imagini.
- `ext_blank`: suprascrie dacă linkurile externe se deschid într-o fereastră nouă.

Rutarea documentelor utilizează uniform `doc/{path}` și `href: doc`:

- `README.md` este încorporat în rutarea de directoare (`README.md` din directorul rădăcină produce `doc`, iar `<dir>/README.md` din subdirectoare produce `doc/<dir>`).
- Atât timp cât site-ul definește o rută `doc/*` care conține `{lang}`, este necesar să se declare o ordine a panoului lateral, care să nu fie goală, în `<doc_root>/index.nt` (se acceptă listă plană sau mapare imbricată; intrările pot omite sufixul `.md`). Dacă lipsește sau este goală, build-ul este întrerupt imediat.
- Dacă `index.nt` omite `README`, pagina inițială a documentației `doc` rămâne totuși fixată pe primul loc; paginile neincluse sunt adăugate la final, în ordine alfabetică după cale.
- Dacă `name.md` dintr-un subdirectoriu conține, după îndepărtarea frontmatter-ului, un singur titlu de nivel unu (`# Titlu`), acesta va servi ca etichetă de grupare pentru respectivul director, fără a genera o pagină independentă; în caz de traducere lipsă, se recurge la titlul din limba sursă. Un fișier `name.md` care conține text este tratat în continuare ca pagină obișnuită.

Paginile sunt ordonate stabil după calea de ieșire; pentru aceeași ieșire se păstrează doar prima sursă potrivită.

- La publicare, `publish: false` din antetul sursă exclude ruta, componenta, dicționarul și indexul multilingv corespunzătoare. Dacă o componentă publică sau demo-ul ei face referire, direct sau indirect, la o ciornă, compilarea listează lanțul de dependențe și se oprește.
- Când traducerea unei pagini publicate lipsește, este goală sau este marcată separat ca ciornă, compilarea agregă erorile și păstrează directorul de publicare original. Lipsa de intrări în dicționar blochează, de asemenea, publicarea.
- Mod de dezvoltare (`webc dev`): paginile și componentele marcate ca `publish: false` afișează în continuare sinteza, textul integral și demonstrațiile, având eticheta „Nepublicat" pe card și pe titlu, dar nu intră în `llms.txt`, `sitemap.xml` și RSS. Traducerile lipsă nu afectează navigarea în limbile deja disponibile; accesarea unei căi de limbă netraducere pentru un document sau un blog returnează 404.

## Index multilingv

În `site.nt`, setați `url` la adresa completă a site-ului oficial, de exemplu `https://webc.site`. Atât `page`, cât și `s3` publică indexul de limbă și harta site-ului pe site-ul principal. Serverul de dezvoltare utilizează căile din `page`. Aplicația offline generează doar `index.html` și `app.js`.

- `/llms.txt` listează punctele de intrare ale indexului pe limbi, limba de acces implicită fiind plasată pe primul loc.
- `/zh/llms.txt` grupează conținutul pe documentație, blog și componente, listând titlul, rezumatul și adresa Markdown. Pentru alte limbi, `zh` este înlocuit cu codul lingvistic corespunzător.
- `/sitemap.xml` este indexul general trimis motoarelor de căutare. Pentru fiecare limbă, se începe cu un fișier precum `/zh/sitemap.xml.gz`; când numărul de URL-uri depășește 50.000 sau dimensiunea dezarhivată depășește 50 MiB, se continuă cu fragmente precum `sitemap-2.xml.gz`. La implementare, fișierele gzip sunt furnizate așa cum sunt, pentru a evita o nouă comprimare.
- Fiecare înregistrare din sitemap indexează doar adresele web canonice, listează traducerile disponibile și indică către `lang.default` prin `x-default`. Când textul sursă are istoric, se completează `lastmod`. Traducerile fără istoric de modificare propriu omite acest câmp.

### Conținut principal Markdown

Doar paginile care au un fișier sursă exportă conținutul principal. Procesul de construcție elimină metadatele din antet; fișierele din depozit și imaginile reutilizează adresa de bază a `md`.

- `page` oferă direct fișiere precum `/zh/index.md`, `/zh/doc/dev.md`. Conținutul principal poate crea legături reciproce prin intermediul acestor căi.
- Modul S3 plasează conținutul în colecția de resurse, cu numele de cheie `<hash>.md` și tipul `text/markdown; charset=utf-8`. Constructorul determină mai întâi adresa conținutului, apoi generează paginile și indexul care fac referire la acea adresă.
- În modul `s3`, legăturile reciproce dintre documente din conținutul principal indică către paginile web ale limbii corespunzătoare, evitând ca numele de fișiere ale celor două documente să fie interdependente. Pagina web oferă adresa Markdown a versiunii curente.

Ecranul inițial și navigarea ulterioară partajează sarcinile de încărcare a modulor după numărul vizualui. La comutarea între pagini, se reutilizează codul vizualui deja încărcat, iar conținutul paginii și starea de montare rămân gestionate de pagina curentă. După un eșec de încărcare, următoarea navigare va solicita din nou modulul.

Paginile web indică spre indexul lingvistic prin `rel="describedby"` și spre textul principal prin `rel="alternate" type="text/markdown"`. La comutarea paginii sau a limbii, adresa canonică, legăturile reciproce între limbi, rezumatul partajat și datele structurate sunt actualizate sincron. Pagina 404 este marcată ca `noindex`.

Pentru format, consultați [propunerea llms.txt](https://llmstxt.org/), [protocolul sitemap](https://www.sitemaps.org/protocol.html) și [Ghidul Google pentru pagini web multilingve](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Fișiere publice

Directorul `public/` din rădăcina proiectului corespunde căii rădăcină a site-ului. În timpul dezvoltării, Rsbuild furnizează fișierele, `page` le copiază în directorul de ieșire, iar modul S3 le încarcă în colecția de obiecte a site-ului principal. Aplicațiile offline nu includ aceste fișiere.

- Pictograma site-ului citește `logo.svg` din directorul site-ului. Construcția locală copiază fișierul sursă ca `public/favicon.svg`. Modul S3 generează în memorie un obiect cu același nume. Ambele moduri generează `favicon.ico`, fișiere PNG și un manifest de aplicație. Browserul citește pictograma filului de la `/favicon.ico`.
- Când serverul de dezvoltare scanează rutele, citește doar textul sursă; traducerile în limba corespunzătoare sunt citite doar la accesarea paginii, a directorului sau a indexului. Atât traducerile, cât și rezultatele traducerilor lipsă sunt stocate în cache până la următoarea scanare. Chiar și înainte de publicare, traducerile tuturor paginilor vor fi verificate.
- Serverul de dezvoltare consolidează salvările efectuate într-un interval scurt din directoarele de site, componente și extensii într-o singură scanare. Scanările se execută secvențial; după finalizarea cu succes, se comutează la rute. Dacă configurația conține erori, paginile existente sunt păstrate; după corectare, se poate salva din nou pentru a reîncerca.
- Serverul de dezvoltare monitorizează fișierul sursă al pictogramei. După salvare, pictograma este regenerată automat, iar pagina este notificată să se reîncarce. Dacă SVG-ul nu poate fi analizat temporar, se păstrează versiunea anterioară a pictogramei, iar actualizarea reia după remediere.
- Manifestul aplicației oferă pictograme transparente și pictograme decupabile de 192 și 512 pixeli. Pictogramele decupabile și pictogramele de atingere Apple folosesc `favicon.bg` ca fundal. `favicon.pad` reprezintă spațiul liber pe o singură parte pe o pânză de 64 de unități, valoarea implicită fiind 12. Pictogramele decupabile trebuie să lase cel puțin 14, pentru a asigura că cele patru colțuri ale modelului pătrat se află în [zona de siguranță circulară](https://www.w3.org/TR/appmanifest/#icon-masks).
- Se trimite fișierul sursă al pictogramei, configurația site-ului și fișierele publice menținute manual. Pictogramele și manifestul aplicației generate automat în `public/` nu trebuie trimise; numele fișierelor sunt specificate în `.gitignore` din rădăcina proiectului.
- La prima pornire se va crea fișierul `robots.txt` dacă nu există; ulterior, modificările manuale sunt păstrate. În cazul în care numele de domeniu se schimbă, actualizați și adresa sitemap-ului din acesta.
- Fișierul de verificare a domeniului poate fi plasat în `public/`. Sitemap-ul și RSS-ul sunt generate pe baza rutelor și nu necesită întreținere manuală.

## Exporturi auxiliare

La importarea pe bază de cale, sunt expuse și următoarele interfețe auxiliare de construire:

- `confLoad(options)` din `@webc.site/site/conf.js`: parametrii includ `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, iar funcția returnează configurația site-ului normalizată.
- `@webc.site/site/dev.js` exportă implicit funcția de pornire a serverului de dezvoltare, cu parametrii `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` din `@webc.site/site/route.js`: returnează `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Paginile care au fișiere sursă citesc conținutul principal prin `page.source.text(lang)`. Locurile unde se apela anterior `text.get(lang)` trebuie modificate pentru a apela această funcție; la verificarea existenței unei traduceri, se compară cu `undefined`.
- [Instrumentul de linie de comandă](https://www.npmjs.com/package/@webc.site/cli) a fost configurat pentru callback-uri de traducere și publicare a componentelor.
