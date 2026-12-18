# Sıvı cam açılır liste seçici

Özel olarak tasarlanmış, yarı saydam buzlu cam efektine sahip yüzen bir açılır liste seçme bileşeni; seçenek metinlerinin çalışma zamanında dinamik olarak güncellenmesini, klavye yön tuşlarıyla geçiş yapmayı ve dış tıklamalarla kapatmayı destekler.

## Kullanım örneği

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametreler ve dönüş değerleri

- `dom`: Bağlanacak ana düğüm
- `opt_li`: Seçenek demetleri listesi `[[value, label, meta?], ...]`; `meta`, sağda silik gösterilen yardımcı metindir (ör. yazı sayısı) ve eşit genişlikli rakamlar kullanır
- `val`: Varsayılan seçili değer
- Seçenek düğümleri, klonlandıktan sonra DOM'a göre yeniden hidrasyonu kolaylaştırmak için `data-val` (değer), `.OptTxt` (metin) ve isteğe bağlı `.OptMeta` (yardımcı metin) içerir
- `onChange(val)`: Seçim değiştiğinde çağrılan geri çağırma işlevi
- `{ setVal, getVal, setOpts, unmount }` döndürür: değer ayarlama, değer alma, seçenekleri dinamik olarak yenileme ve bileşeni kaldırıp temizleme işlevleri
