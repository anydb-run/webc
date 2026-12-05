# Sekme geçiş bileşeni (isteğe bağlı paneller ve yerel kalıcılık desteği)

Çapraz platformlu sekme çubuğu bileşeni; yalnızca navigasyon sekmeleriyle geçiş yapmayı ve içerikli panellere sahip sekme görünümünü destekler.

## Kullanım örneği

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametreler ve dönüş değerleri

- `dom`: Ana düğümü bağlar
- `item_li`: Etiket yapılandırma dizisi `[[val, label, renderPanel?], ...]`; burada `label` bir dize veya işlev olabilir.
- `active_val`：Varsayılan olarak seçili olan öğenin değeri
- onChange(val): Seçilen öğe değiştiğinde çağrılan geri arama işlevi
- `store_key`: İsteğe bağlı `localStorage` kalıcı anahtar adı
- `[setVal, unmount]` döndürür: aktif geçiş fonksiyonu ve temizleme fonksiyonu
