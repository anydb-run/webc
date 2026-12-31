# Sekme değiştirme bileşeni (kesintisiz içbükey köşeler ve kalıcılık desteği)

Çapraz platformlu sekme çubuğu bileşeni; yalnızca navigasyon geçişini, özel sekme oluşturmayı ve içerikli panellerle pürüzsüz girintili köşeli sekme görünümünü destekler.

Yalnızca kısa alt çizgi etiket çubuğuna ihtiyaç duyulduğunda [TabLine](https://webc.site/zh/ui/TabLine) kullanın. Her ikisi de seçili durumu ve klavye işlemlerini paylaşır. Sol ve sağ ok tuşlarıyla döngüsel geçiş, `Home` ve `End` ile başa/sona.

## Entegrasyon noktaları

Her öğe için en azından bir değer ve etiket sağlanmalıdır. Özel içerik gerektiğinde `renderPanel(panel)` ve `labelRender(button)` iletilebilir. `setVal(value)` değer değiştiğinde varsayılan olarak `onChange(value)`'i tetikler; yalnızca arayüzü senkronize etmek için `setVal(value, false)` kullanın. Kaldırma sırasında `unmount()` çağırın.

## Kullanım örneği

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametreler ve dönüş değerleri

- `dom`: Ana düğümü bağlar
- `item_li`: Sekme yapılandırma dizisi `[[val, label, renderPanel?, labelRender?], ...]`, `label` sabit bir dizedir; `labelRender(btn)` butonun içine özel içerik eklemek için kullanılır.
- `active_val`：Varsayılan olarak seçili olan öğenin değeri
- onChange(val): Seçilen öğe değiştiğinde çağrılan geri arama işlevi
- `store_key`: İsteğe bağlı `localStorage` kalıcı anahtar adı
- Altıncı parametre `lazy` varsayılan olarak `false` değerindedir. `true` iletildiğinde her panel yalnızca ilk kez seçildiğinde `renderPanel` yürütülür; panelden ayrılarak geri dönüldüğünde girilen içerik korunur. Asenkron yükleme gerektiğinde panel geri çağrması doğrudan [lazyMount](../lazyMount/) temizleme fonksiyonunu döndürebilir.
- `[setVal, setLabels, unmount]` döndürür: aktif geçiş işlevi, konuma göre sekme metnini güncelleyen `setLabels([label, ...])` işlevi ve temizleme işlevi.
