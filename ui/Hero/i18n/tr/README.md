# Uyarlanabilir Ana Sayfa İlk Ekran Düzeni

Geniş ekranda başlık, tanıtım ve işlem butonları solda; logo ise sağda yer alır. Dar ekranda logo ve başlık yan yana ortalanır; tanıtım ve butonlar ayrı satırlarda gösterilir. Düzen değişirken mevcut düğümler ve animasyon ilerlemesi korunur.

## Entegrasyon Örneği

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Yapay zeka için tasarlanmış yeni bir geliştirme paradigması</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Tüm Bileşenler</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Belge</a>
      </div>
    </div>
  </div>
</section>
```

## Kullanım Notları

- Bileşen yalnızca stilleri sağlar; mount fonksiyonu çağrılması gerekmez. Logo bir görsel olabileceği gibi, canvas içeren bir kapsayıcı da olabilir. Etkileşim ve temizlik kullanıcı tarafından yönetilir.
- Tanıtım ve işlem alanı isteğe bağlıdır. Dar ekranda iki buton eşit genişlikte, tek buton ise işlem alanını tamamen kaplar. Uzun metinler satıra taşabilir.
- Kök düğünde `--hero-title` ve `--hero-title-sm` değerlerini ayarlayarak geniş ve dar ekran başlık punto boyutunu düzenleyin. Ana buton `--bg-main` değerini kullanır.

## Marka yazısını kullanma

Kök düğümüne `Branded` ekleyin, başlık metnini `<h1><span>MarkaAdı</span></h1>` yapısıyla koruyun ve `--hero-aspect`'i logo en-boy oranı olarak ayarlayın. Logo SVG kaynak kodu JS `?raw` ile içe aktarılıp [Word3d](../../../Word3d/i18n/zh/README.md)'ye geçirilir; `--hero-word` artık kullanılmaz. Dar ekranda toplam genişlikten aralıklar düşülür, sonuç logo en-boy oranına bir eklenerek buna bölünür; bu, simge ile logonun ortak yüksekliğini verir. Simgenin dört kenarında eşit şeffaf boşluk varsa tek kenar boşluk oranı `--hero-inset` ile belirlenir. Geniş ekranda simge sol taraftaki içeriğin yüksekliğine göre hizalanır, alan yetersizse boyut sınırlanır. Yazdırma ve zorunlu renk modunda orijinal başlık görüntülenir.

`--hero-wide` ve `--hero-narrow` sırasıyla Çince geniş ekran metin alanının ve dar ekrandaki tüm içerik grubunun maksimum genişliğini kontrol eder. Tanıtım metninde yazı rengi ve alt kenar rengi `--hero-ink` ile `--hero-edge` üzerinden ayarlanır. Şablon, kök düğümde mevcut çeviri metninin uzunluğuna göre ilk ekran başlangıç değeri olarak `--hero-chars` sağlar; `heroView` etkinleştirildiğinde salt betik bileşeni [textFit](../../../textFit/i18n/zh/README.md) eşzamanlı olarak yüklenir ve ekran dışı tuval ölçümü ile dinamik programlama yoluyla her dil için en uygun genişliğe dayalı `--hero-size` otomatik hesaplanır. Çince tam genişlik karakterleri en az 16 piksel, dar ekranda en fazla 22 piksel, geniş ekranda en fazla 26 piksel olur; kısa ifadeler karakterler arası boşlukla hizalanır.

Simgeyle birlikte hareket etmesi gerekiyorsa [Üç Boyutlu Logo](../../../Word3d/i18n/zh/README.md) başlık yapısını kullanın. Statik yedek görsel [Stage3d](../../../Stage3d/i18n/zh/README.md) tarafından JS üzerinden iletilir ve ihtiyaç duyulduğunda bağlanır. [Üç Boyutlu Açıklama](../../../Text3d/i18n/zh/README.md) okuma sırasına göre konturlanır, logoyla senkronize renklendirilir. Dinamik efektler kapatıldığında orijinal metin görüntülenir.
