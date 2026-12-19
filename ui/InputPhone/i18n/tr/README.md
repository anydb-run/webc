# Ülke veya bölge koduna göre aranabilen telefon numarası giriş alanı

[SelectSearch](https://webc.site/zh/ui/SelectSearch) bileşenini kullanarak arama koduna, mevcut dildeki bölge adına, İngilizce adına veya iki haneli ülke/bölge koduna göre filtreleme yapın. Yukarı/aşağı ok tuşlarıyla seçim yapın, Enter ile onaylayın, Esc ile iptal edin. Ayrıca telefon numarası alanına artı işaretiyle başlayan tam numarayı yapıştırabilirsiniz.

```js
const phone = InputPhone(form)
phone.init('Telefon numarası')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefon numarası', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` fonksiyonunun üçüncü parametresi bölgeyi ve arama kodunu belirtir. Başlangıç değeri olarak yerel numara veya + ile başlayan tam numara girilebilir; tam numara en uzun arama koduna göre ayrıştırılır.
- `init(label, hint?)` fonksiyonu, telefon numarası etiketini ve ipucunu mevcut konumda günceller. Arayüz dili değiştirildiğinde bölge adı, tarayıcının `Intl.DisplayNames` özelliğiyle güncellenir.
- `input`, yerel numara giriş alanıdır. Arama kodu değiştirildiğinde bu giriş alanının `input` olayı da tetiklenir.
- `number()`, artı işareti ve arama kodu içeren numara dizesi döndürür; boşluklar, parantezler ve tireler kaldırılır, baştaki sıfırlar korunur. Arama kodu geçersizse, yerel numara boşsa, rakam dışı karakter içeriyorsa veya toplam 15 haneyi aşıyorsa boş dize döndürülür. Farklı bölgelerin numara kuralları iş tarafınca doğrulanır.
- `selection()`, ülke/bölge kodu ve arama kodundan oluşan bir seçenek tanımlayıcısı döndürür; örneğin `CA+1`. Yeniden bağlama sırasında bu değer geri aktarıldığında, ortak arama koduna sahip bölgeler ayırt edilebilir.
- `preference()`, seçilen bölge tanımlayıcısını döndürür; otomatik tahmin durumunda boş dize döndürür. Yeniden bağlama sırasında bu değer geri aktarıldığında, otomatik eşleştirme davranışı korunabilir.
- `unmount()`, açılır menüyü kapatır, depolama bağlamasını kaldırır, düğümü, dinleyicileri ve dil aboneliklerini siler.

## Varsayılan arama kodu ve yerel bellek

Başlangıç numarası ve bölgesi belirtilmemişse, öncelikle aynı ada sahip kayıt okunur. Kayıt yoksa, [$i18n](https://webc.site/zh/ui/$i18n) aracılığıyla mevcut dilin `LANG` değeri kullanılır ve [country](https://webc.site/zh/ui/country) aracılığıyla yaygın kullanılan bölge tahmin edilir. Örneğin `zh` için +86, `zh-TW` için +886, `ja` için +81 seçilir. Bölge SMS listesinde yer almıyorsa +86 kullanılır. Yalnızca düzenlenmemiş boş giriş alanları, dil değişikliğiyle birlikte varsayılan arama kodunu takip eder.

Varsayılan olarak yerel depolama okunmaz veya yazılmaz. `setName('checkout')` çağrıldıktan sonra giriş alanının `name` değeri `checkout` olur ve [storeBind](https://webc.site/zh/ui/storeBind) aracılığıyla en son girilen bölge, arama kodu ve yerel numara `webc:phone:checkout` kaydında saklanır. Aynı ada sahip örnekler, aynı sayfa ve aynı kaynak alanındaki sekmeler arasında senkronize edilir. Alıcı ve kişiler gibi bağımsız alanlar için farklı adlar kullanılmalıdır.

Numara temizlendiğinde arama kodu korunur. `setName('')` çağrıldığında senkronizasyon durdurulur, mevcut değer ve mevcut kayıtlar korunur. Numara tarayıcıda açık metin olarak saklanır; ortak kullanılan cihazlarda bu özelliğin etkinleştirilmesinde dikkatli olunmalıdır.

## Arama kodu kaynakları

Arama kodları [Alibaba Cloud uluslararası telefon kodları](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) temel alınarak derlenmiş ve [SMS hedef listesi](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) ile [Hollanda Karayipleri arama kodu +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) eklenmiştir. Liste yerel olarak saklanır; gerçek gönderim kapsamı, SMS hizmetinin etkinleştirilme durumuna bağlıdır.
