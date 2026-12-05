# @webc.site/i18n

A lightweight multilingual runtime state management and on-demand loader spanning Web and [Lynx](https://lynxjs.org/).

Partajează un bus de stare în timp real prin `globalThis[Symbol.for('webc:i18n')]`, asigurând sincronizarea în timp real a comutării limbii pentru multiple componente importate online sau instanțe de încărcare mixtă în tab-ul curent, cu posibilitatea de a sincroniza către alte taburi din aceeași origine prin `BroadcastChannel`.

## Utilizare

Exemplu din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Bine ați venit', ['Salut,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configurează limbile acceptate, limba inițială și încărcătorul asincron al pachetelor de limbi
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
// După comutarea limbii, se încarcă automat pachetul de limbă țintă și se reexecută callback-urile componentelor active
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfață

### Variabile de stare

- `LANG`: exportare în doar citire a codului limbii curent active
- `LANG_LI`: exportare în doar citire a listei complete a limbilor disponibile din configurație

### langConf

`langConf(opts)` inițializează sau actualizează configurația de runtime, acceptând un obiect de configurație cu nume explicit:

- `lang_li`: array de coduri de limbi disponibile
- `lang`: limba inițială impusă explicit; în caz de omitere, se citește succesiv `localStorage.L`, `lang_li[0]` sau se revine la `'zh'`
- `from_lang`: codul limbii sursă de rezervă
- `lang_map`: obiect de mapare de la codurile de limbă la adresele pachetelor de limbă din producție
- `base`: prefix al căii relative pentru pachetele din producție, implicit `'/'`
- `dev_base`: prefix al căii de preluare pe componentă în modul de dezvoltare, implicit `'/_i18n/'`
- `prod_load` / `dev_load`: încărcătoare asincrone personalizate, potrivite pentru punți între fire de execuție sau teste de memorie

### langSet

`langSet(code)` comută limba curentă, actualizează stocarea locală și sincronizează către alte taburi din aceeași origine prin `BroadcastChannel('webc:lang')`, apoi notifică

### onLang

`onLang(fn)` înregistrează un callback global pentru schimbarea limbii; dacă `LANG` este deja inițializat, se execută imediat o dată și returnează funcția de dezlegare.

### $i18n

Funcție marcator de substituent pentru timpul de compilare. Dacă este apelată direct la runtime fără a fi rescrisă de [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), aruncă o excepție.

### Interfața runtime a artefactelor compilate

Următoarele funcții sunt generate și apelate automat de pluginul de compilare sau de bundlerul de componente independente:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: legătură autonomă de încărcare la cerere pentru componente exportate independent și componente online prin URL; dacă `langConf` nu este apelat explicit, limba inițială este potrivită succesiv din `localStorage.L`, `navigator.language` și `from_lang`, iar pachetul de limbă este încărcat și memorat în cache conform `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: în modul de producție cu pachet complet, leagă ID-ul componentei, preia pachetul complet și apoi apelează `apply` cu `bundle_li[comp_id]`, cu număr de secvență al cererii pentru a preveni suprascrierea în dezordine la concurență
- `i18nDev(comp_key, apply)`: în modul de dezvoltare, preia intrările lexicale ale unei singure componente după `comp_key` și înregistrează un hook de reîmprospătare a numărului versiunii
- `i18nDevDrop(comp_key)`: în modul de dezvoltare, incrementează numărul versiunii componentei, șterge cache-ul acelei componente și reîncarcă imediat intrările lexicale curente
- `devUrl(comp_key, code)`: calculează URL-ul cererii pentru pachetul de dezvoltare cu parametrul de invalidare a cache-ului `?v=`
- `i18nApply(code, bundle_li)`: după ce firul principal Lynx primește datele transmise din fundal, le injectează în cache-ul de producție și aplică limba
- `i18nReset()`: resetează cache-ul de runtime, închide `BroadcastChannel` și golește stările de abonare și configurare, folosit pentru izolarea testelor unitare

### tplBind

Importați din `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: leagă un tablou compact de fragmente Lynx (un întreg obișnuit reprezintă indexul de interpolare a parametrului brut, un tablou cu un singur element `[idx]` reprezintă interpolarea cu escape HTML) într-un șir apelabil sau o funcție closure.
