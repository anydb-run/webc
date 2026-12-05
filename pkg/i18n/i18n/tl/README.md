# @webc.site/i18n

Magaan na multilanguage runtime state manager at on-demand loader na sumasaklaw sa Web at [Lynx](https://lynxjs.org/).

Binabahagi ang real-time state bus gamit ang `globalThis[Symbol.for('webc:i18n')]` upang tiyakin na ang mga online-imported na component o mixed-loading na instance ay nakaka-realtime sync ng paglipat ng wika sa kasalukuyang tab, at maaaring i-sync din sa ibang tab ng parehong origin gamit ang `BroadcastChannel`.

## Paggamit

Halimbawa mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Maligayang paggamit', ['Kumusta,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Nagse-set ng mga suportadong wika, unang wika, at asynchronous na language pack loader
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
// Pagkatapos maglipat ng wika, awtomatikong hahatagin ang target na language pack at muling papatawidin ang mga active na component callback
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interface

### State Variables

- `LANG`: read-only na export ng kasalukuyang active na language code
- `LANG_LI`: read-only na export ng buong listahan ng available na wika sa configuration

### langConf

`langConf(opts)` inisyalisa o ina-update ang runtime configuration, tinatanggap ang named configuration object:

- `lang_li`: array ng available na language code
- `lang`: pinalawag na initial language; kung hindi itinatangi, binabasa sa pagkakasunod ang `localStorage.L`, `lang_li[0]`, o fallback na `'zh'`
- `from_lang`: fallback source language code
- `lang_map`: mapping object mula sa language code tungo sa address ng production language pack
- `base`: relative path prefix ng production pack, default ay `'/'`
- `dev_base`: per-component fetch path prefix sa development mode, default ay `'/_i18n/'`
- `prod_load` / `dev_load`: custom asynchronous loaders, angkop sa cross-thread bridging o memory testing

### langSet

`langSet(code)` nagpalilipat ng kasalukuyang wika, ina-update ang local storage at pinagsasynchronize sa ibang tab ng parehong origin gamit ang `BroadcastChannel('webc:lang')`, at sumunod na-a-notify ang lahat ng subscriber.

### onLang

`onLang(fn)` nanonroklis ng global language change callback; kung ang `LANG` ay naka-initialize na, agad itong isasagawa nang isang beses, at binubuo ang unbind function.

### $i18n

Compile-time placeholder marker function. Kung hindi na-rewrite gamit ang [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) at direkta ring tinawag sa runtime, magpapatapon ito ng exception.

### Runtime Interface ng Compiled Output

Ang mga sumusunod na function ay awtomatikong ginagawang tawag ng compile plugin o standalone component bundler:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: self-contained na on-demand load binding para sa independently exported at online URL components; kapag hindi eksplicit na tinawag ang `langConf`, ang initial language ay tinutukoy sa pagkakasunod mula sa `localStorage.L`, `navigator.language`, at `from_lang`, at ang language pack ay nililipat at naka-cache base sa `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: production full-bundle mode na nagbabangot ng component ID, pagkatapos hahatagin ang buong bundle at tinatawag ang `apply` gamit ang `bundle_li[comp_id]`, may request sequence number upang maiwasan ang concurrent out-of-order na overwrite
- `i18nDev(comp_key, apply)`: development mode na humuhugot ng single component entries base sa `comp_key`, at nakarehistro ng version number refresh hook
- `i18nDevDrop(comp_key)`: sa development mode, auto-increment ng component version number, pinutol ang cache ng component na iyan at agad na muling hahawakan ang kasalukuyang entries
- `devUrl(comp_key, code)`: nagkokompyuta ng development pack request URL na may `?v=` cache-busting parameter
- `i18nApply(code, bundle_li)`: tinatanggap ng Lynx main thread ang data mula sa background, inia-inject ito sa production cache, kasunod naman isinuspinde ang wika
- `i18nReset()`: inirereset ang runtime cache, sinara ang `BroadcastChannel`, at pinuputol ang subscription at configuration state, gamit sa unit test isolation

### tplBind

Import mula sa `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: nagsasama ng Lynx compact fragment array (regular integer ay raw parameter interpolation index, single-element array `[idx]` ay HTML-escaped interpolation) bilang callable string o closure function.
