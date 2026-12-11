# Modal açılır pencere (arka plan maskesi, kapatma düğmesi ve Esc ile kapatma desteği)

Ortalanmış buzlu cam modal katmanı; özel kart içeriğini, perde tıklamasını ve `Esc` kısayol tuşuyla kapatmayı destekler.

## Kullanım örneği

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Uyarı içeriği')
  $add(card, title)
  return () => {}
})
```

## Parametre açıklaması

- `render(card, boxClose)`：Açılır pencere içeriğini bağlar ve temizlik kapakçısını döndürebilir
- `dom`: Bağlanacak hedef kapsayıcı, varsayılan olarak `$root()` kullanılır
- Kök düğüm `.Box`'a eklenen ek sınıf adı (örneğin `Wide` geniş açılır pencere)
- `onClose`: Açılır pencere kapatıldıktan sonraki bildirim geri çağırma işlevi
- `closable`: Perde, kapatma düğmesi ve `Esc` ile kapatmanın izin verilip verilmeyeceğini belirtir; varsayılan `true`
