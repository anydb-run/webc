# Tek tıkla simge kopyalama düğmesi bileşeni (balon ipucu ve otomatik sıfırlama ile)

Üzerine gelindiğinde「Kopyala」gösterilir. Panoya yazıldıktan sonra「Kopyalandı」gösterilir; tarayıcı yazmayı reddederse「Kopyalama başarısız」gösterilir. İpucu iki saniye sonra otomatik olarak sıfırlanır.

## Entegrasyon noktaları

Metni alan fonksiyonu `Copy(dom, textGet)` fonksiyonuna aktarın. Örneğin, bir giriş kutusunun içeriğini kopyalamak için `Copy(dom, () => input.value)` kullanın; değer yalnızca tıklanma anında okunur. Metin değiştiğinde yeniden bağlama gerekmez. Sayfadan ayrılırken döndürülen temizlik fonksiyonunu çağırın.

## Kullanım örneği

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametre açıklaması

- `dom`：Bağlanacak hedef düğüm
- `textGet()`：Her tıklamada kopyalanacak metni okuyan ve mutlaka bir dize döndüren fonksiyon
- Dönüş değeri: `unmount()` temizleme fonksiyonu; olayları, zamanlayıcıyı ve dil aboneliğini yok eder
