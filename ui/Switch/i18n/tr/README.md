# Bir ayarı değiştir

Metne tıklamak, düğmeye tıklamak veya odağı aldıktan sonra Boşluk tuşuna basmak ayarı değiştirir. Düğme, yerel onay kutusunu kullanır ve form gönderimi, sıfırlama ve klavye işlemlerini destekler.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Mevcut avatar')
```

- `Switch(dom, checked, onChange)` varsayılan olarak kapalıdır. Kullanıcı değiştirdiğinde isteğe bağlı `onChange(checked)` çağrılır ve bir boolean değer aktarılır.
- `init(text)` görünür etiketi ve ekran okuyucu adını ayarlar. Dil değiştirildiğinde tekrar çağrılabilir; düğme durumu değişmeden kalır.
- Durumu okumak veya ayarlamak için `input.checked` kullanın. Kodla yapılan atamalar geri çağırmayı tetiklemez. `input.disabled = true` ayarlayarak düğmeyi geçici olarak devre dışı bırakabilirsiniz.
- Node'u ve olay dinleyicilerini kaldırmak için `unmount()` çağırın.
