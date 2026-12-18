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

`webc add api` käivitamine paigaldab saida taotluste, kinnitsuskoodi ja sisselogimise dialoogikasti vaikeseadistused. Iga initsialiseerimisse kaasatud moodul säilitab oma `default.js`-faili; kohalike muudatuste järgne korduv paigaldamine hoiab need muudatused alles. `--force` kasutamine asendab kohalikud muudatused. Vaata [Tervesaida initsialiseerimine](https://webc.site/zh/ui/api).

Sõltumatud komponendid ehitatakse kahe astmes ja laaditakse alla sihtkatalogisse.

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

Mitmekeelseid komponente kasutatakse suhtelise impordi kaudu sõltuvusena `$i18n/_.js`-st. `webc dl` kompileerib komponendi sisselaskefaili, sisselaskest viidatud abistavad JS-moodulid ning `default.js`-is olevad `$i18n`-makrod. `webc add` installib selle mooduli automaatselt; eraldi installimisel kasutage käsku `webc add '$i18n'`. Pärast CDN-i avaldamist vastab see failile `$i18n.js`.

### `site [mode]`

Ehitusrežiimi valimine: `webc site app`, `webc site page` või `webc site s3`. Jätmisel ehitatakse `page`. Repoos saab `webc site` asendada `bun site`-ga.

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

- `app` sobib mobiilsete WebView-de jaoks. Sissemarsruut on kujul `#/zh/doc/dev`. Leheandmed, demod, terminid ja koodi sõltuvused pakitakse üheks JS-failiks. Stiilid on sisseehitatud pakku, kasutades süsteemifonte. Äriinterfeiise pakub endiselt rakendus.
- `page` deploytab kogu `page/` katalogu saida juurkatalogisse. Iga marsruudi jaoks genereeritakse vaikimisi `index.html` vastavas kaustas; `/zh/doc/dev` külastamisel on kättesaadavad eelrenderdatud dokumendid. Saie-sisesed üleminekud laadivad JSON-i vajadusel. Säilitatakse 404, RSS, saidikaart, ikoonid ja `/c/` komponentide pakk.
- `s3` üleslaadib esmalt `assets/` all olevad objektid eraldiseisvasse ressursidomeeni vastavalt `mime.json`-is määratud Content-Type-i, seejärel avaldab `www/`. Ressursidomeen peab lubama peamisel saidil cross-origin lugemist; peamise saidi Cookie ulatus tuleb ressursidomeeni välistada. HTML- ja SEO-failid jäävad peamisele saidile.

Avaldamise seaded kirjutatakse faili `site/site.nt`; režiimi vahetamisel edastatakse ainult režiimi nimi.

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

- `out` on kolme režiimi ühine väljundi juurkatalog. `ui_dir` määrab komponentide kataloogi, `from` määrab lähtekieli.
- `page.prefix` määrab ressursi asukoha, vaikimisi `/a/`. Muutes `/static/`-iks kirjutatakse ressursid samuti katalogisse `page/static/`.
- `s3.prefix` – sisestage eraldiseisev ressursidomeen ja asukoht. Asendage näitedomeen enne avaldamist. `s3.extensionless` väärtusega `false` säilitatakse failide algne laiend.
- Mõlemas veebilehe režiimis saab määrata `ext: .html` lehe laiendi säilitamiseks ja `cdn_out` eraldi ressursi väljundkataloogi määramiseks. Väljundkatalog lahendatakse töökatalogu suhtes; ehitamisel puhastatakse, kasutage spetsiaalset kataloogi.
- Ülemisel tasemel `tran: true` määramine lubab ehitamise eelse inkrementaalse tõlke, vaikimisi kehtestatud.

`publish` viitab JS konfiguratsioonile samas kaustas kui `site.nt`, laaditakse ehitamisel. Allpool olev näide pakib Page'i sõltuvused ja lubab S3-i laadida määratud versiooni `icode`-i jsDelivri kaudu. Kui Page kasutab sama kaardistust, lisage ekspordi objektile `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-i võtmed võivad täpselt sobitada mooduleid või kasutada lõpus `/`-ga pakendieelliitu, et sobitada alamraasusid. Eellii kaardistuse väärtus peab samuti lõppema `/`-ga. Kaardistuse määramata jätmisel pakitakse kohalikud sõltuvused. App pakib sõltuvusi alati.
- Vaikimisi kirjutatakse ainult ketasse. Ehitamise ajal üleslaadimiseks lisage JS konfiguratsiooni `s3`-le `async upload(key, buf, mime)`. Kirjutage `buf` muutmata objektile `prefix + key`, Content-Type määrtuks `mime`. Ehitaja ootab üleslaadimise lõpetamist; ebaõnnestumisel tuleb visata erand. Tagastusväärtus nimepannas osale.
- Ressursinimi tuleneb lõppsisu hashist. Ehitaja töötleb esmalt viidatud faile, seejärel kirjutab viited ümber ja arvutab ülemiste failide hashi. Kui blokid moodustavad tsüklit, ehitamine ebaõnnestub ja loetletakse viidete ahel.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` või `-c` määrab saidikonfiguratsiooni; vaikimisi loeb `site/site.nt`.
- `--preview` käivitab ehitamise järgselt eelvaatesa; kuulda aadress määratakse `preview.host` ja `preview.port` abil.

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

## Programmeerimisliides

Iga alamkäsu moodul asub kataloogis `@webc.site/cli/cmd/`. Vaikeeksport on funktsioon, mis võtab vastu valikute objekti või positsioonilised parameetrid; parameetrite nimed vastavad vastavate käsurea valikute madashälmivormile.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` loob komponendi kataloogi ja tagastab selle absoluutse tee.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Vaikeparameetrid on `comp` tühjalt, `port` väärtusega `3000` ja `host` väärtusega `127.0.0.1`. Tagastab `{ web, url }`; kogu saidi režiimis sisaldab tulemus ka normaliseeritud `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Vaikeväljund on `dist/dl` ning tagastatakse `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Vaikeks lugemiskohaks on `dist/dl` ja väljundkohaks `dist/pub`; paketi nimi on `@webc.site/ui`. Tagastab `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Vaikeallikas on `@webc.site/ui` ja väljundkoht `src/ui`. `fetchFn` võimaldab asendada võrgupäringud ning `cdn_li` määrab CDN-i võõrustajate loendi. Tagastab `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Vaikeks skaneeritavateks kataloogideks on `['ui']`, režiimiks `prod` ja väljundkohaks `dist/i18n`. Tagastab `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kui `clear` on tõene, tagastatakse `{ cleared }`; vastasel juhul tagastatakse SDK tõlketulemused. `on_progress(ev)` võtab vastu edasiminekusündmuse, mille väljad on `kind`, `done`, `total`, `hit`, `fail`, `out` ja `msg`. Moodul eksportib ka `progressRender(plain, out)`, mis tagastab edasiminekut kuvava tagasisidefunktsiooni.
- `cmd/site.js`: `site(cwd)` tagastab saidi koostamisülesande, millesse on konfigureeritud tõlke- ja komponentide avaldamise tagasisidefunktsioonid. Ülesannet saab ahelal edasi seadistada ja seejärel kutsuda `build()`.

Valikute vaikeväärtused on koondatud faili `@webc.site/cli/const.js` ning hõlmavad `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` ja `DEFAULT_RETRY`.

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

`webc i18n --s3` käivitamisel laaditakse [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) abil keelepakk sisu hashi järgi üles; `--suffix` määrab, kas kirjutatakse laiendiga või laiendita objekt.
