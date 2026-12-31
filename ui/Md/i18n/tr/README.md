# Hafif ve Güvenli Markdown İşleme Bileşeni

Markdown metnini sorunsuz bir tuval düzenleme düğümüne işler, tehlikeli bağlantı protokollerini filtreler ve `Code` kod blokları ile kopyalama düğmelerini dahili olarak ekler.

## Erişim Anahtar Noktaları

Sadece bir konteyner ve Markdown metni aktararak gövde içeriğini görüntüleyebilirsiniz; kod blokları ve kopyalama düğmesi bileşen tarafından monte edilir. Çağırıcı taraf statik HTML'i zaten oluşturduysa, `mdHydrate(root)` kullanarak kod bloklarını devralın ve gövdenin tekrar render edilmesini önleyin.

## Kullanım örneği

```js
const [setMd, unmount] = Md(host, '# Başlık\n\nİçerik')
```

Kod metni anında görüntülenir. Bir kod bloğuyla karşılaşıldığında `Code` ve `Copy` bileşenleri yüklenir; bu sırada sağ üst köşede küçük boyutlu bir `Load` göstergesi görüntülenir. Yükleme başarısız olsa bile metin manuel olarak seçilebilir. [markdown](https://webc.site/zh/ui/markdown) kütüphanesinin `mdOptions()` fonksiyonuyla render seçenekleri oluşturulabilir ve dördüncü parametre olarak aktarılabilir. İçeriği güncellemek için `setMd(next_md, next_opt)` çağırın; bileşen kaldırılırken `unmount()` fonksiyonunu çağırın.

## Aynı belgedeki birden fazla akış şeması

Her şema, ayrı bir `mermaid` kod bloğunda yazılır. İlk şema işleyicinin indirilmesini tetikler, diğer şemalar aynı yükleme işleminden yararlanır. Bekleme süresince her şemanın bulunduğu yerde [Load](../Load/) görüntülenir. Akış şeması içermeyen makaleler işleyiciyi indirmez.

Örneğin, aşağıdaki iki şema birbirini etkilemeden aynı düğüm numaralarını kullanabilir.

```mermaid
flowchart LR
  A[Makaleyi düzenle] ==>|Kaydet| B[Sayfayı oluştur]
```

```mermaid
graph LR
  A[Sayfayı aç] ==>|İhtiyaca göre yükle| B[Akış şemasını göster]
```

Modül yüklenemediğinde, şema türü desteklenmediğinde veya şemada hiç düğüm bulunmadığında ilgili kaynak kodu korunur. Metin güncellendikten veya bileşen kaldırıldıktan sonra eski yükleme görevleri yeni içeriği değiştirmez.

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` fonksiyonu dışa aktarılır: Belge konteynerini monte eder ve `[setMd, unmount]` döndürür. `setMd(next_md, next_opt)` ile gövde içeriği ve seçenekler değiştirilebilir.
- `codeMount(host, code, lang)` ile kod blokları özelleştirilebilir. `host` kod bloğu için yer tutucu düğüm, `code` kod metni ve `lang` kenarlık dil etiketidir. Dönen değerin ikinci öğesi kaldırma işlevi olarak kullanılır. Bu geri çağırma fonksiyonu aktarıldığında akış şemaları da dahil tüm kod bloklarının yönetimi devralınır.
- `opt` parametresi, [markdown](https://webc.site/zh/ui/markdown) kütüphanesinin `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` ve `font_url` gibi render seçeneklerini kabul eder.
- İsteğe bağlı `onTitle(title)` geri çağırma fonksiyonu, ilk render sırasında ve gövde içeriği her değiştirildiğinde ilk satırdaki birinci seviye başlığı eş zamanlı olarak alır. Başlık yoksa boş bir dize alır. Bu fonksiyon, açılır pencere başlığını doğrudan güncellemek için kullanılabilir.
- Sadece başlığı ve meta verileri okumanız gerekiyorsa, bileşen stillerini yüklemekten kaçınmak için `@webc.site/ui/markdown.js` modülünden `mdBrief` fonksiyonunu içe aktarın.
- Adlandırılmış dışa aktarma `mdSplit(md_text = '')`: İlk `# ` başlığını özet olarak ayırır ve `[brief, body, meta]` döndürür.
- Adlandırılmış dışa aktarma `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: İçeriği doğrudan belirtilen düğüme render eder ve temizleme fonksiyonunu döndürür.
- Adlandırılmış dışa aktarma `mdHydrate(root)`: statik sayfalardaki akış şemaları ve normal kod blokları için sırasıyla işleyiciyi ve kopyalama düğmesini yükler. Dönen kaldırma işlevi orijinal düğümleri geri yükler.
