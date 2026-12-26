# Tetikleyici düğmenin yakınında katmanı açma ve kapatma zamanlamasını yönetme

Select, SelectSearch, DropMenu ve InputDate tarafından yeniden kullanılabilir. Lg'nin LgPanel stiliyle kenarlıklar, köşe yuvarlatmaları, arka plan ve gölgeler birleştirilir. Katman, kaydırma konteyneri tarafından kesilmemesi için tarayıcının en üst katmanında konumlandırılır. İçerik, rol, tetikleme olayı ve açıldıktan sonraki odak sorumluluğu çağırana aittir.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root`, tetikleyici düğme `trigger` ve katman `menu`'yu içerir. Dördüncü parametreyle konumlandırma öğesi belirtilebilir; varsayılan olarak düğme kullanılır.
- Beşinci parametre `fit(menu, width, height)`, ızgara boyutunu dış satırın genişliğine ve kullanılabilir yüksekliğe göre ayarlayabilir; öncelikli olarak yukarıda görüntülenir.
- `isOpen()` durumu sorgular. Tetikleyici öğenin `aria-expanded` özniteliği genişletilmiş durumu belirtir; katman stili `:popover-open` seçicisiyle uygulanabilir. `position()`, içerik değiştiğinde konumu yeniden ayarlar.
- `close()` katmanı kapatır; `dismiss()` ise odağı aynı zamanda düğmeye geri verir. Esc tuşuna basmak `dismiss()` ile eşdeğerdir. Dışarıya tıklama, odağın dışarıya kayması, dış katmanın kaydırılması veya pencere boyutunun değiştirilmesi durumunda katman kapanır.
- `unmount()` katmanı kapatır ve dinleyicileri temizler; düğümün kaldırılması çağırana aittir.
