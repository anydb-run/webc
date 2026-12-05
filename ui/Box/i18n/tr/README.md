# Modal açılır pencere (arka plan maskesi, kapatma düğmesi ve Esc ile kapatma desteği)

Ortalamak için kullanılan, kart içeriğini özelleştirmeyi ve kapatma geri çağırma işlevini destekleyen buzlu cam modal katmanı.

## Kullanım örneği

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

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
- `closable`：Maskenin, sağ üst köşedeki düğmenin ve `Esc` tuşuyla kapatılmasına izin verilip verilmeyeceğini belirtir, varsayılan `true`
