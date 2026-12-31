# Asenkron Modül Bağlama ve Yeniden Yükleme Yükleyicisi

Yüklendiğinde anında [Load](../Load/) gösterilir, başarısız olduğunda yeniden yükleme düğmesi gösterilir. Söküldükten sonra geç gelen sonuçlar göz ardı edilir.

## Entegrasyonun temel noktaları

Zorunlu parametreler host ve `loader(signal)`'dir. Yükleyici bir modül döndürür; modülün varsayılan fonksiyonu host'u alır ve sökme fonksiyonu döndürebilir. Yükleme başarılı olduğunda veya yeniden yükleme düğmesi gösterildiğinde isteğe bağlı `onReady()` çalıştırılır. `errTextGet()` yeniden yükleme metnini sağlar. Sökme fonksiyonu çağrıldıktan sonra geç gelen modüller artık bağlanmaz.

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

## Modülleri ve verileri aynı anda yükleme

`lazyView(host, load, render, failed?, onReady?, target?)` özel bir kapsayıcıda bekleme durumunu gösterir. Her denemede yeni bir `AbortSignal` `load` fonksiyonuna iletilir. Başarıda `render(result)` çağrılır; bu, bir temizlik fonksiyonu döndürebilir. Özel bir yeniden yükleme düğmesi gerekiyorsa `failed(button, host)` aktarılır. `target`, meşgul durumunu işaretleyen düğümü belirler.

[Box](../Box/) bileşeninin render geri çağrısında `lazyDialog(card, load, render, failed?)` çağrıldığında, açılır pencere anında odaklanır ve `aria-busy` olarak işaretlenir. Döndürülen temizlik fonksiyonunu açılır pencereye devrederek, kapatma sırasında isteği iptal edebilirsiniz.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Mevcut içeriğe istek üzerine bağlama

`lazyCached(host, un_li, [load, peek], render)` [preload](../preload/) ile birlikte kullanılır. Önbellek mevcut olduğunda eş zamanlı olarak çizilir; ilk yüklemede geçici bir düğümde ilerleme gösterilir. Yükleme başarısız olduktan sonra yeniden denemeye tıklanması, yükleme işlevini tekrar çağırır. Alt görünümlerin temizlik işlevlerini aynı `un_li`'ye ekleyin; sayfadan ayrılırken birlikte serbest bırakılırlar. Önbelleğin eş zamanlı okunması gerekmiyorsa doğrudan `lazySlot(host, un_li, load, render)` kullanılabilir.

## Paralel yükleme

`lazyGroup(host, un_li, load_li, render)` her bir yükleme fonksiyonunu eşzamanlı olarak çağırır ve tek bir yükleme bildirimi paylaşır. Tüm sonuçlar hazır olduğunda `render` sonuç dizisini orijinal sırayla alır. Yükleme fonksiyonlarının tümü senkron olarak döndüğünde doğrudan render işlemi yapılır. Bir öğe başarısız olursa tüm grup yeniden denenebilir; [loadCached](../preload/) ile birlikte kullanıldığında başarılı sonuçlar yeniden kullanılabilir. Kaldırıldıktan sonra geç gelen sonuçlar dikkate alınmaz.

`lazyCached` ve `lazySlot` fonksiyonlarının son isteğe bağlı parametresi olan `progress` varsayılan olarak `true` değerindedir. Ana işlemleri etkilemeyen ek içerikler için yükleme bildirimini atlamak üzere `false` geçilebilir; hata durumunda yine de yeniden yükleme düğmesi gösterilir.
