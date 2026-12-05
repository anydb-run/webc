# @webc.site/i18n

Xestión lixeira de estado en tempo de execución multilingüe e cargador baixo demanda para Web e [Lynx](https://lynxjs.org/).

Comparte un bus de estado en tempo real a través de `globalThis[Symbol.for('webc:i18n')]`, garantindo que os compoñentes importados en liña ou as instancias de carga mesturada sincronicen o cambio de idioma en tempo real na pestana actual, e permitindo a sincronización coas outras pestanas do mesmo orixe mediante `BroadcastChannel`.

## Uso

Demostración procedente de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Benvindo ao uso', ['Olá,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configuración dos idiomas admitidos, idioma inicial e cargador asíncrono de paquedos lingüísticos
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
// Despois de cambiar o idioma, obtense automaticamente o paquedo lingüístico obxectivo e reiníciase o retorno de chamada dos compoñentes activos
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interface

### Variábeis de estado

- `LANG`: exportación de só lectura co código de idioma actualmente en vigor
- `LANG_LI`: exportación de só lectura coa lista completa de idiomas dispoñibles na configuración

### langConf

`langConf(opts)` inicializa ou actualiza a configuración en tempo de execución, acepta un obxecto de configuración nomeado:

- `lang_li`: vector de códigos de idioma dispoñibles
- `lang`: idioma inicial imposto de forma explícita; se se omite, léese sucesivamente `localStorage.L`, `lang_li[0]` ou réchase a `'zh'`
- `from_lang`: código do idioma orixe de receso
- `lang_map`: obxecto de correspondencia dos códigos de idioma aos enderezos dos paquedos lingüísticos de produción
- `base`: prefijo da ruta relativa dos paquedos de produción, por omisión `'/'`
- `dev_base`: prefijo da ruta de obtención por compoñente no modo de desenvolvemento, por omisión `'/_i18n/'`
- `prod_load` / `dev_load`: cargadores asíncronos personalizados, aptos para pontes entre fíos ou probas de memoria

### langSet

`langSet(code)` cambia o idioma actual, actualiza o almacenamento local e sincroniza coas outras pestanas do mesmo orixe mediante `BroadcastChannel('webc:lang')`, e despois notifica a todos os suscritos.

### onLang

`onLang(fn)` rexistra un retorno de chamada global de cambio de idioma; se `LANG` xa está inicializado, execútase inmediatamente unha vez e devólvese a función de desvinculación.

### $i18n

Función de marcaxe de espazo reservado no tempo de compilación. Se se chama directamente en tempo de execución sen ser reescrita por [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), lanza unha excepción.

### Interface en tempo de execución dos produtos de compilación

As seguintes funcións xéranse automaticamente como chamadas polo plugin de compilación ou o empacador de compoñentes independentes:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: vinculación autocontida de carga baixo demanda dirixida a compoñentes de exportación independente e URL en liña; se non se chama explicitamente a `langConf`, cúmprese o idioma inicial sucesivamente desde `localStorage.L`, `navigator.language` e `from_lang`, e carga e emmagazaña o paquedo lingüístico segundo `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: vinculación do ID de compoñente no modo de paquedo completo de produción; despois de obter o paquedo completo, chama a `apply` con `bundle_li[comp_id]`, cun número de secuencia de solicitude para evitar sobrescrituras en desorde por concorrencia
- `i18nDev(comp_key, apply)`: en modo de desenvolvemento, obtén as entradas dun só compoñente por `comp_key` e rexistra un ganchón de actualización do número de versión
- `i18nDevDrop(comp_key)`: en modo de desenvolvemento, incrementa o número de versión do compoñente, limpa a caché dese compoñente e reobten inmediatamente as entradas actuais
- `devUrl(comp_key, code)`: calcula o URL de solicitude do paquedo de desenvolvemento co parámetro de invalidación de caché `?v=`
- `i18nApply(code, bundle_li)`: o fío principal de Lynx recibe os datos enviados en segundo plano e inxéctaa na caché de produción para aplicar o idioma
- `i18nReset()`: restablece a caché en tempo de execución, pecha `BroadcastChannel` e limpa o estado das subscricións e da configuración, para uso en illamento nas probas unitarias

### tplBind

Importado de `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: vincula un vector de fragmentos compactos de Lynx (un enteiro simple representa o índice de interpolación de parámetros brutos, e un vector dun só elemento `[idx]` representa interpolación escapada en HTML) nunha cadea invocable ou nunha función pechada.
