# Küresel komut paneli arama bileşeni

Yuvarlak buzlu cam arama düğmesi, açılır filtre paneliyle birlikte; `/` ve `Cmd+K` kısayollarını, klavyeyle yukarı/aşağı seçim yapmayı ve mobil cihazlarda yazılım klavyesine uyumlu adaptif yerleşimi destekler.

## Kullanım örneği

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Tek tıkla kopyala bileşeni', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametreler ve dışa aktarma

- Varsayılan dışa aktarma `Search(dom, listGet, pop_dom, onPick)`: Arama düğmesini ve küresel kısayolları bağlar, `unmount()` döndürür.
- İsimli dışa aktarma `searchOpen(pop_dom, listGet, onPick, onClose)`: Arama panelini doğrudan açar ve kapatma fonksiyonunu döndürür.
- `listGet`: Dizi veya `[name, brief, href?]` listesi döndüren senkron/asenkron fonksiyonları destekler.
