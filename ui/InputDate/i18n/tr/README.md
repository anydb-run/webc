# Tarih, ay ve yılı manuel olarak girebilir veya takvimden seçebilirsiniz

İhtiyaca göre hassasiyeti seçin. Gidiş tarihi için `InputDate`, fatura ayı için `InputMonth` ve mezuniyet yılı için `InputYear` kullanın. Ay ve yıl, uydurma gün veya ayları tamamlamaz.

```js
const departure = InputDate(form)
departure.init('Gidiş tarihi')
```

## Giriş ve seçim

- `20280229`, `2028/2/29` veya `2028-2-29` girin; Enter tuşuna bastıktan veya giriş alanından çıktıktan sonra hepsi `2028-02-29` olarak görüntülenir. Geçersiz tarihler orijinal metin olarak korunur ve uyarı gösterilir; Esc tuşuna basarak son geçerli değeri geri yükleyin.
- Sağdaki takvime tıklayın veya giriş alanında ↓ tuşuna basarak takvimi açın. Üst kısımdaki yıl veya aya tıklayarak doğrudan seçim yapabilir, sağ/sol düğmelerle sayfaları değiştirebilirsiniz. Her hafta Pazartesi başlar.
- Tarih hücrelerinde yön tuşlarıyla hareket edin, Page Up ve Page Down ile sayfaları değiştirin, Enter veya boşluk tuşuyla seçim yapın. Esc tuşuna basarak takvimi kapatın; gezinme sırasında seçili değer değişmez.
- Alttaki seçeneklerle alanı temizleyebilir veya cihazın yerel tarihine göre bugünü, bu ayı ya da bu yılı seçebilirsiniz.

## Hassasiyet ve dönüş değerleri

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Fatura ayı')
bill.setVal('2026-06')
graduation.init('Mezuniyet yılı')
graduation.setVal('2024')
```

- Aynı modül varsayılan olarak `InputDate`'i, adlandırılmış olarak `InputMonth` ve `InputYear`'ı dışa aktarır. Her üç giriş noktası da bir bağlama konteyneri ve isteğe bağlı `onChange(value)` fonksiyonunu kabul eder.
- Değerler sırasıyla `YYYY-MM-DD`, `YYYY-MM` ve `YYYY` formatındadır; yıl aralığı 0001 ile 9999 arasındadır. Alan temizlendiğinde değer `''` olur. Bildirim yalnızca kullanıcı tarafından gönderilen geçerli değer değiştiğinde yapılır.
- `init(label)` kayan etiketi günceller. Dil değiştirildiğinde bu fonksiyon tekrar çağrılabilir; giriş, seçim ve gezinme konumu korunur.
- `setVal(text, notify = false)` değeri yazar ve biçimini düzeltir. Başarılı olursa `true`, geçersizse `false` döndürür ve mevcut değeri korur. `true` geçirildiğinde değer değiştiğinde bildirim gönderilir.
- `getVal()` son gönderilen geçerli değeri döndürür. `input` orijinal giriş alanıdır ve `name`, `required`, `disabled` özelliklerinin ayarlanmasını destekler. Gönderilmemiş orijinal metni okumak için `input.value` kullanın.
- `unmount()` takvimi kapatır, ilgili düğümleri ve dinleyicileri kaldırır.
