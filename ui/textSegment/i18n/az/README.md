# Mətni söz və qrafemlərə görə bölmək

Dizgi və hərf-hərf animasiya eyni seqmentləşdirmə qaydalarından istifadə edir, orijinal mətndəki boşluqları, durğu işarələrini və mövqeləri saxlayır. Bitişik yazılar sözlər üzrə göstərməyə, birləşmiş diakritik işarələr və emoji isə qrafemlər üzrə göstərməyə uyğundur.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Hər iki funksiya orijinal mətni və istəyə bağlı dil etiketini qəbul edir, iterasiya edilə bilən seqmentləşdirmə nəticəsini qaytarır. Hər seqmentin `segment` hissəsi orijinal mətn parçası, `index` hissəsi isə başlanğıc mövqeyidir. Son mövqeyi almaq üçün `index + segment.length` istifadə olunur və birbaşa mətn düyününün `Range`-inə ötürülə bilər. Sözlər üzrə bölmə zamanı söz olub-olmadığını müəyyən etmək üçün `isWordLike` də oxuna bilər.

Boş sətir sıfır seqment yaradır. Dil etiketi boş və ya etibarsız olduqda, icra mühitinin standart dili istifadə olunur. Mühitdə `Intl.Segmenter` yoxdursa, `undefined` qaytarılır və ehtiyat davranışı çağıran tərəf müəyyən edir. Məsələn, şrift ölçüsünün uyğunlaşdırılması kod nöqtələrinə görə sətir bölür, söz-söz animasiya isə boşluqlara görə bölür ki, bitişik yazılar parçalanmasın.

Hər dənəvərlik üçün yalnız ən son dilin seqmentləşdiricisi təkrar istifadə olunur. Dilin dəyişdirilməsi artıq qaytarılmış nəticələri dəyişmir. Komponent orijinal mətni saxlamır, təmizləməyə ehtiyac yoxdur.
