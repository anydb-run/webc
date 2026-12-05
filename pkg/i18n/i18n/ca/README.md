# @webc.site/i18n

Gestor lleuger d'estat multilingüe en temps d'execució i carregador sota demanda per a Web i [Lynx](https://lynxjs.org/).

Mitjançant `globalThis[Symbol.for('webc:i18n')]`, es comparteix un bus d'estat en temps real que garanteix que múltiples components importats en línia o instàncies de càrrega mixta canviïn de llengua de manera síncrona a la pestanya actual, i que es pugui sincronitzar amb altres pestanyes de l'origen mateix mitjançant `BroadcastChannel`.

## Ús

Demostració procedent de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Benvinguts a utilitzar', ['Hola,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configura les llengües admeses, la llengua inicial i el carregador asíncron de paquets de llengua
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
// En canviar de llengua, es cerca automàticament el paquet de la llengua objectiu i es reexecuten els callbacks dels components actius
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfície

### Variables d'estat

- `LANG`: exportació de només lectura del codi de llengua actualment vigent
- `LANG_LI`: exportació de només lectura de la llista completa de llengües disponibles a la configuració

### langConf

`langConf(opts)` inicialitza o actualitza la configuració en temps d'execució; accepta un objecte de configuració amb noms:

- `lang_li`: matriu de codis de llengua disponibles
- `lang`: llengua inicial forçada; en ometre's, es llegeix per ordre `localStorage.L`, `lang_li[0]` o es retorna a `'zh'`
- `from_lang`: codi de la llengua font de retrocés
- `lang_map`: objecte de mapeig de codis de llengua a adreces de paquets de llengua de producció
- `base`: prefix de la ruta relativa dels paquets de producció, per defecte `'/'`
- `dev_base`: prefix de la ruta de cerca per component en mode de desenvolupament, per defecte `'/_i18n/'`
- `prod_load` / `dev_load`: carregadors asíncrons personalitzats, adequats per a ponts entre fils o proves de memòria

### langSet

`langSet(code)` canvia la llengua actual, actualitza l'emmagatzematge local i sincronitza amb altres pestanyes de l'origen mateix mitjançant `BroadcastChannel('webc:lang')`, a continuació notifica tots els subscriptors.

### onLang

`onLang(fn)` registra un callback global de canvi de llengua; si `LANG` ja està inicialitzat, s'executa immediatament una vegada i retorna una funció de desvinculació.

### $i18n

Funció marcador de posició en temps de compilació. Si no s'ha reescrit mitjançant [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) i es crida directament en temps d'execució, llança una excepció.

### Interfície en temps d'execució dels productes de compilació

Les funcions següents es generen i s'hi criden automàticament mitjançant el plugin de compilació o l'empaquetador de components independents:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: vinculació de càrrega sota demanda autosuficient per a exports independents i components de URL en línia; si no s'ha cridat `langConf` explícitament, es fa coincidir la llengua inicial per ordre des de `localStorage.L`, `navigator.language` i `from_lang`, i es carrega i es desa en memòria cau el paquet de llengua segons `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: vincula l'ID de component en mode de paquet complet de producció; un cop obtingut el paquet complet, crida `apply` amb `bundle_li[comp_id]`, amb un número de sol·licitud per evitar sobreescriures en desordre concurrent
- `i18nDev(comp_key, apply)`: en mode de desenvolupament, obté les entrades d'un sol component segons `comp_key` i registra un ganxò d'actualització de versió
- `i18nDevDrop(comp_key)`: en mode de desenvolupament, incrementa la versió del component, neteja la memòria cau d'aquest component i reobté immediatament les entrades actuals
- `devUrl(comp_key, code)`: calcula la URL de sol·licitud del paquet de desenvolupament amb el paràmetre de trencament de memòria cau `?v=`
- `i18nApply(code, bundle_li)`: un cop el fil principal de Lynx rep les dades transmeses des del fons, injecta el contingut a la memòria cau de producció i aplica la llengua
- `i18nReset()`: restableix la memòria cau en temps d'execució, tanca el `BroadcastChannel` i buida l'estat de subscriptes i configuració, per a l'aïllament de proves unitàries

### tplBind

Importat des de `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: vincula la matriu de fragments compactes de Lynx (un enter normal representa l'índex d'interpolació de paràmetres en text pla, i una matriu d'un sol element `[idx]` representa interpolació amb escapejament HTML) com a cadena callable o funció closa.
