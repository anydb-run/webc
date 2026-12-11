# Sekme değiştirme bileşeni (kesintisiz içbükey köşeler ve kalıcılık desteği)

Platformlar arası sekme çubuğu bileşeni; salt gezinme geçişini, işlevsel dinamik sekmeleri ve içerik panelli kesintisiz içbükey köşeli sekme görünümünü destekler.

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
- `item_li`: Etiket yapılandırma dizisi `[[val, label, renderPanel?], ...]`; burada `label` bir dize veya işlev olabilir.
- `active_val`：Varsayılan olarak seçili olan öğenin değeri
- onChange(val): Seçilen öğe değiştiğinde çağrılan geri arama işlevi
- `store_key`: İsteğe bağlı `localStorage` kalıcı anahtar adı
- Döndürür `[setVal, setLabels, unmount]`: aktif geçiş fonksiyonu, etiket metnini yerinde güncelleme fonksiyonu ve temizleme fonksiyonu
