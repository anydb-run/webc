# Load dictionaries on demand; update components in place when the language changes

Components subscribe to text via `$i18n`. Multiple components share the current language; same-origin tabs stay in sync through `BroadcastChannel`. To add a language selector button, pair it with [I18n](../../../I18n/i18n/zh/README.md).

## Switching languages

WebC sites and standalone previews are initialized automatically. When assembling an app yourself, set the language list and source language before mounting the components. If the third argument is omitted, `init` detects the initial language automatically.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- When the app exits, it first calls `un()` to unsubscribe itself, then calls `unLang()` to close the cross-tab channel, clear the cache, and stop dictionary binding. After re-initialization, the old cleanup function will not tear down the new instance.
- `init(lang_li, source, initial?)`: Sets the available language list and source language. If `initial` is omitted, auto-detection is used. Returns a cleanup function. Calling with no arguments stops listening, closes the channel, and clears the cache.
- `LANG` and `LANG_LI` are the current language and the list of available languages, respectively.
- `langDetect(lang_li, source, candidate?)` matches in order: the specified language, local storage, and browser preference, falling back to the source language or the first item in the list.
- `onLang(fn)` calls `fn` immediately if a language is already set. Call the returned `un()` on unmount.
- `setLang(code)` updates the current language and notifies subscribers. Setting the same language repeatedly does not trigger a refresh.

## Component strings

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` requires WebC compiler processing. Callback parameters correspond to the keys of the component's source language `_.nt`. On unmount, call `un()`. At runtime, stale requests that returned before the language switch or after unmount are ignored. If the current request fails, the displayed text is retained, the error is logged to the console, and the failed cache entry is cleared. The next load of that language will re-request. Components installed directly or imported from a CDN are already compiled.

## Loading strategies

- For the entire site, use `setPacks(prefix, hash_li)`, where the order of `hash_li` matches the language list. `setProdLoad(load)` registers a custom loader. `load(code)` returns a Promise that resolves to a two-dimensional array ordered by component ID, with entries within each component in compilation order. Re-registering clears the entire site's language pack cache.
- `langWait(code)` preloads the site-wide language packs. It reads the cache based on language match results and throws an error on load failure. In development mode, import `devWait(comp_key, code)` from `$i18n/dev.js` to preload a single component's dictionary.
- `i18nReg(comp_id, apply)` subscribes to the site-wide dictionary. `i18nComp(meta_url, source, lang_li, base_rel, apply)` subscribes to an independent component's dictionary. `i18nDemo(source, lang_li, prefix, hash_li, apply)` subscribes to the online demo dictionary. All three return cleanup functions; `apply` receives the component's entry array or object.
- `@webc.site/ui/$i18n/dev.js` also exports `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)`, and `devWatch(path, refresh = i18nDevDrop)`. `devWatch` returns a stop function and automatically closes the event stream when the page is hidden. Component source code uniformly uses `$i18n`. The dev compiler automatically selects the development entry point; the downloadable and CDN builds do not include hot-update logic.
