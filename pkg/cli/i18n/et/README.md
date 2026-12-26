# @webc.site/cli

`webc` käsureadurija tööriist, mis hõlmab komponentide raamistiku genereerimist, kuumkorrigeerimise silumist, kaheastmelist iseseisvate veebikomponentide ehitamist, Git-ile ja suhtelistele sümboolsetele lingidele toetuvate komponentide sünkroniseerimist, mitmekeelse tõlke kompileerimist ning staatiliste esitlemisvõrgulehtede ehitamist.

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

Kaheastmeline iseseisvate komponentide ehitamine või sümboolse lingiga komponentide sünkroniseerimine vanemkausta `webc` hoiust.

```sh
# Esimene samm: kompileerige ui/ loetavaks, suhtelisteks teedeks ja npm-sõltumatuks allalaaditavaks komponendiks (dist/dl)
webc dl

# Teine samm: genereerige dist/dl'ist tihendatud ja veebis URL-i kaudu imporditav väljand CDN/npm avaldamiseks (dist/pub)
webc pub

# Kloonige või uuendage vanemkausta ../webc, skannige projekti viited ning looge komponentidele ja nende transitiivsetele sõltuvustele sümboolsed lingid ext/webc-kausta
webc add

# Looge sümboolsed lingid täpsustatud komponentidele või jätke git pull vahele, kasutades lokaalset hoiust
webc add Copy --no-pull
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

Esmaspärane täht määrab scaffoldi tüübi. Olemasolevaid kaustu ei kirjuta üle.

- `webc new motionCurve` kasutab camelCase-nimetust, genereerib puhtalt skriptipõhise sissepääsu `_.js` ja hilisemale avaldamisele jäetud `i18n/<from>/README.md`.
- `webc new Alert` kasutab PascalCase-nimetust, genereerib komponendi sissepääsu, stiilid, selgitava dokumentatsiooni, komponendi sissekirje ja iseseiseva demo.

- `<name>`: kohustuslik positsiooniline parameeter, komponendi nimi
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--from`: lähtekeele kood, vaikimisi `zh`
- `--cat`：kirjutab kategoorianime faili `site/compGroup.js` (väike kamel liigitatakse vaikimisi `cat_js`-i)

### `check`

Ühtlustatult täidetakse stiilide ühikute kontroll, repo staatiliste konventsioonide kaitsed, `ext/webc` sümbolilise lingi kontroll (olemasolekul valideeritakse vanemkataloogi `../webc/ui` järgi) ja `knip`. Vea korral väljutatakse nullist erineva väljumiskoodiga.

### `dev [comp]`

Käivita ühe komponendi isoleeritud veaotsing või esitlusvaba veebisaidi arendusserver.

- `[comp]`: valikuline komponendi nimi; jätmata ära käivitatakse kogu portaali esitlus teenus
- `--ui-dir`: komponentide teegi juurkataloog, vaikimisi `ui`
- `--site-dir`: näidusportaali lähtekoodi kataloog, vaikimisi `site`
- `--conf, -c`: veebisaidi konfigureerimise faili asukoht, vaikimisi loeb `<site-dir>/site.nt`
- `--from`: lähtekeele kood, vaikimisi `zh`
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

### `add [comp..]`

Peremeesprojekti vanemkausas kloonitakse või kiirpäratõmmatakse automaatselt `webc` hoiu (vaikimisi `../webc`). Pärast projekti allika ja `site.nt`-iga lubatud sisseehitatud vaadete skannimist loovad vajalikud komponendid ja nende transitiivsed sõltuvused suhteliste teedega sümboolsed lingid `ext/webc`-kausta. Kui töökauses on kommitimata muudatusi või süsteem on võrguväline, hoitakse lokaalset koopiat ja jätkatakse sümboolsete lingide sünkroniseerimist.

- `[comp..]`: valikuline asendiparameeter; jätmisel skannitakse projekti viited automaatselt, määratlemisel loonakse sümboolsed lingid antud komponentide ja nende transitiivsete sõltuvuste põhjal
- `--ext, --out`: väliste komponentide sihtkaust, vaikimisi `ext/webc`
- `--from`: määratleb lokaalse `ui` kausta otse, vahelejättes `git clone` ja `git pull`
- `--repo`: Git hoiu aadress, mida kasutatakse `webc` kloonimisel, vaikimisi `https://atomgit.com/anydb/webc.git`
- `--site-dir`: sisseehitatud vaadete skannimiseks kasutatav saidi konfiguratsioon ja sisepunkt, vaikimisi `site`
- `--pull` / `--no-pull`: kas käivitada `git pull`, kui vanemkauses on juba `webc` hoiu, vaikimisi `true`
- `--list`: loetleb sümboolselt lingitud komponendid ja nende oleku
- `--check`: kontrollib, kas esineb kuhjendatud, vigased või konflikti sümboolsed lingid; erandil väljub mittenullisega olekukoodiga
- `--prune`: puhastab sümboolsed lingid, mida projekti allikas või transitiivsed sõltuvused enam ei viita

Mitmekeelsed komponendid sõltuvad suhtelise sisseviigi kaudu `$i18n/_.js`-ist. `webc dl` kompileerib komponendi sisepunkti, sisepunkti viidatud JS abimoodulid ja `default.js`-is asuva `$i18n` makro. `webc add` seob seda moodulit ja selle transitiivseid sõltuvusi automaatselt; eraldi seose loomiseks kasutage `webc add '$i18n'`, CDNi avaldamisel vastab see `$i18n.js`.

### `site [mode]`

Ehitusrežiimi valimine: `webc site app`, `webc site page` või `webc site s3`. Jätmisel ehitatakse `page`. Repoos saab `webc site` asendada `bun site`-ga.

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

- `app` sobib mobiilsete WebView-de jaoks. Sissemarsruut on kujul `#/zh/doc/dev`. Leheandmed, demod, terminid ja koodi sõltuvused pakitakse üheks JS-failiks. Stiilid on sisseehitatud pakku, kasutades süsteemifonte. Äriinterfeiise pakub endiselt rakendus.
- `page` paigutab kogu `page/`-i saidi juurdikatalogisse. Server peab kaardistama `/zh/doc/dev` asju `/zh/doc/dev.html`-ile. Saidisisesed üleminekud laadivad JSON-i vajadusel. Jätta 404, RSS, saidikaart, ikoonid ja `/c/`-i komponendipakid.
- `s3` ehitatakse ainult mällu. Ressursi domeen pakub hash-ressursse ja `<hash>.md` sisu, põhisait pakub veebilehti, indekseid ja saidikaarte. Ressursi domeen peab lubama põhisaial ristdomeenilist lugemist. Avalehel kasutatakse faili `index.html`, teistel lehtedel aga otse objektivõtmeid nagu `zh`, `zh/doc/dev`. Vanad lingid `/zh/` suunatakse 301-ga aadressile `/zh`, säilitades päringuparameetrid.

Mõlemad veebirežiimid avaldavad saidi juurkataloogis failid [llms.txt](https://llmstxt.org/) ja `sitemap.xml`. Mudel valib keele failist `/llms.txt` ning otsib vastava Markdown'i põhiteksti failist `/zh/llms.txt`. Otsingumootorile piisab faili `/sitemap.xml` esitamisest, mis loetleb iga keele gzip'i jaotised. `page` põhiteksti aadress on kujul `/zh/doc/dev.md` ning `s3` põhiteksti aadress koosneb `s3.prefix`-ist ja failinimest. Veenduge, et põhiteksti saab avalikult lugeda.

Kirjutage avaldamise seaded faili `site/site.nt`, kus `url` kasutatakse kanoniliste aadresside ja indeksi absoluutsete viidete loomiseks.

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

- `out` määrab `page` ja `app` väljundite juurkataloogi. `from` määrab lehtede skaneerimisel ja tõlkmisel kasutatava lähtekeele.
- `lang.default` on keel, mida kasutatakse, kui külastaja keel ei kattu, vaikselt `en`, peab olema keel, mida veebisait toetab; `lang.order` määrab keelemenu prioriteetjärjekorra.
- Kui avaldatud lehtede tõlge puudub, on tühi või on märgitud mustandina, loetleb ehitus korraga kõik puuduvad positsioonid ja säilitab eelmise avaldamise katalogu.
- `page.prefix` määrab ressursi asukoha, vaikimisi `/a/`. Muutes `/static/`-iks kirjutatakse ressursid samuti katalogisse `page/static/`.
- `s3.prefix` – sisestage eraldiseisev ressursidomeen ja asukoht. Asendage näitedomeen enne avaldamist. `s3.extensionless` väärtusega `false` säilitatakse failide algne laiend.
- `page` puhul saab `cdn_out` abil määrata eraldi ressursi väljundkataloogi. Väljundkataloog lahendatakse töödirektori suhtes ning ehitamisel tühjendatakse – kasutage selleks spetsiaalset kataloogi.
- Ülemisel tasemel määratud `tran: true` käivitab kohaliku ehitamise eel järkjärgulise tõlge. S3-režiim loeb ainult olemasolevaid tõlkeid.

`publish.js` ja `site.nt` asuvad samas kausas, neid laaditakse kokkupakkimisel. Allpool toodud näide pakib Page sõltuvused ja lubab S3-l laadida jsDelivrilt määratud versiooni `lang`. Kui Page kasutab samuti sama kaardistamist, lisage eksporti objektis `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-i võtmed võivad täpselt sobitada mooduleid või kasutada lõpus `/`-ga pakendieelliitu, et sobitada alamraasusid. Eellii kaardistuse väärtus peab samuti lõppema `/`-ga. Kaardistuse määramata jätmisel pakitakse kohalikud sõltuvused. App pakib sõltuvusi alati.
- `publish.js`-is on määratud `s3.publish(assets, pages)`. Ehitaja kogub mälus täieliku loendi ja ootab avaldamise tagasisõna lõpetamist. Mõlemad objektigrupid kasutavad võtmena pöörded ja väärtuseks `[Buffer, MIME tüüp]`. Kui tagasisõna pole konfigureeritud, toimub ainult ehitamine.
- S3 genereerib ja komprimeerib HTMLi keelte kaupa. Lehed laadivad kinnitatud `/B.js` kaudu stiilid, importide kaardid ja äriskriptid. Mitmekeelsed lingid kirjutatakse saidikaardile.
- Publitamisel seadke `Content-Type` objekti tüübi järgi. Laadige esmalt üles murdresurssid. Esimese ühendamise korral kirjutage esmalt `B.js`, seejärgi tavalised lehed ja algüheleht. Järgmistel publikatsioonidel lülitage `B.js` algühelehe järel. Määrake `/B.js`-ile `Cache-Control: no-store` ning laske CDN-l ja teenuse töölistel kassett vältida.
- `webc site s3 --preview` pakub lehti ja staatilisi ressursse otse mälust, vahelejättes avaldamise tagasisõna. Juurtee välja, suunatakse kaldjoonega lõppevad aadressid 301 suunamisega vasta aadressile ilma lõppkaldjoonega, säilitades päringu parameetrid.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, kus `comp` on vaikimisi tühi, `port` on `3000` ja `host` on `127.0.0.1`. Tagastab `{ web, url }`; täisrežiim sisaldab lisaks normaliseeritud `conf`-i.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Vaikeväljund on `dist/dl` ning tagastatakse `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Vaikeks lugemiskohaks on `dist/dl` ja väljundkohaks `dist/pub`; paketi nimi on `@webc.site/ui`. Tagastab `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, kloonib või tõmbab vanemkausta `webc` hoiu ja loob suhteliste teedega sümboolsed lingid komponentidele ja transitiivsetele sõltuvustele, tagastab `{ created, skipped, repo, action }`; eksportib ka `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` ning olekukonstandid `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Vaikeks skaneeritavateks kataloogideks on `['ui']`, režiimiks `prod` ja väljundkohaks `dist/i18n`. Tagastab `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kui `clear` on tõene, tagastatakse `{ cleared }`; vastasel juhul tagastatakse SDK tõlketulemused. `on_progress(ev)` võtab vastu edasiminekusündmuse, mille väljad on `kind`, `done`, `total`, `hit`, `fail`, `out` ja `msg`. Moodul eksportib ka `progressRender(plain, out)`, mis tagastab edasiminekut kuvava tagasisidefunktsiooni.
- `cmd/site.js`: `site(cwd)` tagastab saidi koostamisülesande, millesse on konfigureeritud tõlke- ja komponentide avaldamise tagasisidefunktsioonid. Ülesannet saab ahelal edasi seadistada ja seejärel kutsuda `build()`.

Valikute vaikimisi väärtused on koondatud `@webc.site/cli/const.js`-i, sealhulgas `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` ja `DEFAULT_RETRY`.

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
