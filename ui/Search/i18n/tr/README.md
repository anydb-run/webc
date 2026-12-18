# Küresel komut paneli arama bileşeni

Yuvarlak buzlu cam arama düğmesi, açılır filtre paneliyle birlikte çalışır; `/` ve `Cmd+K` kısayollarını destekler, dil değiştirildiğinde arama veri kaynağını sayfayı yenilemeden otomatik olarak günceller, klavyeyle yukarı/aşağı seçim yapmayı ve mobil cihazlarda yazılım klavyesine uyumlu düzeni destekler.

## Kullanım örneği

```js
// Yöntem 1: (lang) => liste yükleyiciyi aktarın, dil değiştirildiğinde verileri sayfayı yenilemeden otomatik olarak günceller
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Yöntem 2: $i18n ile en son yüklenme fonksiyonunu aktif olarak gönderin (panel açıkken anında etkili olur)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametreler ve dışa aktarma

- Varsayılan dışa aktarım `Search(dom, source, pop_dom, onPick)`: Arama düğmesini ve global kısayol tuşlarını bağlar, `[setList, unmount]` döndürür; `setList(nextSource)` da aynı şekilde yüklenme fonksiyonu kabul eder
- Adlandırılmış dışa aktarım `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: Arama panelini doğrudan açar ve kapatma fonksiyonunu döndürür
- `source(lang)`: `[name, brief, href?]` listesini veya bir Promise döndüren yüklenme fonksiyonu; dil değiştirildiğinde otomatik olarak yeniden çağrılır
