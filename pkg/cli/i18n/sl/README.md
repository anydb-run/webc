# @webc.site/cli

`webc` je ukaznovrstno orodje, ki je odgovorno za generiranje ogrodij komponent, razhroščevanje s toplo posodobitvijo, dvakoračno gradnjo samostojnih spletnih komponent, prenos in namestitev komponent brez npm-ja, večjezično kompiliranje prevodov ter gradnjo statičnih razstavnih spletnih strani.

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

Zaženite `webc add api` za namestitev privzetih nastavitev za zahteve spletnega mesta, CAPTCHA in pogovorni okvir za prijavo. Vsak modul, ki sodeluje pri inicializaciji, ohrani svojo `default.js`; ponovna namestitev po lokalnih spremembah ohrani te spremembe. Uporaba `--force` prepiše lokalne spremembe. Podrobnosti so na voljo v [Inicializacija celotnega spletnega mesta](https://webc.site/zh/ui/api).

Dvokoračna gradnja samostojnih komponent in prenos v ciljni imenik.

```sh
# Prva stopnja: Kompilacija ui/ v berljive, s relativnimi potmi, brez odvisnosti npm in prenosljive komponente (dist/dl)
webc dl

# Druga stopnja: Generiranje stisnjenih in za spletni URL uvoz pripravljenih izdelkov za objavo na CDN/npm iz dist/dl (dist/pub)
webc pub

# Prenos Copy in njegovih odvisnih komponent iz privzetega npm CDN v src/ui (brez spremembe package.json)
webc add Copy

# Na zahtevo prenesite samo določene jezike s prilagojenim virom ali izhodno mapo
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

V določeni imenik komponente generira ogrodje čisto funkcionalne komponente, hkrati pa ustvari `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` in `demo/i18n/<from>/_.nt`.

- `<name>`: Obvezni prostorski parameter, ime komponente
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`: Koda izvornega jezika, privzeto `zh`

### `dev [comp]`

Zažene izolirano razhroščevanje ene komponente ali razvojni strežnik razstavne strani.

- `[comp]`: Neobvezno ime komponente, če je izpuščeno, se zažene prikazna storitev celotne strani
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--site-dir`: Mapa izvorne kode prikazne strani, privzeto `site`
- `--conf, -c`: pot do konfiguračne datoteke spletne strani, privzeto išče v `<site-dir>/site.nt`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--ext`: prekrije razširitvo usmerjanja spletne strani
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

### `add <comp..>`

Prenos komponent brez odvisnosti npm in transitivnih odvisnosti iz izdelkov `dl` prve stopnje v ciljno mapo, brez spremembe gostiteljevega `package.json`, z vzdrževanjem `cache.csv` v izhodni mapi za zaščito lokalno ročno spremenjenih datotek (ob najdbi lokalnih sprememb se privzeto preskoči, ne prepiše).

- `<comp..>`: Obvezni prostorski parameter, podpira ime komponente (`Copy`), omejeno ime paketa (`@scope/pkg@ver/Comp`) ali spletni URL
- `--from, --src`: vir komponente, podpira ime npm paketa, lokalni imenik ali oddaljen HTTP naslov, privzeto `@webc.site/ui`
- `-o, --out`: Ciljna mapa za pisanje, privzeto `src/ui`
- `--lang`: Določite seznam kod jezikov za prenos (izvorni jezik vedno ostane; če je izpuščeno, se prenesejo vsi na voljo jeziki)
- `--force`: Prisilno prepisovanje, če obstajajo lokalno ročno spremenjene datoteke, privzeto `false`

Komponente z večjezično podporo uporabljajo relativni uvoz odvisnosti `$i18n/_.js`. `webc dl` prevede vhodne datoteke komponent, pomožne JS module, ki jih ti vnašajo, ter makro `$i18n` v `default.js`. `webc add` ta modul namesti samodejno; pri samostojni namestitvi uporabite `webc add '$i18n'`, po objavi na CDN-u pa ustrezna datoteka nosi ime `$i18n.js`.

### `site [mode]`

Za izbiro načina gradnje uporabite `webc site app`, `webc site page` ali `webc site s3`. Če je izpuščeno, se gradi `page`. V skladišču namesto `webc site` lahko uporabite `bun site`.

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

- `app` je primeren za mobilni WebView. Vstopna točka uporablja rute v obliki `#/zh/doc/dev`. Podatki strani, demonstracije, termini in odvisnosti kode so vključeni v en JS. Slogi so vgrajeni v paket in uporabljajo sistemsko pisavo. Poslovni vmesniki zagotavlja še vedno aplikacija.
- `page` razpore celotno `page/` v koren spletnega mesta. Vsaka pot privzeto ustvari `index.html` v imeniku; ob dostopu do `/zh/doc/dev` lahko preberete predhodno izrisane dokumente. Preskakovanje znotraj spletnega mesta po potrebi nalaga JSON. Ohranjene so stran 404, RSS, zemljevid spletnega mesta, ikone in paket komponent `/c/`.
- `s3` najprej naloži objekte iz `assets/` na samostojno domeno virov glede na Content-Type, določen v `mime.json`, nato objavi `www/`. Domena virov mora omogočati prenos podatkov med domenami (CORS) za branje; obseg piškotov glavne spletne strani mora izključevati domeno virov. HTML in datoteke za SEO ostanejo na glavni spletni strani.

Nastavitve za objavo vpišite v `site/site.nt`; ob preklopu med načini prenesite samo ime načina.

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

- `out` je skupni izhodni koreni imenik za vse tri načine. `ui_dir` določa imenik knjižnice komponent, `from` pa izvirni jezik.
- `page.prefix` določa pot do virov, privzeto `/a/`. Če se spremeni v `/static/`, se viri zapišejo tudi v `page/static/`.
- V `s3.prefix` vpišite samostojno domeno virov in pot. Pred objavo zamenjajte primerjalno domeno. `s3.extensionless` nastavite na `false`, da ohranite prvotne končnice različnih datotek.
- V obeh spletnih načinih lahko nastavite `ext: .html` za ohranitev končnice strani in `cdn_out` za določitev ločenega izhodnega imenika za vir. Izhodni imenik se rešuje glede na delovni imenik in se ob gradnji počisti; uporabite namenjen imenik.
- Nastavitev `tran: true` na vrhnji ravni omogoča izvajanje priraščajočega prevoda pred gradnjo; privzeto je izklopljeno.

`publish` kaže na JS konfiguracijsko datoteko v isti mapi kot `site.nt`, ki se naloži ob gradnji. Spodnji primer omogoči, da Page pakira odvisnosti, S3 pa naloži določeno različico `icode` z jsDelivr. Če Page prav tako uporablja enako preslikavo, v izvoženem objektu dodajte `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Ključ v `importmap` lahko natančno ujema modul ali pa s predpono paketa, ki se konča s `/`, ujema podpote. Vrednost predponaste preslikave se mora prav tako končati s `/`. Če je preslikava izpuščena, se uporabijo lokalno pakirane odvisnosti. App vedno pakira odvisnosti.
- Privzeto se le zapiše na disk. Če želite naložiti ob gradnji, dodajte v `s3` JS konfiguracije `async upload(key, buf, mime)`. Zapišite `buf` nespremenjeno v objekt `prefix + key`; Content-Type nastavite na `mime`. Gradnik čaka na zaključek nalaganja; ob neuspehu nalaganja morate sprožiti izjemo. Vrnjena vrednost ne vpliva na poimenovanje.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` privzeto nastavi `comp` na prazno vrednost, `port` na `3000` in `host` na `127.0.0.1`. Vrne `{ web, url }`, način celotnega spletišča pa vključuje tudi normalizirani `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` privzeto izpiše v `dist/dl` in vrne `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` privzeto bere iz `dist/dl`, izpiše v `dist/pub` in uporabi ime paketa `@webc.site/ui`. Vrne `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` privzeto uporabi vir `@webc.site/ui` in izpiše v `src/ui`. `fetchFn` lahko nadomesti omrežne zahteve, `cdn_li` pa določa seznam gostiteljev CDN. Vrne `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` privzeto pregleda `['ui']`, uporabi način `prod` in izpiše v `dist/i18n`. Vrne `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Če je `clear` resnično, vrne `{ cleared }`; sicer vrne rezultate prevajanja SDK-ja. `on_progress(ev)` sprejema dogodke o napredku, ki vključujejo polja `kind`, `done`, `total`, `hit`, `fail`, `out` in `msg`. Modul izvaža tudi `progressRender(plain, out)`, ki vrne povratno funkcijo za prikaz napredka.
- `cmd/site.js`: `site(cwd)` vrne nalogo za izdelavo spletišča s konfiguriranimi povratnimi klici za prevajanje in objavljanje komponent; nastavitev je mogoče nadaljevati z verigjenjem in nato klicati `build()`.

Privzete vrednosti možnosti so zbrane v `@webc.site/cli/const.js` in vključujejo `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` in `DEFAULT_RETRY`.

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
