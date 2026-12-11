# റിഫ്രഷ് ഇല്ലാത്ത SSG പേജ് സോഫ്റ്റ് ജംപ്പും ഐസ്ലാൻഡ് ജീവിതചക്രവും

`ui/link` ഉം Fetch + DOMParser ഉം അടിസ്ഥാനമാക്കിയ പ്രോഗ്രസീവ് എൻഹാൻസ്മെന്റ് PJAX എഞ്ചിൻ (വെബ് എൻഡിന് മാത്രം): സമാന-ഓറിജിൻ ലക്ഷ്യ HTML ഓട്ടോമാറ്റിക്കായി pull ചെയ്യുക, ഹെഡർ ശൈലികളും ആവശ്യാനുസരണമുള്ള മോഡ്യൂൾ സ്ക്രിപ്റ്റുകളും സിങ്ക് ചെയ്യുക, പഴയ പേജ് ഐസ്ലാൻഡ് അൺമൗണ്ട് ചെയ്ത് പുതിയ പേജ് ഐസ്ലാൻഡ് മൗണ്ട് ചെയ്യുക.

## ഉപയോഗ ഉദാഹരണം

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## എക്സ്പോർട്ട് ഇന്റർഫേസുകളും കോൺഫിഗ് കോൺസ്റ്റന്റുകളും

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` രൂപത്തിൽ കോൺഫിഗ് നൽകുക (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` തിരികെ നൽകുക
- `pjaxHook(key, mountFn)`: ഒന്നിലധികം എൻട്രി ബണ്ടിലുകൾക്കിടയിൽ പേജ് ഐസ്ലാൻഡ് മൗണ്ട് കാൾബാക്ക് `mountFn(main, url, path, hash) => unmount` idempotent രീതിയിൽ രജിസ്റ്റർ ചെയ്യുക
- `pjaxGo(url)`: പ്രോഗ്രാമാറ്റിക് രീതിയിൽ സൈറ്റിനുള്ളിൽ റിഫ്രഷ് ഇല്ലാത്ത ജംപ്പ് പ്രേരിപ്പിക്കുക
