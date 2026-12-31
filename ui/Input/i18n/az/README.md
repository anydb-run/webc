# Üzən etiketli maye şüşə giriş sahəsi

Sırf CSS əsasında hazırlanmış üzən etiketli giriş sahəsi. Giriş edilmədikdə etiket ortada yerləşərək yer tutucu göstəriş rolunu oynayır; fokuslandıqda və ya məzmun olduqda isə hamar şəkildə kiçilərək yuxarıya, üst etiket mövqeyinə qalxır. Bundan əlavə, dil dəyişdirilərkən giriş məzmununu və fokus vəziyyətini itirmədən etiketlə göstərişləri yerində yeniləyən yüngül bağlama funksiyası da təqdim olunur.

## Birləşdirmənin əsas nöqtələri

Montaj üçün yalnız konteyner tələb olunur. Varsayılan olaraq boş mətn qutusu yaradılır. `init(label, hint?)` üzən etiketi və fokus ipucunu bir dəfəyə təyin edir; giriş dəyəri, məcburiyyət və deaktiv vəziyyəti birbaşa nativ giriş qutusu vasitəsilə idarə olunur. Formanı silməzdən əvvəl `unmount()` funksiyasını çağırın.

Şifrə üçün [InputPassword](https://webc.site/zh/ui/InputPassword), təsdiq kodu üçün isə [InputCode](https://webc.site/zh/ui/InputCode) istifadə edilə bilər. Həm şifrə qutusu, həm də mövcud hesabla əlaqələndirilmiş təsdiq kodu qutusu `[input, init, unmount]` qaytarır.

## İstifadə nümunəsi

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Statik HTML səhifəsində də sırf CSS üslublarından istifadə etmək üçün aşağıdakı strukturu birbaşa yazmaq mümkündür:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## İnterfeys və parametrlər

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` elementinə `<label class="Input">` montaj edir və `[ipt, init, unmount]` qaytarır.
- `ipt`: Nativ `<input>` elementi; `.value` dəyərini birbaşa oxumaq və ya yazmaq, habelə `.disabled = true` təyin etmək mümkündür
- `init(label, hint?)` mətni mövcud yerdə yeniləyir, giriş məzmununu və fokus vəziyyətini qoruyur. İpucu buraxıldıqda köhnə ipucu silinir, lakin CSS vəziyyət keçidləri üçün lazım olan boşluq saxlanılır.
- `unmount()`: Elementi söküb təmizləyir

## Üslub sinifləri və vəziyyətlərin izahı

- `.Input`: Standart olaraq `52px` hündürlüyündə maye şüşə üzən etiketli giriş sahəsi; RTL məntiqinə uyğun yerləşdirməni və fokus zamanı görünən işıq halqasını dəstəkləyir
- `.Input.Sm`: Kompakt `42px` hündürlüyündə və `10px` radiuslu küncəkli versiya; alətlər paneli və birləşdirilmiş forma sətirləri üçün uyğundur
- `.Input.Mono`: Giriş məzmunu `--font-mono` monospaçlı şriftinə keçirilir, etiket isə adi sans-serif şriftində qalır
- `.Input.Err`: Səhv yoxlama vəziyyəti; çərçivə, fokus halqası, imleç və üzən etiket bütövlüklə xəbərdarlıq qırmızısına keçir
- `input:disabled`: Avtomatik olaraq deaktiv vəziyyətin yarımsaydab küləng fonunu və deaktiv imleci təqdim edir

## Birləşdirilmiş giriş qutuları

- `.InputStack` forma elementlərini şaquli şəkildə düzür və xəta mesajlarının müvafiq giriş qutusunun dərhal altında görünməsini təmin edir. Aralıqlıq `--input-gap` vasitəsilə dəyişdirilə bilər.
- `.InputRow` giriş qutusunun ölkə kodu seçicisi, təsdiq kodu düyməsi və digər elementlərlə yanaşı görünməsini təmin edir; giriş qutusu qalan eni tutur.
- `Input/action.js` faylından `inputAction` varsayılan olaraq idxal edilir və [Btn](https://webc.site/zh/ui/Btn) ilə birlikdə istifadə olunur. `inputAction(dom, icon, value?, type?, cls?)` `{ input, init, row, button, unmount }` qaytarır. Düymə üçün ikon sinfi ötürün, sonra düyməyə əlçatanlıq adı və klikləmə davranışı təyin edin. Şifrəni göstərmə/gizlətmə düyməsi və tarix seçicisi də eyni strukturdan istifadə edir.
- Birləşdirilmiş sətirə `.InputGroup` əlavə edildikdə xəta mesajı bütün sətrin altında göstərilir. Ölkə kodu, təsdiq kodu düyməsi və şifrəni göstərmə/gizlətmə düyməsi əvvəlki yerlərində qalır.

## Xəta mesajları

Giriş zamanı köhnə mesaj gizlədilir. Doldurulmuş məzmun fokus itiriləndə format baxımından yoxlanılır; boş məcburi sahələr isə göndərilmə zamanı və ya `reportValidity()` çağırıldıqda xəbərdarlıq göstərir. Bir neçə sahə eyni anda səhv olduqda fokus ilk səhvli sahəyə qaytarılır. Mesaj `aria-errormessage` vasitəsilə giriş qutusuna bağlanır və mövcud `aria-describedby` saxlanılır.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'İstifadəçi adına @ işarəsi daxil etmək olmaz' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('İstifadəçi adı')
inputRequired(name)
```

- `inputRequired(input)` sahəni məcburi edir. Adi mətn qutusunda xüsusi format təyin edilmədikdə, yalnız boşluqlardan ibarət məzmun da bloklanır. Şifrə qutusunda istifadəçinin daxil etdiyi boşluqlar saxlanılır.
- `inputValidity(input, message, show?)` nativ yoxlamanı dərhal yeniləyir və hazırda göstərilən mesajı qaytarır. Giriş zamanı mesajın gecikdirilməsi üçün `false` ötürün; səhv fayl seçimi kimi dərhal xəbərdarlıq tələb olunan hallarda isə `true` ötürün. Dil dəyişdiriləndə göstərilən vəziyyətin qorunması üçün üçüncü parametri buraxın. Boş simvollar sırası xüsusi xətanı silir, lakin nativ məcburiyyət və format yoxlamaları işləməyə davam edir.
- `Input` mesajları avtomatik olaraq bağlayır. Montajdan sonra müstəqil nativ elementlər üçün `const unbind = inputFeedback(input)` çağırıla bilər; məsələn, avatar faylı seçicisi üçün. Silməzdən əvvəl `unbind()` funksiyasını çağırın.
- Bir neçə sahənin birgə nəticəsini ifadə edən forma səviyyəli xəta elementi `errorBox('EditError')` vasitəsilə yaradıla bilər. Forma uğursuz olduqda bu elementə mətn yazılır, yeni giriş və ya təkrar cəhd zamanı isə mətn silinir. Şəbəkə xətası və saxlama uğursuzluğu sahələrin nativ etibarlılıq vəziyyətini dəyişmir.
