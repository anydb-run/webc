# Saf CSS yükleme animasyonu

`Lg` tasarım belirteçleri temel alınarak oluşturulmuş, saf stil tabanlı hafif bir halka biçimli yükleme animasyonu bileşeni. Varsayılan olarak ölçülü ve nötr gri tonlar kullanır (`--c-load` ile geçersiz kılınabilir), hareket azaltma animasyon ayarlarına otomatik uyum sağlar ve herhangi bir JS çalışma zamanı dışa aktarımı içermez.

## Kullanım örneği

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stil sınıfı açıklamaları

- `.Load`: Varsayılan `24x24px` halka biçimli yükleme göstergesi
- `.Load.Sm`: Kompakt `16x16px` satır içi veya düğme boyutunda gösterge
- `.Load.Big`: `36x36px` dikkat çekici yükleme göstergesi
- `.LoadBox`: Ortalanmış yer tutucu kapsayıcı (varsayılan minimum yükseklik `120px`), genellikle asenkron içerik yüklenmeden önce yer tutucu olarak kullanılır
