# scan Karakter taraması ve kaçış karakteri

Markdown ve matematiksel formül ayrıştırıcıları tarafından ortak kullanılan saf JS aracı. İsteğe bağlı içe aktarma; ayrıştırıcı, stil veya yazı tipi yüklenmez.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

İndisler, JavaScript dizelerinin UTF-16 kod birimlerine göre hesaplanır ve doğrudan `slice` metoduna aktarılabilir.

- `scanWhile(src, i, match)` `i` konumundan başlayarak `match(karakter kodu)` koşulunu ilk karşılamayan konumu döndürür; dizenin sonuna ulaşıldığında dizenin uzunluğunu döndürür.
- `skipWs(src, i)` boşluk ve sekme karakterlerini atlar. `runEnd(src, i, cc)` eşleşmiş karakterden başlayarak ardışık aynı karakterlerin bitiş konumunu döndürür.
- `pairEnd(src, start, left, right, skip, stop)` sol parantezden bir sonraki konumdan başlayarak eşleşen sağ parantezin konumunu döndürür. İç içe geçmeleri ve ters eğik çizgi kaçış karakterlerini destekler; sağ parantez eksikse `-1` döndürür. İsteğe bağlı `skip(src, i, cc)` atlanacak son indeksi döndürür; `stop(cc)` en üst düzeyde erken bitişe izin verirken, iç içe geçme içinde tetiklenirse `-1` döndürür.
- `escHtml(text)` HTML metnindeki özel karakterleri kaçış karakteriyle işler.
