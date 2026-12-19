# Duyarlı doküman ve sayfa hizalama düzeni iskeleti

Saf stil tabanlı duyarlı ızgara sistemi, `Lg` düzen jetonlarını yeniden kullanarak `.PageW` maksimum genişlik hizalama çerçevesi, üç sütunlu doküman (`.DocGrid`) ve iki sütunlu demo (`.Col2`) yerleşim kuralları sunar.

## Erişim Noktaları

Sayfa giriş noktasında stilleri içe aktarın ve mevcut düğümleri sırasıyla sol kenar çubuğu, gövde, içindekiler olacak şekilde yerleştirin. İçindekiler yoksa kapsayıcıya `NoToc`, kenar çubuğu yoksa `NoSide` ekleyin. Nokta kırılması geçişleri CSS tarafından yönetilir; sayfanın pencere boyutu dinleyicisi kaydetmesine gerek yoktur.

## Kullanım örnekleri

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stil sınıfları açıklaması

- `.PageW`: `--w-max` (varsayılan `1360px`) ve `--pad-x` değerlerini yeniden kullanır, `.Nav` ile yatay olarak piksel düzeyinde hizalı kalır (yan çubuk gibi içerikler için artık negatif dış boşluk telafisi gerekmez)
- `.DocGrid`, gövdenin iki kenar çubuğu arasındaki kalan genişliği kaplamasını sağlar. Kenar çubuğunun maksimum genişliği `236px`, içindekiler bölümünün maksimum genişliği `216px` olup, bu değerler sırasıyla kapsayıcı genişliğinin `34%` ve `24%`'i ile sınırlandırılır. Görüntüleme alanı genişliği `1100px`'i geçmediğinde sağdaki `.Toc` gizlenir; `760px`'i geçmediğinde ise tek sütuna daralır.
- `.DocGrid.NoSide`: Sol tarafta navigasyon bulunmadığında iki sütunlu düzen
- `.DocGrid.NoToc`: Sağ tarafta içindekiler bölümü yokken sağ sütunu serbest bırakır, ana metin alanının kalan genişliği kullanmasına izin verir (`.WideSide` ve `.NoSide` ile birleştirilebilir)
- `.DocGrid.WideSide`, kenar çubuğunun maksimum genişliğini `252px`'e çıkararak zaman çizelgesi kartları için uygun hale getirir. Görüntüleme alanı genişliği `1180px`'i geçmediğinde içindekiler gizlenir; `860px`'i geçmediğinde ise tek sütuna daralır.
- `.Col2`, Flex kullanarak iki `.Col` alt sütunun eşit genişlikte olmasını sağlar. Görüntüleme alanı genişliği `900px`'i geçmediğinde iki sütun dikey olarak üst üste sıralanır.
