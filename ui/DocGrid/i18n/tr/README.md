# Duyarlı doküman ve sayfa hizalama düzeni iskeleti

Saf stil tabanlı duyarlı ızgara sistemi, `Lg` düzen jetonlarını yeniden kullanarak `.PageW` maksimum genişlik hizalama çerçevesi, üç sütunlu doküman (`.DocGrid`) ve iki sütunlu demo (`.Col2`) yerleşim kuralları sunar.

## Kullanım örnekleri

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stil sınıfları açıklaması

- `.PageW`: `--w-max` (varsayılan `1360px`) ve `--pad-x` değerlerini yeniden kullanır, `.Nav` ile yatay olarak piksel düzeyinde hizalı kalır (yan çubuk gibi içerikler için artık negatif dış boşluk telafisi gerekmez)
- `.DocGrid`: Üç sütun `.PageW` alanını tamamen doldurur (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), dar ekranlarda sağdaki `.Toc` otomatik olarak katlanır ve tek sütuna daralır
- `.DocGrid.NoSide`: Sol tarafta navigasyon bulunmadığında iki sütunlu düzen
- `.DocGrid.NoToc`: Sağ tarafta içindekiler bölümü yokken sağ sütunu serbest bırakır, ana metin alanının kalan genişliği kullanmasına izin verir (`.WideSide` ve `.NoSide` ile birleştirilebilir)
- `.DocGrid.WideSide`: Sol sütunu genişletir (`--w-side-wide`, zaman çizelgesi kart içindekiler bölümü için uygundur), `860px` altında tek sütuna daralır
- `.Col2`: Eşit genişlikte iki sütuna bölen kapsayıcı (`.Col` alt sütunlarıyla birlikte kullanılır), `900px` altında tek sütunlu düzene geçer
