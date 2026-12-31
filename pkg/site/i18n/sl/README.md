# Vmesnik za izdelavo spletnega mesta

Dokumentacije Markdown in predstavitve komponent zgradite v večjezično statično spletno mesto ali aplikacijo brez povezave. Spletno mesto ponuja vnaprej izrisane strani, interaktivne komponente, ki se naložijo po potrebi, dokumentacijski indeks, ki ga lahko berejo modeli, ter stisnjeno datoteko spletnega zemljevida.

Iz `@webc.site/site` uvozite `init` in mu predajte korenski imenik projekta. Vsak klic `init(cwd)` ustvari neodvisno nalogo. Po potrebnem klicu `setXxx` izvedite `await job.build()`. Privzeto se bere `site/site.nt`, način izdelave pa je `page`. Vse metode za nastavitve vračajo trenutno nalogo, zato jih je mogoče verigati.

## Uporaba

Predstavitev je vzeta iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Izdelajte izhod statičnih strani brez prevajanja in zapisovanja zgodovine
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metode naloge

### Vhodni podatki in načini izdelave

- `init(cwd = process.cwd())` ustvari neodvisno nalogo za izdelavo.
- `setConf(path)` določi datoteko konfiguracije spletnega mesta; če je pot izpuščena, se bere `site/site.nt`.
- `setSiteDir(dir)` določi imenik spletnega mesta, privzeto `site`.
- `setUiDir(dir)` določa imenik komponent; privzeto je `ui`.
- `setFromLang(lang)` določi izvorni jezik; če je jezik izpuščen, se uporabi `from` ali `zh` iz konfiguracije.
- `setMode(mode)` izbere `page`, `app` ali `s3`, privzeto `page`.
- `setOut(dir)` nastavi korenski izhodni imenik za `page` in `app`. Med gradnjo se vsebino piše v začasni imenik v isti stopnji; nadomestitev `<out>/<mode>` se izvede šele, ko so končane vse strani, viri in paketi komponent. Samostojni izhodni imeniki virov se preklopijo skupaj; ob neuspehu preklopa se stanje povrne. V načinu S3 se izhodni imenik ne ustvari niti ne počisti.
- `setCacheDir(dir)` določi korenski imenik predpomnilnika, privzeto `.cache/webc-site`.
- `setImportmap(enable = true)` nadzoruje uporabo preslikav uvozov iz konfiguracije; privzeto je omogočena.
- `setExtensionless(enable)` nadzoruje izpuščanje končnic statičnih virov; če je vrednost izpuščena, se uporabi nastavitev iz konfiguracije, pri načinu `s3` pa so končnice privzeto izpuščene.
- `setTran(enable)` Nadzoruje, ali se pred sestavljanjem pokliče povratni klic za prevajanje. Način S3 privzeto preskoči prevajanje, drugi načini pa berejo `tran` iz konfiguracije.
- `setWriteHistory(enable = true)` Nadzoruje, ali se zapiše zgodovina strani. Način S3 zgodino vedno obravnava samo za branje.

### Statični viri

- `setCdnOut(dir)` Nastavi izhodni imenik virov za lokalno sestavljanje.
- `setCdnPrefix(prefix)` nastavi predpono naslovov virov in doda končni poševnik, če ga manjka.
- `setSuffix(suffix)` določi enotno končnico; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` in `setBinSuffix` posamezno prekrijejo končnice za ustrezne vrste virov.
- `setEmit(emit)` Prilagodi zapisovanje statičnih virov. Povratni klic sprejme `(buf, kind, ext, hash)` in vrne ključ vira. Ključi Markdowna morajo ohraniti končnico `.md`.
- `setS3Hooks(false)` omogoči zunanjemu izdajatelju prevzem dveh skupin objektov in preskoči povratne klice za izdajanje iz konfiguracije.
- `setConcurrency(n = 16)` omeji število hkratnih izvedb povratnih klicev za zapisovanje prilagojenih virov. Vgrajeni zapisi v pomnilnik in na disk se izvedejo neposredno.

### Predogled in povratni klici

- `setPreview(enable)` po izdelavi zažene lokalni strežnik za predogled.
- `setHost(host)` in `setPort(port)` določita naslov in vrata za poslušanje predogleda; če sta izpuščena, se uporabita `preview.host` in `preview.port` iz konfiguracije.
- `setTranslate(translate)` registrira prevajalsko funkcijo. Ob vklopu prevajanja se pred izdelavo pokliče `translate(conf)`.
- `setPublish(publish)` registrira funkcijo za objavo komponent. Poklic se izvede le, če je v `page` omogočen pogled komponent in obstajajo uradne komponente: `publish(conf, comp_li, version, dict_map)`. Vpišite `conf.out_dir` za tekočo nalogo. `dict_map` zagotavlja razčlenjene slovarje po imenikih komponent.

## Zunanja objava

Iz `@webc.site/site` uvozite `release`. Z `const [url, compile] = release(cwd)` preberite naslov mesta, nato po ujemanju domene virov pokličite `await compile(cdn_prefix, progress)`. Izbirni `progress` sprejme naziv faze in količino.

Oba koraka skupaj uporabljata isti prebrani `site.nt`. Gradnik vrne `[assets, pages, lang_li]`, za nalaganje pa je odgovoren klicatelj; povratni klic za objavo mesta se preskoči.

## Rezultati izdelave

Poti, predstavitve in slovarji uporabljajo isti obseg objave. Predstavitveno mesto pregleda uradne komponente in vhodne točke mesta, poslovno mesto pa komponente zbere samo vzdolž referenc mesta. Neposredne ali posredne reference na osnutke povzročijo sporočilo o verigi odvisnosti. Strežniško upodabljanje in distribucija komponent ponovno uporabljata isto zbirko slovarjev. Proizvodna gradnja vhodni izvorni kod neposredno posreduje paketiralcu, skripte in sloge pa bere iz grafa odvisnosti vhodne točke. Samo razvojni strežnik in `webc gen` pišeta v `site/.gen`.

`page` in `s3` skupaj uporabljata postopek ustvarjanja ikon, statičnih datotek in skriptov za strežniške niti. Statične datoteke se skupaj s slogi iz konfiguracije pregledajo; mehke povezave do virov v osnutku ustavijo gradnjo. Diskovna gradnja običajne statične datoteke neposredno kopira, ustvarjene ikone pa se pišejo samo v izhodni imenik. Paket komponent `page` neposredno uporabi seznam prenosov in datoteke v pomnilniku. Običajna poslovna mesta ne ustvarjajo imenika komponent ali predstavitvenih vhodnih točk. `app` podatke o straneh serializira po jezikih, po koncu paketiranja pa te podatke kot parametre zapiše v skript za delo brez povezave, da paketiralec ne bi moral analizirati podatkov vseh strani mesta.

`await job.build()` vrne povzetek te izdelave:

- `mode`: trenutni način izdelave.
- `page` in `app` vrneta `out_dir` in `cdn_out_dir`.
- Način S3 vrne `s3: [assets, pages]`. Prva ustreza neodvisni domeni virov, druga glavni domeni mesta; shranjujeta se po ključih objektov kot `[Buffer, MIME tip, celoten povzetek?]`. Vgrajeni pisalec virov zagotavlja celoten povzetek, ki ga lahko objavljalnik ponovno uporabi; povzetke strani in rezultatov lastnih pisalcev izračuna objavljalnik. Ključ začetne strani je `index.html`, ključi jezikovnih začetnih strani in dokumentacije pa so v obliki `zh`, `zh/doc/dev`, tip pa je `text/html; charset=utf-8`.
- `comp_li`: seznam imen komponent, vključenih v izdelavo.
- `lang_li`: Seznam jezikov te strani, razporejen po vrstnem redu v meniju jezikov.
- `route_li`: seznam poti izhodnih strani brez jezikovnih predpon.
- `lang_hash_li`: seznam hashev virov `[i18n_hash, data_hash]` za vsak jezik.
- `cdn_prefix` je skupna predpona naslova virov za skripte, podatke, slovarje in pisave.
- `font_math_key`: naslov matematične pisave, ki se uporablja na straneh z formulami; če formul ni, je vrednost prazen niz.
- `emit_cnt` in `dedup_cnt`: število zapisanih oziroma po odstranjevanju podvojkov preostalih virov.
- `page_count`: število standardnih strani, ne vključuje jezikovnih kopij in strani s preusmeritvami.
- `any_math`: ali obstajajo strani, ki zahtevajo nalaganje matematične pisave.
- `favicon_generated`: ali je bila ikona spletnega mesta tokrat znova ustvarjena.
- Ob vklopljenem predogledu se dodatno vrneta `url` in `server`; strežnik zaustavite s `server.stop()`.

## Konfiguracija spletnega mesta

Privzeta konfiguracija izvira iz `site/site.nt`. Osnovna polja:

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

- `url` je osnovni naslov spletnega mesta, `name` in `author` pa se uporabljata za metapodatke strani.
- `from` določa izvorni jezik. Graditelj v imeniku tega jezika poišče strani, prebere stanje objavljanja in zabeleži čas zadnje spremembe izvornega besedila.
- `lang.default` določa jezik, ki se uporabi, če obiskovalec nima ustreznega jezika. Privzeta vrednost je `en`, jezik pa mora biti na seznamu jezikov spletnega mesta. Ob obisku strani brez jezikovne predpone se najprej preveri shranjen izbor, nato jezik brskalnika, nazadnje pa se uporabi `lang.default`.
- `lang.order` v vrstnem redu seznama določa jezike, ki so na vrhu. V zgoraj navedenem primeru sta na vrhu angleščina in poenostavljena kitajščina, isti jezik pa lahko navedemo samo enkrat, jeziki, ki niso omogočeni, pa se preskočijo.
- Preostali jeziki so razporejeni v vgrajenem zaporedju, lastni jeziki pa se po kodi uvrstijo na konec. Če `lang.order` izpustimo, vsi jeziki ohranijo vgrajeno zaporedje. Gradilno orodje neposredno ustvari razvrščeno `LANG_LI`, razvrščanje pa ne spremeni `lang.default`.
- `out` določa korenski izhodni imenik.
- `li` po vrstnem zaporedju nastavi zunanje povezave v zgornji vrstici. Imena ključev se začnejo z malo začetnico in lahko vsebujejo male črke, števke, pomišljaje in podčrtaje; ustrezajo imenom razredov ikon v [LinkMenu](https://webc.site/zh/ui/LinkMenu). Vrednost je celoten naslov HTTP ali HTTPS. Če je prazno, se vstopna točka skrije; če je le ena postavka, se povezava odpre neposredno.
- Predloge, slovarji, vhodne točke in zgodovina se nahajajo v imeniku spletnega mesta v `pug/`, `i18n/`, `entry/` oziroma `history.csv`.
- `doc_comp` določa komponente, ki se uporabljajo za dokumente Markdown; privzeto so `Code`, `H1`, `Md` in `O`.
- `css` je seznam globalnih preglednic slogov; način `app` ga ignorira.
- `math.font` je preglednica slogov pisav, ki se naloži na straneh s formulami, `md` pa nadzoruje osnovne naslove povezav v dokumentaciji, imenika in slik ter odpiranje zunanjih povezav v novem oknu.
- `favicon` nadzoruje izvorno datoteko ikone mesta, ozadnjo barvo, razmik, ime in tematsko barvo; način `app` ne ustvari ikone.
- `preview.host` in `preview.port` sta privzeti vrednosti za predogledno storitev.
- Privzeto se stran 404 izriše z vgrajenima datotekama `pug/404.pug` in `view/http404.js`, ju lahko lokalno prepišemo v `site/pug/404.pug` ali `site/view/http404.js`, izklop pa omogoča nastavitev `not_found: false` v `site.nt`.

### Ciljna konfiguracija in objava

Kosovi `page`, `app` in `s3` pokrivajo konfiguracije za ustrezne načine. Datoteka `publish.js` v imeniku strani privzeto izvozi objekt `{ page, app, s3 }`, ki se združi z ustrezno ciljno konfiguracijo.

- `prefix` določa predpono naslova statičnih virov; `page` privzeto uporablja `/a/`, `s3` pa mora biti nastavljen na naslov iz drugega izvora kot mesto.
- `cdn_out` nastavi lokalni imenik virov, ki se uporablja samo za lokalni izhod. `suffix` nastavi končnico virov. Markdown vedno ohrani `.md`.
- `extensionless` določa, ali se dodatek imena vira izpusti.
- `importmap` določa preslikavo zunanjih odvisnosti. Imena in naslovi se morajo končevati z `/` ali pa se nobeden od njih ne sme končevati z `/`. Način `app` mora vse odvisnosti vnaprej spakirati in ne sme ohraniti preslikave uvoza.
- V `publish.js` nastavite `s3.publish(assets, pages)`. Graditelj v pomnilniku zbere celoten seznam in počaka, da se povratni klici za izdajanje končajo. V obeh skupinah objektov so ključi poti, vrednosti pa `[Buffer, MIME-tip]`. Če povratni klici niso nastavljeni, se samo ustvari.
- S3 po jezikih ustvari in stisne HTML. Večjezične povezave se zapišejo v zemljevid spletnega mesta.
- Grafika prvega zaslona se ureja v [wait.svg](../../src/svg/wait.svg). Ob gradnji se vgradi le ena kopija SVG, `.W:before` in `.W:after` pa si delita isti naslov `data:`, zato dodatna zahteva po sliki ni potrebna. Dva kroga se vrtita z različnima hitrostma, kar notranjemu robu daje občutek tekočnosti. Sprememba grafike spremeni ves HTML, ki jo uporablja.
- Fiksna vstopna točka `/B.js` najprej registrira preslikavo uvozov, nato pa hkrati naloži sloge in modulske skripte. Ko se vsi zahtevki zaključijo, se z elementa `body` odstrani razred `W`. Če je sistem nastavljen na zmanjšanje gibanja, grafika miruje; če so skripte onemogočene, se neposredno prikaže statično besedilo.
- Ob objavi nastavite `Content-Type` glede na vrsto objekta. Najprej naložite vire z hashi. Ob prvi povezavi najprej zapišite `B.js`, nato običajno stran in domačo stran. Pri poznejših objavah po domači strani preklopite `B.js`. Za `/B.js` nastavite `Cache-Control: no-store` ter prepričajte CDN in delovne niti strežnika, naj predpomnjenje izpustita.
- `webc site s3 --preview` neposredno iz pomnilnika streže strani in statične vire ter preskoči povratne klice za izdajanje. Razen korenske poti naslovi, ki se končajo s poševnico, s kodo 301 preusmerijo na naslov brez končne poševnice, pri čemer se ohranijo poizvedbeni parametri.

### Krmarjenje in poti

Notranja preusmeritva na strani določi potrebno stransko vrstico glede na pot; glavna vsebina in stranska vrstica se brata vzporedno. Stranska vrstica in iskanje pri isti naslovni povezavi skupaj uporabljata tekoče zahtevke; zahtevek se prekine šele, ko zadnji bralnik zapusti. Brez povezave delujoča aplikacija neposredno bere vdelane podatke.

`nav` in `route` sta oba ključevana z izhodno potjo `out`; vnosi v `nav` se v zgornji vrstici prikažejo v vrstnem redu, v katerem so navedeni, poudarjanje ujemanja pa temelji na statičnem prefiksu `out` (npr. `doc/{path}` ustreza `doc` in `doc/*`). Vnos v `nav` s placeholderji mora izrecno določiti `href` (npr. `href: doc`).

Podprta polja za vsak vnos so naslednja:

- `i18n`: Uporablja se izključno v `nav`; ustreza ključu za prevod, privzeto vrednost je `out`.
- `href`: Uporablja se izključno v `nav`; ciljna izhodna pot navigacijske povezave, privzeto vrednost je `out`.
- `src`: Predloga virega datoteke; podpira `{lang}`, `{name}` in `{path}`. Če je izpuščena, se šteje za virtualno stran s samo izhodom.
- `view`: ime pogleda za izris, privzeto `doc`.
- `ignore`: seznam imen datotek ali relativnih poti, ki se jih izpusti.
- `rss`: če je nastavljena na `true`, se doda privzeti RSS; mogoče je navesti tudi ime kanala.
- `back`: Cilj za povrnitev; vsebuje `out`, ključ za prevod `i18n` in `mode` (`all` ali `mob`).
- `href_base`, `dir_base` in `img_base`: prekrijejo osnovne naslove povezav v dokumentaciji, imenika in slik.
- `ext_blank`: prekrije nastavitev, ali se zunanje povezave odprejo v novem oknu.

Dokumentacijsko usmerjanje enotno uporablja `doc/{path}` in `href: doc`:

- `README.md` se združi z usmeritvijo mape (korenjski `README.md` da izhod `doc`, datoteka v podmapi `<dir>/README.md` da izhod `doc/<dir>`).
- Če spletna stran definira usmeritev `doc/*`, ki vsebuje `{lang}`, je v `<doc_root>/index.nt>` obvezna deklaracija nepraznega vrstnega reda stranske plošče (podpira raven seznam ali gnezdeno mapiranje; vnosi lahko izpustijo razširitev `.md`). Če je manjkajoča ali prazna, se gradnja takoj prekine.
- Če `index.nt` ne navaja `README`, je prva stran dokumentacije `doc` še vedno fiksno na vrhu; strani, ki niso navedene, se po abecedi poti priložijo na koncu.
- Če `name.md` v podmapi po odstranitvi frontmatterja vsebuje le en naslov prve stopnje (`# 标题`), deluje kot skupinska oznaka za to mapo in ne ustvari ločene strani; če prevod manjka, se uporabi naslov v izvornem jeziku. `name.md` z vsebino se še vedno obravnava kot običajna stran.

Strani so stabilno razvrščene po izhodni poti; za enako izhodno pot se ohrani le prvi ustrezen vir.

- Med objavo nastavitev `publish: false` v glavi izvornega dokumenta izključi ustrezno pot, komponento, slovar in večjezični kazalec. Če javno objavljena komponenta ali njena predstavitev neposredno ali posredno sklicuje osnutek, gradnja izpiše verigo odvisnosti in se ustavi.
- Če je prevod že objavljene strani izpuščen, prazen ali samostojno označen kot osnutek, gradnja povzame napake in ohrani prvotni objavljeni imenik. Tudi manjkajoče besede v slovarju preprečijo objavo.
- Razvojni način (`webc dev`): strani in komponente, označene z `publish: false`, še vedno prikažejo povzetek, vsebino in demonstracijo ter na karticah in naslovih nosijo oznako »ni objavljen«, vendar se ne vključijo v `llms.txt`, `sitemap.xml` in RSS. Manjkajoči prevodi ne vplivajo na brskanje po obstoječih jezikih; ob dostopu do neprevedenih jezikovnih poti dokumentov ali bloga se vrne 404.

## Večjezični indeks

V `site.nt` nastavite `url` na polno naslov uradne strani, na primer `https://webc.site`. Oba načina, `page` in `s3`, na glavni strani objavita jezikovni kazalnik in zemljevid strani. Razvojni strežnik uporablja poti načina `page`. Brez povezave se izpišeta le `index.html` in `app.js`.

- `/llms.txt` navaja vhodne točke indeksa po jezikih, pri čemer je privzeti jezik dostopa naveden na prvem mestu.
- `/zh/llms.txt` vsebino razvrsti po dokumentaciji, blogu in komponentah ter navaja naslove, kratke opise in naslove Markdown. V drugih jezikih se `zh` zamenja s kodo ustreznega jezika.
- `/sitemap.xml` je skupni indeks, ki se pošlje iskalnikom. Za vsak jezik se začne z datoteko, kot je `/zh/sitemap.xml.gz`; ko število URL-ov preseže 50.000 ali razpakirana datoteka preseže 50 MiB, se ustvarijo dodatni deli, kot je `sitemap-2.xml.gz`. Med uvedbo se datoteke gzip ponudijo v nespremenjeni obliki, da se prepreči ponovno stiskanje.
- Vsak zapis zemljevida spletnega mesta zajema samo kanonični naslov spletne strani, navede razpoložljive prevedbe in `x-default`, ki kaže na `lang.default`. Če ima izvirna vsebina zgodovino sprememb, se zapiše `lastmod`. Prevedbe nimajo neodvisnega zapisa sprememb, zato se to polje izpusti.

### Glavno besedilo Markdown

Glavno besedilo se izvozi le za strani z izvorno datoteko. Med gradnjo se odstranijo metapodatki glave; datoteke skladišča in slike znova uporabljajo osnovni naslov `md`.

- `page` neposredno zagotavlja datoteke, kot sta `/zh/index.md` in `/zh/doc/dev.md`. Med glavnim besedilom je mogoče ustvarjati medsebojne povezave prek teh poti.
- V načinu S3 je glavna vsebina shranjena v zbirki virov, ključ pa je `<hash>.md`, tip pa `text/markdown; charset=utf-8`. Graditelj najprej določi naslov glavne vsebine, nato pa ustvari strani in indeks, ki se sklicujejo nanj.
- V načinu `s3` medsebojne povezave med dokumenti v glavnem besedilu kažejo na spletne strani v ustreznem jeziku, s čimer se izogne odvisnosti med imenoma datotek dveh dokumentov. Spletna stran zagotavlja naslov Markdowna trenutne različice.

Začetni pogled in nadaljnja navigacija si po številki pogleda delita naloge za nalaganje modulov. Ob preklapljanju med članki se ponovno uporabi že naložena koda pogledov, vsebino strani in stanje namestitve pa še vedno upravlja trenutna stran. Po neuspešnem nalaganju naslednja navigacija znova zahteva modul.

Spletne strani z `rel="describedby"` kažejo na jezikovni indeks, z `rel="alternate" type="text/markdown"` pa na glavno besedilo. Ob preklopu strani ali jezika se kanonični naslov, medjezikovne povezave, povzetek za deljenje in strukturirani podatki sinhronizirano posodobijo. Stran 404 je označena kot `noindex`.

Za obliko glejte predlog [llms.txt](https://llmstxt.org/), [protokol spletnih zemljevidov](https://www.sitemaps.org/protocol.html) in [Googlove smernice za večjezične spletne strani](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Javne datoteke

Imenik `public/` v korenu projekta ustreza korenski poti spletnega mesta. Med razvojem datoteke zagotavlja Rsbuild, `page` jih kopira v izhodni imenik, način S3 pa jih prebere v zbirko objektov glavne spletne strani. Aplikacije brez povezave teh datotek ne vključujejo.

- Ikona spletnega mesta se prebere iz `logo.svg` v imeniku spletnega mesta. Lokalno sestavljanje izvorno datoteko kopira kot `public/favicon.svg`. Način S3 v pomnilniku ustvari objekt z enakim imenom. Oba načina ustvarita `favicon.ico`, PNG in seznam aplikacije. Brskalnik ikono zavihka prebere s `/favicon.ico`.
- Razvojni strežnik med skeniranjem poti bere samo izvorno besedilo; prevod v ustreznem jeziku bere šele ob dostopu do strani, imenika ali kazala. Prevodi in rezultati manjkajočih prevodov se do naslednjega skeniranja shranijo v predpomnilnik. Pred objavo se prevodi vseh strani še vedno preverijo.
- Razvojni strežnik združi shranitve iz imenikov spletnega mesta, komponent in razširitev, izvedene v kratkem obdobju, v eno samo preiskovanje. Preiskovanje se izvaja zaporedno, po uspehu pa se preklopi pot. Če je konfiguracija nepravilna, se ohrani trenutna stran; po popravku je dovolj znova shraniti, da se poskus ponovi.
- Razvojni strežnik spremlja izvorno datoteko ikone. Po shranitvi se ikona samodejno ponovno ustvari in stran se osveži. Če SVG začasno ni mogoče razčleniti, se ohrani prejšnja različica ikone, po odpravi težave pa se posodobitev nadaljuje.
- Seznam aplikacij zagotavlja prosojne in obrezljive ikone velikosti 192 oziroma 512 slikovnih pik. Za obrezljivo ikono in ikono Appleovega zaslona na dotik se kot ozadje uporablja `favicon.bg`. `favicon.pad` označuje enostranski razmik na platnu velikosti 64 enot, privzeto 12. Obrezljiva ikona mora imeti najmanj 14 enot razmika, da vsi štirje vogali kvadratnega vzorca ostanejo v [krožnem varnem območju](https://www.w3.org/TR/appmanifest/#icon-masks).
- Oddajte izvorno datoteko ikone, konfiguracijo mesta in ročno urejene javne datoteke. Samodejno ustvarjenih ikon in seznamov aplikacij v `public/` ni treba oddajati; njihova imena so navedena v datoteki `.gitignore` v korenu projekta.
- Ob prvem zagonu se ustvari manjkajoča datoteka `robots.txt`, po tem pa se ročne spremembe ohranijo. Ob spremembi domene morate sinhronizirano posodobiti tudi naslov spletne karte v njej.
- Datoteko za preverjanje domene lahko postavite v `public/`. Spletna karta in RSS se ustvarita na podlagi poti in ju ni treba ročno urejati.

## Pomožni izvozi

Ob uvozu po poti so na voljo tudi naslednji pomožni vmesniki za gradnjo:

- `confLoad(options)` v `@webc.site/site/conf.js`: parametri vključujejo `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` in `importmap`; funkcija vrne normalizirano konfiguracijo spletnega mesta.
- `@webc.site/site/dev.js` privzeto izvaža funkcijo za zagon razvijalskega strežnika, ki sprejema parametre `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` in `host`.
- V `@webc.site/site/route.js` funkcija `routeScan(conf)` vrne `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Strani z izvorno datoteko glavno besedilo berejo prek `page.source.text(lang)`. Mesta, kjer se je prej klicalo `text.get(lang)`, zdaj kličejo to funkcijo; pri ugotavljanju prisotnosti prevoda se primerja z `undefined`.
- [Orodje za ukazno vrstico](https://www.npmjs.com/package/@webc.site/cli) je že konfigurirano s povratnimi klici za prevode in objavo komponent.
