# @webc.site/cli

`webc` on käsureakohane tööriist, mis haldab komponentide luukude genereerimist, kuumuudendusdeveleerimist, kaheastmelist sõltumatut veebikomponentide ehitamist, npm-i kasutamata komponentide allalaadimist ja paigaldamist, mitmekeelset tõlgete kordistamist ning staatilise esitlusvaba veebisaidi ehitamist.

Iga alamkäsk on samal ajal moodulina teekonna järgi eksportitud ning seda saab programmeeritult kutsuda Node või Bun skriptides.

## Paigaldamine

Paigaldage globaalne käsureatööriist (esmalt tuleb paigaldada [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Kasutamine

Looge ja eelvaadake ühte komponenti või täielikku näidusportaali:

```sh
# Genereeri komponent, stiil, sõnastikupunktid ja demo-mall asukohas ui/Alert
webc new Alert

# Käivitage kogu teegi näidusportaali arendusteenus
webc dev

# Käivita ühe komponendi silumisserver
webc dev Copy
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
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Tõlgi ja ehi esitlusvaba veebisait või keelepakett:

```sh
# Kontrollige .nt süntaksit ja täitke @i18n.site/sdk abil inkrementaalne tõlge
webc tran

# Tõlgi keelepakett ainult kausta dist/i18n
webc i18n

# Ehi sõltumatu esitlusvaba veebisaidi (eksportida samaaegselt /c/ veebikomponentide pakke ja komponentide kaupa laisalt laaditava demo keelepakette), võimalik käivitada kohalik eelvaade
webc site --preview
```

## Käsurea parameetrid

### `new <name>`

Genereeri täpsustatud komponendi kausta puhtalt funktsionaalne komponentide luuk, luues samal ajal `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` ja `demo/i18n/<from>/_.nt`.

- `<name>`: kohustuslik positsiooniline parameeter, komponendi nimi
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`: lähtekeele kood, vaikimisi `zh`

### `dev [comp]`

Käivita ühe komponendi isoleeritud veaotsing või esitlusvaba veebisaidi arendusserver.

- `[comp]`: valikuline komponendi nimi; jätmata ära käivitatakse kogu portaali esitlus teenus
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--site-dir`: näidusportaali lähtekoodi kataloog, vaikimisi `site`
- `--conf, -c`: veebisaidi konfigureerimise faili asukoht, vaikimisi loeb `<site-dir>/site.nt`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--ext`: ülikirjutab veebisaidi marsruudi faililaienduse
- `--port`: veebi silumisport, vaikimisi `3000`
- `--host`: kuulata hosti aadress, vaikimisi `127.0.0.1`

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
- `--from, --src`: komponendi allikas, toetab npm-pakku nime, kohalikku kausta või kaug-HTTP-aadressi, vaikimisi `@webc.site/ui`
- `-o, --out`: sihtkataloog kirjutamiseks, vaikimisi `src/ui`
- `--lang`: määrake allalaaditavate keelekoodide loend (tagasivõtmise lähtekeel säilitatakse alati; jätmata ära laaditakse alla kõik saadavalolevad keeled)
- `--force`: kohalike käsitsi muudetud failide olemasolul kirjutage need kohustuslikult üle, vaikimisi `false`

### `site`

Ehi avaldamiseks valmis staatilise komponentide esitlusvaba veebisaidi, väljastades mitmekeelse HTML, `/ls/<lang>.json`, komponentide sõltumatud demo keelepakettide `/i18n/demo/<Comp>/<lang>.js` ja `/c/` veebikomponentide avalduspakku.

- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--site-dir`: näidusportaali lähtekoodi kataloog, vaikimisi `site`
- `--conf, -c`: veebisaidi konfigureerimise faili asukoht, vaikimisi loeb `<site-dir>/site.nt`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--ext`: marsruudi lingi faililaiendus (nt `.html` või tühi jad)
- `--out`: väljundkataloog, vaikimisi `dist/site`
- `--suffix`: sisuhashiga keelepaketi failinime lõpp, vaikimisi `.js`
- `--s3`: laadib peamise veebisaidi tootmiskeelepakettide [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) kaudu objektehulpa, vaikimisi `false`
- `--tran`: ehitamise eelnevalt täida `tran` inkrementaalne tõlge (juurkauses oleva `i18n.nt` olemasolul kogu tõlge selle reeglite järgi), vaikimisi `false`
- `--preview`: käivitab ehitamise järel kohaliku HTTP eelvaateserveri (404 tagasijõupunktiga), vaikimisi `false`
- `--port`: kohaliku eelvaate port, vaikimisi `4173`
- `--host`: kohaliku eelvaate hosti aadress, vaikimisi `127.0.0.1`

### `i18n`

Skaneerige kataloogis kõik komponentide sõnavara ja kompileerige need arendusrežiimis komponentide moodulite kaupa või tootmisrežiimis sisuhashi järgi koondatud keelepakidena.

- `--dir`: skaneeritavate kataloogide massiiv, vaikimisi `['ui']`
- `--from`: tagasivõtmise lähtekeele kood, vaikimisi `zh`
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
