# @webc.site/cli

`webc` komandos eilutės įrankis, atsakingas už komponentų šablonų generavimą, karšto atnaujinimo derinimą, nepriklausomų Web komponentų dviejų žingsnių kūrimą, komponentų sinchronizavimą remiantis Git ir santykiniais kelių minkštosiomis nuorodomis, daugikalbių vertimų kompiliavimą bei statinių demonstravimo svetainių kūrimą.

Kiekvienas subkomandas kartu veikia kaip modulis, eksportuojamas pagal kelią, todėl jį galima programiškai kviesti iš Node arba Bun scenarijaus.

## Įdiegimas

Įdiekite globalų komandinės eilutės įrankį (pirmiausia būtina įdiegti [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Naudojimas

Sukurkite ir peržiūrėkite vieną komponentą arba pilną demonstracinę svetainę:

```sh
# Generuoti komponentą, stilius, terminus ir demonstravimo šabloną aplanko ui/Alert viduje
webc new Alert

# Paleisti visos bibliotekos demonstracinio puslapio plėtros serverį
webc dev

# Paleisti vieno komponento derinimo serverį
webc dev Copy
```

Dviejų žingsnių nepriklausomo komponento kūrimas arba minkštųjų nuorodų komponentų sinchronizavimas iš tėvinio katalogo `webc` saugyklos.

```sh
# Pirmas žingsnis: ui/ kompiliuoti į skaitinus, santykiniais keliais, be npm priklausomybių atsisiuntino komponentus (dist/dl)
webc dl

# Antras žingsnis: iš dist/dl generuoti kompaktuotus ir URL importui tinkamus produktus, skirtus CDN/npm publikavimui (dist/pub)
webc pub

# Tėviniame kataloge klonuokite arba atnaujinkite ../webc, nuskenuokite projekto nuorodas ir sukite komponentų bei jų perduodamų priklausomybių minkštąsias nuorodas į ext/webc
webc add

# Aiškiai nurodykite komponentus, kuriems sukurti minkštąsias nuorodas, arba praleiskite git pull ir naudokite vietinę saugyklą
webc add Copy --no-pull
```

Vertėti ir sukurti demonstravimo svetainę arba kalbos paketą:

```sh
# Patikrinti .nt sintaksę ir per @i18n.site/sdk atlikti prieauginį vertimą
webc tran

# Tik kompiliuoti kalbos paketą į dist/i18n
webc i18n

# Sukurti nepriklausomą demonstravimo svetainę (sinchroniškai eksportuoti /c/ internetinių komponentų paketą ir pagal komponentus tingiai įkeliamus demonstravimo kalbos paketus); galima paleisti vietinę peržiūrą
webc site --preview
```

## Komandų eilutės argumentai

### `new <name>`

Pirma raidė nustato šablonio tipą. Esantys katalogai nebus perrašyti.

- `webc new motionCurve` naudoja mažąją kupiniškąją rašybą, generuoja gryną skriptų įeinamąjį punktą `_.js` ir šiam laikui atidėto paskelbimo `i18n/<from>/README.md`.
- `webc new Alert` naudoja didžiąją kupiniškąją rašybą, generuoja komponento įeinamąjį punktą, stilius, aprašymo dokumentaciją, komponento žodyno įrašą ir nepriklausomą demonstraciją.

- `<name>`: privalomas padeties argumentas, komponento pavadinimas
- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatyta `ui`
- `--from`: šaltinės kalbos kodas, numatyta `zh`
- `--cat`: į `site/compGroup.js` įrašomas kategorijos pavadinimas (mažosios kuprinės pavadinimai pagal nutylėjimą priskiriami į `cat_js`)

### `check`

Vienieingai vykdoma stilių vienetų patikra, repositojaus statinių taisyklių apsauga, `ext/webc` simboliškų nuorodų patikra (esant, patikrinama pagal tėvų katalogą `../webc/ui`) ir `knip`. Pakludų atveju procesas baigiamas nuliui nelygiu baigimo kodu.

### `dev [comp]`

Paleisti izoliuotą vieno komponento derinimo arba demonstravimo svetainės kūrimo serverį.

- `[comp]`: pasirinktinis komponento pavadinimas; jei nenurodytas, paleidžiama visos svetainės parodinė tarnyba
- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatytoji vertė `ui`
- `--site-dir`: demonstracinio tinklalapio šaltinių katalogas, numatyta `site`
- `--conf, -c`: svetainės konfigūracijos failo kelias; pagal nutylėjimą skaitomas `<site-dir>/site.nt`
- `--from`: šaltinio kalbos kodas, numatytoji vertė `zh`
- `--port`: Web derinimo uostas, pagal nutylėjimą `3000`
- `--host`: prieklausos adresas, numatytoji vertė `127.0.0.1`

### `dl`

Pirmojo žingsnio kompiliavimas: komponentų katalogą sukompiliuoti į skaitomą, be npm priklausomybių, nepriklausomą ESM katalogą (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, bendrinė vykdomoji aplinka `_/` ir `manifest.json`).

- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatytoji vertė `ui`
- `--from`: šaltinio kalbos kodas, numatytoji vertė `zh`
- `--out`: išėjimo katalogas, numatytoji vertė `dist/dl`
- `--tran`: prieš kompiliavimą vykdyti `tran` inkrementinį vertimą, numatytoji vertė `false`

### `pub`

Antrojo žingsnio kompiliavimas: skaityti tik `dl` išėjimo katalogą, sukurti dviejų sluoksnių paskelbimo pakuotę, kurios šaknyje – suspaustas `<Comp>.js` (įterptas CSS, su deduplikacija suskeltas `svg/<hash>.js`, vieno komponento katalogas `i18n/<Comp>/<lang>.js`), o taip pat `dl/` pokatalogas.

- `--dl`: pirmojo žingsnio kompiliavimo rezultato katalogas, numatytoji vertė `dist/dl`
- `--out`: paskelbimo pakuotės išėjimo katalogas, numatytoji vertė `dist/pub`
- `--name`: sukurto `package.json` pakuotės pavadinimas, numatytoji vertė `@webc.site/ui`
- `--ver`: nurodyti pakuotės versijos numerį; jei nenurodytas, nuskaityti iš dabartinio darbo katalogo `package.json` arba naudoti `0.1.0`

### `add [comp..]`

Tėviniame šeimininko projekto kataloge automatiškai klonuoja arba greitai atnaujina `webc` saugyklą (numatytasis – `../webc`), nuskenuoja projekto šaltinį ir per `site.nt` įjungtas įskiepiasias peržiūras, o reikalingus komponentus bei jų perduodamas priklausomybes santykinių kelių minkštosiomis nuorodomis susieja su `ext/webc`. Jei darbo srityje yra neišsiųstų pakeitimų arba jungtis neaktyvi, išsaugoma vietinė kopija ir tęsiama minkštųjų nuorodų sinchronizacija.

- `[comp..]`: neprivalomas pozicinis parametras; nepranešus automatiškai nuskenuojamos projekto nuorodos, o nurodžius pagal pateiktus komponentus ir jų perduodamas priklausomybes sukuriama minkštoji nuoroda
- `--ext, --out`: tikslinis išorinių komponentų katalogas, numatytasis – `ext/webc`
- `--from`: tiesiogiai nurodo vietinį `ui` katalogą ir praleidžia `git clone` bei `git pull`
- `--repo`: Git saugyklos adresas, naudojamas `webc` klonuojant, numatytasis – `https://atomgit.com/anydb/webc.git`
- `--site-dir`: katalogas, skirtas nuskenuoti svetainės konfigūraciją su įjungtomis įskiepiomis peržiūromis ir įėjimo tašką, numatytasis – `site`
- `--pull` / `--no-pull`: ar vykdyti `git pull`, kai tėviniame kataloge jau yra `webc` saugyklos, numatytasis – `true`
- `--list`: išvardija minkštosiomis nuorodomis susietus komponentus ir jų būsenas
- `--check`: patikrina, ar nėra pakibusių, klaidingų ar konfliktuojančių minkštųjų nuorodų; aptikus problemų baigiasi ne nulinės būsenos kodu
- `--prune`: pašalina minkštąsias nuorodas, kurių nebesaito projekto šaltinis ar perduodamos priklausomybės

Daugiakalbiai komponentai santykiniu importu naudoja `$i18n/_.js` priklausomybę. `webc dl` kompiliuoja komponento įėjimo tašką, jį nurodomus pagalbinius JS modulius ir `default.js` esančias `$i18n` makrokomandas. `webc add` automatiškai susieja šį modulį su jo perduodomomis priklausomybėmis; norint susieti tik jį, naudokite `webc add '$i18n'`. Paskelbus į CDN, atitinkamas failas – `$i18n.js`.

### `site [mode]`

Sukūrimo režimui pasirinkti naudojama `webc site app`, `webc site page` arba `webc site s3`. Nenurodžius, sukuriamas `page`. Sandėlyje vietoje `webc site` galima naudoti `bun site`.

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

- `app` tinka mobiliųjų įrenginių WebView. Įėjimas naudoja `#/zh/doc/dev` pavidalo maršrutus. Puso duomenys, demonstracijos, terminai ir kodų priklausomybės sutinkamos į vieną JS failą. Stiliai įterpti į paketą, naudojami sistemos šriftai. Verslo API vis tiek teikia aplikacija.
- `page` visas `page/` iškeliauja į svetainės šakninį katalogą. Serveriui reikia `/zh/doc/dev` atvaizduoti į `/zh/doc/dev.html`. Svetainos viduje navigacija pagal poreikį krauna JSON. Išlaikomi 404, RSS, svetainės žemėlapis, piktogramos ir `/c/` komponentų paketai.
- `s3` yra kuriamas tik atmintyje. Resursų domenas teikia resursus su hšiumis bei `<hash>.md` turinį, pagrindinis domenas – puslapius, indeksą ir svetainės žemėlapį. Resursų domenas turi leisti pagrindinei svetainei skaityti iš skirtingo kilmės šaltinio. Pradinis puslapis naudoja `index.html`, kiti – tiesiogiai objekto raktus, pvz., `zh`, `zh/doc/dev`. Senosios nuorodos `/zh/` per 301 nukreipiamos į `/zh`, išlaikant užklausos parametrus.

Abi internetinio darbo režimai svetainės šakniniame kataloge paskelbia [llms.txt](https://llmstxt.org/) ir `sitemap.xml`. Modelis kalbą parinkia iš `/llms.txt`, o atitinkamą Markdown turinį ieško `/zh/llms.txt`. Paieškos sistemai tereikia pateikti `/sitemap.xml` – jame išvardyti kiekvienos kalbos gzip fragmentai. `page` turinio adresas turi pavidalą `/zh/doc/dev.md`, o `s3` turinio adresas sudaromas iš `s3.prefix` ir failo pavadinimo. Įsitikinkite, kad turinys būtų viešai skaitomas.

Paskelbimo nustatymus įrašykite į `site/site.nt`, kur `url` naudojamas generuoti kanoninius adresus ir absoliučius nuorodas indeksuose.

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

- `out` nurodo `page` ir `app` išvesties šakninį katalogą. `from` nurodo šaltinę kalbą, naudojamą skenuojant puslapius ir verčiant.
- `lang.default` – kalba, naudojama, kai lankytojo kalba nesutampa, numatytoji reikšmė `en`, turi būti svetainės palaikoma kalba; `lang.order` nurodo kalbos meniu prioriteto tvarką.
- Kai jau paskelbtų puslapių vertimai trūksta, yra tuščia arba pažymėti kaip juodraščiai, surinkimo metu vienu metu išvardijami visi trūkstantys elementai ir išlaikomas ankstesnis paskelbimo katalogas.
- `page.prefix` nurodo išteklių kelią; numatyti – `/a/`. Pakeitus į `/static/`, išteklių įrašoma ir į `page/static/`.
- `s3.prefix` – atskiro išteklių domeno ir kelio įrašymas. Paskelbdami pakeiskite pavyzdinį domeną. `s3.extensionless` nustatant į `false` išlaikomi originalūs failų plėtiniai.
- `page` galima nustatyti `cdn_out` nurodant atskirą resursų išvesties katalogą. Išvesties katalogas interpretuojamas atžvilgiu darbo katalogo; statymo metu jis valomas, todėl naudokite skirtą katalogą.
- Viršutiniame lygmenyje nustatykite `tran: true`, kad prieš vietinį statymą paleistumėte inkrementinį vertimą. S3 režimas skaito tik esamus vertimus.

`publish.js` ir `site.nt` yra tame pačiame kataloge ir įkeliami perinimo metu. Toliau pateiktame pavyzdyje Page pakuoja priklausomybes, o S3 iš jsDelivr įkelia nurodytą `lang` versiją. Jei Page taip pat naudoja tą pačią mappingą, eksporto objekte pridėkite `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` raktai gali tiksliai atitikti modulį arba paketo priešdėliu, baigiamu `/`, atitikti pokielių kelius. Priešdėlio žemėlapio reikšmės taip pat turi baigtis `/`. Žemėlapio nebuvus, vietinės priklausomybės paketuojamos. App visada paketuoja priklausomybes.
- `publish.js` faile nustatykite `s3.publish(assets, pages)`. Kūrėjas atmintyje surenka visą sąrašą ir laukia, kol bus baigtas paskelbimo atgalinio skambučio vykdymas. Abiejose objektų grupėse raktas – kelias, o vertė – `[Buffer, MIME tipas]`. Jei atgalinis skambutis nenustatytas, vykdomas tik kūrimas.
- S3 pagal kalbą generuoja ir suspaudžia HTML. Puslapiai per fiksuotą `/B.js` įkelia stilius, importuoja žemėlapius ir verslo skriptus. Daugiakalbiai nuorodos įrašomos svetainės žemėlapyje.
- Skelbiant nustatykite `Content-Type` pagal objekto tipą. Pirmiausia įkelkite maišos išteklius. Pirmojo prijungimo metu pirmiausia įrašykite `B.js`, tada paprastus puslapius ir pradinį puslapį. Vėlesnių skelbimų metu po pradinio puslapio perjunkite `B.js`. `/B.js` nustatykite `Cache-Control: no-store` ir užtikrinkite, kad CDN bei serverio darbiniai gijos praleistų talpyklą.
- `webc site s3 --preview` tiesiogiai iš atminties pateikia puslapius ir statinius išteklius, praleisdamas paskelbimo atgalinį skambutį. Išskyrus šakninį kelią, adresai, baigiantys skersbrūkšniu, su 301 kodu nukreipiami į adresą be galinio skersbrūkšnio, išsaugant užklausos parametrus.
- Išteklių pavadinimai gaunami iš galutinio turinio šiušos. Sukūrimo įrankis pirmiausia apdaroja cituojamus failus, tada perrašo citatas ir skaičiuoja aukštesnio lygio failų šiuzes. Kai fragmentai sudaro ciklą, sukūrimas nesisekmingas ir išvardijama citatų grandinė.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` arba `-c` nurodo svetainės konfigūracijos failą; numatyta – skaityti `site/site.nt`.
- `--preview` sukūrus paleidžia peržiūros tarnybą; klausos adresas nustatomas pagal `preview.host` ir `preview.port`.

### `i18n`

Nuskenauti visus komponentų įrašus kataloge, sukompiliuoti ir sugeneruoti kalbos paketus – plėtros režime pagal komponento modulį arba gamybos režime pagal turinio hash.

- `--dir`: skenuojamų katalogų masyvas, numatyta `['ui']`
- `--from`: atsargaus režimo šaltinės kalbos kodas, numatyta `zh`
- `--mode`: kompiliavimo režimas, palaikomi `prod` ir `dev`, numatyta `prod`
- `--suffix`: gamybos paketo failo pavadinimo prieskyris, nustatius tuos eilutę išvedamas plikas hash pavadinimas, numatyta `.js`
- `--out`: vietinis išvedimo katalogas, numatyta `dist/i18n`
- `--s3`: gamybinius kalbos paketus įkelti į objektų sandėlį ir grąžintą nuorodą įrašyti į `lang_map`, numatyta `false`
- `--tran`: prieš kompiliavimą iššaukti `tran` įrašų vertimui, numatyta `false`
- `--include-demo`: ar įtraukti `demo` katalogo įrašus, numatyta `false`

### `tran`

Pirmiausia [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) patikrinti vienlygio `.nt` sintaksę ir interpoliacijos kintamuosius, tada iššaukti [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) įrašų ir dokumentacijos vertimui.

- `--dir`: vertini katalogų masyvas, tuščiaus ir esant `i18n.nt` atveju vykdoma pagal konfigūracijos failo taisykles
- `-c, --conf`: nurodyti užduoties konfigūracijos failo kelį
- `--from`: šaltinės kalbos kodas, numatyta `zh`
- `-t, --to`: nurodyti tikslinių kalbų kodų masyvą, palaikomas kableliu atskirimas arba kartotinis perdavimas
- `--api-conf`: modelio API konfigūracijos failo kelias (numatytai skaitoma `I18N_API_CONF` arba sistemos konfigūracijos katalogas `i18n.site/api.nt`)
- `-j, --jobs`: globali vertimo lygiagrečiųjų viršutinė riba
- `--theirs`: esant Git konfliktų žymėjimams prioritetas suteikiamas įsijungimo pusei, numatyta `false`
- `--purge`: išvalyti tikslinio katalogo vertimo kešą ir baigti veikimą neiššaukus vertimo API, numatyta `false`
- `--check`: prieš vertimą vykdyti `.nt` struktūros patikrinimą, galima praleisti su `--no-check`, numatyta `true`
- `--plain`：Priverstinai išvedamas vertimo progreso rodymas eilutėmis; pagal numatytuosius nustatymus terminale automatiškai atnaujinamas progreso juostos rodinys; pagal numatytuosius nustatymus – `false`
- `--quiet`：išjungia realaus laiko vertimo progreso rodymą, pagal nutylėjimą `false`
- `--retry`: kai kuriems failams nepavykus, automatiškai atliekamų papildomų bandymų skaičius, pagal nutylėjimą `3`

## Programavimo sąsaja

Kiekvieno subkomandos modulis yra kataloge `@webc.site/cli/cmd/`. Numatytasis eksportuojamos funkcijos argumentas – parinkčių objektas arba poziciniai parametrai; parametrų pavadinimai atitinka atitinkamų komandos eilutės parinkčių brūkšnelių (snake_case) formą.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` – sukuria komponento katalogą ir grąžo jo absoliutųjį kelią.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, numatytoji `comp` – tuščia, `port` – `3000`, `host` – `127.0.0.1`. Grąžinamas `{ web, url }`, o pilnos svetainės režime – taip pat su-normalizuotas `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Numatytoji išvestis – `dist/dl`. Grąžinamas `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Numatytai skaityma iš `dist/dl`, išvestis – `dist/pub`, paketo pavadinimas – `@webc.site/ui`. Grąžinamas `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` – klonuoja arba atnaujina tėvinio katalogo `webc` saugyklą ir santykinių kelių minkštosiomis nuorodomis susieja komponentus bei perduodamas priklausomybes, grąžina `{ created, skipped, repo, action }`; taip pat eksportuoja `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` ir būsenos konstantas `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Numatytoji skenuojama kataloga – `['ui']`, režimas – `prod`, išvestis – `dist/i18n`. Grąžinamas `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kai `clear` yra teisinga, grąžinamas `{ cleared }`; priešingu atveju – SDK vertimo rezultatas. `on_progress(ev)` priima progreso įvykį, kurių laukai: `kind`, `done`, `total`, `hit`, `fail`, `out` ir `msg`. Modulis taip pat eksportuoja `progressRender(plain, out)`, grąžinantį progreso atvaizdavimo skambučio funkciją.
- `cmd/site.js`: `site(cwd)` grąžo svetainės kūrimo užduotį, kuriai jau priskirti vertimo ir komponentų paskelbimo skambučiai; toliau galima grandinėiniu būdu nustatyti papildomas parinktis ir pavadinti `build()`.

Nustatymų numatytosios reikšmės sutelktos `@webc.site/cli/const.js`, įskaitant `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` ir `DEFAULT_RETRY`.

## Konfigūracijos failas

### Vertimo užduoties konfigūracija `i18n.nt`

Vykdyti `webc tran` nenusirodžius `--dir` atveju darbo kataloge ieškoma `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skenuotino `i18n` katalogo kelias arba šablono požymiai
- `from`: šaltinės kalbos kodas
- `to`: tikslinių kalbų kodų sąrašas, praleidus vertimas atliekamas į visas palaikomas kalbas

Modelio API konfigūracija `api.nt`, terminų žodynas `i18n.term.nt` ir vertimo kešo mechanizmas valdomi per [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektų sandėliavimo įkėlimo aplinkos kintamieji

Paleidus `webc i18n --s3`, kalbų paketai per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) įkeliami pagal turinio šiušą; `--suffix` nulemia, ar rašomi objektai su plėtiniais, ar be plėtinių.
