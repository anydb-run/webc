# Otomatik düzenlenen simge menüsü

`webc add DropGrid` komutunu çalıştırın. Dairesel üçgen düğme simge panelini açar; araç çubukları ve giriş açılır pencereleri için uygundur. Panel, kapsayıcı genişliğine, görünüm alanındaki boşluğa ve en uzun etikete göre satır-sütun sayısını belirler; son satır ortalanır. Yükseklik yetersizse kaydırma çubuğu gösterilir.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Daha fazla işlem', ['Kopyala', 'Paylaş'])
```

- `DropGrid(dom, item_li, cls?)`, simgeleri `dom` öğesinin genişliğine göre düzenler. `cls`, tetikleyici düğmenin stilidir ve varsayılan olarak `BtnC` değerini alır.
- Her öğe `[geri çağırma, simge sınıfı]` biçimindedir; simgeler `.CopyIcon > .Ico` üzerinden ayarlanır. `init(title, label_li)`, düğmenin ekran okuyucu adını ve seçenek metinlerini senkronize olarak günceller; zaten açılmış panel yeniden ölçülür.
- Yön tuşlarıyla satırlar arasında veya sağa-sola geçiş yapın, Enter ile eylemi gerçekleştirin, Esc ile paneli kapatıp odağı düğmeye geri verin. Bileşen, [DropMenu](https://webc.site/zh/ui/DropMenu) bileşeninin konumlandırma ve kapatma mantığını yeniden kullanır. Kaldırmadan önce `unmount()` çağrılmalıdır.
- Düğmelerin bir kısmını dışarıda doğrudan görüntülemeniz gerekirse [DropBar](https://webc.site/zh/ui/DropBar) bileşenini kullanın.
