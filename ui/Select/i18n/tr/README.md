# Sıvı cam açılır liste seçici

Özel olarak tasarlanmış, yarı saydam buzlu cam efektine sahip yüzen bir açılır liste seçme bileşeni; seçenek metinlerinin çalışma zamanında dinamik olarak güncellenmesini, klavye yön tuşlarıyla geçiş yapmayı ve dış tıklamalarla kapatmayı destekler.

## Kullanım örneği

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametreler ve dönüş değerleri

- `dom`: Bağlanacak ana düğüm
- `opt_li`: Seçenek listesi; dize dizisi veya `[value, label]` biçiminde iki boyutlu dizi destekler
- `val`: Varsayılan seçili değer
- `onChange(val)`: Seçim değiştiğinde çağrılan geri çağırma işlevi
- `{ setVal, getVal, setOpts, unmount }` döndürür: değer ayarlama, değer alma, seçenekleri dinamik olarak yenileme ve bileşeni kaldırıp temizleme işlevleri
