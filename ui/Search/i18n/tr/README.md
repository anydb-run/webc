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

// Yöntem 2: $i18n ile birlikte en son listeyi aktif olarak gönderin (panel açıkken anında geçerli olur)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametreler ve dışa aktarma

- Varsayılan olarak `Search(dom, source, pop_dom, onPick)` dışa aktarılır: Arama düğmesini ve küresel kısayolları bağlar, `[setList, unmount]` döndürür
- İsimli olarak `searchOpen(pop_dom, source, onPick, onClose)` dışa aktarılır: Arama panelini doğrudan açar ve kapatma işlevini döndürür
- `source`: `[name, brief, href?]` liste dizisini veya `(lang) => list | Promise<list>` dinamik yükleme işlevini destekler
