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

Dvostopenjska gradnja samostojnih komponent brez odvisnosti npm s prenosom v ciljno mapo:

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

### `site`

Zgradi publikabilno statično razstavno stran za komponente, izpiše večjezično HTML, `/ls/<lang>.json`, samostojne jezikovne pakete za demontro komponent `/i18n/demo/<Comp>/<lang>.js` in paket za objavo spletnih komponent `/c/`.

- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--site-dir`: Mapa izvorne kode prikazne strani, privzeto `site`
- `--conf, -c`: pot do konfiguračne datoteke spletne strani, privzeto išče v `<site-dir>/site.nt`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--ext`: razširitvo povezav usmerjanja (npr. `.html` ali prazen niz)
- `--out`: Izhodna mapa, privzeto `dist/site`
- `--suffix`: Pripona imena datoteke jezikovnega paketa s povzetkom vsebine, privzeto `.js`
- `--s3`: prenese produkcijske jezikovne pakete glavne spletne strani prek [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) v skladišče predmetov, privzeto `false`
- `--tran`: pred gradnjo najprej izvede `tran` inkrementalno prevajanje (če v korenskem imeniku obstaja `i18n.nt`, po njegovih pravilih prevaja celotno), privzeto `false`
- `--preview`: po gradnji zažene lokalno HTTP storitev za predogled (s povratkom na 404), privzeto `false`
- `--port`: Vrstica za lokalni predogled, privzeto `4173`
- `--host`: Naslov gostitelja za lokalni predogled, privzeto `127.0.0.1`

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

Ob vklopu `--s3` se jezikovni paketi naložijo v objektovno skladišče prek [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) po povzetku vsebine, kjer `--suffix` določi, ali se zapiše objekt s končnico ali brez.
