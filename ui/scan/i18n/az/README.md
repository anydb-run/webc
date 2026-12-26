# scan simvol skanlaması və qaçış işarələri

Markdown və riyazi düsturların təhlilçiləri üçün ortaq istifadə olunan sırf JS aləti. Təhlilçiləri, üslubları və ya şriftləri yükləmədən, ehtiyaca görə idxal olunur.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Alt indekslər JavaScript stringlərinin UTF-16 kod elementlərinə görə hesablanır və birbaşa `slice` metoduna ötürülə bilər.

- `scanWhile(src, i, match)` funksiyası `i` mövqeyindən başlayaraq `match(simbol_kodu)` şərtini artıq ödəməyən ilk mövqeni qaytarır; sona çatdıqda isə stringin uzunluğunu qaytarır.
- `skipWs(src, i)` boşluqları və tab simvollarını keçir. `runEnd(src, i, cc)` artıq uyğunlaşdırılmış simvoldan başlayaraq ardıcıl eyni simvolların bitiş mövqeyini qaytarır.
- `pairEnd(src, start, left, right, skip, stop)` sol mötərizədən bir mövqe sonrakı mövqedən başlayaraq uyğunlaşan sağ mötərizənin mövqeyini qaytarır. İç-içə qoşulmuş mötərizələri və tək xət ilə qaçışları dəstəkləyir; sağ mötərizə çatışmadıqda `-1` qaytarır. İxtiyari `skip(src, i, cc)` keçirilməli son indeksi qaytarır; `stop(cc)` ən xarici səviyyədə vaxtından əvvəl bitirməyə imkan verir, lakin iç-içəlikdə işə düşdükdə `-1` qaytarır.
- `escHtml(text)` HTML mətnindəki xüsusi simvolları qaçış işarələri ilə təhlükəsizləşdirir.
