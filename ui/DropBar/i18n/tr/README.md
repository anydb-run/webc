# Uyarlanabilir simge düğme çubuğu

`webc add DropBar` komutunu çalıştırın. Düğme çubuğu, sırayla bir satır dairesel simge gösterir. Alan yetersiz olduğunda, son konumda bir üçgen düğme görüntülenir; tıkladığınızda [DropGrid](https://webc.site/zh/ui/DropGrid) açılır. Konteyner genişlediğinde daha fazla düğme tekrar satıra döner.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Daha fazla giriş yöntemi', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` bir konteyner, `[geri çağırma, simge sınıf adı]` listesi ve isteğe bağlı bir düğme çubuğu stil sınıfı alır. `.Google > .Ico` gibi simge stilleri hem satır içi hem de panelde aynı anda uygulanır.
- `init(title, label_li, aria_li?)` açılır düğmenin ekran okuyucu adını, panel metnini ve isteğe bağlı olarak satır içi düğmelerin ekran okuyucu metnini ayarlar. Üçüncü parametre atlandığında panel metni tekrar kullanılır.
- `unmount()` boyut izlemeyi keser, açılır katmanı kapatır ve düğmeyi kaldırır.
