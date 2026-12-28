# scan Usakinishaji wa Herufi na Escape

Zana safi ya JS inayotumika kwa pamoja na uchanganuzi wa Markdown na fomula za kihisabati. Inaingizwa kwa mahitaji pekee; haipakii uchanganuzi, mitindo au fonti.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indisi huhesabiwa kulingana na vifurushi vya UTF-16 vya mfululizo wa JavaScript, na zinaweza kupaswa moja kwa moja kwa `slice`.

- `scanWhile(src, i, match)` huanzia `i`, hurejesha nafasi ya kwanza ambapo `match(ukodi wa herufi)` haikidhi; iwapo inafikia mwisho hurejesha urefu wa mfululizo.
- `skipWs(src, i)` hupita nafasi na tabu. `runEnd(src, i, cc)` huanzia kwenye herufi iliyo katika mfululizo ulioundwa, hurejesha nafasi ya mwisho wa herufi zinazofanana mfululizo huo.
- `pairEnd(src, start, left, right, skip, stop)` huanzia nafasi moja baada ya parentheesi ya kushoto, hurejesha nafasi ya parentheesi ya kulia inayolingana. Inaunga mkono vifunguo vilivyofungwa ndani na escape kwa backslash; iwapo parentheesi ya kulia haipo hurejesha `-1`. `skip(src, i, cc)` ya hiari hurejesha indisi ya mwisho ya herufi inayopaswa kupitwa; `stop(cc)` inaruhusu kumaliza mapema katika ngazi ya nje kabisa, lakini iwapo inatokea ndani ya vifunguo vilivyofungwa ndani hurejesha `-1`.
- `escHtml(text)` inasimamia escape ya herufi maalumu katika maandishi ya HTML.
