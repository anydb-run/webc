# Asenkron Modül Bağlama ve Yeniden Yükleme Yükleyicisi

Saf JS ile asenkron sandbox yükleme aracı; yükleme sırasında otomatik olarak saf CSS ile oluşturulmuş [Load](../Load/) yükleme animasyonunu gösterir, dinamik `import()` işlemlerindeki yarış durumlarını iptal eder, hataları yakalar, tıklanabilir yeniden deneme düğmesini oluşturur ve kaldırma sırasında alt modüllerin yaşam döngüsünü otomatik olarak temizler.

## Kullanım örneği

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Yükleme başarısız, yeniden denemek için tıklayın'
)
```

## Parametreler ve Dönüş Değeri

- `host`: Bağlama kapsayıcı düğümü
- `loader`: Promise döndüren modül yükleme fonksiyonu `() => import(...)`; varsayılan olarak `(dom) => unmount` dışa aktarmalıdır
- `onReady`: İsteğe bağlı tamamlama geri çağrısı (başarılı bağlama veya yeniden deneme düğmesi render edilmesinden sonra tetiklenir)
- `errTextGet`: İsteğe bağlı hata metni okuma fonksiyonu `() => string`
- `unmount()` temizlik fonksiyonunu döndürür; tamamlanmamış yüklemeleri iptal eder ve bağlanmış alt görünümleri kaldırır
