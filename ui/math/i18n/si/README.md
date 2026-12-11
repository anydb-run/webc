# math සැහැල්ලු LaTeX සිට මුල් MathML වෙත පරිවර්තනය සහ අවශ්‍යතාව අනුව ෆොන්ට් බාගැනීම

නිදහස් අපේක්ෂතා රහිත, පිරිසිදු JS මඟින් ක්‍රියාත්මක LaTeX ගණිත සූත්‍ර විශ්ලේෂකයක් සහ මුල් MathML කේතකයක්, අන්තර්ගත ස්වාධීන Latin Modern Math WOFF2 ෆොන්ටය සහ අවශ්‍යතාව අනුව ඇතුළත් කිරීමේ මෙවලම්.

## භාවිතය

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// පාරිභෝගික පැත්තේ අවශ්‍යතාව අනුව @font-face සහ වින්‍යාස ශෛලීන් ඇතුළත් කිරීම
mathFontEnsure()

// ස්ථිතික වෙබ් අඩවි නිෂ්පාදනය (SSG) සූත්‍ර සහිත පිටු වලට පමණක් මුල් ප්‍රදේශ ටැග් ඇතුළත් කරයි
const head_tags = mathHeadHtml('/font/math.woff2')
```

## විශේෂාංග

- ලෙක්සිකල් සහ AST කේතනයෙන් මුල් `<math>`, `semantics` සහ `<annotation encoding="application/x-tex">` ආදානය කරයි
- ඉහළ සහ පහළ දර්ශක, භාග, මූල, න්‍යාස, `cases`, `align`, ග්‍රීක අක්ෂර සහ කලනයේ ක්‍රියාකාරක සඳහා සහාය දක්වයි
- ස්වාධීන `font/math.woff2` (Latin Modern Math), `ui/markdown` සමඟ අවශ්‍යතාව අනුව ගතිකව බාගනු ලැබෙන අතර, සූත්‍ර නොමැති පිටු සඳහා ෆොන්ට් හෝ ස්ක්‍රිප්ට් වියදමක් නොමැත
