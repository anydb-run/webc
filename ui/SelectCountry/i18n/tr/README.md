# Aranabilir ülke veya bölge seçim kutusu

Listeyi genişleterek doğrudan seçim yapabilir veya mevcut dilin adını, İngilizce adını, iki haneli bölge kodunu ya da telefon alan kodunu girerek filtreleyebilirsiniz. Yön tuşları ve Enter ile onaylayın, Esc ile iptal edin. Giriş kutusu yerelleştirilmiş adı gösterir; geri çağırma istikrarlı iki haneli bölge kodunu döndürür.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` varsayılan olarak mevcut arayüz diline göre başlangıç bölgesini tahmin eder. Dil değiştirildiğinde seçenekler ve girilmekte olan arama metni korunur.
- `input` yerel bir giriş kutusudur. `getVal()` onaylanmış bölge kodunu döndürür. `isEditing()` arama yapıldığını belirtir.
- `setVal(code, notify = false)` seçimi günceller; varsayılan olarak geri çağırmayı tetiklemez. `unmount()` düğümü, dinleyicileri ve dil aboneliklerini temizler.
- Seçici, [SelectSearch](https://webc.site/zh/ui/SelectSearch) bileşeninin klavye etkileşimlerini ve sanal kaydırma çubuğunu yeniden kullanır. [InputPhone](https://webc.site/zh/ui/InputPhone) ile [country](https://webc.site/zh/ui/country) verilerini paylaşır. Her bölge yalnızca bir kez gösterilir; aynı alan kodunu paylaşan farklı bölgeler ayrı ayrı seçilebilir.
