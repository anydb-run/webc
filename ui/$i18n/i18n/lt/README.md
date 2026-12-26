# Žodyną įkelti pagal poreikį, keičiant kalbą komponentus atnaujinti vietoje

Komponentai tekstą prenumeruoja per `$i18n`. Keli komponentai bendrina dabartinę kalbą, o to paties šaltinio skirtukai sinchronizuojami per `BroadcastChannel`. Jei reikia kalbų pasirinkimo mygtuko, derinkite su [I18n](../../../I18n/i18n/zh/README.md).

## Keisti kalbą

WebC svetainės ir nepriklausomos peržiūros inicializuojamos automatiškai. Jei programą sudarote patys, prieš pridėdami komponentus nustatykite kalbų sąrašą ir šaltinį kalbą. Praleidus trečiąjį parametrą, `init` automatiškai nustato pradinę kalbą.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Paliekant programą pirmiausia iškvieskite `un()`, kad atšauktumėte savo prenumeratą, tada – `unLang()`, kad uždarytumėte tarp-skirtukų kanalą, išvalytumėte talpyklą ir sustabdytumėte žodyno susiejimą. Pakartotinai inicializuojant senoji valymo funkcija neužveria naujos instancijos.
- `init(lang_li, source, initial?)`: nustato galimų kalbų sąrašą ir šaltinį kalbą; praleidus `initial` kalba nustatoma automatiškai. Grąžina valymo funkciją. Iškviečius be parametrų, nutraukiamas stebėjimas, uždaromas kanalas ir išvaloma talpykla.
- `LANG` ir `LANG_LI` atitinkamai žymi dabartinę kalbą ir galimų kalbų sąrašą.
- `langDetect(lang_li, source, candidate?)` nuosekliai tikrina nurodytą kalbą, vietinę saugyklą ir naršyklės nuostatas, o galiausiai pereina prie šaltinės kalbos ar pirmojo sąrašo elemento.
- `onLang(fn)` iškart iškelia funkciją kartą, jei kalba jau yra. Atsijungiant iškvieskite grąžinamą `un()`.
- `setLang(code)` atnaujina dabartinę kalbą ir praneša prenumeratoriams. Nustatant tą pačią kalbą pakartotinai atnaujinimo nevyksta.

## Komponentų tekstas

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` turi apdoroti WebC kompiliatorius. Grąžinamosios funkcijos parametras atitinka komponento šaltinės kalbos `_.nt` raktą. Atsijungiant iškvieskite `un()`. Paleidimo metu ignoruojami seni užklausų atsakymai, gauti prieš keičiant kalbą arba jau atsijungus. Dabartinei užklausiai nepavykus, išlieka jau rodomas tekstas, klaida išvedama į konsolę, o nepavykusios užklausos talpykla išvaloma. Kitą kartą įkeliant tą kalbą užklausa gali būti pakartota. Tiesiogiai įdiegti arba iš CDN importuoti komponentai jau yra sukompiliuoti.

## Įkėlimo būdai

- Visai svetainei naudokite `setPacks(prefix, hash_li)`; `hash_li` eiliškumas atitinka kalbų sąrašą. `setProdLoad(load)` registruoja pasirinktinį įkėlį; `load(code)` grąžina `Promise`, išskleidžiamą į dvimačį masyvą pagal komponentų numerius, o kiekvieno komponento įrašai išdėstyti kompiliavimo tvarka. Pakartotinai registravus išvaloma visos svetainės kalbų paketų talpykla.
- `langWait(code)` iš anksto įkelia visos svetainės kalbų paketą. Skaito talpyklą pagal kalbos atitikties rezultatą, o nepavykus – išmeta klaidą. Kūrimo režimu iš `$i18n/dev.js` importuokite `devWait(comp_key, code)`, kad iš anksto įkeltumėte vieno komponento žodyną.
- `i18nReg(comp_id, apply)` prenumeruoja visos svetainės žodyną, `i18nComp(meta_url, source, lang_li, base_rel, apply)` – nepriklausomo komponento žodyną, o `i18nDemo(source, lang_li, prefix, hash_li, apply)` – internetinės demonstracijos žodyną. Visos trys grąžina valymo funkciją; `apply` priima komponentui atitinkantį įrašų masyvą ar objektą.
- `@webc.site/ui/$i18n/dev.js` taip pat eksportuoja `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` ir `devWatch(path, refresh = i18nDevDrop)`. `devWatch` grąžina sustabdymo funkciją, kuri automatiškai užveria įvykių srautą paslėgus puslapį. Komponentų šaltinio kodas vienodai naudoja `$i18n`; kūrimo kompiliatorius automatiškai pasirenka kūrimo įėjimą, o atsisiunčiama versija ir CDN versija neturi karšto atnaujinimo logikos.
