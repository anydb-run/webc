# Küresel komut paneli arama bileşeni

Yuvarlak buzlu cam arama düğmesi, açılır filtre paneliyle birlikte çalışır; `/` ve `Cmd+K` kısayollarını destekler, dil değiştirildiğinde arama veri kaynağını sayfayı yenilemeden otomatik olarak günceller, klavyeyle yukarı/aşağı seçim yapmayı ve mobil cihazlarda yazılım klavyesine uyumlu düzeni destekler.

## Entegrasyon Ana Noktaları

Panel açıldığında doğrudan girebilirsiniz. Bileşen, arama listesi modülünü ve veriyi eşzamanlı yükler; beklerken `Load` gösterilir, başarısızlık durumunda yeniden denenebilir. Sonuç seçildiğinde `onPick(item)` tam kaydı alır, navigasyonu uygulama belirler. Paneli yalnızca bir kez açmak istendiğinde `searchOpen` çağırın; döndürdüğü kapatma fonksiyonunu saklayın.

## Kullanım örneği

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Veri bileşen sözlüğünden geliyorsa, başlatma işlemini doğrudan sözlük geri çağrısı içinde yapabilirsiniz. Dil değiştiğinde `init`'i yeniden çağırın; açık panel sonuçları yeni listeyle yenilerken arama terimini korur.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Sayfayı kapatırken önce `un_i18n()` çağırarak dış abonelikleri kaldırın, ardından `unmount()` çağırarak paneli kapatın ve kısayol tuşlarını serbest bırakın.

## Parametreler ve dışa aktarma

- `Search(dom, pop_dom, onPick?)` çağırarak arama butonunu ve kısayol tuşunu bağlayın; fonksiyon `[init, unmount]` döndürür. Yükleme fonksiyonunu ayarlamak veya değiştirmek için `init(sourceGet)` kullanın.
- Adlandırılmış dışa aktarım `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: arama panelini doğrudan açar ve kapatma fonksiyonu döndürür
- `sourceGet(lang, signal)` dil kodunu ve isteğe bağlı iptal sinyalini alır; kayıt dizisi veya bu diziye çözünen bir Promise döndürür. Her kayıt `[name, brief, href?]` biçimindedir; sırasıyla ad, kısa açıklama ve isteğe bağlı bağlantıdır. Sonuç yoksa `[]` döndürülür. Dil değiştirilmesinde, veri kaynağının değiştirilmesinde veya panelin kapatılmasında eski sinyal iptal edilir; geç gelen sonuçlar yeni listeyi geçersiz kılmaz.
- `onPick(item)` seçilen tam kaydı alır; dönüş değeri gerektirmez. Bileşen çağırdıktan sonra paneli derhal kapatır.
