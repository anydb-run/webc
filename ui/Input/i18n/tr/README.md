# Kayan etiketli likit cam giriş alanı

Saf CSS ile uygulanan kayan etiketli giriş alanıdır. Giriş yapılmadığında etiket ortalanarak yer tutucu ipucu olarak görünür; odaklandığında veya içerik bulunduğunda ise pürüzsüzce küçülerek yukarıya, üst etiket konumuna taşınır. Ayrıca dil değiştirildiğinde giriş içeriği ve odaklanma durumu kaybolmadan etiket ile ipuçlarının mevcut konumda güncellenmesini sağlayan hafif bir bağlama fonksiyonu da sunar.

## Kullanım örneği

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Statik HTML sayfalarında da saf CSS stillerini yeniden kullanmak için aşağıdaki yapı doğrudan yazılabilir:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Arayüz ve parametreler

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` elemanına `<label class="Input">` bağlar ve `[ipt, set, unmount]` döndürür
- `ipt`: Orijinal `<input>` elemanıdır; `.value` doğrudan okunabilir veya yazılabilir, ayrıca `.disabled = true` ayarlanabilir
- `set(label, hint?)`: Kayan etiket metnini mevcut konumda günceller; `hint` aktarıldığında odaklanma alt ipucunu da eş zamanlı günceller (aktarılmadığında veya boş değer olduğunda, CSS durum geçişini tetiklemek için otomatik olarak `' '` değeri korunur)
- `unmount()`: Elemanı kaldırır ve temizlik yapar

## Stil sınıfları ve durum açıklamaları

- `.Input`: Varsayılan olarak `52px` yüksekliğinde likit cam kayan etiketli giriş alanıdır; RTL mantıklı konumlandırma ve odaklanma parlaması desteği sunar
- `.Input.Sm`: `42px` yüksekliğinde ve `10px` köşe yuvarlatmalı kompakt versiyondur; araç çubukları ve form satır grupları için uygundur
- `.Input.Mono`: Giriş içeriğini `--font-mono` sabit genişlikli yazı tipine geçirir; etiket ise normal sans-serif yazı tipini korur
- `.Input.Err`: Hata doğrulama durumudur; kenarlık, odaklanma parlaması, imleç ve kayan etiket uyarı kırmızısına döner
- `input:disabled`: Devre dışı durumda yarı saydam gri arka plan ve devre dışı imleç otomatik olarak görüntülenir
