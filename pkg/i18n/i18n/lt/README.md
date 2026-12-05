# @webc.site/i18n

Lengvas daugikalbis vykdomojo laiko būsenos valdymas ir paklausa apkrovos įkėlėjas, skirtas „Web" ir [Lynx](https://lynxjs.org/).

Per `globalThis[Symbol.for('webc:i18n')]` bendrinama realaus laiko būsenos busa, užtikrinama, kad kelių internete importuojamų komponentų arba mišrios apkrovos instancijos dabartiniame skirtuke realiu laiku sinchronizuoja kalbos perjungimą, o per `BroadcastChannel` sinchronizavimas išplėstas į kitus to paties kilmės skirtukus.

## Naudojimas

Demonstracija iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Sveiki atvykę', ['Labas,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguruojamos palaikomos kalbos, pradine kalba ir asinchroninis kalbos paketo įkėlėjas
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Perjungus kalbą automatiškai įkeliama tikslinė kalbos paketa ir iš naujo paleidžiami aktyvūs komponentų atšaukimai
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Sąsaja

### Būsenos kintamieji

- `LANG`: skaitymui skirtas eksportas, rodantis dabartinį galiojantį kalbos kodą
- `LANG_LI`: skaitymui skirtas eksportas, rodantis visą galimų kalbų sąrašą konfigūracijoje

### langConf

`langConf(opts)` inicializuoja arba atnaujina vykdomojo laiko konfigūraciją, priima pavadintą konfigūracijos objektą:

- `lang_li`: galimų kalbų kodų masyvas
- `lang`: privalomai nurodyta pradine kalba; palikus tuščią, iš eilės skaityti `localStorage.L`, `lang_li[0]` arba grįžti prie `'zh'`
- `from_lang`: atsargaus šaltinio kalbos kodas
- `lang_map`: kalbos kodų į gamybos kalbos paketo adresų žemėlapis
- `base`: gamybos paketo santykinio kelio prefiksas, numatytoji reikšmė `'/'`
- `dev_base`: kūrimo režimo komponentais remiantis kelio prefiksas, numatytoji reikšmė `'/_i18n/'`
- `prod_load` / `dev_load`: pritaikyti asinchroniniai įkėlėjai, tinkami tarp gyslių tiltavimui ar atminies testavimams

### langSet

`langSet(code)` perjungia dabartinę kalbą, atnaujina vietinę saugyklą ir per `BroadcastChannel('webc:lang')` sinchronizuoja su kitais to paties kilmės skirtukais, tada praneša visiems prelininkams.

### onLang

`onLang(fn)` registruoja globalų kalbos pokyčio atšaukimą; jei `LANG` jau inicializuotas, iškart įvykdo vieną kartą ir grąžina atjungimo funkciją.

### $i18n

Kompiliavimo laikotarpio vietoženklinimo funkcija. Jei nebuvo perrašyta per [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ir tiesiogiai iškviečiama vykdomojo laiko, išmetama išimtis.

### Kompiliuoto produkto vykdomojo laiko sąsaja

Toliau išvardytas funkcijas automatiškai sukuria ir kviečia kompiliavimo pluginas arba nepriklausomas komponentų pakuočių generatorius:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: savaime pakankama paklausa apkrovos rišimo nepriklausomiems eksportams ir internete URL komponentams; kai `langConf` neišskirta aiškiai, pradine kalba atitinkama iš eilės iš `localStorage.L`, `navigator.language` ir `from_lang`, kalbos paketai įkeliami ir kešiuojami pagal `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: gamybos visos paketo režimu rišo komponento ID, įkėlus visą paketą `apply` iškviečiama per `bundle_li[comp_id]`, su prašymo sekos numeriu, kad išvengta konkurencinio netvarkos perrašymo
- `i18nDev(comp_key, apply)`: kūrimo režimu pagal `comp_key` įkeliamas vieno komponento žodynas, registruojama versijos numerio atnaujinimo kabliukas
- `i18nDevDrop(comp_key)`: kūrimo režimu padidina komponento versijos numerį, išvalo šio komponento kešą ir iškart iš naujo įkelia dabartinį žodyną
- `devUrl(comp_key, code)`: apskaičiuoja kūrimo paketo prašymo URL su `?v=` kešo sugadinimo parametrų
- `i18nApply(code, bundle_li)`: Lynx pagrindinė gyslė, gavus fone perduotus duomenis, įdeda į gamybos kešą ir taikys kalbą
- `i18nReset()`: atstato vykdomojo laiko kešą, uždaro `BroadcastChannel` ir išvalo prelinimo bei konfigūracijos būseną, skirta vienetiniam testavimui izoliuoti

### tplBind

Importuojama iš `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: Lynx kompaktinį fragmentų masyvą (paprastas sveikasis skaičius reiškia neapdoroto parametro interpolacijos indeksas, vieno elemento masyvas `[idx]` reiškia HTML eskavimo interpolacija) riša kaip išskirtiną kryptį arba uždaro funkciją.
