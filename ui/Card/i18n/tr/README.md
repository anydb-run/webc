# Sorunsuz mat cam kartlar ve listeler

Yarı saydam cam dokulu bağlantı/işlem kartları ve uyarlanabilir ızgara listeler; üzerine gelindiğinde sağ tarafta ince bir ok belirir ve aktif durum vurgusunu destekler.

## Erişim noktaları

`Card(dom)` çağrılarak bağlama yapılır. `init(item_li, index?)` ile normal bağlantılar gösterildiğinde yönlendirmeyi tarayıcı yönetir. `onPick(item, index)` aktarıldıktan sonra tıklama önce seçili öğeyi değiştirir, ardından orijinal öğeyi ve dizini geri çağrıma iletir; navigasyon uygulamada yönetilir. `setActive(-1)` ile vurgu temizlenir, sayfadan ayrılırken `unmount()` çağrılır.

## Kullanım örnekleri

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Tek tıkla kopyalama bileşeni', '/Copy']], 0)
```

## Parametreler ve dışa aktarımlar

- `Card(dom, onPick?)` fonksiyonu `[init, setActive, unmount]` döndürür. Her öğe `[name, brief, href?]` biçimindeydir. `init` içinde dizin belirtilmezse hâlâ geçerli olan seçili konum korunur.
- Adlandırılmış olarak `cardOne(dom, name, brief, href, onTap)` dışa aktarılır: Tek bir kartı bağlar ve `unmount()` döndürür.
- `.Card > .Name` yatay esnek yerleşim kullanır ve sarmalamaya izin verir; başlığın yanına durum etiketlerinin yan yana yerleştirilmesini kolaylaştırır
- `.Card.Draft`: Taslak durumu varyantı, kesikli amber renkli ince kenarlık ve açık ılık cam zemin kullanır; geliştirme modunda yayına hazırlanmamış öğeleri ayırt etmeye yarar
