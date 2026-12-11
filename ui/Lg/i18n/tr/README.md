# Sıvı cam temel malzemesi ve tasarım belirteçleri

Tüm site için birleşik `:root` CSS görsel ve düzen değişkeni belirteçlerini ve `.Lg` yarı saydam sıvı cam yüzey sınıfını sunarak, ana makinenin değişkenleri geçersiz kılmasıyla temanın ve sayfa genişliğinin tek tıkla özelleştirilmesini destekler.

## Kullanım örnekleri

```js
const panel = $div('Lg')
```

## Dahili değişkenler ve stiller

- Renk belirteçleri: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yüzey gradyanları ve başlık dokusu: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Düzen ve ritim belirteçleri: `--w-max` (global maksimum kapsayıcı genişliği, varsayılan `1360px`), `--inset-x` (kapsül/kenar çubuğu optik iç kenar boşluğu telafisi `21px`), `--pad-x` (masaüstü `24px` / mobil `16px`), `--sp-sec` (bölüm başlığı üst boşluğu `16px` / mobil `14px`), `--nav-top` (sabitlenmiş kenar çubuğu üst sapması `68px`, `:root.NavHide` daraltılmış durumda otomatik olarak `16px` değerine geçer)
- Stil sınıfı `.Lg`: Yarı saydam buzlu cam arka plan, ince kenarlık ve üst iç parlaklık
