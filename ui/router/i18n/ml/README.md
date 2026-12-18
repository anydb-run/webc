# ശുദ്ധ ആറ്റേ പ്രോട്ടോക്കോൾ അടിസ്ഥാനമാക്കിയുള്ള ക്ലയന്റ് JSON ഇൻക്രിമെന്റൽ റൂട്ടർ

ഒരേ ഡൊമെയ്‌നിലെ സൈറ്റ് ലിങ്കുകൾ ഇന്റർസെപ്റ്റ് ചെയ്ത്, ശുദ്ധ ആറ്റേ ഡാറ്റ ലോഡ് ചെയ്ത് പേജ് റിഫ്രഷ് ചെയ്യാതെ പേജുകൾ മാറ്റാൻ സാധിക്കുന്നു. കൂട്ടത്തോടെ റദ്ദാക്കൽ, മെമ്മറി കാഷ്, ഹോവർ പ്രീഫെച്ച്, സ്ക്രോൾ സ്ഥാന ഓർമ്മ, 404 സ്ഥലത്തുതന്നെ മാറ്റൽ, ലോഡിങ് പ്രോഗ്രസ് ഹുക്കുകൾ എന്നിവയെ പിന്തുണയ്ക്കുന്നു.

## ഉപയോഗ ഉദാഹരണം

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## പരാമീറ്ററുകളും എക്സ്പോർട്ടുകളും

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：റൂട്ടർ ഇനിഷ്യലൈസ് ചെയ്ത് `[go, curState, cacheClear, unmount]` തിരികെ നൽകുന്നു
- ഐച്ഛിക കോൺഫിഗറേഷൻ：`main`（പ്രധാന കണ്ടെയ്നറോ സെലക്ടറോ, ഡിഫോൾട്ട് `main.SiteMain`）、`skip_li`（പ്രീഫിക്സ് ഒഴിവാക്കുക）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- സ്റ്റേറ്റ് കോഡുകൾ：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- റൂട്ട് ട്യൂപ്പിളിന്റെ ഇൻഡെക്സുകൾ：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- തിരികെ നൽകുന്ന ട്യൂപ്പിളിന്റെ ഇൻഡെക്സുകൾ：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
