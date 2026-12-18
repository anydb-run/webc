# Interfața de construcție a site-ului

Construiește configurația site-ului, documentele Markdown, demonstrațiile de componente și resursele publice într-un site static implementabil, generând simultan insule interactive încărcate la cerere, pachete lingvistice, harta site-ului și pictograme. Suportă cele trei moduri: `page`, `app` și `s3`.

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
- `setUiDir(dir)` specifică directorul componentelor; dacă este omis, se utilizează `ui_dir` sau `ui` din configurație.
- `setFromLang(lang)` specifică limba sursă; dacă este omis, se utilizează `from` sau `zh` din configurație.
- `setMode(mode)` selectează `page`, `app` sau `s3`, valoarea implicită fiind `page`.
- `setOut(dir)` specifică directorul rădăcină de ieșire. Dacă este omis, se folosește `out` din configurație. Ieșirea efectivă se află în `<out>/<mode>`, iar pentru `s3` suplimentar în `www` de dedesubt. Build-ul curăță directorul de ieșire al modului curent.
- `setCacheDir(dir)` specifică directorul rădăcină al cache-ului, valoarea implicită fiind `.cache/webc-site`.
- `setExt(ext)` setează extensia rutelor de pagină, valoarea implicită fiind un șir gol. În modul `app` nu se adaugă niciodată extensie.
- `setImportmap(enable = true)` controlează dacă se utilizează maparea de import din configurație, fiind activată implicit.
- `setExtensionless(enable)` controlează dacă se omite sufixul resurselor statice. Dacă este omis, se folosește valoarea din configurație. Pentru `s3` este omis implicit.
- `setTran(enable)` controlează dacă se apelează callback-ul de traducere înainte de build. Dacă este omis, se folosește `tran` din configurație.
- `setWriteHistory(enable = true)` controlează dacă se scrie istoricul paginilor. Când este dezactivat, se citește doar istoricul existent.

### Resurse statice

- `setCdnOut(dir)` setează directorul de ieșire pentru resurse.
- `setCdnPrefix(prefix)` setează prefixul adreselor de resurse, completând automat barra finală.
- `setSuffix(suffix)` specifică un sufix unitar. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` și `setBinSuffix` suprascriu individual tipurile de resurse corespunzătoare.
- `setEmit(emit)` permite personalizarea scrierii resurselor. `emit(buf, kind, ext, hash)` primește conținutul resursei, codul tipului, sufixul și hash-ul conținutului, returnând cheia resursei. Dacă este omis, resursele se scriu în directorul de resurse. În modul `s3` se apelează suplimentar `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` setează numărul de resurse scrise în paralel.

### Previzualizare și callback-uri

- `setPreview(enable)` pornește un serviciu local de previzualizare după build.
- `setHost(host)` și `setPort(port)` specifică adresa și portul de ascultare pentru previzualizare. Dacă sunt omise, se folosesc `preview.host` și `preview.port` din configurație.
- `setTranslate(translate)` înregistrează funcția de traducere. Când traducerea este activată, se apelează `translate(conf)` înainte de build.
- `setPublish(publish)` înregistrează funcția de publicare a componentelor. În modul `page` se apelează `publish(conf, cacheDir, version)`.

## Rezultatele build-ului

`await job.build()` returnează un rezumat al build-ului curent:

- `mode`: modul curent de build.
- `out_dir` și `cdn_out_dir`: căile absolute ale directorului rădăcină al site-ului, respectiv al directorului de resurse statice.
- `comp_li`: lista numelor de componente implicate în build.
- `lang_li`: lista limbilor pentru care s-a efectuat build.
- `route_li`: lista căilor de ieșire pentru pagini, fără prefixul de limbă.
- `lang_hash_li`: lista de hash-uri de resurse pentru fiecare limbă, sub forma `[i18n_hash, data_hash]`.
- `pfx_li`: prefixele pentru cele patru categorii de resurse: `[asset, data, i18n, font]`.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` este adresa rădăcină a site-ului, iar `name` și `author` sunt folosite pentru metainformațiile paginilor.
- `from`, `out`, `ui_dir` și `ext` furnizează valori implicite pentru build, care pot fi suprascrise de metodele sarcinii.
- `pug`, `view`, `i18n`, `entry`, `history` și `public` sunt locații relative față de directorul site-ului sau de rădăcina proiectului.
- `doc_comp` specifică componentele folosite pentru documentele Markdown, valorile implicite fiind `Code`, `H1`, `Md`, `O`.
- `css` este lista de foi de stil globale, ignorată în modul `app`.
- `math.font` este foaia de stil a fonturilor încărcate pe paginile cu formule, iar `md` controlează adresele de bază pentru linkurile documentului, cuprins și imagini, precum și comportamentul deschiderii linkurilor externe într-o fereastră nouă.
- `favicon` controlează fișierul sursă al pictogramei site-ului, culoarea de fundal, spațiul liber, numele și culoarea temei; modul `app` nu generează pictograme.
- `preview.host` și `preview.port` sunt valorile implicite pentru serviciul de previzualizare.
- `not_found.view` specifică vizualizarea paginii 404; dacă este omisă, se verifică existența fișierului `pug/404.pug`.

### Configurații țintă și publicare

Secțiunile `page`, `app` și `s3` suprascriu în parte configurațiile modurilor corespunzătoare; modulul JS indicat de `publish` exportă implicit obiectul `{ page, app, s3 }`, care este combinat cu configurația țintă corespunzătoare.

- `prefix` setează prefixul adresei resurselor statice; `page` folosește implicit `/a/`, iar `s3` trebuie setat la o adresă dintr-o sursă diferită de cea a site-ului.
- `cdn_out` setează directorul de ieșire pentru resursele statice, `suffix` setează sufixul resurselor, iar `ext` setează extensia rutelor paginilor.
- `extensionless` controlează dacă sufixul resurselor este omis.
- `importmap` setează maparea dependențelor externe. Atât numele, cât și adresele trebuie să se termine cu `/` sau niciunul dintre ele nu trebuie să se termine cu `/`. Modul `app` trebuie să împacheteze în avans toate dependențele și nu poate păstra maparea importurilor.
- `s3.upload` primește cheia resursei, conținutul și tipul MIME, utilizate pentru încărcarea resurselor statice. Dacă este omis, se scrie doar în directorul local.

### Navigare și rutare

`nav` definește elementele de navigare; fiecare element conține `key`, `href` și, opțional, `match`. `key` corespunde cheii de traducere, `href` este calea de ieșire a paginii țintă, iar `match` este folosit pentru a determina dacă elementul curent este evidențiat.

`route` definește sursa și ieșirea paginilor; câmpurile fiecărui element sunt următoarele:

- `src`: șablonul fișierului sursă, care acceptă `{lang}`, `{name}` și `{path}`. Dacă este omis, se consideră o pagină cu doar ieșire.
- `out`: șablonul căii de ieșire; pot fi folosiți aceiași marcatori ca în `src`.
- `view`: numele vizualizării de randare, implicit `doc`.
- `ignore`: listă de nume de fișiere sau căi relative de ignorat.
- `rss`: dacă este setat la `true`, se adaugă fluxul RSS implicit; se poate specifica și numele canalului.
- `back`: ținta de întoarcere, care include `out`, cheia de traducere `label` și `mode` (`all` sau `mob`).
- `href_base`, `dir_base`, `img_base`: suprascriu adresele de bază pentru linkurile documentului, cuprins și imagini.
- `ext_blank`: suprascrie dacă linkurile externe se deschid într-o fereastră nouă.

Paginile Markdown din Frontmatter cu `publish: false` sunt omise. Paginile sunt sortate stabil după calea de ieșire; pentru aceeași ieșire se păstrează doar prima sursă corespunzătoare.

## Fișiere publice

Directorul `public/` din rădăcina proiectului corespunde căii rădăcină a site-ului. În timpul dezvoltării, fișierele sunt furnizate direct de Rsbuild; la construirea modurilor `page` și `s3`, acestea sunt copiate în directorul rădăcină al site-ului. Modul `app` offline nu include aceste fișiere.

- Pictograma site-ului se citește implicit din `site/logo.svg`; se poate specifica o cale relativă la fișierul de configurare al site-ului folosind `favicon.src`. La construire, fișierul sursă este copiat nemodificat ca `public/favicon.svg` și se generează `favicon.ico`, fișiere PNG și manifestul aplicației. Browserul citește pictograma tab-ului de la `/favicon.ico`.
- Serverul de dezvoltare monitorizează fișierul sursă al pictogramei. După salvare, pictograma este regenerată automat, iar pagina este notificată să se reîncarce. Dacă SVG-ul nu poate fi analizat temporar, se păstrează versiunea anterioară a pictogramei, iar actualizarea reia după remediere.
- Manifestul aplicației oferă pictograme transparente și pictograme decupabile de 192 și 512 pixeli. Pictogramele decupabile și pictogramele de atingere Apple folosesc `favicon.bg` ca fundal. `favicon.pad` reprezintă spațiul liber pe o singură parte pe o pânză de 64 de unități, valoarea implicită fiind 12. Pictogramele decupabile trebuie să lase cel puțin 14, pentru a asigura că cele patru colțuri ale modelului pătrat se află în [zona de siguranță circulară](https://www.w3.org/TR/appmanifest/#icon-masks).
- Se trimite fișierul sursă al pictogramei, configurația site-ului și fișierele publice menținute manual. Pictogramele și manifestul aplicației generate automat în `public/` nu trebuie trimise; numele fișierelor sunt specificate în `.gitignore` din rădăcina proiectului.
- La prima pornire se va crea fișierul `robots.txt` dacă nu există; ulterior, modificările manuale sunt păstrate. În cazul în care numele de domeniu se schimbă, actualizați și adresa sitemap-ului din acesta.
- Fișierul de verificare a domeniului poate fi plasat în `public/`. Sitemap-ul și RSS-ul sunt generate pe baza rutelor și nu necesită întreținere manuală.

## Exporturi auxiliare

La importarea pe bază de cale, sunt expuse și următoarele interfețe auxiliare de construire:

- `confLoad(options)` din `@webc.site/site/conf.js`: parametrii includ `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` și returnează configurația site-ului normalizată.
- `@webc.site/site/dev.js` exportă implicit funcția de pornire a serverului de dezvoltare; parametrii includ `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` și `host`.
- `routeScan(conf)` din `@webc.site/site/route.js`: returnează `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` din `@webc.site/site/public.js` copiază fișierele publice și construiește Service Worker; `faviconWatch(conf, cache_dir, reload)` monitorizează fișierul sursă al pictogramei.
- `historyRead(csv_path)` din `@webc.site/site/history.js` citește istoricul paginilor; `historySync(csv_path, item_li, cwd, now_iso?)` combină și scrie istoricul.
- [Instrumentul de linie de comandă](https://www.npmjs.com/package/@webc.site/cli) a fost configurat pentru callback-uri de traducere și publicare a componentelor.
