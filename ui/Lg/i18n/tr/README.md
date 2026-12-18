# Sıvı cam temel malzemesi ve tasarım belirteçleri

Tüm site için birleşik `:root` CSS görsel ve düzen değişkeni belirteçlerini ve `.Lg` yarı saydam sıvı cam yüzey sınıfını sunarak, ana makinenin değişkenleri geçersiz kılmasıyla temanın ve sayfa genişliğinin tek tıkla özelleştirilmesini destekler.

## Kullanım örnekleri

```js
const panel = $div('Lg')
```

## Dahili değişkenler ve stiller

- Renk belirteçleri: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yüzey geçişleri ve başlık dokusu: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` ile merkezi olarak tanımlanmış ortak geçişler `--bg-ctl` (düğme/seçici cam yüzeyi), `--bg-err` (uyarı kırmızısı), `--bg-hint` (tema rengi soluk tonu), `--bg-lift`/`--bg-lift-hot` (açık renkli yükseltilmiş yüzey ve üzerine gelme), `--bg-code` (kod arka planı); bileşenler artık kendi yedek geçişlerini yazmak yerine doğrudan `var(--bg-*)` ile referans alır
- Düzen ve ritim belirleyicileri: `--w-max` (küresel maksimum kapsayıcı genişliği, varsayılan `1360px`), `--pad-x` (masaüstü `24px` / mobil `16px`), `--sp-sec` (bölüm başlığı üst boşluğu `16px` / mobil `14px`), `--nav-top` (yapışkan yan çubuğu üst kayması `68px`, `:root.NavHide` daraltılmış durumda otomatik olarak `16px`'e geçer)
- Stil sınıfı `.Lg`: Yarı saydam buzlu cam arka plan, ince kenarlık ve üst iç parlaklık
