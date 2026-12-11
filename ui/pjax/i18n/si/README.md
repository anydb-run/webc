# ශුන්‍ය ප්‍රතිනවීකරණ SSG පිටු මෘදු පරිවර්තන සහ තනිද්වීප ජීවන චක්‍ර

`ui/link` සහ Fetch + DOMParser මත පදනම් වූ ප්‍රගතිශීලී වැඩිදියුණු කළ PJAX එන්ජිමක් (වෙබ් පැත්තට පමණක් අදාළ): එකම මූලාශ්‍රයේ ඉලක්ක HTML ස්වයංක්‍රීයව ලබාගෙන, හෙඩර් ශෛලීන් සහ අවශ්‍යතාව අනුව මොඩියුල් ස්ක්‍රිප්ට් සමකාලීන කරන අතර, පැරණි පිටු තනිද්වීපය අවතුරා නව පිටු තනිද්වීපය සවි කරයි.

## භාවිත උදාහරණ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## අපනයන අතුරුමුහුණත් සහ වින්‍යාස ස්ථිරාංක

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` අනුව වින්‍යාස සපයන්න (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` ආපසු ලබාදෙයි
- `pjaxHook(key, mountFn)`: බහු ඇතුළුදොර Bundle අතර පිටු තනිද්වීප සවි කිරීමේ කැල්බැක් `mountFn(main, url, path, hash) => unmount` ප්‍රතිගාමී ලෙස ලියාපදිංචි කරයි
- `pjaxGo(url)`: වැඩසටහන්මය ලෙස අඩවිය තුළ ප්‍රතිනවීකරණයක් නොමැති පරිවර්තනයක් ආරම්භ කරයි
