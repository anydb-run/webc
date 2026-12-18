# Sekme değiştirme bileşeni (kesintisiz içbükey köşeler ve kalıcılık desteği)

Çapraz platformlu sekme çubuğu bileşeni; yalnızca navigasyon geçişini, özel sekme oluşturmayı ve içerikli panellerle pürüzsüz girintili köşeli sekme görünümünü destekler.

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
- `[setVal, setLabels, unmount]` döndürür: aktif geçiş işlevi, konuma göre sekme metnini güncelleyen `setLabels([label, ...])` işlevi ve temizleme işlevi.
