# math yüngül LaTeX-dən nativ MathML-ə çevirmə və ehtiyaca görə şrift yükləmə

Heç bir asılılığı olmayan, sırf JS ilə həyata keçirilmiş LaTeX riyazi düsturlarının təhlilçisi və nativ MathML kompilyatoru; daxili olaraq öz-özünə yerləşdirilən Latin Modern Math WOFF2 şrifti və ehtiyaca görə daxil etmə aləti ilə təchiz olunub.

## İstifadə qaydası

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Müştəri tərəfində @font-face və tərtibat üslublarının ehtiyaca görə daxil edilməsi
mathFontEnsure()

// Statik sayt yaradılması (SSG) yalnız düstur ehtiva edən səhifələrin başlıq hissəsinə etiket daxil edir
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Xüsusiyyətlər

- Leksik və AST kompilyasiyası nəticəsində nativ `<math>`, `semantics` və `<annotation encoding="application/x-tex">` elementləri yaradır
- Yuxarı və aşağı indeksləri, kəsrləri, kökləri, matrisləri, `cases`, `align`, yunan hərflərini və məhdad hesabı operatorlarını dəstəkləyir
- Öz-özünə yerləşdirilən `font/math.woff2` (Latin Modern Math); `ui/markdown` ilə birlikdə ehtiyaca görə dinamik yüklənir, düstur ehtiva etməyən səhifələrdə şrift və skript xərcləri sıfırdır
