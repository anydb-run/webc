# Hafif sanal katmanlı kaydırma çubuğu kapsayıcısı

Orijinal kaydırma çubuklarını gizleyip hem yatay hem de dikey eksende sürüklenebilir kaydırma halkaları çizer.

## Kullanım Örneği

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametreler ve Dönüş Değerleri

- `dom`：Dış sabit yükseklikli veya sabit genişlikli ana düğüm
- `axis`：Kaydırma yönü, `'v'` (dikey) veya `'h'` (yatay)
- `cls`：Ek stil sınıf adı
- `inner, sync, unmount` döndürür: içerik kapsayıcısı, boyutları yeniden hesaplama işlevi ve imha işlevi
