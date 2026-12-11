# ରିଫ୍ରେଶ୍ ବିନା SSG ପୃଷ୍ଠା ସଫ୍ଟ ଜମ୍ପ୍ ଓ ଆଇଲ୍ୟାଣ୍ଡ ଜୀବନଚକ୍ର

`ui/link` ଓ Fetch + DOMParser ଉପରେ ଆଧାରିତ ପ୍ରଗତିଶୀଳ-ଉନ୍ନତ PJAX ଇଞ୍ଜିନ୍ (କେବଳ Web ପାଇଁ): ସମାନ-ସୋର୍ସ ଲକ୍ଷ୍ୟ HTMLକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଆଣେ, ହେଡର ଶୈଳୀ ଓ ଆବଶ୍ୟକତାନୁସାରେ ମଡ୍ୟୁଲ୍ ସ୍କ୍ରିପ୍ଟଗୁଡ଼ିକୁ ସମନ୍ୱୟ କରେ, ପୁରୁଣା ପୃଷ୍ଠା ଆଇଲ୍ୟାଣ୍ଡକୁ ଅନମାଉଣ୍ଟ କରି ନୂଆ ପୃଷ୍ଠା ଆଇଲ୍ୟାଣ୍ଡକୁ ମାଉଣ୍ଟ କରେ।

## ବ୍ୟବହାର ଉଦାହରଣ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ଏକ୍ସପୋର୍ଟ ଇଣ୍ଟରଫେସ୍ ଓ କନଫିଗରେସନ୍ କନ୍‌ଷ୍ଟାଣ୍ଟ

- `pjaxInit(conf_li)` : `[[PJAX_XXX, val], ...]` ଆକାରରେ କନଫିଗରେସନ୍ ପଠାଏ (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), ଏବଂ `[go, unmount]` ଫେରାଏ
- `pjaxHook(key, mountFn)` : ଏକାଧିକ ଏଣ୍ଟ୍ରି Bundle ମଧ୍ୟରେ ପୃଷ୍ଠା ଆଇଲ୍ୟାଣ୍ଡ ମାଉଣ୍ଟ କଲବ୍ୟାକ୍ `mountFn(main, url, path, hash) => unmount`କୁ ଆଇଡେମ୍ପୋଟେଣ୍ଟ ଭାବେ ରେଜିଷ୍ଟର କରେ
- `pjaxGo(url)` : ପ୍ରୋଗ୍ରାମାଟିକ୍ ଭାବେ ସାଇଟ୍‌ରେ ରିଫ୍ରେଶ୍ ବିନା ଜମ୍ପ୍ ଟ୍ରିଗର କରେ
