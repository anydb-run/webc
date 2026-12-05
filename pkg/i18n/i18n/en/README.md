# @webc.site/i18n

A lightweight multilingual runtime state manager and on-demand loader for the Web and [Lynx](https://lynxjs.org/).

Shares a real-time state bus via `globalThis[Symbol.for('webc:i18n')]`, ensuring that multiple online-imported components or mixed-loading instances synchronize language switches in real time within the current tab, and can synchronize to other same-origin tabs via `BroadcastChannel`.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Welcome to', ['Hello, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configure supported languages, the initial language, and an asynchronous language-pack loader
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
// After a language switch, automatically fetches the target language pack and re-runs callbacks for active components
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## API

### State variables

- `LANG`: Read-only export of the currently effective language code
- `LANG_LI`: Read-only export of the full list of available languages in the configuration

### langConf

`langConf(opts)`: Initializes or updates the runtime configuration, accepting a named configuration object:

- `lang_li`: An array of available language codes
- `lang`: A forcibly specified initial language; if omitted, reads `localStorage.L`, then `lang_li[0]`, or falls back to `'zh'`
- `from_lang`: The fallback source language code
- `lang_map`: A mapping object from language codes to production language-pack URLs
- `base`: Relative path prefix for production packs; defaults to `'/'`
- `dev_base`: Path prefix for per-component pack fetching in development mode; defaults to `'/_i18n/'`
- `prod_load` / `dev_load`: Custom asynchronous loaders, suitable for cross-thread bridging or memory testing

### langSet

`langSet(code)`: Switches the current language, updates local storage, and synchronizes to other same-origin tabs via `BroadcastChannel('webc:lang')`, then notifies all subscribers.

### onLang

`onLang(fn)`: Registers a global language-change callback; if `LANG` is already initialized, the callback executes immediately, and an unbind function is returned.

### $i18n

A compile-time placeholder marker function. Calling it directly at runtime without being rewritten by [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) will throw an exception.

### Runtime API for compiled output

The following functions are auto-generated and invoked by the compilation plugin or standalone component packager:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: A self-contained on-demand loading binding for standalone exports and online URL components. When `langConf` is not explicitly called, the initial language is matched in sequence from `localStorage.L`, `navigator.language`, and `from_lang`; the language pack is loaded and cached via `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Binds a component ID in full-package production mode; after fetching the full package, calls `apply` with `bundle_li[comp_id]`, using a request sequence number to prevent concurrent out-of-order overwrites
- `i18nDev(comp_key, apply)`: In development mode, fetches single-component entries by `comp_key` and registers a version-number refresh hook
- `i18nDevDrop(comp_key)`: In development mode, increments the component version number, clears the cache for that component, and immediately re-fetches the current entries
- `devUrl(comp_key, code)`: Computes the development-pack request URL with a `?v=` cache-busting parameter
- `i18nApply(code, bundle_li)`: On the Lynx main thread, receives data from the background thread, injects it into the production cache, and applies the language
- `i18nReset()`: Resets the runtime cache, closes the `BroadcastChannel`, and clears subscription and configuration state, for unit-test isolation

### tplBind

Import from `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: Binds a Lynx compact fragment array (plain integers represent raw parameter interpolation indices; single-element arrays `[idx]` represent HTML-escaped interpolations) to a callable string or closure function.
