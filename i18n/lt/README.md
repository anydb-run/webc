# webc

Web ir Lynx platformose veikianti be rėmelių funkcinių komponentų sistema ir kūrimo įrankių grandinė.

Kiekvienas komponentas atskirame kataloge talpina šaltinio kodą, stilius, daugiakalbius žodžių įrašus ir peržiūros įėjimo tašką; kūrimo etape palaikomas natūralios ESM produkto generavimas be jokių npm priklausomybių – jį galima tiesiog atsisiųsti ir modifikuoti arba importuoti per internetinį URL `import`.

Remiantis [oxc-parser](https://www.npmjs.com/package/oxc-parser), kompiliavimo metu `$i18n` kvietimai perrašomi į kalbos paketų prieigą, skaitančią pagal pozicinius indeksus; pakeitus kalbą sąsajos tekstas atnaujinamas vietoje, be puslapio perkrovimo.

Kūrimo metu komponento žodžių įrašai įkeliami pagal poreikį ir palaikomas karštas atnaujinimas; atskirai skelbiami paketai atitinkamas kalbas įkelia pagal komponentą ir poreikį; visos svetainės kūrimas įrašus sujungia pagal kalbą į turinio maišos failus, kuriuos galima įkelti į objektinę saugyklą arba įrašyti į vietinį katalogą.

## Įdiegimas

Globaliai įdiekite komandų eilutės įrankį (pirma reikia įdiegti [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Naudojimas

Sukurkite komponentą, paleiskite demonstracinės svetainės peržiūrą, dviejų žingsnių būdu sukurkite atskiro komponento paketą ir atsisiųskite jį į vartojantįjį projektą:

```sh
# Naujo komponento šablono sukūrimas
webc new Alert

# Visų komponentų demonstracinės svetainės peržiūros paleidimas
webc dev

# Vieno komponento izoliuoto derinimo paleidimas (pasirinktinai galima įjungti Lynx derinimo srautą)
webc dev Copy --lynx

# Pirmas žingsnis: sukurkite skaitinį, be jokių npm priklausomybių, atsisiunčiamą komponentą į katalogą dist/dl
webc dl

# Antras žingsnis: iš dist/dl sukurkite dviejų lygių (internetinio URL ir npm skelbimo) paketą į dist/pub
webc pub

# Iš CDN arba vietinio katalogo atsisiųskite komponentą ir jo priklausomybes be npm į src/ui (pakeitimų package.json nedarant)
webc add Copy Toast -o src/ui

# Visos svetainės gamybos išteklių ir turinio maišos kalbos paketų kūrimas
webc build --target all
```

Antrą žingsnį sukurtą produkciją galima importuoti tiesiogiai naršyklėje ar frontendo kode per internetinį URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Paketų struktūra

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): komandų eilutės įrankis, integruojantis šablonų kūrimą, derinimą, vertimą, dviejų žingsnių kūrimą, atsisiuntimą be npm ir visos svetainės paketavimo procesą
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstrakčiosios sintaksės medžio (AST) kompiliatorius, importuojamų priklausomybių skeneris ir `.nt` kalbos paketų kompiliavimo bei patikros įrankis
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): daugiakalbio būsenos valdymas, globalus tarpinstancinis magistralės kanalas, tarp kortelių transliacija ir abiejų platformų paleidimo laikmo įkėlėjas
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/) papildinys ir demonstracinės svetainės tarpinis modulis, vieningai konfigūruojantis Web ir [Lynx](https://lynxjs.org/) kūrimą
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): naršyklės natūralieji mazgų veiksmai, stilių įterpimas, įvykių susiejimas, iškarpinės ir virtualios slinkties juostos pirminiai veiksmas
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): pagal Lynx Element PAPI suderinti abiejų platformų mazgų pirminiai veiksmas ir pagrindinės bei fono gijų tiltas
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimalistinis grynojo funkcijų reaktyviųjų reikšmių konteineris ir išvestinių prenumeratų pirminiai veiksmas

## Komponentų katalogas

Kiekvienas komponentas yra kataloge `ui/<komponento pavadinimas>/` ir savaime talpina visus paleidimo laikmo bei dokumentacijos išteklius:

- `_.js`: pagrindinis komponento įėjimo taškas, eksportuojantis tvirtinimo funkciją `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stiliai, rašomi komponento šakninės klasės apimtyje, be tarpkomponentinio `@import`
- `i18n/<kalba>/_.nt`: vieno lygio suplokšti raktų–reikšmių įrašai, palaikantys [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) šablonų interpoliaciją
- `i18n/<kalba>/README.md`: komponento aprašymo dokumentacija, kurios pirmos eilutės pavadinimas naudojamas demonstracinės svetainės indekso santraukai
- `demo/`: atskiras peržiūros įėjimo taškas, automatiškai ignoruojamas kuriant atskirą atsisiunčiamą paketą

## Integruoti komponentai

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): konteinerio kortelė su žyma ir kelių eilučių aprašymu
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): vieno paspaudimo kopijavimo mygtukas su būsenos pranešimu ir automatinio atstatymo funkcija
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): išskleidžiamas kalbos parinkiklis
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): tarpplatforminis pritaikytas plaukiojanti slinkties juosta konteineris
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): būsenos perjungimo skirtukų skydelis
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): viršutinė lengvoji pranešimo juosta, palaikanti automatinį uždarymą, eilės keitą ir išėjimą paspaudus Esc

## Vertimo konfigūracija

Vykdant `webc tran` arba perduodant `--tran` kūrimo komandai, `.nt` įrašai ir dokumentacija verčiami naudojant [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Saugyklos šaknies katalogo `i18n.nt` pavyzdys:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: vertimui skenuoti skirtų katalogų vardų šablonas
- `from`: šaltinio kalbos kodas
- `to`: tikslinių kalbų kodų sąrašas; nepateikus, vertimas atliekamas į visus įrankio integruotus tikslinius kalbas

Išsamus kiekvieno subpaketo sąsajų aprašymas ir komandų eilutės visų parametrų sąrašas pateikiami [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentacijoje.
