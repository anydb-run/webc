# math હળવું LaTeXથી મૂળભૂત MathMLમાં રૂપાંતર અને જરૂર પડતાં ફોન્ટ લોડિંગ

શૂન્ય નિર્ભરતાવાળું, શુદ્ધ JS અમલમાં મૂકેલ LaTeX ગણિતીય સૂત્ર વિશ્લેષક અને મૂળભૂત MathML કમ્પાઇલર; અંતર્નિર્મિત સેલ્ફ-હોસ્ટેડ Latin Modern Math WOFF2 ફોન્ટ અને જરૂર પડતાં ઇન્જેક્શન ટૂલસાથે.

## ઉપયોગ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ક્લાયન્ટ-સાઇડે જરૂર પડતાં @font-face અને ટાઇપસેટિંગ શૈલીઓ ઇન્જેક્ટ કરો
mathFontEnsure()

// સ્ટેટિક સાઇટ જનરેશન (SSG) માં માત્ર સૂત્ર ધરાવતા પૃષ્ઠોમાં હેડર ટૅગ ઇન્જેક્ટ કરો
const head_tags = mathHeadHtml('/font/math.woff2')
```

## વિશેષતાઓ

- લેક્સિકલ અને AST કમ્પાઇલેશનથી મૂળભૂત `<math>`, `semantics` તથા `<annotation encoding="application/x-tex">` આઉટપુટ થાય છે
- સપર-સ્ક્રિપ્ટ/સબ-સ્ક્રિપ્ટ, ભિન્ન, મૂળ, મેટ્રિક્સ, `cases`, `align`, ગ્રીક અક્ષરો અને કેલ્ક્યુલસ ઓપરેટરોને સપોર્ટ કરે છે
- સેલ્ફ-હોસ્ટેડ `font/math.woff2` (Latin Modern Math), `ui/markdown` સાથે મળીને જરૂર પડતાં ડાયનામિક રીતે લોડ થાય છે; સૂત્ર વિનાના પૃષ્ઠો માટે ફોન્ટ અને સ્ક્રિપ્ટનો કોઈ વધારાનો ખર્ચ નથી
