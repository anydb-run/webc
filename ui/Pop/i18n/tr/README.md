# Hafif cam benzeri kayan baloncuk uyarı bileşeni

Tetikleme öğesinin etrafına yukarı, aşağı, sola ve sağa yönlendirilmiş kayan baloncuk uyarıları yerleştirir; üzerine gelindiğinde, odaklandığında veya kontrolcü bir şekilde etkinleştirildiğinde akıcı bir biçimde görünür hale gelir.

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
- `pos`: Açılır yön; `'top'`, `'bottom'`, `'left'`, `'right'` değerlerini destekler, varsayılan `'top'`
- `cls`: Kök düğüme eklenecek ek sınıf adı
- `[setOpen, unmount]` döndürür: `setOpen(open, extra_cls)`, kontrolcü açma/kapama ve ek durum sınıfları (ör. `'Done'`) için kullanılır; `unmount()` ise kaldırma ve temizleme için kullanılır
