# Aşağı kaydırınca gizle, yukarı kaydırınca göster

Kaydırma konteynerinin yönünü izleyerek, debounce eşiğiyle navigasyon çubuğunun veya yüzen araç çubuğunun gizlenip gösterilme durumunu tetikler.

## Kullanım örneği

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametreler ve dönüş değerleri

- `scroll_view`: Kaydırma dinleme konteyneri elemanı
- `onChange(hide)`: Durum değişikliği geri çağırması; aşağı kaydırmada gizlemek için `true`, yukarı kaydırmada göstermek için `false`
- `offset = 48`: Üst güvenlik eşiği; kaydırma mesafesi bu değeri aşmadığı sürece her zaman görünür
- `delta = 6`: Debounce adım eşiği; küçük titreşimleri filtreleyerek sık yanıp sönme durumunu önler
- `unmount()` temizlik fonksiyonunu döndürür; kaydırma dinleyicisini çözmek için kullanılır
