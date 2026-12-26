# Sıvı cam açılır liste seçici

Özel olarak tasarlanmış, yarı saydam buzlu cam efektine sahip yüzen bir açılır liste seçme bileşeni; seçenek metinlerinin çalışma zamanında dinamik olarak güncellenmesini, klavye yön tuşlarıyla geçiş yapmayı ve dış tıklamalarla kapatmayı destekler.

## Erişim noktaları

Her bir öğe `[value, label, meta?]` formatında ifade edilir. Kullanıcı bir seçim yaptığında `onChange(value)` tetiklenir. Program, `setVal(value)` çağrısıyla varsayılan olarak sessizce güncelleme yapar; senkronize bildirim gerektiğinde `setVal(value, true)` parametresi iletilir. `init(opt_li, val?)` seçenekleri ve seçili değeri senkronize olarak günceller; değer belirtilmediyse hâlâ geçerli olan seçim korunur, aksi halde ilk öğe seçilir. Bırakma sırasında `unmount()` çağrılır.

## Kullanım örneği

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametreler ve dönüş değerleri

- `dom`: Bağlanacak ana düğüm
- `opt_li`: Seçenek demetleri listesi `[[value, label, meta?], ...]`; `meta`, sağda silik gösterilen yardımcı metindir (ör. yazı sayısı) ve eşit genişlikli rakamlar kullanır
- `val`: Varsayılan seçili değer
- Seçenek düğümleri, klonlandıktan sonra DOM'a göre yeniden hidrasyonu kolaylaştırmak için `data-val` (değer), `.OptTxt` (metin) ve isteğe bağlı `.OptMeta` (yardımcı metin) içerir
- `onChange(val)`: Seçim değiştiğinde çağrılan geri çağırma işlevi
- `Select(dom, onChange?)` `{ init, setVal, getVal, unmount }` nesnesini döndürür. `getVal()` mevcut değeri okur; `init` `onChange` olayını tetiklemez.
