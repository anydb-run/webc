# WebC · Tinklalapių komponentų karkasas

Minimalistinė, karkaso neapimanti funkcinių tinklalapių komponentų sistema ir kelių kalbų statinių svetainių kūrimo įrankių virtinė.

Kiekvienas modulis saugomas atskirame kataloge, kuriame yra šaltinis, stiliai, kelių kalbų įrašai ir peržiūros prieigos taškai. Modulis gali būti sukurtas kaip natūralus ESM produktas be jokių npm priklausomybių, kurį galima tiesiog atsisiųsti ir modifikuoti arba importuoti naudojant internetinį adresą.

Kompiliuotojas naudoja [Yuku](https://www.npmjs.com/package/yuku), kad atpažintų ir perrašytų `$i18n` kvietimus. Kuriant programą žodžiai imami pagal klavišų pavadinimus, skelbiant – pagal indeksus, o pakeitus kalbą sąsajos tekstas atnaujinamas vietoje.

## Greita pradžia

Įdiekite globalią komandinės eilutės priemonę (pirma reikia įdiegti [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Pradėkite svetainę, sukurkite komponentus, peržiūrėkite juos vietoje, importuokite reikiamus bendruosius komponentus ir sukurkite statinę svetainę:

```sh
# Darbo srities kataloge inicijuokite naują svetainę (vienalaikis webc ir skill klonavimas/atnaujinimas bei automatinis minkštųjų nuorodų sukūrimas)
webc init my-site

# Naujo komponento skelmo sukūrimas
webc new Alert

# Paleiskite demonstracinę svetainę arba atskiro komponento peržiūrą (apsilankykite http://127.0.0.1:3000)
webc dev
webc dev Copy

# Atsisiųskite bendruosius komponentus ir jų priklausomybes į ext/webc (nedarant pakeitimų package.json)
webc add Copy Toast

# Dviejų žingsnių būdu sukurkite atskirą komponentų paketą (dist/dl – galima atsisiųsti šaltinį, dist/pub – importas internetu ir npm paketas)
webc dl
webc pub

# Sukurkite ir peržiūrėkite statinę svetainę
webc site --preview
```

Antrajame žingsnyje sukurtą produktą taip pat galima importuoti tiesiogiai naršyklėje arba frontendo kode (grynai stiliaus komponentai importuojami tik dėl šalutinio poveikio):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Kurant WebC šaltinio saugykloje:

```sh
bun i
bun dev
bun test
```

## Dokumentacijos navigacija

Greita pradžia:

- [Svetainės kūrimas ir plėtra](./start/init.md): priemonių diegimas, svetainės paleidimas, katalogų paskirtys ir vietinio kūrimo komandos
- [Svetainės konfigūracija ir dokumentacijos struktūra](./start/site.md): `site.nt` maršrutai, `index.nt` bei `name.md` grupavimas ir šablonų perrašymas
- [Komponentų pakartotinis naudojimas ir minkštųjų nuorodų valdymas](./start/add.md): bendrųjų komponentų pakartotinis naudojimas kuriant minkštąsias nuorodas su `webc add` ir perduodant priklausomybes

Komponentų kūrimas:

- [Komponentų kūrimo procesas](./guide/dev.md): keturių lygių pakartotinio naudojimo architektūra, karkaso kūrimas, logikos rašymas ir priėmimo procesas
- [Stilių ir sklandaus dizaino taisyklės](./guide/styl.md): bazinės `Lg`/`Bg`/`Btn` sistemos, klasių pavadinimų konfliktų išvengimas ir skystojo stiklo dizaino taisyklės
- [Demonstracijų rašymo ir derinimo vadovas](./guide/demo.md): peržiūra be užpakalinės sistemos, kalbų pasirinkimas pagal poreikį, šiltasis atnaujinimas ir patikros sąrašas naršyklėje
- [Kelių kalbų sistema kompiliavimo metu ir dokumentacijos taisyklės](./guide/i18n.md): įrašų formatas, `$i18n` makrokomanda, dinamiškų duomenų šaltinių atnaujinimas ir automatinis vertimas su `webc tran`
- [Komponentų puslapis](../../ui/): peržiūrėkite visus paskelbtus modulius ir interaktyvias demonstracijas realiuoju laiku

Kūrimas ir bendradarbiavimas:

- [Dviejų žingsnių komponentų platinimas ir importas internetu](./ship/pack.md): `webc dl`, `webc pub`, importas naudojant interneto URL ir atskirų įrašų kompiliavimas
- [Statinių svetainių kūrimas ir diegimas](./ship/deploy.md): trys režimai – `page`, `s3` ir `app`, indekso generavimas bei patikra prieš pateikimą
- [Bendradarbiavimas su dirbtiniu intelektu ir Skill taisyklės](./ship/skill.md): automatinis `webc.skill` prijungimas, taisyklių sąrašas ir uždaras bendradarbiavimo ciklas

## Paketų struktūra ir katalogai

- [@webc.site/3d](../../pkg/3d/): WGSL šešėlininkų kompresorius, Rspack įkroviklis ir WebGPU patikros įrankis. Išsamiau žr. [trimačių įrankių dokumentacijoje](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): karkaso kūrimo, derinimo, vertimo, dviejų žingsnių platinimo, komponentų atsisiuntimo ir svetainių kūrimo komandinės eilutės priemonės. Išsamiau žr. [komandinės eilutės dokumentacijoje](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n` sintaksės medžio kompiliatorius, priklausomybių skeneris ir `.nt` kalbų paketų patikrintuvas
- [@webc.site/pugc](../../pkg/pugc/): izomorfinis Pug šablonų kompiliatorius, generuojantis serverio HTML ir naršyklės prieauginio DOM modulius
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) papildinys, integruojantis Stylus patikrą, pradžios failų generatorių ir `$i18n` kompiliavimo konvertavimą
- [@webc.site/site](../../pkg/site/): statinių svetainių ir kelių kalbų paketų variklis, pagrįstas Pug ir Markdown. Išsamiau žr. [svetainės kūrimo sąsajos dokumentacijoje](../../pkg/site/i18n/zh/README.md)

Katalogų paskirtys:

- `ui/<modulio pavadinimas>/`: visi moduliai, kuriuos galima savarankiškai nurodyti ir atsisiųsti, skirstomi į grynai JS įrankius (mažosios raidės su didžiąja, pvz., myCamelCase), bazinius stilius (didžiosios raidės, tik stiliaus šalutinio poveikio prieigos taškai) ir interaktyvius, išplanavimo ar trimačius komponentus (didžiosios raidės, su `demo/` ir `i18n/<kalba>/`). Visą sąrašą žr. [komponentų puslapyje](../../ui/).
- `site/`: demonstracinės svetainės surinkimo sluoksnis, kuris remdamasis [site.nt](../../site/site.nt) ir Pug šablonais suformuoja visos svetainės karkasą bei interaktyviąsias salas.

## Dirbtiniam intelektui skirtos Skill taisyklės

Bendro naudojimo standartų saugykloje `webc.skill` renkiamos nuodriąsios taisyklės, skirtos programavimo agentams. Paleidus `webc init my-site` arba žemesniame puslapyje paleidus `bun i` (suaktyvinant `webc hook install`), lygiagrečiai klonuojama arba atnaujinama aukštesnio lygio katalogai `../webc` ir `../skill` ir automatiškai sukuriama santykinė minkštoji nuoroda. Išsamus standartų sąrašas ir bendradarbiavimo procesas pateikiami [„Dirbtinio intelekto bendradarbiavimo ir Skill standartų" dokumente](./ship/skill.md). Prieš pradedant kurti, WebC šakniniame kataloge paleidžiant [`./misc/compList.js`](../../misc/compList.js), galima peržiūrėti esamus komponentus.

## Testavimas ir validavimas

Pašalinėje saugyklos katalogo vietoje paleiskite `bun test` ir `bun run check`. Testai apima `$i18n` perrašymą kompiliavimo metu, priklausomybių ribų izoliaciją, galinių komponentų vykdymo laiką, Markdown/MathML analizatorius, dviejų žingsnių platinimo kūrimą ir statinių svetainių kūrimą. Vertimo ir diegimo naudojimo instrukcijas žr. [kelių kalbų sistemos ir dokumentacijos taisyklių dokumentacijoje](./guide/i18n.md), [statinių svetainių kūrimo ir diegimo dokumentacijoje](./ship/deploy.md) bei [komandinės eilutės dokumentacijoje](../../pkg/cli/i18n/zh/README.md).
