# Ok işareti tek seçimli açılır menü

`webc add DropChoice` komutunu çalıştırın. Sabit bir başlığın yanında bir modu değiştirmek için uygundur. Mevcut öğe mavi metin ve sol taraftaki SVG oku ile gösterilir; menü yeniden açıldığında odak mevcut öğeye gelir.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobil ile giriş', ['Şifre ile giriş', 'SMS ile giriş'], 0)
```

- `DropChoice(dom, pick_li, cls?)` seçenekleri sırayla alır; tetik düğmesinin varsayılan stili `BtnIco`'dur.
- `init(title, label_li, index?)` ekran okuyucu adını, seçenek metinlerini ve sıfırdan başlayan seçili öğe indisini ayarlar. İlk açılışta varsayılan olarak ilk öğe seçilir. Dil değiştirildiğinde indisi belirtilmezse seçim korunur.
- Seçim yapıldıktan sonra menü kapanır ve ilgili geri çağırma fonksiyonu çalıştırılır. Yukarı/aşağı ok tuşları odağı hareket ettirir, Esc ise iptal eder. `unmount()` düğmeyi, paneli ve dinleyicileri kaldırır.
- Tek seferlik işlemler için [DropMenu](https://webc.site/zh/ui/DropMenu), simge ızgarası için [DropGrid](https://webc.site/zh/ui/DropGrid) kullanın.
