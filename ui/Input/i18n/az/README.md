# Üzən etiketli maye şüşə giriş sahəsi

Sırf CSS əsasında hazırlanmış üzən etiketli giriş sahəsi. Giriş edilmədikdə etiket ortada yerləşərək yer tutucu göstəriş rolunu oynayır; fokuslandıqda və ya məzmun olduqda isə hamar şəkildə kiçilərək yuxarıya, üst etiket mövqeyinə qalxır. Bundan əlavə, dil dəyişdirilərkən giriş məzmununu və fokus vəziyyətini itirmədən etiketlə göstərişləri yerində yeniləyən yüngül bağlama funksiyası da təqdim olunur.

## İstifadə nümunəsi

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

Statik HTML səhifəsində də sırf CSS üslublarından istifadə etmək üçün aşağıdakı strukturu birbaşa yazmaq mümkündür:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## İnterfeys və parametrlər

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` elementinə `<label class="Input">` bağlayır və `[ipt, set, unmount]` qaytarır
- `ipt`: Nativ `<input>` elementi; `.value` dəyərini birbaşa oxumaq və ya yazmaq, habelə `.disabled = true` təyin etmək mümkündür
- `set(label, hint?)`: Üzən etiketin mətnini yerində yeniləyir; `hint` ötürüldükdə fokus zamanı göstərilən ikinci dərəcəli göstəriş də yenilənir (ötürülmədikdə və ya boş qiymət verildikdə CSS vəziyyət dəyişikliyini tetikləmək üçün avtomatik olaraq `' '` saxlanılır)
- `unmount()`: Elementi söküb təmizləyir

## Üslub sinifləri və vəziyyətlərin izahı

- `.Input`: Standart olaraq `52px` hündürlüyündə maye şüşə üzən etiketli giriş sahəsi; RTL məntiqinə uyğun yerləşdirməni və fokus zamanı görünən işıq halqasını dəstəkləyir
- `.Input.Sm`: Kompakt `42px` hündürlüyündə və `10px` radiuslu küncəkli versiya; alətlər paneli və birləşdirilmiş forma sətirləri üçün uyğundur
- `.Input.Mono`: Giriş məzmunu `--font-mono` monospaçlı şriftinə keçirilir, etiket isə adi sans-serif şriftində qalır
- `.Input.Err`: Səhv yoxlama vəziyyəti; çərçivə, fokus halqası, imleç və üzən etiket bütövlüklə xəbərdarlıq qırmızısına keçir
- `input:disabled`: Avtomatik olaraq deaktiv vəziyyətin yarımsaydab küləng fonunu və deaktiv imleci təqdim edir
