# Çok kaynak komut geçiş paneli

`Tab`, `Select`, `Code` ve `store`'ı birleştiren bileşik komut gösterim paneli; sekme başlıklarına açılır menü seçenekleri yerleştirmeyi, komut çıktılarının gerçek zamanlı senkronizasyonunu ve yerel tercihlerin kalıcı olarak saklanmasını destekler.

## Kullanım örneği

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Çevrimiçi',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Yerel',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametreler ve dönüş değerleri

- `dom`: Eklenecek ana düğüm
- `tab_li`: Sekme tupl listesi `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, burada `opt_li` `[[value, label, meta?], ...]` biçiminde bir tupl listesidir
- `active_val`: Varsayılan etkin sekme anahtar değeri
- `store_key`: İsteğe bağlı sekme seçimi kalıcılığı anahtar adı
- `[setLabels, refresh, unmount]` döndürür: Sekme başlıklarını dinamik olarak güncelleyen, komut içeriğini zorla yenileyen ve sökülme temizleme fonksiyonu
