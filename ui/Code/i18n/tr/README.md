# Açık renkli kod gösterim konteyneri ve tek tıkla kopyalama

Açık renkli, hafif gradyanlı cam dokulu kod blokları ve tek satırlık komut kutuları; dahili `Copy` simgeli kopyalama düğmesi.

## Kullanım örnekleri

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametreler ve dönüş değerleri

- `dom`: Ebeveyn düğümün bağlanacağı yer
- `textGet`: Kod dizgisi veya `() => string` şeklinde bir dize döndüren değer alma fonksiyonu
- `lang`: İsteğe bağlı dil belirteci
- `inline`: Tek satırlık kompakt komut modunun etkinleştirilip etkinleştirilmeyeceği; varsayılan `false`
- `[setText, unmount]` olarak döner: İçeriği güncelleme fonksiyonu ve ayrıştırma/temizleme fonksiyonu
