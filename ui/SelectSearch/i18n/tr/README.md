# Ad, kısaltma ve takma adlara göre arama yapabilen tek seçimli açılır menü

Aramak için anahtar kelime girin; onaylamak için yön tuşlarını ve Enter'ı kullanın ya da fareyle veya dokunmatik ekranla seçin. Esc, düzenlemeyi iptal edip önceki seçeneğe döner. Giriş alanından çıkıldığında tam eşleşen içerik otomatik olarak onaylanır. Katman [dropPanel](https://webc.site/zh/ui/dropPanel) ile konumlandırılır; uzun listeler [Scroll](https://webc.site/zh/ui/Scroll) bileşeninin sanal kaydırma çubuğunu yeniden kullanır ve filtreleme sonrası yükseklik içeriğe göre ayarlanır.

```js
const city = SelectSearch(form)
city.init('Şehir', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Havaalanı', [
  ['pudong', 'Şanghay Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` bileşeni `dom` içine bağlar. Kullanıcı yeni bir seçeneği onayladığında `onChange(value)` çağrılır. Katman varsayılan olarak giriş alanıyla aynı genişlikte olur; hizalama öğesi olarak birleşik form satırı da iletilebilir.
- `init(label, item_li, value?)` etiketi ve seçenekleri mevcut konumda günceller. Her öğe `[benzersiz değer, ad, kısaltma?, takma ad listesi?]` formatındadır; tüm alanlar dize olmalı, takma ad listesi ise dize dizisidir. Adlar kısmi eşleşmeyi, kısaltmalar ve takma adlar ön ek eşleşmesini destekler. Kısaltma ayarlandığında seçimden sonra kısaltma gösterilir, ad üstte yüzer.
- `value` belirtilmezse mevcut seçim korunur; devre dışı bırakıldığında ilk öğe seçilir. Boş liste giriş alanını devre dışı bırakır. Liste güncellendiğinde girilmekte olan anahtar kelime korunur.
- `input` yerel bir giriş alanıdır. `getVal()`, onaylanmış değeri döndürür; boş listede boş dize döndürür. `isEditing()`, henüz onaylanmamış bir giriş olup olmadığını belirtir.
- `setVal(value, notify = false)` seçeneği ayarlar; varsayılan olarak geri çağırmayı tetiklemez. Mevcut olmayan değerler göz ardı edilir.
- `unmount()` katmanı kapatır; düğümleri, dinleyicileri ve dil aboneliklerini temizler.
