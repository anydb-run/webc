# @webc.site/cli

`webc` komandinės eilutės įrankis, skirtas komponentų karkasams generuoti, karštojo atnaujinimo derinimui, dviejų žingsnių savarankiškiems Web komponentams kurti, komponentams atsisiųsti ir įdiegti be npm, vertimams į kelias kalbas kompiliuoti bei Web ir Lynx produkciniams paketams kurti.

Kiekvienas subkomandas kartu veikia kaip modulis, eksportuojamas pagal kelią, todėl jį galima programiškai kviesti iš Node arba Bun scenarijaus.

## Įdiegimas

Įdiekite globalų komandinės eilutės įrankį (pirmiausia būtina įdiegti [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Naudojimas

Sukurkite ir peržiūrėkite vieną komponentą arba pilną demonstracinę svetainę:

```sh
# Sugeneruoti komponentą, stilius, terminus ir peržiūros šabloną ui/Alert kataloge
webc new Alert

# Paleisti visos bibliotekos demonstracinio puslapio plėtros serverį
webc dev

# Paleisti atskiro komponento derinimo serverį su Lynx bundelio servisu ir darbalaukio konteineriu
webc dev Copy --lynx --desktop
```

Dviejų žingsnių nepriklausomų komponentų statyba be npm priklausomybių ir jų atsisiuntimas į tikslinį katalogą:

```sh
# Pirmas žingsnis: ui/ kompiliuoti į skaitinus, santykiniais keliais, be npm priklausomybių atsisiuntino komponentus (dist/dl)
webc dl

# Antras žingsnis: iš dist/dl generuoti kompaktuotus ir URL importui tinkamus produktus, skirtus CDN/npm publikavimui (dist/pub)
webc pub

# Iš numanytosios npm CDN atsisiųsti Copy ir jos priklausomus komponentus į src/ui (package.json nekeičiama)
webc add Copy

# Pagal poreikį atsisiųsti tik nurodytas kalbas ir pritaikyti šaltinį ar išvesties katalogą
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Išversti ir sukurti visą svetainę ar dviejų platformų programėlę:

```sh
# Patikrinti .nt sintaksę ir per @i18n.site/sdk atlikti prieauginį vertimą
webc tran

# Kompiliuoti tik dviejų platformų kalbų paketus į dist/i18n
webc i18n --target all

# Kompiliuoti kalbų paketus ir sukurti Web bei Lynx gamybos artefaktus
webc build --target all

# Sukurti nepriklausomą demonstracinę svetainę (sinchroniškai eksportuoti /c/ komponentų paketą į internetą), todar galima paleisti vietinį peržiūros serverį
webc site --preview
```

## Komandų eilutės argumentai

### `new <name>`

Nurodytame komponentų kataloge sugeneruoti gryno funkcinių komponentų karkasą.

- `<name>`: privalomas padeties argumentas, komponento pavadinimas
- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatyta `ui`
- `--from`: šaltinės kalbos kodas, numatyta `zh`

### `dev [comp]`

Paleisti vieno komponento arba visos parodinės svetainės vystymo serverį.

- `[comp]`: pasirinktinis komponento pavadinimas; jei nenurodytas, paleidžiama visos svetainės parodinė tarnyba
- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatytoji vertė `ui`
- `--from`: šaltinio kalbos kodas, numatytoji vertė `zh`
- `--port`: naršyklės derinimo prievadas, numatytoji vertė `3000` (Lynx tarnyba naudoja `port + 1`)
- `--host`: prieklausos adresas, numatytoji vertė `127.0.0.1`
- `--lynx`: vienu metu paleisti Lynx kompiliavimo vystymo serverį ir `/_webc_reload` automatinio atnaujinimo kanalą, numatytoji vertė `false`
- `--desktop`: įjungti Lynx derinimą ir paleisti `desktop/lynxtron` darbalauktinio derinimo prieklausą, numatytoji vertė `false`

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
- `--from`: komponentų šaltinis; palaiko npm pakuotės pavadinimą, vietinį katalogą arba nuotolinį HTTP adresą, numatytoji vertė `@webc.site/ui`
- `-o, --out`: tikslinio rašymo katalogas, numatytoji vertė `src/ui`
- `--lang`: nurodyti atsisiunčiamų kalbų kodų sąrašą (rezervo šaltinio kalba visada išlaikoma; jei nenurodyta, atsisiunčiamos visos prieinamos kalbos)
- `--force`: esant vietiniams rankiniu būdu pakeistiems failams, priverstinai perrašyti, numatytoji vertė `false`

### `site`

Sukurti paskelbiamą statinę komponentų parodinę svetainę, kiekvienoje kalboje išvesti komponentų sąrašo JSON ir „Markdown" dokumentaciją, be to, prie `/c/` prijungti nepriklausomą paskelbimo pakuotę (įskaitant `/c/dl/`).

- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatyta `ui`
- `--site-dir`: demonstracinio tinklalapio šaltinių katalogas, numatyta `site`
- `--from`: šaltinės kalbos kodas, numatyta `zh`
- `--out`: išvedimo katalogas, numatyta `dist/site`
- `--suffix`: turinio hash kalbos paketo failo pavadinimo prieskyris, numatyta `.js`
- `--s3`: gamybinius kalbos paketus įkelti į objektų sandėlį per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), numatyta `false`
- `--tran`: prieš sukūrimą iš anksto vykdyti `tran` inkrementinį vertimą, numatyta `false`
- `--preview`: po sukūrimo paleisti vietinę HTTP peržiūros paslaugą (su SPA atgaivimo maršrutu), numatyta `false`
- `--port`: vietinės peržiūros portas, numatyta `4173`
- `--host`: vietinės peržiūros šeimininko adresas, numatyta `127.0.0.1`

### `i18n`

Nuskenauti visus komponentų įrašus kataloge, sukompiliuoti ir sugeneruoti kalbos paketus – plėtros režime pagal komponento modulį arba gamybos režime pagal turinio hash.

- `--dir`: skenuojamų katalogų masyvas, numatyta `['ui']`
- `--from`: atsargaus režimo šaltinės kalbos kodas, numatyta `zh`
- `--target`: kompiliavimo tikslas, palaikomi `web`, `lynx` arba `all`, numatyta `web`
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

### `build`

Vykdyti gamybinių kalbos paketų kompiliavimą, `$i18n` abstrakčios sintaksės medžio pakeitimą ir Rsbuild dvigubo produkto sukūrimą.

- `--entry`: įjungimo failo kelias, praleidus automatiškai ieškoma pirmojo komponento `demo/_.js` arba `_.js`
- `--dir`: įrašų skenuojamų katalogų masyvas, numatyta `['ui']`
- `--from`: šaltinės kalbos kodas, numatyta `zh`
- `--target`: sukūrimo tikslas, palaikomi `web`, `lynx` arba `all`, numatyta `web`
- `--suffix`: gamybinio kalbos paketo prieskyris, numatyta `.js`
- `--out`: išvedimo šakninis katalogas, numatyta `dist`
- `--s3`: kalbos paketus įkelti į objektų sandėlį ir viešą URL įterpti į įjungimo konfigūraciją, numatyta `false`
- `--tran`: prieš sukūrimą automatiškai vykdyti `tran`, numatyta `false`
- `--desktop`: sinchroniškai sukurti Lynx produktus ir nukopijuoti `main.lynx.bundle` į `desktop/lynxtron`, numatyta `false`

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

Įjungus `--s3` kalbos paketai įkeliami per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) pagal turinio hash, naudojant `--suffix` nustatoma, ar įrašomas objektas su plėtinimu, ar be prieskyrio.
