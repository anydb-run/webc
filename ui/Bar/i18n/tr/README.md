# Gecikmeli görünen üst yükleme ilerleme çubuğu (tekil örnek idempotentliği ve eşzamanlı sayımı destekler)

Görüntüleme alanının üst kısmında gecikmeli olarak görünen bir yükleme ilerleme çubuğu gösterir. Varsayılan olarak 200 ms gecikme ile hızlı isteklerden kaynaklanan parlamayı önler; birden fazla eşzamanlı çağrı otomatik olarak tek bir ilerleme çubuğunda birleştirilir.

## Entegrasyon noktaları

Bir asenkron görevi doğrudan `barRun(fn)`'e verebilirsiniz; görev tamamlandığında veya hata fırlatıldığında zamanlayıcı durur. Manuel entegrasyonda, her `barStart()` çağrısında kendi `done` referansınızı kaydetmelisiniz. Örneğin `() => barStart()` ifadesini [yönlendirici](https://webc.site/zh/ui/router)'nin `setOnStart` özelliğine verirseniz, yönlendirici bu gezinti tamamlandığında onu çağırır.

## Kullanım örnekleri

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametreler ve dışa aktarımlar

- `barStart(delay_ms = 200, host = null)`: Bir yükleme sayımını başlatır ve idempotent `done()` bitiş fonksiyonunu döndürür; `done()` fonksiyonunun tekrar çağrılması güvenlidir
- `barRun(fn, delay_ms = 200, host = null)`: Asenkron görevi sarmalar, ilerleme çubuğunu otomatik olarak başlatıp durdurur ve görevin sonucunu döndürür
- `barDone(host)`: Belirtilen ana makine üzerindeki ilerleme çubuğunu zorla tamamlar ve temizler
- `delay_ms`: Gecikme süresi (milisaniye); `0` hemen gösterileceği anlamına gelir
- `host`: Bağlanacak kapsayıcı düğüm; varsayılan `document.body`
- Varsayılan dışa aktarım `barStart` ile aynıdır
