# Minimalist yerel Web DOM ilkel kütüphanesi

Üçüncü taraf bağımlılığı olmayan, tarayıcı yerel DOM işlemleri, olay bağlama ve idempotent temizleme araç seti; elle yazılan şablon kodların yerini alır ve headsiz DOM testleriyle uyumludur.

## Erişim noktaları

Düğüm oluşturulduktan sonra, her olayın bağlantısını kesme işlevini `$on` ile kaydedin. Bunları `$un(un_li, onDone)` ile tek bir kaldırma işlevinde birleştirin; çalıştırıldığında ters sırada serbest bırakılır ve ardından `onDone` çağrılır. Yerel görünümün değiştirilmesi gerektiğinde, `$unClear(un_li)` yalnızca mevcut listeyi temizler ve sonrasında toplama işlemine devam edilebilir.

## Kullanım örnekleri

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Onayla')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Dışa aktarılan arayüzler

- Düğüm oluşturma: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (`type="button"` otomatik olarak ayarlanır), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Düğüm okuma/yazma: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Ağaç işlemleri: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Olaylar ve temizleme: `$on(el, evt, fn, opt)` (`tap -> click` eşlemesini ve pasif kaydırma dinlemeyi destekler), `$hub(target, evt, fn)` (`WeakMap + Set` tabanlı, hedefe göre olayları paylaşan tek bir yerel dinleyici kullanır ve sıfırlandığında otomatik olarak bağını koparır), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` tekrar kullanılabilir bir kaldırma işlevi döndürür. İlk kaldırma işleminde önce temizleme işlevleri ters sırada yürütülür, ardından kök düğüm kaldırılır.
- `$trimChildren(el, count)` ilk `count` alt öğeyi korur, fazladan kuyruk öğelerini kaldırır. Liste güncellendikten sonra mevcut düğümler yeniden kullanılabilir.
- `$onEsc(el, close, enabled?)` Esc tuşu serbest bırakıldığında olay kabarcıklanmasını engeller ve `close()` işlevini çağırır; giriş yöntemiyle karakter birleştirme sırasında göz ardı edilir. Bir denetim işlevi aktarıldığında yalnızca `enabled()` doğruysa işlem yapılır, diğer durumlarda dış katman tepkimeye devam eder. Bağlantısını kesme işlevi döndürülür.
- `dom/resize.js` dosyasından `resizeBind` varsayılan olarak içe aktarılır. `resizeBind(resize, ...el_li)` aynı `ResizeObserver` örneğiyle birden fazla düğümü izler ve izlemeyi kesme işlevi döndürür.
- `dom/resize.js` dosyasından `watchLayout` isimli bir import edilir. `watchLayout(onChange, ...el_li)`, eleman boyut değişikliklerini ve `document.fonts` yükleme tamamlanma olayını eşzamanlı olarak dinler; idempotent bir temizlik fonksiyonu döndürür.
- `dom/detach.js` içinden `onDetach` ve `onLeave` adlandırılmış içe aktarım olarak alınır. `onDetach(el, onRemove)`, paylaşılan tembel yüklemeli `MutationObserver` üzerinden, bağlanmış bir düğüm belgeden ayrıldığında bir kez geri çağırma tetikler; `onLeave(el, onRemove)`, düğüm kaldırma ile BFCache olmayan sayfa `pagehide` olayını birleştirerek yalnızca bir kez tetiklenmesini garanti eder.

## Kaydırma, bekleme ve katmanlı kapatma

- `dom/point.js` modülünden `pointOn` varsayılan dışa aktarmasını içe aktarın. `pointOn(document, fn)`, tüm sayfadaki imleç hareketine abone olur. `document` yerine bir öge geçirilirse yalnızca o öge ve alt düğümlerindeki hareketler alınır. Tüm sayfa aynı giriş kaynağını paylaşır. Ham imleç güncellemeleri destekleniyorsa yalnızca bir kez dinleme yapılır; diğer ortamlarda paylaşılan katman fare ve dokunma girdilerini birleştirerek dönüştürür. Geri çağrı aynı koordinatları, imleç numarasını, türü ve hedef ögeyi okur. Çağrının döndürdüğü fonksiyon aboneliği iptal eder; son abone ayrıldığında dinleme kaldırılır.
- `$lang(el)` kendi veya en yakın ata öğesinin dil etiketini okur. Bildirim yoksa veya etiket boşsa `undefined` döndürür, tokenleştiriciye aktarmak için uygundur.
- `$pointX(rect, event, width = 1)` ve `$pointY(rect, event, height = 1)` ölçülmüş dikdörtgeni doğrudan kullanır, yatay veya dikey koordinatı ayrı ayrı döndürür, düzeni yeniden okumaz.
- `$point(el, event, width = 1, height = 1)` imleç konumunu öğe içindeki `[x, y]` koordinatlarına dönüştürür. Varsayılan olarak göreceli konum döndürülür; orijinal resmin genişlik ve yüksekliği aktarıldığında resim koordinatları elde edilir. Sürükleme sırasında sürekli hesaplama yapılabilmesi için ondalık kesirler ve sınırların dışındaki değerler korunur.
- `$motionReduce()` sistemin "hareketli efektleri azalt" tercihine ilişkin bir medya sorgusu nesnesi döndürür. Mevcut ayarı almak için `.matches` okunur, değişikliklere tepki vermek için `change` olayı dinlenir. Ortamda `matchMedia` özelliği yoksa `undefined` döndürülür.
- `$reveal(view, item, block = 'nearest')` yalnızca belirtilen dikey kapsayıcıyı kaydırarak mevcut seçeneğin görünür alana girmesini sağlar. `'center'` aktarıldığında seçenek ortalanır. Menü, arama sonuçları ve açılır listeler için uygundur.
- `$busy(el, active)` `aria-busy` özniteliğini ayarlar veya kaldırır. `$loadBox(host, target?)` ana makine içinde [Load](https://webc.site/zh/ui/Load) bekleme animasyonunu ekler ve bir yer tutucu düğüm döndürür. Varsayılan olarak yer tutucu düğüm meşgul olarak işaretlenir; `target` aktarıldığında bu kapsayıcı işaretlenir. Yükleme tamamlandığında yer tutucu düğüm kaldırılır ve dış kapsayıcının durumu `$busy(target, false)` ile temizlenir.
- `$loadWait(task, signal)` açılır pencere modülünü beklerken yüzen bir `Load` animasyonu gösterir ve görevin orijinal sonucunu döndürür. Kullanmadan önce `../Load/_.js` dosyasını içe aktarın. Görev bittiğinde veya iptal sinyali alındığında animasyon kaldırılır. Dinamik içe aktarma yine de tamamlanır; bağlamadan önce `signal.aborted` durumu kontrol edilmelidir.
- `dom/layer.js` dosyasından `layerBind` varsayılan olarak içe aktarılır. Katman açıldığında `layerBind(mask, close)` çağrılır; kapatıldığında veya kaldırıldığında döndürülen temizleme işlevi yürütülür. [Box](https://webc.site/zh/ui/Box) ve [Side](https://webc.site/zh/ui/Side) aynı kapatma sırasını paylaşır; Esc tuşu her seferinde yalnızca en son açılan katmanı işler. `close` işlevi atlanırsa bu katman kilitlenir ve alt katmanın yanlışlıkla kapatılması engellenir.
