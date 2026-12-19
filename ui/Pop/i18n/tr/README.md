# Hafif cam benzeri kayan baloncuk uyarı bileşeni

İpucu balonu, tetikleyici öğenin üstünde, altında, solunda veya sağında konumlandırılabilir. Fareyle üzerine gelindiğinde veya klavye ile odaklanıldığında görüntülenir; fare ile dışarı tıklandığında gizlenir. Balonun görünür kalması veya içerikle etkileşime girilmesi gerektiğinde `setOpen(true)` çağrılır, kullanım bittiğinde sabitlemeyi kaldırmak için `setOpen(false)` çağrılır.

## Entegrasyonun temel noktaları

Tetikleyici alanı ve ipucu balonu içeriğini oluşturan iki render fonksiyonu gereklidir. Her ikisi de temizleme fonksiyonu döndürebilir. Manuel kontrolde `setOpen(true, cls)` ile açılır ve durum stili eklenir, `setOpen(false)` ile kapatılır, `unmount()` ile iki alan serbest bırakılır.

## Kullanım örneği

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametreler ve dönüş değerleri

- `dom`: Yerleştirilecek ana düğüm
- `triggerRender(trig)`: Tetikleme alanının içeriğini yerleştirir ve temizleme işlevi döndürebilir
- `popRender(tip)`: Baloncuk içeriğini yerleştirir ve temizleme işlevi döndürebilir
- `pos`: Açılma yönü; `'top'`, `'bottom'`, `'left'`, `'right'` değerlerini destekler, varsayılan `'top'`'tur. `'start'` veya `'end'` kullanıldığında balon, sayfanın yazım yönüne göre otomatik olarak taraf değiştirir.
- `cls`: Kök düğüme eklenecek ek sınıf adı
- `[setOpen, unmount]` döndürür: `setOpen(open, extra_cls)`, kontrolcü açma/kapama ve ek durum sınıfları (ör. `'Done'`) için kullanılır; `unmount()` ise kaldırma ve temizleme için kullanılır
