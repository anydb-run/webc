# Element dışı tıklamaları dinle

Sayfadaki tıklama olaylarını dinler. Tıklama hedefi belirtilen kök düğümün içinde değilse geri çağırma tetiklenir. Katmanlar ve açılır menülerin kapatılması için uygundur.

## Entegrasyon noktaları

Korunması gereken kök düğümü ve `fn(event)` fonksiyonunu geçirin. Kök düğüm ve alt düğümlerindeki tıklamalar yok sayılır. Katman kapatıldığında döndürülen ayrıştırma fonksiyonu çağrılır; yeniden açıldığında tekrar bağlanır. Böylece gizlenmiş olan katmanın tıklamalara yanıt vermeye devam etmesi önlenir.

## Kullanım örneği

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametreler ve dönüş değeri

- `root`: Sınırlandırıcı kapsayıcı düğüm. İçerideki tıklamalar geri çağırmayı tetiklemez.
- `fn(event)`: Dış alan tıklandığında tetiklenen geri çağırma işlevi.
- Global tıklama dinleyicisini kaldırmak için kullanılan temizleme işlevini döndürür.
