# Hafif, yerel açılır liste seçici

Şeffaf, yerel bir `select` öğesinin üzerine nötr cam görünümlü bir etiket bindirilerek oluşturulan hafif açılır liste denetimi; hem masaüstünde hem de mobilde yerel açılır menü deneyimi sunar.

## Kullanım örneği

```js
const [setVal, getVal, unmount] = Select(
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
- `[setVal, getVal, unmount]` döndürür: Değer ayarlama, değer alma ve kaldırma/temizleme işlevleri
