# Yerel depolamayı sayfa durumuyla çift yönlü bağlama

Tarayıcıda dizeyi anahtar adına göre bağlayın. Modülleri yeniden kullanarak [store](https://webc.site/zh/ui/store) ile localStorage'ı okuyup yazın, [rx](https://webc.site/zh/ui/rx) ile aynı sayfadaki örnekleri senkronize edin ve [dom](https://webc.site/zh/ui/dom) ile sekmeler arası depolama dinlemelerini paylaşın.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)`, boş olmayan bir anahtar adı ve bir güncelleme fonksiyonu alır. İlk bağlamada `apply(value)` hemen çağrılır. Kayıt yoksa veya depolama kullanılamıyorsa boş dize iletilir.
- `save(value)`, dizeyi yazar ve aynı ada sahip diğer bağlantıları bilgilendirir; başlatıcıya geri yazmaz. Tekrarlanan değerler için bildirim yapılmaz. Sekmeler arası bir değişiklikte veya kayıt temizlendiyse ilgili anahtar yeniden okunur.
- Farklı alanlar için farklı anahtar adları kullanın. Depolama kullanılamasa bile mevcut sayfadaki bağlanmış örnekler yine senkronize edilebilir.
- `unbind()`, bağlantıyı kaldırır ve bu çağrıda döndürülen yazma fonksiyonunu devre dışı bırakır. Birden fazla kez çağrılabilir.
