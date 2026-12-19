# Açık renkli kod gösterim konteyneri ve tek tıkla kopyalama

Açık renkli, hafif gradyanlı cam dokulu kod blokları ve tek satırlık komut kutuları; dahili `Copy` simgeli kopyalama düğmesi.

## Entegrasyon Ana Noktaları

Yalnızca bir metin bloğu gösterirken `Code(dom, text)` kullanın. Dil belirtimi ve satır içi modlar isteğe bağlıdır. Komut değiştiğinde doğrudan `setText(next)` çağırın; kopyala düğmesi güncellenmiş içeriği okur. Kod bloğu kaldırıldığında `unmount()` çağırarak kopyalama etkileşimini de temizleyin.

## Kullanım örnekleri

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametreler ve dönüş değerleri

- `dom`: Ebeveyn düğümün bağlanacağı yer
- `text`：başlangıç kod dizesi, ardından `setText(text)` ile yerinde güncellenir
- `lang`: İsteğe bağlı dil belirteci
- `inline`: Tek satırlık kompakt komut modunun etkinleştirilip etkinleştirilmeyeceği; varsayılan `false`
- `[setText, unmount]` olarak döner: İçeriği güncelleme fonksiyonu ve ayrıştırma/temizleme fonksiyonu
- Mevcut bir kod düğümü olduğunda, kapsayıcıya kopyala düğmesi eklemek için `codeCopy(root, code)` adlandırılmış dışa aktarmasını kullanın. Dönen temizleme işlevini çağırmak, düğmeyi kaldırırken orijinal kodu korur.
