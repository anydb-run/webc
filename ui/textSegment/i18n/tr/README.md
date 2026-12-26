# Metni kelime ve grafem olarak bölme

Tipografi ve harf harf animasyon ortak bölümleme kurallarını paylaşır; orijinal metindeki boşlukları, noktalama işaretlerini ve konumları korur. Bitişik yazılan metinler kelime bazında, birleşik fonetik işaretler ve emojiler grafem bazında gösterilmeye uygundur.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Her iki işlev de orijinal metni ve isteğe bağlı bir dil etiketini kabul eder, yineleyilebilir bölüm sonuçları döndürür. Her bölümün `segment` alanı orijinal metnin bir parçasıdır, `index` başlangıç konumudur. Bitiş konumu `index + segment.length` ile elde edilir ve bir metin düğümünün `Range` nesnesine doğrudan aktarılabilir. Kelime bazında bölmede `isWordLike` okunarak bölümün bir kelime olup olmadığı da değerlendirilebilir.

Boş dize sıfır bölüm üretir. Dil etiketi boş veya geçersizse çalışma ortamının varsayılan dili kullanılır. `Intl.Segmenter` bulunmayan ortamlarda `undefined` döndürülür; yedek davranışı çağıran taraf belirler. Örneğin punto uyumu kod noktasına göre satır kırar, kelime kelime animasyon bitişik yazılan metinleri ayırmamak için boşluklara göre bölme yapar.

Her taneleme seviyesi yalnızca en son dilin ayrıştırıcısını yeniden kullanır. Dil değiştirilse bile döndürülmüş sonuçlar değişmez. Bileşen orijinal metni saklamaz, temizlik gerektirmez.
