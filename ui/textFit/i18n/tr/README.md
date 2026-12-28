# Metin yazı boyutu otomatik uyarlaması

Ekran dışı tuval ölçümü ve dinamik programlama ile satır kırma kullanarak, sıfır DOM yeniden akışı önkoşuluyla en dengeli ve kapsayıcı genişliğine en uygun yazı boyutunu otomatik olarak hesaplar.

## Entegrasyon noktaları

Varsayılan dışa aktarım `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. `[sync, stop]` döndürür. `prop` aktarıldığında belirtilen CSS değişkenine yazar (örneğin `'--hero-size'`), atlandığında doğrudan `fontSize` değerine yazar.

Bileşen, bağlandığında bir kez derhal hesaplanır ve `dom/resize.js` içindeki `watchLayout`'u yeniden kullanarak `ResizeObserver`, `document.fonts.ready` ve `loadingdone` olaylarını eşzamanlı olarak izler; metin veya dil değiştiğinde `sync()` çağrılarak yenilenir. İçerik boş veya konteyner genişliği `0` ise güncelleme atlanır. `stop()` çağrıldığında dinleyiciler kesilir ve yazılmış satır içi stiller veya değişkenler temizlenir.

Saf algoritma girişi `ui/textFit/fit.js` DOM'a bağımlı değildir; ayrı olarak içe aktarılabilir ve test veya derleme aşamasında yeniden kullanılabilir.

## Kullanım örneği

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Metin değiştikten sonra elle tetikle
sync()
// Kaldırma sırasında temizle
stop()
```

## Parametreler ve dönüş değeri

- `el`: Yazı boyutu uyarlanacak metin öğesi
- `min_size = 16`: Minimum yazı boyutu (px)
- `max_size = 26`: Maksimum yazı boyutu (px)
- `prop = ''`: Hedef CSS değişken adı, boşsa `el.style.fontSize` değerine yazılır
- `max_lines = 4`: İzin verilen maksimum satır sayısı
- Dönüş `[sync, stop]`: Elle yeniden hesaplama işlevi ve idempotent temizleme işlevi
