# Tek tıkla simge kopyalama düğmesi bileşeni (balon ipucu ve otomatik sıfırlama ile)

Simge kopyalama için kompakt bir kontrol; üzerine gelindiğinde veya tıklandığında kayan bir balon ipucuyla durumu gösterir ve iki saniye sonra otomatik olarak sıfırlanır.

## Kullanım örneği

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametre açıklaması

- `dom`：Bağlanacak hedef düğüm
- `textGet`: Kopyalanacak dize veya metni okuyan fonksiyon `() => string`
- Dönüş değeri: `unmount()` temizleme fonksiyonu; olayları, zamanlayıcıyı ve dil aboneliğini yok eder
