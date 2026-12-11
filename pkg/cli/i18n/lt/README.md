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

Dviejų žingsnių nepriklausomų komponentų statyba be npm priklausomybių ir jų atsisiuntimas į tikslinį katalogą:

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

### `site`

Sukurti viešinamą statinę komponentų demonstravimo svetainę; išvesti daugiakalbius HTML failus, `/ls/<lang>.json`, komponentų nepriklausomus demonstravimo kalbos paketus `/i18n/demo/<Comp>/<lang>.js` ir internetinių komponentų viešinimo paketą `/c/`.

- `--ui-dir`: komponentų bibliotekos šakninis katalogas, numatyta `ui`
- `--site-dir`: demonstracinio tinklalapio šaltinių katalogas, numatyta `site`
- `--conf, -c`: svetainės konfigūracijos failo kelias; pagal nutylėjimą skaitomas `<site-dir>/site.nt`
- `--from`: šaltinės kalbos kodas, numatyta `zh`
- `--ext`: maršrutų nuorodų plėtinys (pvz., `.html` arba tuščias ežė)
- `--out`: išvedimo katalogas, numatyta `dist/site`
- `--suffix`: turinio hash kalbos paketo failo pavadinimo prieskyris, numatyta `.js`
- `--s3`: pagrindinės svetainės gamybos kalbos paketus per [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) įkelti į objektinę saugyklą; pagal nutylėjimą – `false`
- `--tran`: prieš kuriant paleisti `tran` inkrementinį vertimą (jei šakniniame aplanke yra `i18n.nt`, atlikti visapusišką vertimą pagal jo taisykles); pagal nutylėjimą – `false`
- `--preview`: sukūrus paleisti vietinį HTTP peržiūros serverį (su 404 klaidos nukreipimu); pagal nutylėjimą – `false`
- `--port`: vietinės peržiūros portas, numatyta `4173`
- `--host`: vietinės peržiūros šeimininko adresas, numatyta `127.0.0.1`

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
