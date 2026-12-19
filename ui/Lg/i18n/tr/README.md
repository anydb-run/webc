# Sıvı cam temel malzemesi ve tasarım belirteçleri

Tüm site için birleşik `:root` CSS görsel ve düzen değişkeni belirteçlerini ve `.Lg` yarı saydam sıvı cam yüzey sınıfını sunarak, ana makinenin değişkenleri geçersiz kılmasıyla temanın ve sayfa genişliğinin tek tıkla özelleştirilmesini destekler.

## Entegrasyon Önemli Noktaları

Cam malzemeli bileşen girişinde `./ui/Lg/_.js` içe aktarın. Konteynere doğrudan `Lg` sınıfını ekleyin veya bileşen stilinde aşağıdaki değişkenleri referans alın. Tema geçersizleştirmeleri ilgili konteyner üzerinde uygulanmalıdır; JavaScript geri çağırması kaydetmeye gerek yoktur.

## Kullanım örnekleri

```js
const panel = $div('Lg')
```

## Genel Simgeler

`mask-image` ile `--ico-chevron` (bükümlü ok), `--ico-check` (tik) veya `--ico-clear` (daire içi temizleme) simgelerini referans alın; metin rengini takip etmesi için `currentColor` kullanın. Bükümlü ok varsayılan olarak sağa bakar. İleri gitmek için `scale var(--ico-forward-x) 1`, geri dönmek için `scale var(--ico-back-x) 1` ayarlayın. Yön, en yakın `dir="rtl"` veya `dir="ltr"` konteynerini takip eder.

## Dahili değişkenler ve stiller

- Renk belirteçleri: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yüzey geçişleri ve başlık dokusu: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` ile merkezi olarak tanımlanmış ortak geçişler `--bg-ctl` (düğme/seçici cam yüzeyi), `--bg-err` (uyarı kırmızısı), `--bg-hint` (tema rengi soluk tonu), `--bg-lift`/`--bg-lift-hot` (açık renkli yükseltilmiş yüzey ve üzerine gelme), `--bg-code` (kod arka planı); bileşenler artık kendi yedek geçişlerini yazmak yerine doğrudan `var(--bg-*)` ile referans alır
- Düzen ve ritim belirleyicileri: `--w-max` (küresel maksimum kapsayıcı genişliği, varsayılan `1360px`), `--pad-x` (masaüstü `24px` / mobil `16px`), `--sp-sec` (bölüm başlığı üst boşluğu `16px` / mobil `14px`), `--nav-top` (yapışkan yan çubuğu üst kayması `68px`, `:root.NavHide` daraltılmış durumda otomatik olarak `16px`'e geçer)
- `.Lg` sınıfı, yarı saydam buzlu cam arka plan, ince kenarlık ve üst kısımda parlaklık efekti sağlar.
- `.LgPanel` sınıfı, açılır katman için kenarlık, gölge ve görünüm boyutu sınırlamaları sunar. `.LgOption` sınıfı, Flex ile seçenek adını ve yardımcı metni ayrı sütunlarda hizalar.
- `.LgEllipsis` sınıfı, kullanılabilir genişliği aşan tek satırlı metni üç nokta ile gösterir. İç içe bir Flex konteyneri içinde kullanıldığında, daraltılması gereken üst öğeye `min-width: 0` ayarlayın.
