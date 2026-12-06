# @webc.site/cli

`webc` käsureatööriist, mis vastutab komponentide skeleti genereerimise, kuumuuendusega silumise, kaheastmeliste sõltumatute veebikomponentide koostamise, npm-sõltumatute komponentide allalaadimise ja paigaldamise, mitmekeelse tõlkimise ja kompileerimise ning veebi- ja Lynx-tootmispakendite koostamise eest.

Iga alamkäsk on samal ajal moodulina teekonna järgi eksportitud ning seda saab programmeeritult kutsuda Node või Bun skriptides.

## Paigaldamine

Paigaldage globaalne käsureatööriist (esmalt tuleb paigaldada [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Kasutamine

Looge ja eelvaadake ühte komponenti või täielikku näidusportaali:

```sh
# Looge ui/Alert all komponent, stiilid, sõnavara ja eelvaatemall
webc new Alert

# Käivitage kogu teegi näidusportaali arendusteenus
webc dev

# Käivitage ühe komponendi silumisteenus koos Lynx'i pakenditeenusega ja töölaua konteineriga
webc dev Copy --lynx --desktop
```

Koostage kahe sammuga sõltumatu komponent ilma npm-sõltuvusteta ja laadige see sihtkataloogi:

```sh
# Esimene samm: kompileerige ui/ loetavaks, suhtelisteks teedeks ja npm-sõltumatuks allalaaditavaks komponendiks (dist/dl)
webc dl

# Teine samm: genereerige dist/dl'ist tihendatud ja veebis URL-i kaudu imporditav väljand CDN/npm avaldamiseks (dist/pub)
webc pub

# Laadige vaikimisi npm CDN-ist alla Copy ja selle sõltuvad komponendid src/ui-sse (package.json-i muutmata)
webc add Copy

# Laadige vajadusel alla ainult määratud keel ja kohandage allikat või väljundkataloogi
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Tõlkige ja koostage kogu veebisait või kahe platvormi rakendus:

```sh
# Kontrollige .nt süntaksit ja täitke @i18n.site/sdk abil inkrementaalne tõlge
webc tran

# Kompileerige ainult kahe platvormi keelepakid dist/i18n
webc i18n --target all

# Kompileerige keelepakid ja koostage Web'i ja Lynx'i tootmised
webc build --target all

# Koostage sõltumatu näidusportaal (eksportige samal ajal /c/ veebikomponentide pakendit), võimalik on käivitada kohalik eelvaateteenus
webc site --preview
```

## Käsurea parameetrid

### `new <name>`

Looge määratud komponentide kataloogis puhtalt funktsionaalse komponendi skelett.

- `<name>`: kohustuslik positsiooniline parameeter, komponendi nimi
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`: lähtekeele kood, vaikimisi `zh`

### `dev [comp]`

Käivitage ühe komponendi või kogu näidusportaali arendusteenus.

- `[comp]`: valikuline komponendi nimi; jätmata ära käivitatakse kogu portaali esitlus teenus
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--port`: veebi silumise port, vaikimisi `3000` (Lynx teenus kasutab `port + 1`)
- `--host`: kuulata hosti aadress, vaikimisi `127.0.0.1`
- `--lynx`: käivitage samal ajal Lynx'i kompileerimise arendusteenus ja `/_webc_reload` automaatselt uuendamise kanal, vaikimisi `false`
- `--desktop`: lubage Lynx'i silumine ja käivitage `desktop/lynxtron` töölaua silumismajand, vaikimisi `false`

### `dl`

Esimene koostamissamm: kompileerige komponentide kataloog loetavaks, npm-sõltumatuks ja sõltumatuks ESM-kataloogiks (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, jagatud käitumiskeel `_/` ja `manifest.json`).

- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--out`: väljundkataloog, vaikimisi `dist/dl`
- `--tran`: täitke enne koostamist `tran` inkrementaalne tõlge, vaikimisi `false`

### `pub`

Teine koostamissamm: lugege ainult `dl` väljundkataloogi ning genereerige juurkataloogis tihendatud `<Comp>.js` (sisseehitatud CSS, dedupeeritud ja jagatud `svg/<hash>.js`, ühe komponendi kataloog `i18n/<Comp>/<lang>.js`) ning `dl/` alamkataloogiga kahekihilise avaldamispakendi.

- `--dl`: esimese koostamissammu tulemuste kataloog, vaikimisi `dist/dl`
- `--out`: avaldamispaketi väljundkataloog, vaikimisi `dist/pub`
- `--name`: genereeritava `package.json` paketi nimi, vaikimisi `@webc.site/ui`
- `--ver`: määrake paketi versiooninumber; jätmata ära loetakse praeguse töökataloogi `package.json` või kasutatakse tagasivaikimist `0.1.0`

### `add <comp..>`

Laadige esimese sammuna `dl` väljanditest npm-sõltumatud komponendid ja transitiivsed sõltuvused sihtkataloogi, muutmata hosti `package.json`-i, ning hoidke väljundkataloogis `cache.csv` faili kohalike käsitsi muudetud failide kaitsmiseks (kohalike muudatuste avastamisel jäetakse need vaikimisi puutumata ja ei kirjutata üle).

- `<comp..>`: kohustuslik positsiooniline parameeter; toetab komponendi nime (`Copy`), paketi täiendatud nime (`@scope/pkg@ver/Comp`) või veebi-URL
- `--from`: komponentide allikas; toetab npm-paketi nime, kohalikku kataloogi või kaug-HTTP aadressi, vaikimisi `@webc.site/ui`
- `-o, --out`: sihtkataloog kirjutamiseks, vaikimisi `src/ui`
- `--lang`: määrake allalaaditavate keelekoodide loend (tagasivõtmise lähtekeel säilitatakse alati; jätmata ära laaditakse alla kõik saadavalolevad keeled)
- `--force`: kohalike käsitsi muudetud failide olemasolul kirjutage need kohustuslikult üle, vaikimisi `false`

### `site`

Koostage avaldamiskõlblik staatiline komponentide näidusportaal, mis väljundab igas keeles komponentide loendi JSON-ina ja Markdown-dokumentatsiooni ning kinnitab `/c/` all sõltumatud avaldamispakendid (sealhulgas `/c/dl/`).

- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--site-dir`: näidusportaali lähtekoodi kataloog, vaikimisi `site`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--out`: väljundkataloog, vaikimisi `dist/site`
- `--suffix`: sisuhashiga keelepaketi failinime lõpp, vaikimisi `.js`
- `--s3`: laadige tootmise keelepakid [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) abil objektsalvestusse, vaikimisi `false`
- `--tran`: täitke enne koostamist `tran` inkrementaalne tõlge, vaikimisi `false`
- `--preview`: käivitage pärast koostamist kohalik HTTP eelvaateteenus (sealhulgas SPA tagasivahetus), vaikimisi `false`
- `--port`: kohaliku eelvaate port, vaikimisi `4173`
- `--host`: kohaliku eelvaate hosti aadress, vaikimisi `127.0.0.1`

### `i18n`

Skaneerige kataloogis kõik komponentide sõnavara ja kompileerige need arendusrežiimis komponentide moodulite kaupa või tootmisrežiimis sisuhashi järgi koondatud keelepakidena.

- `--dir`: skaneeritavate kataloogide massiiv, vaikimisi `['ui']`
- `--from`: tagasivõtmise lähtekeele kood, vaikimisi `zh`
- `--target`: kompileerimise siht, toetab `web`, `lynx` või `all`, vaikimisi `web`
- `--mode`: kompileerimisrežiim, toetab `prod` ja `dev`, vaikimisi `prod`
- `--suffix`: tootmispaketi failinime lõpp; tühja stringi korral väljundatakse pelgalt hashinimi, vaikimisi `.js`
- `--out`: kohalik väljundkataloog, vaikimisi `dist/i18n`
- `--s3`: laadige tootmise keelepakid objektsalvestusse ja kirjutage tagastatud link `lang_map`-i, vaikimisi `false`
- `--tran`: kutsuge enne kompileerimist `tran` sõnavara tõlget, vaikimisi `false`
- `--include-demo`: kas kaasata `demo` kataloogi sõnavara, vaikimisi `false`

### `tran`

Kontrollige esmalt [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) abil ühekihilise `.nt` süntaksit ja interpoleerimismuutujaid ning seejärel kutsuge esile [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) sõnavara ja dokumentatsiooni tõlkimiseks.

- `--dir`: tõlgitavate kataloogide massiiv; kui see on tühi ja olemas on `i18n.nt`, täidetakse ülesanne konfigureerimisfaili reeglite kohaselt
- `-c, --conf`: määrake ülesande konfigureerimisfaili tee
- `--from`: lähtekeele kood, vaikimisi `zh`
- `-t, --to`: määrake sihtkeelte koodide massiiv; toetab komaga eraldatud nimekirja või korduvaid parameetreid
- `--api-conf`: mudeli liidese konfigureerimisfaili tee (vaikimisi loetakse `I18N_API_CONF` või süsteemikonfiguratsiooni kataloog `i18n.site/api.nt`)
- `-j, --jobs`: globaalne tõlkimise paralleelsuse ülempiir
- `--theirs`: Git'i konflikti märgiste esinemisel eelistage liitmise poolt, vaikimisi `false`
- `--purge`: tühjendage sihtkataloogi tõlkevahemälu ja lõpetage ilma tõlkelinklust taotlemata, vaikimisi `false`
- `--check`: täitke enne tõlkimist `.nt` struktuurikontrolli; seda saab vahele jätta `--no-check` abil, vaikimisi `true`
- `--plain`: sundib tõlkimise edenemise väljastamise realiti, vaikimisi värskendatakse terminalis edenemisriba automaatselt, vaikimisi `false`
- `--quiet`: keelab reaalajas tõlkimise edenemise väljundist, vaikimisi `false`
- `--retry`：osaliste failide tõrgete korral automaatse täiendava tõrgete korral automaatse taaskatse katsete arv, vaikimisi `3`

### `build`

Täitke tootmise keelepakide kompileerimine, `$i18n` abstraktse süntaksipuude asendamine ja Rsbuild'i kahe platvormi koostamine.

- `--entry`: sisseseisufaili tee; jätmata ära otsitakse automaatselt esimese komponendi alt `demo/_.js` või `_.js`
- `--dir`: sõnavara skaneerimise kataloogide massiiv, vaikimisi `['ui']`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--target`: koostamise siht, toetab `web`, `lynx` või `all`, vaikimisi `web`
- `--suffix`: tootmise keelepaketi lõpp, vaikimisi `.js`
- `--out`: väljundi juurkataloog, vaikimisi `dist`
- `--s3`: laadige keelepakid objektsalvestusse ja sisestage veebi URL sisseseaduse konfiguratsiooni, vaikimisi `false`
- `--tran`: täitke enne koostamist automaatselt `tran`, vaikimisi `false`
- `--desktop`: koostage samal ajal Lynx'i väljandid ja kopeerige `main.lynx.bundle` `desktop/lynxtron`-i, vaikimisi `false`

## Konfigureerimisfailid

### Tõlkeülesande konfiguratsioon `i18n.nt`

Kui käivitatakse `webc tran` ja `--dir` pole määratud, otsitakse töökataloogist `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skaneeritava `i18n` kataloogi tee või märgimuster
- `from`: lähtekeele kood
- `to`: sihtkeelte koodide loend; jätmata ära tõlgitakse kõik toetatud keeled

Mudeli liidese konfigureerimisfail `api.nt`, terminoloogiaraamat `i18n.term.nt` ja tõlkevahemälu mehhanism haldab ühtselt [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektsalvestuse üleslaadimise keskkonnaparameetrid

Kui `--s3` on lubatud, laaditakse keelepakid [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) abil sisuhashi järgi objektsalvestusse; `--suffix` määrab, kas kirjutatakse laiendiga objekt või laiendita objekt.
