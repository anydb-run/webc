# Mermaid Akış Şemasını SVG'ye Dönüştür

Demo alanında önbellek dalları, başarısızlık yeniden denemeleri ve hizmet grupları arasında geçiş yapabilir, kaynak kodunu düzenleyerek anında önizleme alabilirsiniz. Her örnek değişikliklerini bağımsız olarak saklar; "Örneği Sıfırla" düğmesi yalnızca geçerli örneği sıfırlar.

Tarayıcı ve sunucu tarafı, sayfa öğelerine erişmeden doğrudan akış şeması oluşturabilir. Markdown bileşeni `Md`, yalnızca `mermaid` kod bloğuyla karşılaşıldığında render edicisini yükler.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Erişim katmanı"]
    direction LR
    A["Ağ geçidi<br>9000"] --> B["Hizmet"]
  end
  B ==>|Yazma| C[("Depolama")]`)
```

- `mermaid(src)`, SVG dizesini eş zamanlı olarak geri döndürür. Şema türü desteklenmiyor veya düğüm bulunmuyorsa boş dize döndürülür; `Md` orijinal kod bloğunu korur.
- `isFlowchart(src)`, yalnızca `flowchart` veya `graph` bildirimini kontrol eder; yalnız başına dahil edildiğinde yerleşim ve çizim kodunu yüklemez.
- Düğüm koordinatlarını okumak için `parseFlow(src)`, `layoutGraph(parsed)` ve `renderSvg(layout)` sırayla çağrılabilir. Çözümleme başarısız olduğunda `parseFlow` `null` döndürür.

## Yerleşim

- `TD`, `TB`, `BT`, `LR` ve `RL` desteklenir. İçe gömülü gruplar için yön, `direction` ile ayrı olarak belirtilebilir.
- Grup başlığı kenarlığın üstünde, sol taraftaki kısa çizgi kenarlıkla hizalıdır. Katmanlar arası bağlantılar, orta katmanın dışından dolaşır. Dar ekranda `Md` şeması içinde yatay kaydırma yapılabilir.
- Bağlantıların iki tarafındaki boşluklar atılabilir, örn. `A-->B`. `A & B --> C` ile dallar birleştirilir, `A -.->|yeniden deneme| A` ile kendine dönen bağlantı çizilir.
- Düğümlerde satır için `<br>`, `\n` veya tırnak içi satırsonu karakteri kullanılabilir. İlk satır adı, sonraki satırlar açıklamayı daha küçük puntoyla gösterir.
- Dikdörtgen, köşeleri yuvarlatılmış dikdörtgen, kapsül, silindir, eşkenar dörtgen, daire ve alt süreç düğümleri; dolu, kesikli, kalın çizgiler ve çift yönlü oklar desteklenir.

Düğüm `A@{ shape: cyl, label: "数据库" }` biçiminde de yazılabilir. Desteklenmeyen şekillerde etiket dikdörtgen içinde gösterilir. Bağlantılar numara alabilir; animasyon ve özel eğriler şimdilik işlenmez.

## Genişletme ve Doğrulama

- Yeni düğüm sözdizimi eklerken `node.js` içindeki şekil tablosuna başlangıç/son işaretlerini ve şekil adlarını kaydedin. Uzun başlangıç işaretleri kısa olanlardan önce yerleştirilmelidir; örn. önce `[[` eşleştirilir, ardından `[`.
- `scan.js`, cümle, özellik ve etiket sınırlarını belirler. Tırnak içindeki virgül, noktalı virgül ve satırsonu karakterleri korunur; özellik değerindeki parantezler iç içe açılabilir. Stiller hâlâ `style.js` tarafından ayrı doğrulanır.
- `rank.js` düğümleri açık bir yığınla gezer; geri dönüş ve tekrarlayan kenarları yalnızca katman hesabında atar. `route.js` portları orijinal bağlantılara göre atar; çizgide etiket bulunduğunda eğri örneklemesi yapılır.
- Sözdizimi veya yerleşim değişikliği yaptıktan sonra `bun test test/mermaid.test.js test/dist.test.js` komutunu çalıştırarak grafik yapısını, koordinatları ve gereksinim bazlı yüklenen boyutu kontrol edin. Dalları, kendine dönen bağlantıları ve grupları sayfa demosuyla tekrar doğrulayın.

## Renk Paleti

En dıştaki grup ve bağlantı etiketleri şeffaftır; içe gömülü gruplar açık gri, düğümler beyaz zeminlidir. Bağlantılar, etiket kenarlığında kesilerek metnin üzerinden geçmesi önlenir. Varsayılan olarak gölge kullanılmaz.

- `--mmd-border`, grup ve düğüm kenarlıklarını toplu biçimde kontrol eder.
- `--mmd-accent`, başlık kısa çizgisi, kalın çizgiler ve ilgili etiketleri kontrol eder; varsayılan olarak site ana rengi `--c-main` kullanılır. `--mmd-line`, normal bağlantıları kontrol eder.
- `--mmd-fg` ve `--mmd-sub` sırasıyla ana metin ve açıklama metnini kontrol eder. Bağlantı etiketleri yarı kalın yazı ağırlığında kullanılır; kenarlık metinle aynı renktedir, çizgi kalınlığı metin çizgi kalınlığına göre ayarlanır, kalın çizgi etiketleri ana renkte, normal etiketler açıklama metni rengindedir.
- `--mmd-group`, içe gömülü grupların arka plan rengini; `--mmd-card`, düğüm arka plan rengini kontrol eder. `--mmd-node`, düğüm arka plan rengini geçersiz kılabilir.
- Şemada `style` veya `classDef` ile belirlenen düğüm renkleri varsayılan stilden önceliklidir.
