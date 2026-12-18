# WebC

Minimalist fonksiyonel Web bileşenleri, sıfır çalışma zamanı ek yükü olan derleme zamanı çoklu dil desteği ve statik HTML + dinamik ada tabanlı site motoru.

## Temel Tasarım

- Sıfır çalışma zamanı çerçeve bağımlılığı: Bileşenler yalnızca `(dom, ...args) => unmount` saf fonksiyonunu dışa aktarır ve ince taneli `$` ilkel işlemleriyle yerel DOM'u doğrudan yönetir
- Derleme zamanı `$i18n` makrosu: Derleme aşamasında çok dilli metinleri doğrudan sayısal yuvalara ve sıfır kapama ek yüküne sahip, isteğe bağlı parçalara ayrılmış dil paketlerine derler
- Sıfır bağımlılık dağıtım zinciri: `webc dl` ve `webc pub`, npm kurulumu gerektirmeyen, doğrudan tarayıcı ESM URL'siyle içe aktarılabilecek veya yerel kopya olarak kullanılabilen bileşen kaynak kodları üretir
- Statik öncelikli, dinamik adalar (SSG + Islands): Temel dokümantasyon, navigasyon, bileşen dizini ve formüllerin MathML'i derleme sırasında doğrudan tam anlamsal HTML olarak üretilir; arama, dil değiştirme, kod kopyalama ve bileşen kum havuzları hafif adalarla kademeli olarak güçlendirilir

> [!TIP]
> Terminalde `bun dev` çalıştırarak bu siteyi `http://127.0.0.1:3000` adresinde gerçek zamanlı olarak önizleyebilirsiniz; `.md`, `.pug` ve `.nt` dosyaları için sıcak güncelleme desteklenir.

## Hızlı Başlangıç

```sh
bun dev
bun site --ext .html --preview
```
