# @webc.site/cli

Orodje za ukazno vrstico `webc`, ki je odgovorno za generiranje skeletov komponent, razhroščevanje s samodejnim osveževanjem, dvostopenjsko gradnjo samostojnih spletnih komponent, prenos in namestitev komponent brez odvisnosti npm, večjezično prevajanje in kompilacijo ter produkcijsko pakiranje za spletno in Lynx platformo.

Vsaka podukaz je hkrati izvožena kot modul po poti in se lahko programsko pokliče v Node ali Bun skripti.

## Namestitev

Namestitev globalnega orodja za ukazno vrstico (predhodno namestitev [Bun](https://bun.sh/) je obvezna):

```sh
bun i -g @webc.site/cli
```

## Uporaba

Ustvarjanje in predogled posamezne komponente ali celotne prikazne strani:

```sh
# Generiranje komponente, slogov, vnosov in predloge za predogled v ui/Alert
webc new Alert

# Zagon razvojnega strežnika celotne prikazne strani
webc dev

# Zagon razhroščevalnega strežnika za eno komponento s Lynx paketno storitvijo in namizno kontejnersko okolje
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Prevlaganje in gradnja celotne spletne strani ali aplikacije za dve ciljni platformi:

```sh
# Preverjanje sintakse .nt in izvajanje inkrementalnega prevoda prek @i18n.site/sdk
webc tran

# Samo kompilacija jezikovnih paketov za oba cilja v dist/i18n
webc i18n --target all

# Kompilacija jezikovnih paketov in gradnja produkcijskih izdelkov za splet in Lynx
webc build --target all

# Gradnja samostojne prikazne strani (sočasni izvoz spletnega paketov komponent /c/), s katerim je mogoče hkrati zagnati lokalno storitev za predogled
webc site --preview
```

## Parametri ukazne vrstice

### `new <name>`

Generiranje čistega funkcionalnega skeleta komponente v navedeni mapi komponente.

- `<name>`: Obvezni prostorski parameter, ime komponente
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`: Koda izvornega jezika, privzeto `zh`

### `dev [comp]`

Zagon razvojnega strežnika za eno komponento ali celotno prikazno stran.

- `[comp]`: Neobvezno ime komponente, če je izpuščeno, se zažene prikazna storitev celotne strani
- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--port`: Vrstica za razhroščevanje spleta, privzeto `3000` (Lynx storitev uporablja `port + 1`)
- `--host`: Naslov poslušajočega gostitelja, privzeto `127.0.0.1`
- `--lynx`: Sočasni zagon razvojnega strežnika za kompilacijo Lynx in kanala samodejnega osveževanja `/_webc_reload`, privzeto `false`
- `--desktop`: Zagon razhroščevanja Lynx in namiznega gostitelja za razhroščevanje `desktop/lynxtron`, privzeto `false`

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
- `--from`: Vir komponent, podpira ime npm paketa, lokalno mapo ali oddaljen HTTP naslov, privzeto `@webc.site/ui`
- `-o, --out`: Ciljna mapa za pisanje, privzeto `src/ui`
- `--lang`: Določite seznam kod jezikov za prenos (izvorni jezik vedno ostane; če je izpuščeno, se prenesejo vsi na voljo jeziki)
- `--force`: Prisilno prepisovanje, če obstajajo lokalno ročno spremenjene datoteke, privzeto `false`

### `site`

Gradnja publikabilne statične prikazne strani s komponentami, izvoz JSON seznama komponent in Markdown dokumentacije za vsak jezik ter priklop samostojnega publikacijskega paketa na `/c/` (vključno s `/c/dl/`).

- `--ui-dir`: Koren mape knjižnice komponent, privzeto `ui`
- `--site-dir`: Mapa izvorne kode prikazne strani, privzeto `site`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--out`: Izhodna mapa, privzeto `dist/site`
- `--suffix`: Pripona imena datoteke jezikovnega paketa s povzetkom vsebine, privzeto `.js`
- `--s3`: Nalaganje produkcijskih jezikovnih paketov v objektovno skladišče prek [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), privzeto `false`
- `--tran`: Pred gradnjo izvajanje inkrementalnega prevoda `tran`, privzeto `false`
- `--preview`: Po gradnji zagon lokalne HTTP storitve za predogled (s SPA povratnim mehanizmom), privzeto `false`
- `--port`: Vrstica za lokalni predogled, privzeto `4173`
- `--host`: Naslov gostitelja za lokalni predogled, privzeto `127.0.0.1`

### `i18n`

Skeniranje vseh vnosov komponent v mapi, kompilacija jezikovnih paketov za razvojni način (po modulih komponent) ali produkcijski način (povzetki vsebin).

- `--dir`: Polje map za iskanje, privzeto `['ui']`
- `--from`: Koda povratnega izvornega jezika, privzeto `zh`
- `--target`: Cilj kompilacije, podpira `web`, `lynx` ali `all`, privzeto `web`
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

### `build`

Izvajanje kompilacije produkcijskih jezikovnih paketov, zamenjabe abstraktnega sintaktičnega drevesa `$i18n` in gradnje za oba cilja s Rsbuild.

- `--entry`: Pot do vhodne datoteke, če je izpuščeno, se samodejno išče `demo/_.js` ali `_.js` pod prvo komponento
- `--dir`: Polje map za iskanje vnosov, privzeto `['ui']`
- `--from`: Koda izvornega jezika, privzeto `zh`
- `--target`: Cilj gradnje, podpira `web`, `lynx` ali `all`, privzeto `web`
- `--suffix`: Pripona produkcijskega jezikovnega paketa, privzeto `.js`
- `--out`: Koren izhodne mape, privzeto `dist`
- `--s3`: Nalaganje jezikovnih paketov v objektovno skladišče in vnos spletnih URL v vhodno konfiguracijo, privzeto `false`
- `--tran`: Samodejno izvajanje `tran` pred gradnjo, privzeto `false`
- `--desktop`: Sočasna gradnja izdelkov Lynx in kopiranje `main.lynx.bundle` v `desktop/lynxtron`, privzeto `false`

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
