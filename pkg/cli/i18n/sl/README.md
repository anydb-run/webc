# @webc.site/cli

Orodje za ukazno vrstico `webc`, za generiranje skeleta komponent, razhroščevanje s toplim osveževanjem, dvakoračno gradnjo samostojnih Web komponent, sinhronizacijo komponent prek simbojskih povezav na podlagi Git in relativnih poti, kompilacijo večjezičnih prevodov ter gradnjo statičnih predstavitev spletnih mest.

Vsaka podukaz je hkrati izvožena kot modul po poti in se lahko programsko pokliče v Node ali Bun skripti.

## Namestitev

Namestitev globalnega orodja za ukazno vrstico (predhodno namestitev [Bun](https://bun.sh/) je obvezna):

```sh
bun i -g @webc.site/cli
```

## Uporaba

Ustvarjanje in predogled posamezne komponente ali celotne prikazne strani:

```sh
# Generira komponento, sloge, termine in predloge za demontro v mapi ui/Alert
webc new Alert

# Zagon razvojnega strežnika celotne prikazne strani
webc dev

# Zaženi strežnik za odpravljanje napak ene komponente
webc dev Copy
```

Dvakoračno gradnjo samostojnih komponent ali sinhronizacijo komponent s simbojsko povezavo iz skladišča `webc` v nadrejenem direktoriju.

```sh
# Prva stopnja: Kompilacija ui/ v berljive, s relativnimi potmi, brez odvisnosti npm in prenosljive komponente (dist/dl)
webc dl

# Druga stopnja: Generiranje stisnjenih in za spletni URL uvoz pripravljenih izdelkov za objavo na CDN/npm iz dist/dl (dist/pub)
webc pub

# Kloniraj ali posodobi ../webc v nadrejenem direktoriju, preglej sklicevanja projekta in ustvari simbojske povezave za komponente ter njihove transitive odvisnosti v ext/webc
webc add

# Eksplicitno ustvari simbojsko povezavo za določeno komponento ali preskoči git pull in ponovno uporabi lokalno skladišče
webc add Copy --no-pull
```

Prevodi in zgradi razstavno stran ali jezikovni paket:

```sh
# Preverjanje sintakse .nt in izvajanje inkrementalnega prevoda prek @i18n.site/sdk
webc tran

# Prevedi izključno jezikovne pakete v dist/i18n
webc i18n

# Zgradi samostojno razstavno stran (sočasno izvozi spletni paket komponent /c/ in jezikovne pakete za demontro z lenim nalaganjem po komponentah), omogoča zagon lokalnega predogleda
webc site --preview
```

## Parametri ukazne vrstice

### `new <name>`

Prva črka določi vrsto ogrodja. Obstoječi imeniki se ne prepišejo.

- `webc new motionCurve` uporablja imenovanje v obliki malega camelCase in generira čisti skriptni vnos `_.js` ter odloženo objavo `i18n/<from>/README.md`.
- `webc new Alert` uporablja imenovanje v obliki velikega camelCase in generira vnos komponente, slog, dokumentacijo, glosarni vnos komponente in samostojno demonstracijo.

- `<name>`: Obvezni prostorski parameter, ime komponente
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--cat`: Ime kategorije, ki se zapiše v `site/compGroup.js` (imena v obliki camelCase se privzeto uvrstijo v `cat_js`)

### `check`

V enem postopku se izvedejo preverjanje enot slogov, varuh statičnih pravil skladišča, preverjanje simbolske povezave `ext/webc` (če obstaja, se preveri glede na starševsko mapo `../webc/ui`) in `knip`. Ob napaki se konča s statusnim kodom, različnim od nič.

### `dev [comp]`

Zažene izolirano razhroščevanje ene komponente ali razvojni strežnik razstavne strani.

- `[comp]`: Neobvezno ime komponente, če je izpuščeno, se zažene prikazna storitev celotne strani
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--site-dir`: Mapa izvorne kode prikazne strani, privzeto `site`
- `--conf, -c`: pot do konfiguračne datoteke spletne strani, privzeto išče v `<site-dir>/site.nt`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--port`: vrata za spletno odpravljanje napak, privzeto `3000`
- `--host`: Naslov poslušajočega gostitelja, privzeto `127.0.0.1`

### `dl`

Gradnja prve stopnje: Kompilacija mape komponente v berljivo, samostojno ESM mapo brez odvisnosti npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, skupno delovanje `_/` in `manifest.json`).

- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--out`: Izhodna mapa, privzeto `dist/dl`
- `--tran`: Pred gradnjo izvajanje inkrementalnega prevoda `tran`, privzeto `false`

### `pub`

Gradnja druge stopnje: Branje samo iz izhodne mape `dl`, generiranje dvojnega publikacijskega paketa s stisnjeno `<Comp>.js` v korenu (vgrajen CSS, odpranje podvojenih `svg/<hash>.js`, samostojna mapa komponente `i18n/<Comp>/<lang>.js`) in podmapo `dl/`.

- `--dl`: Izhodna mapa gradnje prve stopnje, privzeto `dist/dl`
- `--out`: Izhodna mapa publikacijskega paketa, privzeto `dist/pub`
- `--name`: Ime paketa v generiranem `package.json`, privzeto `@webc.site/ui`
- `--ver`: Določitev verzije paketa, če je izpuščeno, se prebere iz `package.json` v tekoči delovni mapi ali se uporabi `0.1.0`

### `add [comp..]`

V nadrejenem direktoriju gostiteljskega projekta samodejno klonira ali izvede fast-forward povlačenje skladišča `webc` (privzeto `../webc`), pregleda izvorne kode projekta ter vgrajene poglede, omogočene v `site.nt`, nato ustvari simbojske povezave z relativnimi potmi v `ext/webc` za potrebne komponente in njihove transitive odvisnosti. Če delovno okolje vsebuje nepredane spremembe ali je brez povezave, ohrani lokalno kopijo in nadaljuje sinhronizacijo simbojskih povezav.

- `[comp..]`: izbirni parameter položaja; ko je izpuščen, se sklicevanja projekta samodejno pregledajo, ko je naveden, se simbojske povezave ustvarijo za določeno komponento in njene transitive odvisnosti
- `--ext, --out`: ciljni zunanji direktorij za komponente, privzeto `ext/webc`
- `--from`: neposredno določi lokalni `ui` direktorij, preskoči `git clone` in `git pull`
- `--repo`: Git naslov skladišča `webc` za kloniranje, privzeto `https://atomgit.com/anydb/webc.git`
- `--site-dir`: direktorij konfiguracije spletnega mesta in vstopne točke za pregledovanje omogočenih vgrajenih pogledov, privzeto `site`
- `--pull` / `--no-pull`: ali izvesti `git pull`, kadar skladišče `webc` že obstaja v nadrejenem direktoriju, privzeto `true`
- `--list`: izpiše simbojsko povezane komponente in njihov status
- `--check`: preveri, ali obstajajo viseče, napačne ali konfliktne simbojske povezave; ob nepravilnosti konča z neničelnim izstopnim statusom
- `--prune`: očisti simbojske povezave, ki jih izvorne kode projekta ali transitive odvisnosti ne sklicujejo več

Komponente z večjezično podporo prek relativnega uvoza odvisujejo od `$i18n/_.js`. `webc dl` kompilira vhodno točko komponente, pomožne JS module, sklicovane iz vhodne točke, ter makro `$i18n` v `default.js`. `webc add` samodejno poveže ta modul in njegove transitive odvisnosti; za samostojno povezavo uporabite `webc add '$i18n'`; po objavi na CDN ustreza `$i18n.js`.

### `site [mode]`

Za izbiro načina gradnje uporabite `webc site app`, `webc site page` ali `webc site s3`. Če je izpuščeno, se gradi `page`. V skladišču namesto `webc site` lahko uporabite `bun site`.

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

- `app` je primeren za mobilni WebView. Vstopna točka uporablja rute v obliki `#/zh/doc/dev`. Podatki strani, demonstracije, termini in odvisnosti kode so vključeni v en JS. Slogi so vgrajeni v paket in uporabljajo sistemsko pisavo. Poslovni vmesniki zagotavlja še vedno aplikacija.
- `page` postavi celoten `page/` v korensko mapo spletnega mesta. Strežnik mora preslikati `/zh/doc/dev` v `/zh/doc/dev.html`. Notacije znotraj mesta napolnijo JSON po potrebi. Ohranite 404, RSS, zemljevid spletnega mesta, ikone in paket komponent v `/c/`.
- `s3` se ustvarja samo v pomnilniku. Domena virov zagotavlja vire z hashi in vsebino datotek `<hash>.md`, glavno spletno mesto pa zagotavlja spletne strani, kazalo in zemljevid spletnega mesta. Domena virov mora omogočati dostop z glavnega spletnega mesta prek protokola CORS. Za začetno stran se uporablja `index.html`, za druge strani pa neposredno ključi objektov, kot so `zh` in `zh/doc/dev`. Stara povezava `/zh/` se s 301 preusmeri na `/zh`, pri čemer se ohranijo parametri poizvedbe.

Oba spletna načina v korenski imenik spletnega mesta objavita [llms.txt](https://llmstxt.org/) in `sitemap.xml`. Model iz `/llms.txt` izbere jezik, nato pa v `/zh/llms.txt` poišče ustrezno vsebino Markdown. Iskalnikom je treba posredovati le `/sitemap.xml`, ki vsebuje seznam gzip razdelkov za posamezne jezike. Naslov vsebine za `page` ima obliko `/zh/doc/dev.md`, naslov vsebine za `s3` pa sestavljata `s3.prefix` in ime datoteke. Poskrbite, da bo vsebina javno dostopna.

Nastavitve za objavo zapišite v `site/site.nt`, kjer `url` služi za generiranje normativnih naslovov in absolutnih povezav v indeksu.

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

- `out` določa korensko mapo izhoda za `page` in `app`. `from` določa izvorni jezik, ki se uporablja pri iskanju strani in prevajanju.
- `lang.default` je jezik, ki se uporabi, ko jezik obiskovalca ni ujet, privzeto `en`, mora biti jezik, ki ga podpira stran; `lang.order` določi prednostni vrstni red jezikovnega menija.
- Če je za objavljeno stran prevod manjkajoč, prazen ali označen kot osnutek, gradnja enkrat našteje vse manjkajoče postavke in ohrani prejšnji katalog za objavo.
- `page.prefix` določa pot do virov, privzeto `/a/`. Če se spremeni v `/static/`, se viri zapišejo tudi v `page/static/`.
- V `s3.prefix` vpišite samostojno domeno virov in pot. Pred objavo zamenjajte primerjalno domeno. `s3.extensionless` nastavite na `false`, da ohranite prvotne končnice različnih datotek.
- Za `page` je mogoče z `cdn_out` določiti ločeno mapo za izhod virov. Mapa izhoda se razrešuje relativno glede na delovno mapo in se med gradnjo počisti, zato uporabite namensko mapo.
- Nastavitev `tran: true` na najvišji ravni omogoči izvedbo inkrementalnega prevajanja pred lokalno gradnjo. Način S3 bere samo že obstoječe prevode.

`publish.js` in `site.nt` sta v isti imenik in se naložita med gradnjo. Spodnji primer Page-u omogoči, da vključi odvisnosti, S3 pa naj z jsDelivr naloži določeno različico `lang`. Če tudi Page uporablja isto preslikavo, izvoženemu objektu dodajte `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Ključ v `importmap` lahko natančno ujema modul ali pa s predpono paketa, ki se konča s `/`, ujema podpote. Vrednost predponaste preslikave se mora prav tako končati s `/`. Če je preslikava izpuščena, se uporabijo lokalno pakirane odvisnosti. App vedno pakira odvisnosti.
- V `publish.js` konfigurirajte `s3.publish(assets, pages)`. Graditelj v pomnilniku zbere celoten seznam in počaka, da se konča povratni klic objave. Obe skupini objektov uporabljata pot kot ključ in `[Buffer, MIME tip]` kot vrednost. Če povratni klic ni konfiguriran, se izvede samo gradnja.
- S3 za vsak jezik ustvari in stisne HTML. Strani prek nespremenljivega `/B.js` naložijo slog, preslikave uvozov in poslovne skripte. Večjezične povezave se zapišejo v zemljevid spletnega mesta.
- Ob objavi nastavite `Content-Type` glede na vrsto predmeta. Najprej naložite vir z heširanim imenom. Ob prvem vključevanju najprej zapišite `B.js`, nato navadne strani in domačo stran. Ob nadaljših objavah prepnite `B.js` po domači strani. Za `/B.js` nastavite `Cache-Control: no-store` in omogočite, da CDN in delavec servisa preskaka predpomnjenje.
- `webc site s3 --preview` neposredno iz pomnilnika streže strani in statične vire ter prezre povratni klic objave. Razen korenske poti se naslovi s poševnico na koncu s 301 preusmerijo na naslov brez končne poševnice, pri čemer se ohranijo poizvedbeni parametri.
- Ime izvira iz hasha končne vsebine. Gradnik najprej obdeluje referirane datoteke, nato prerese reference in izračuna hash višje stopnje datotek. Če bloki tvorijo zanko, gradnja ne uspe in se izpiše veriga referenc.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ali `-c` določa konfiguracijsko datoteko spletnega mesta; privzeto se prebere `site/site.nt`.
- `--preview` po gradnji zažene predogledni strežnik; naslov za poslušanje določata `preview.host` in `preview.port`.

### `i18n`

Skeniranje vseh vnosov komponent v mapi, kompilacija jezikovnih paketov za razvojni način (po modulih komponent) ali produkcijski način (povzetki vsebin).

- `--dir`: Polje map za iskanje, privzeto `['ui']`
- `--from`: Koda povratnega izvornega jezika, privzeto `zh`
- `--mode`: Način kompilacije, podpira `prod` in `dev`, privzeto `prod`
- `--suffix`: Pripona imena datoteke produkcijskega paketa, ob nastavitvi na prazno nizo se izpiše goli imenovani povzetek, privzeto `.js`
- `--out`: Lokalna izhodna mapa, privzeto `dist/i18n`
- `--s3`: Nalaganje produkcijskih jezikovnih paketov v objektovno skladišče in vnos vrnjenih povezav v `lang_map`, privzeto `false`
- `--tran`: Pred kompilacijo klic `tran` za prevod vnosov, privzeto `false`
- `--include-demo`: Ali vključiti vnose v mapi `demo`, privzeto `false`

### `tran`

Najprej z [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) preverjanje enoslojne sintakse `.nt` in spremenljivk za interpolacijo, nato klic [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) za prevod vnosov in dokumentacije.

- `--dir`: Polje map za prevod, če je prazno in obstaja `i18n.nt`, se izvede po pravilih nastavitvene datoteke
- `-c, --conf`: Določitev poti do nastavitvene datoteke naloge
- `--from`: Koda izvornega jezika, privzeto `zh`
- `-t, --to`: Določitev polja kod ciljnega jezika, podpira ločevanje z vejico ali ponovljene parametre
- `--api-conf`: Pot do nastavitvene datoteke za vmesnik modela (privzeto prebere `I18N_API_CONF` ali sistemsko konfiguracijsko mapo `i18n.site/api.nt`)
- `-j, --jobs`: Omejitev za globalno sočasnost prevodov
- `--theirs`: Ob zaznanih Git oznakah konflikta prednost strani združitve, privzeto `false`
- `--purge`: Izbris predpomnilnika prevodov v ciljni mapi in izhod, brez zahtevka prevodnemu vmesniku, privzeto `false`
- `--check`: Preverjanje strukture `.nt` pred prevajanjem, lahko se preskoči s `--no-check`, privzeto `true`
- `--plain`: Prisilno vrstično izpisovanje napredka prevoda, privzeto samodejno osveževanje vrstice napredka v terminalu, privzeto `false`
- `--quiet`: Izklop izpisa napredka prevoda v živo, privzeto `false`
- `--retry`: število krogov samodejnih ponovnih poskusov dopolnilnega prevajanja, če prevod nekaterih datotek ne uspe; privzeto `3`

## Programski vmesniki

Moduli podukazov so v imeniku `@webc.site/cli/cmd/`. Privzeto izvažajo funkcije, ki sprejemajo objekt možnosti ali parametre glede na njihov položaj; imena parametrov ustrezajo ustreznim možnostim ukazne vrstice v kačjem zapisu.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` ustvari imenik komponente in vrne njegovo absolutno pot.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, privzeto je `comp` prazno, `port` je `3000`, `host` je `127.0.0.1`. Vrne `{ web, url }`; v načinu celotnega spletnega mesta vsebuje še normalizirano `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` privzeto izpiše v `dist/dl` in vrne `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` privzeto bere iz `dist/dl`, izpiše v `dist/pub` in uporabi ime paketa `@webc.site/ui`. Vrne `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` — klonira ali povleče skladišče `webc` v nadrejenem direktoriju in ustvari simbojske povezave za komponente ter transitive odvisnosti s relativnimi potmi; vrne `{ created, skipped, repo, action }`; izvozi tudi `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` in konstante stanja `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` privzeto pregleda `['ui']`, uporabi način `prod` in izpiše v `dist/i18n`. Vrne `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Če je `clear` resnično, vrne `{ cleared }`; sicer vrne rezultate prevajanja SDK-ja. `on_progress(ev)` sprejema dogodke o napredku, ki vključujejo polja `kind`, `done`, `total`, `hit`, `fail`, `out` in `msg`. Modul izvaža tudi `progressRender(plain, out)`, ki vrne povratno funkcijo za prikaz napredka.
- `cmd/site.js`: `site(cwd)` vrne nalogo za izdelavo spletišča s konfiguriranimi povratnimi klici za prevajanje in objavljanje komponent; nastavitev je mogoče nadaljevati z verigjenjem in nato klicati `build()`.

Privzete vrednosti možnosti so združene v `@webc.site/cli/const.js`, vključno z `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` in `DEFAULT_RETRY`.

## Konfiguracijske datoteke

### Nastavitev prevodne naloge `i18n.nt`

Ob zagonu `webc tran` brez določenega `--dir` se v delovni mapi išče `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Pot ali viljniški vzorec do mape `i18n` za iskanje
- `from`: Koda izvornega jezika
- `to`: Seznam kod ciljnega jezika, če je izpuščeno, se prevede v vse podprte jezike

Nastavitve vmesnika modela `api.nt`, terminološki seznam `i18n.term.nt` in mehanizem predpomnilnika prevodov so združeni v [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Okoljske spremenljivke za nalaganje v objektovno skladišče

Ob zagonu `webc i18n --s3` se jezikovni paketi naložijo prek [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) glede na hash vsebine; `--suffix` določi, ali se zapiše objekt s končnico ali brez.
