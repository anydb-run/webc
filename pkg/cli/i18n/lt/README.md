# @webc.site/cli

`webc` komandinės eilutės įrankis, skirtas komponentų karkasams generuoti, karštajam atnaujinimui ir derinimui, nepriklausomiems Web komponentams sukurti dviem žingsniais, komponentams atsisiųsti ir įdiegti nenaudojant npm, vertimams į kelias kalbas kompiliuoti bei statinėms demonstravimo svetainėms kurti.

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

Paleidus `webc add api`, įdedamos numatytosios svetainės užklausų, CAPTCHA ir prisijungimo dialogo konfigūracijos. Kiekvienas inicializaciją įsileidžiantis modulis išlaiko savo `default.js`; vietinius pakeitimus atlikus ir moduli pakartotinai įdėjus, pakeitimai išlieka. Nurodžius `--force` vietiniai pakeitimai yra perrašomi. Išsamiau – [visos svetainės inicializacija](https://webc.site/zh/ui/api).

Dviem žingsniais sukuriami nepriklausomi komponentai ir atsisiunčiami į tikslinį katalogą.

```sh
# Pirmas žingsnis: ui/ kompiliuoti į skaitinus, santykiniais keliais, be npm priklausomybių atsisiuntino komponentus (dist/dl)
webc dl

# Antras žingsnis: iš dist/dl generuoti kompaktuotus ir URL importui tinkamus produktus, skirtus CDN/npm publikavimui (dist/pub)
webc pub

# Iš numanytosios npm CDN atsisiųsti Copy ir jos priklausomus komponentus į src/ui (package.json nekeičiama)
webc add Copy

# Pagal poreikį atsisiųsti tik nurodytas kalbas ir pritaikyti šaltinį ar išvesties katalogą
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Specifiniame komponento aplanke sugeneruoti gryno funkcinio komponento karkasą ir kartu sukurti failus `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` bei `demo/i18n/<from>/_.nt`.

- `<name>`: privalomas padeties argumentas, komponento pavadinimas
- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatyta `ui`
- `--from`: šaltinės kalbos kodas, numatyta `zh`

### `dev [comp]`

Paleisti izoliuotą vieno komponento derinimo arba demonstravimo svetainės kūrimo serverį.

- `[comp]`: pasirinktinis komponento pavadinimas; jei nenurodytas, paleidžiama visos svetainės parodinė tarnyba
- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatytoji vertė `ui`
- `--site-dir`: demonstracinio tinklalapio šaltinių katalogas, numatyta `site`
- `--conf, -c`: svetainės konfigūracijos failo kelias; pagal nutylėjimą skaitomas `<site-dir>/site.nt`
- `--from`: šaltinio kalbos kodas, numatytoji vertė `zh`
- `--ext`: svetainės maršrutų plėtinio pakeitimas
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

### `add <comp..>`

Iš pirmojo žingsnio `dl` artefaktų atsisiųsti be npm priklausomybių komponentus ir netiesiogines priklausomybes į tikslinį katalogą, nemainant priimančiosios aplinkos `package.json`, o išėjimo kataloge laikant `cache.csv`, kad apsaugotų vietinius rankiniu būdu pakeistus failus (aptikus vietinių pakeitimų, numatyta juos praleisti, neperrašyti).

- `<comp..>`: privalomas pozicinis parameteris; palaiko komponento pavadinimą (`Copy`), pakuotei priskirtą pavadinimą (`@scope/pkg@ver/Comp`) arba internetinį URL
- `--from, --src`: komponento šaltinis; palaikomi npm paketo pavadinimas, vietinis aplankas arba nuotolinė HTTP nuoroda; pagal nutylėjimą – `@webc.site/ui`
- `-o, --out`: tikslinio rašymo katalogas, numatytoji vertė `src/ui`
- `--lang`: nurodyti atsisiunčiamų kalbų kodų sąrašą (rezervo šaltinio kalba visada išlaikoma; jei nenurodyta, atsisiunčiamos visos prieinamos kalbos)
- `--force`: esant vietiniams rankiniu būdu pakeistiems failams, priverstinai perrašyti, numatytoji vertė `false`

Daugikalbiai komponentai per santykinį importą naudoja modulį `$i18n/_.js`. Komanda `webc dl` surenka komponento įėjimo tašką, įėjime cituojamus pagalbininkų JS modulius ir `default.js` makrožymą `$i18n`. Komanda `webc add` šį modulį įdiegia automatiškai; atskirai diegiant naudojama komanda `webc add '$i18n'`, o paskelbus į CDN, atitinkamas failas yra `$i18n.js`.

### `site [mode]`

Sukūrimo režimui pasirinkti naudojama `webc site app`, `webc site page` arba `webc site s3`. Nenurodžius, sukuriamas `page`. Sandėlyje vietoje `webc site` galima naudoti `bun site`.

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

- `app` tinka mobiliųjų įrenginių WebView. Įėjimas naudoja `#/zh/doc/dev` pavidalo maršrutus. Puso duomenys, demonstracijos, terminai ir kodų priklausomybės sutinkamos į vieną JS failą. Stiliai įterpti į paketą, naudojami sistemos šriftai. Verslo API vis tiek teikia aplikacija.
- `page` visą `page/` katalogą išdėsto svetainės šakniniame kataloge. Kiekvienas maršrutas numatyta tvarka sukuria savo katalogo `index.html`; aplankius `/zh/doc/dev` matomas išankstinis dokumentas. Vidinio svetainės navigavimo metu JSON įkeliamas pagal poreikį. Išlaikomi 404, RSS, svetainės žemėlapis, piktogramos ir `/c/` komponentų paketai.
- `s3` pirmiausia `assets/` objektus su `mime.json` nurodytu Content-Type įkelia į atskirą išteklių domeną, paskui paskelbia `www/`. Išteklių domenas turi leisti pagrindinei svetainei skaityti tarp DOMENŲ; pagrindinės svetainės slapukų apimtis turi neapimti išteklių domeno. HTML ir SEO failai lieka pagrindinėje svetainėje.

Paskelbimo nustatymai įrašomi į `site/site.nt`; keičiant režimą nurodomas tik režimo pavadinimas.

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

- `out` – visų trijų režimų bendras išvesties šakninis katalogas. `ui_dir` nurodo komponentų bibliotekos katalogą, `from` – šaltinio kalbą.
- `page.prefix` nurodo išteklių kelią; numatyti – `/a/`. Pakeitus į `/static/`, išteklių įrašoma ir į `page/static/`.
- `s3.prefix` – atskiro išteklių domeno ir kelio įrašymas. Paskelbdami pakeiskite pavyzdinį domeną. `s3.extensionless` nustatant į `false` išlaikomi originalūs failų plėtiniai.
- Abie svetainės režimai gali nustatyti `ext: .html`, kad išlaikytų puslapių plėtinius, ir `cdn_out`, kad nurodytų atskirą išteklių išvesties katalogą. Išvesties katalogas aiškinamas santykinai darbo katalogui ir sukuriant valomas – naudokite skirtą katalogą.
- Viršuje nustačius `tran: true`, prieš sukūrimą vykdomas inkrementinis vertimas; numatyta – išjungta.

`publish` nurodo JS konfigūracijos failą tame pačiame kataloge kaip `site.nt`, įkeliamą sukūrimo metu. Pavyzdy žemiau Page paketuoja priklausomybes, o S3 iš jsDelivr įkelia nurodytą `icode` versiją. Jei Page taip pat naudoja tą patį žemėlapį, eksporto objekte pridėkite `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` raktai gali tiksliai atitikti modulį arba paketo priešdėliu, baigiamu `/`, atitikti pokielių kelius. Priešdėlio žemėlapio reikšmės taip pat turi baigtis `/`. Žemėlapio nebuvus, vietinės priklausomybės paketuojamos. App visada paketuoja priklausomybes.
- Numatyta rašoma tik į diską. Kad sukūrimo metu būtų įkeltas, JS konfigūracijos `s3` pridėkite `async upload(key, buf, mime)`. `buf` nepakeistą rašykite į `prefix + key` atitinkantį objektą, Content-Type nustatykite į `mime`. Sukūrimo įrankis laukia, kol įkėlimas baigiamas; įkėlimo klaidos turi mesti išimtį. Grąžinama reikšmė nedalyvauja vadinime.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Numatytoji `comp` – tuščia, `port` – `3000`, `host` – `127.0.0.1`. Grąžinamas `{ web, url }`; visoje svetainės режиме grąžinama ir normalizuota `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Numatytoji išvestis – `dist/dl`. Grąžinamas `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Numatytai skaityma iš `dist/dl`, išvestis – `dist/pub`, paketo pavadinimas – `@webc.site/ui`. Grąžinamas `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Numatytoji šaltinio vieta – `@webc.site/ui`, išvestis – `src/ui`. `fetchFn` gali pakeisti tinklo užklausas, o `cdn_li` nurodo CDN serverių sąrašą. Grąžinamas `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Numatytoji skenuojama kataloga – `['ui']`, režimas – `prod`, išvestis – `dist/i18n`. Grąžinamas `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kai `clear` yra teisinga, grąžinamas `{ cleared }`; priešingu atveju – SDK vertimo rezultatas. `on_progress(ev)` priima progreso įvykį, kurių laukai: `kind`, `done`, `total`, `hit`, `fail`, `out` ir `msg`. Modulis taip pat eksportuoja `progressRender(plain, out)`, grąžinantį progreso atvaizdavimo skambučio funkciją.
- `cmd/site.js`: `site(cwd)` grąžo svetainės kūrimo užduotį, kuriai jau priskirti vertimo ir komponentų paskelbimo skambučiai; toliau galima grandinėiniu būdu nustatyti papildomas parinktis ir pavadinti `build()`.

Numatytosios parinkčių reikšmės sukauptos modulyje `@webc.site/cli/const.js`: `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` ir `DEFAULT_RETRY`.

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
