# Üst navigasyona göre konumu ve yüksekliği ayarlanan yapışkan kenar çubuğu

Kenar çubuğuna `.DocRail` sınıfını ekleyin ve ana içerikle yan yana yerleştirin. Sayfa kaydırıldığında kenar çubuğu navigasyonun altında sabit kalır; içerik çok uzun olduğunda bağımsız olarak kaydırılabilir.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` yapışkan konumun yüksekliğini kontrol eder, varsayılan olarak 82 px ayırır.
- `--rail-gap` alt kısımdaki boşluğu kontrol eder, varsayılan olarak 20 px ayırır. Maksimum yükseklik `100dvh` değerinden bu iki mesafe çıkarılarak hesaplanır.
- [Menu](https://webc.site/zh/ui/Menu) ve [Timeline](https://webc.site/zh/ui/Timeline) bileşenleri kenar çubuğu stillerini zaten içerir. Çok sütunlu düzenler [DocGrid](https://webc.site/zh/ui/DocGrid) ile birlikte kullanılabilir.
