# @webc.site/i18n

Könnyűsúlyú, többnyelvű futási idejű állapotkezelő és igény szerinti betöltő a Web és a [Lynx](https://lynxjs.org/) között.

Közös valós idejű állapotbussz a `globalThis[Symbol.for('webc:i18n')]` révén, amely biztosítja, hogy a jelenlegi lapon a több online importált komponens vagy kevert betöltési példány valós időben szinkronizálja a nyelvváltást, és `BroadcastChannel`-en keresztül az azonos forrású másik lapokra is szinkronizálható.

## Használat

Demó a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)-ból:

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
    zh: [['Üdv a használatban', ['Szia, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// A támogatott nyelvek, a kezdeti nyelv és az aszinkron nyelicsomag-betöltő konfigurálása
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
// Nyelv váltása után automatikusan letölti a célnyelvi csomagot, és újra futtatja az aktív komponens-visszahívásokat
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfész

### Állapotváltozók

- `LANG`: csak olvasható export a jelenleg hatályos nyelvkódról
- `LANG_LI`: csak olvasható export a konfigurációban szereplő összes elérhető nyelv listájáról

### langConf

`langConf(opts)` inicializálja vagy frissíti a futási idejű konfigurációt; névvel ellátott konfigurációs objektumot fogad:

- `lang_li`: elérhető nyelvkódok tömbje
- `lang`: kényszerített kezdeti nyelv; elhagyás esetén sorban beolvassa a `localStorage.L`-t, a `lang_li[0]`-t, vagy `'zh'`-ra esik vissza
- `from_lang`: esérvissza-nyelvkód
- `lang_map`: nyelvkódkor termelési nyelicsomag-címekre mutató leképezési objektum
- `base`: a termelési csomagok relatív útvonal-előtagja, alapértelmezettként `'/'`
- `dev_base`: fejlesztési módban a komponensenkénti letöltési útvonal-előtag, alapértelmezettként `'/_i18n/'`
- `prod_load` / `dev_load`: egyedi aszinkron betöltők, alkalmasak szál-illesztőhidakhoz vagy memóriatesztekhez

### langSet

`langSet(code)` átváltja a jelenlegi nyelvet, frissíti a helyi tárolót, és `BroadcastChannel('webc:lang')`-on keresztül szinkronizálja az azonos forrású másik lapokkal, majd értesíti az összes előfizetőt.

### onLang

`onLang(fn)` regisztrál egy globális nyelvváltozási visszahívást; ha a `LANG` már inicializálva van, azonnal egy alkalommal futtatja, és leköthető függvényt ad vissza.

### $i18n

Fordítási idejű helyfogló-jelölő függvény. Ha a [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) nem írja át, és futás idején közvetlenül meghívják, kivételt dob.

### Fordítási termékek futási idejű interfésze

Az alábbi függvényeket a fordítási bővítmény vagy az önálló komponens-csomagoló generálja automatikus hívásra:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: önálló exportra és online URL-alapú komponenseknek szánt, önálló igény szerinti betöltési kötődés; ha nem hívják meg expliciten a `langConf`-t, sorban a `localStorage.L`, a `navigator.language` és a `from_lang` alapján állapítja meg a kezdeti nyelvet, majd a `new URL(base_rel + lang + '.js', meta_url)` alapján tölt be és gyorsítótáraz nyelicsomagot
- `i18nReg(comp_id, apply)`: termelési teljes csomag módban komponens-azonosítót köt; a teljes csomag letöltése után a `bundle_li[comp_id]`-vel hívja meg az `apply`-t, kérés-számozással a párhuzamos, véletlen sorrendű felülírás ellen
- `i18nDev(comp_key, apply)`: fejlesztési módban a `comp_key` alapján letölti az adott komponens szövegeit, és regisztrál egy verziószám-frissítő hookot
- `i18nDevDrop(comp_key)`: fejlesztési módban inkrementálja a komponens verziószámát, törli a komponens gyorsítótárát, és azonnal újratölti a jelenlegi szövegeket
- `devUrl(comp_key, code)`: kiszámítja a `?v=` gyorsítótár-érvénytelenítő paraméterrel ellátott fejlesztői csomag kérés URL-jét
- `i18nApply(code, bundle_li)`: a Lynx főszál a háttérszálról érkező adatok fogadása után beinjektálja a termelési gyorsítótárba és alkalmazza a nyelvet
- `i18nReset()`: visszaállítja a futási idejű gyorsítótárat, lezárja a `BroadcastChannel`-t, és üríti az előfizetési és konfigurációs állapotot, egységtesztek izolálására

### tplBind

Importálás a `@webc.site/i18n/tpl.js`-ból:

- `tplBind(entry_li)`: a Lynx tömör darabszöveges tömbjét (sima egész számok a nyers paraméter-illesztési indexeket, egyelemes `[idx]` tömb a HTML-escapezett illesztést jelöli) köti meg hívható szövegként vagy zárófüggvényként.
