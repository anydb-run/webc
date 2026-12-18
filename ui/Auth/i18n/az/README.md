# Giriş, qeydiyyat və çoxlu hesab arasında keçid

`webc add Auth` əmrini işə salın; daxili ayarlar səhifəsi də tələb olunursa, `webc add UserConf` əmrini də işə salın. Əvvəlcə hesab idarəetmə interfeysini bağlayın, sonra hansı giriş üsullarının açıq olacağını seçin. E-poçt, telefon parolu, SMS və üçüncü tərəf autentifikasiyası müstəqil şəkildə aktivləşdirilə bilər.

Hesabların vəziyyətini müstəqil şəkildə abunə olmaq olar. Formu və hesab siyahısını yalnız giriş pəncərəsi açıldıqda və ya inteqrasiya olunmuş görünüş yerləşdirildikdə yükləyin; gözləmə müddətində `Load` göstərilir. Pəncərə bağlandıqdan sonra gecikmiş modullar yerləşdirilmir.

## Hesab idarəetməsini ilkinləşdirmə

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` funksiyasının ilk beş parametri tətbiq tərəfindən təmin olunan funksiyalardır. Nümunədə `initSettings` [UserConf](https://webc.site/zh/ui/UserConf) modulunun `init` funksiyasıdır. Altıncı parametr ayarlar səhifəsinin yerləşdirilməsi funksiyasıdır; göstərilmədikdə ayarlar girişi gizlədilir. Yeddinci parametr istifadəçi müqaviləsinin Markdown ünvanıdır. Yalnız müqavilə tələb olunursa, altıncı parametr kimi `undefined` ötürün.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Hesab ayarları

Hazırkı hesabın və digər giriş edilmiş hesabların əməliyyat menyularında «Ayarlar» göstərilə bilər. Tıklanıldıqda seçilən hesabın məlumatları eyni pəncərədə açılır və hazırkı giriş statusu qorunur. Sol yuxarı küncdə siyahıya qayıtmaq, aşağıdakı bağla düyməsində isə pəncərəni bitirmək mümkündür. Çıxış edilmiş hesabların ayarlar girişi yoxdur.

`settings(dom, uid, refresh, onBack)` istifadəçi ID-sinə əsasən ayarları yerləşdirir və silinmə funksiyasını qaytarır. Fərdi ayarlar səhifəsi `onBack()` funksiyasını çağıraraq hesab siyahısına qayıda bilər. Məlumatlar uğurla saxlandıqdan sonra hesab siyahısını yeniləmək üçün `refresh()` funksiyası çağırılır. [UserConf](https://webc.site/zh/ui/UserConf) modulundan istifadə edərək avatar, istifadəçi adı, bir neçə e-poçt, bir neçə telefon nömrəsi, parol və fərdi sahələri ardıcıllıqla əlavə etmək olar. Nümunədə `123456` doğrulama kodu, ilkin parol isə `demo` istifadə olunur. Dəyişikliklər yalnız hazırkı səhifədə saxlanılır.

## Giriş uğurlu olduqda nə qaytarılır?

E-poçt parolu, telefon parolu, SMS doğrulama kodu və üçüncü tərəf girişi uğurla tamamlandıqda `[uid, name]` qaytarılır. Qeydiyyatdan keçib giriş etmək və ya hesablar arasında keçid etmək də bu iki dəyəri qaytarır. `uid` server tərəfindən təyin olunan müsbət tam saylı istifadəçi ID-si, `name` isə ləqəb stringidir. İnterfeysdə ləqəb göstərilir, hesab əməliyyatlarında isə həmişə `uid` istifadə olunur.

- `loginEmail(email, password)` uğurlu olduqda `[1, 'Mira']` qaytarır.
- `loginPhone(phone, password)` və `loginSms(phone, code)` eyni hesaba giriş etdikdə hər ikisi `[4, 'Noah']` qaytarır.
- `authorize(type_id, uid)` WeChat vasitəsilə autentifikasiya uğurlu olduqda, məsələn, `[1042, '林夏']` qaytarır.

Yuxarıdakılar nümunə məlumatlardır. Bütün backend geri çağırışları nəticəni birbaşa qaytara və ya həmin nəticəyə parçalayan Promise qaytara bilər. Giriş uğurlu olduqda server artıq sessiya yaratmış olmalıdır; növbəti `accountLi()` sorğusu eyni `uid` və `name`-i oxuya bilməli, həmin sətr vəziyyəti isə `CURRENT` olmalıdır.

## Hesab siyahısı nə qaytarır?

`accountLi()` hesab sətrlərindən ibarət massiv qaytarır; hər sətrin formatı `[uid, name, state, method, account?, avatar?]` şəklindədir. Qeyd olmadıqda `[]` qaytarılır. Sorğu uğursuz olarsa, xəta atılır və interfeys yenidən cəhd imkanı təqdim edir.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` və `name` giriş nəticəsinə uyğundur. Hər istifadəçi üçün bir sətr mövcuddur. Eyni telefon nömrəsi parol girişindən SMS girişinə keçdikdə əvvəlki sətrdəki `method` yenilənir.
- `state` hesabın vəziyyətini göstərir. `CURRENT` (2) hazırkı hesabı, `SIGNIN` (1) digər giriş edilmiş hesabları, `EXITED` (0) isə çıxış edilmiş hesabı bildirir. Eyni vaxtda yalnız bir sətr hazırkı hesab ola bilər.
- `method` giriş üsulunun rəqəmsal kodudur. E-poçt `EMAIL` (1), telefon parolu `PHONE` (5), SMS isə `SMS` (4) deməkdir. Üçüncü tərəf girişləri üçün birbaşa `setProvider` daxilindəki platforma ID-si yazılır.
- `account` e-poçt və ya telefon nömrəsi stringidir; siyahıda göstərilmək və yenidən giriş zamanı avtomatik doldurulmaq üçün istifadə olunur. Telefon nömrələrində ölkə kodu və başındakı sıfır saxlanılır. Hesab adı ləqəblə eyni olduqda yalnız bir dəfə göstərilir.
- `avatar` seçməli [avatar](https://webc.site/zh/ui/Avatar) şəklinin ünvanıdır. Üçüncü tərəf hesabında avatar olduqda beşinci sütun boş stringlə doldurulur; avatar olmadıqda isə dördüncü sütunda sətr bitirilə bilər. Ünvan ötürülmədikdə və ya yüklənmə uğursuz olduqda avatar, ləqəbin ilk simvolu və ya yer tutan şəkil göstərilmir. Avatar sətrin sonunda yerləşir; çıxış edilmiş hesabların avatarı boz rəngdə göstərilir.

Məsələn, `[1042, 'Lin Xia', CURRENT, 15]` massivində `1042` istifadəçini, `15` isə Veyxatı işarə edir. Arx platsform yalnız platforma ID-sini qaytarır, siyahı və giriş düyməsi `setProvider`-ın platforma adını ortaq istifadə edir — Çin dilində «Veyxat», ingilis dilində «WeChat» göstərilir. İnterfeysdə istifadəçi ID-si və ya platforma ID-si göstərilmir.

## Keçid, çıxış və silmə

- `switchAccount(uid)` giriş edilmiş hesaba keçir və ya hazırkı hesaba daxil olur; uğurlu olduqda `[uid, name]` qaytarır.
- `signout(uid)` bir hesabdən çıxış edir; uğurlu olduqda `ACCEPTED` qaytarır, həmin sətri saxlayır və vəziyyəti `EXITED`-ə dəyişir.
- `signoutAll()` cihazdakı bütün hesablardan çıxış edir; uğurlu olduqda `ACCEPTED` qaytarır və bütün qeydləri saxlayır.
- `forget(uid)` serverdən cihaz siyahısındakı çıxış edilmiş hesabın nümayiş qeydini silir; uğurlu olduqda `ACCEPTED` qaytarır. İstifadəçi həmin hesaba yenidən daxil ola bilər.

`ACCEPTED` dəyəri `1`-dir. Yuxarıdakı əməliyyatlar rədd edildikdə `REJECTED` (0) qaytarılır, sorğu xətaları zamanı isə xəta atılır. Əməliyyat müddətində düymənin olduğu yerdə [Load](https://webc.site/zh/ui/Load) animasiyası göstərilir. Uğurlu olduqda siyahı yenidən sorğulanır, uğursuz olduqda isə yenidən cəhd etmək mümkündür.

Pəncərəni bağlamaq yalnız interfeysdəki gözləməni bitirir. Artıq göndərilmiş giriş, qeydiyyat, parol sıfırlama, keçid, çıxış və silmə əməliyyatları icra olunmağa davam edir. Sessiya dəyişiklikləri uğurla tamamlandıqda Auth hələ abunə olan hesab siyahılarını yeniləyir və digər tabları məlumatlandırır. Yalnız doğrulama kodu göndərən `send` geri çağırışı `AbortSignal` qəbul edir.

## Giriş üsullarını tələb üzrə aktivləşdirmə

Hər kanal bir dəfə konfiqurasiya edilir. Giriş təsdiqi uğursuz olarsa `REJECTED` (0) qaytarılır, hesab qeydiyyatdan keçməyibsə `NOT_REGISTERED` (-1) qaytarılır, sorğu xətaya düşərsə səhv atılır. Bütün sabitlər `./ui/Auth/_.js`-dən idxal edilir.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` e-poçt və parol ilə girişi aktivləşdirir.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` SMS və telefon parolu ilə girişi vahid şəkildə konfiqurasiya edir.
- Yalnız telefon parolundan istifadə üçün `setSms(undefined, loginPhone)` çağırmaq olar. Yalnız SMS-dən istifadə üçün `setSms(loginSms, undefined, sendSms)` çağırmaq olar. Giriş səhifəsində kanallar arasında keçid [TabLine](https://webc.site/zh/ui/TabLine) vasitəsilə edilir. Hər iki telefon giriş üsulu aktivləşdirildikdə, «Telefonla giriş» yazısının yanındakı [DropChoice](https://webc.site/zh/ui/DropChoice) vasitəsilə keçid edilir. Başlıq dəyişdirilmir, ox cari üsulu göstərir. Telefon nömrəsi saxlanılır, parol və təsdiq kodu silinir.
- Təkrar konfiqurasiya bütün kanalı əvəz edir. `offEmail()`, `offSms()` və ya `offProvider()` çağırmaqla müvafiq olaraq bütün geri çağırma qrupunun qeydiyyatı ləğv olunur.

## Telefon ölkə kodu

Telefon parolu ilə giriş, SMS ilə giriş, qeydiyyat və parolun sıfırlanması üçün eyni [InputPhone](https://webc.site/zh/ui/InputPhone) istifadə olunur. Ölkə kodu, bölgə adı və ya iki rəqəmli bölgə kodu daxil edərək filtrasiya etmək, eləcə də telefon nömrəsi sahəsinə tam nömrəni yapışdırmaq olar. Giriş üsulu və ya interfeys dili dəyişdirildikdə daxil edilmiş nömrə və ölkə kodu saxlanılır.

Auth `setName('auth')` çağıraraq son daxil edilmiş telefon nömrəsini, ölkə kodunu və bölgəni yerli localStorage-ın `webc:phone:auth` bölməsində saxlayır. Məlumatlar eyni mənşəli sekmələr arasında sinxronlaşdırılır, parol və təsdiq kodu saxlanılmır. Müəyyən hesaba yenidən giriş edildikdə həmin hesabın məlumatları üstünlüklə doldurulur. Qeyd mövcud deyilsə, default ölkə kodu cari interfeys dilinə əsasən müəyyənləşdirilir. Telefon nömrəsi silindikdə ölkə kodu saxlanılır. Eyni cihazdan istifadə edən digər şəxslər də saxlanmış nömrələri görə bilərlər.

Bütün telefon geri çağırma funksiyaları üstündə pluss işarəsi və ölkə kodu olan string qəbul edir. Məsələn, +86 seçilib `13800000000` daxil edildikdə, göndərmə zamanı `sendSms(SMS, '+8613800000000', signal)`, təsdiq zamanı isə `loginSms('+8613800000000', '123456')` çağırılır. Hesablar siyahısında da məlumatlar bu formatda doldurulur. Ölkə kodu dəyişdirildikdə təsdiq kodu silinir; əvvəlki nömrəyə qayıdıldıqda əvvəlki təkrar göndərmə geri sayımı davam etdirilə bilər.

## Qeydiyyat və parolun sıfırlanması

E-poçt və telefon üçün aşağıdakı geri çağırma formatından istifadə olunur. `account` cari kanalın e-poçt ünvanı və ya telefon nömrəsi, `code` isə başındakı sıfırları saxlayan təsdiq kodu stringidir. Təsdiq uğursuz olarsa `REJECTED` qaytarılır, sorğu xətaya düşərsə səhv atılır.

- `send(kind, account, signal)` uğurlu olduqda növbəti göndərməyə icazə verilənədək qalan saniyə sayını qaytarır. Nümunədə default olaraq `60` qaytarılır; real tətbiqdə serverdən qaytarılan saniyə sayı əsas götürülür. `kind` SMS ilə giriş üçün `SMS` (4), qeydiyyat üçün `SIGNUP` (2) və ya parolun sıfırlanması üçün `RESET` (3) ola bilər. [InputCode](https://webc.site/zh/ui/InputCode) istifadə məqsədinə, kanala və hesaba görə ayrıca vaxt sayır; göndərmə zamanı və geri sayım müddətində göndərmə düyməsi deaktiv edilir.
- `reset(account, newPassword, code)` uğurlu olduqda `ACCEPTED` qaytarır. Bu kanal üçün həm təsdiq kodunun göndərilməsi, həm də parol ilə giriş konfiqurasiya edilməlidir. Uğurdan sonra həmin kanalın parol ilə giriş səhifəsinə qayıdılır.
- `signup(account, name, password, code)` qeydiyyatdan keçir və giriş edir; uğurlu olduqda `[uid, name]` qaytarır. Bu kanal üçün təsdiq kodunun göndərilməsi də konfiqurasiya edilməlidir. Giriş zamanı `NOT_REGISTERED` qaytarıldıqda qeydiyyat prosesi başlayıla bilər. Yalnız qeydiyyat aktivləşdirildikdə `setEmail(loginEmail, send, undefined, signup)` çağırmaq olar.
- Qeydiyyat və ya parolun sıfırlanması üzərinə klik edildikdə giriş nöqtəsi həmin əməliyyat üçün mövcud kanallara əsasən müəyyənləşdirilir. Hər iki üsul dəstəklənirsə əvvəlcə telefon nömrəsi və ya e-poçt seçilir; yalnız bir üsul mövcuddursa məlumatlar birbaşa doldurulur; heç bir kanal mövcud deyilsə giriş düyməsi gizlədilir. Seçim səhifəsinə qayıdıldıqdan sonra e-poçt və telefon nömrəsi ayrı-ayrılıqda saxlanılır. Parol sahəsi üçün [InputPassword](https://webc.site/zh/ui/InputPassword) yenidən istifadə olunur.
- `agreementUrl` təmin edildikdə qeydiyyat düyməsinin altında «İstifadəçi müqaviləsi» göstərilir. Üzərinə klik edildikdə sənəd [BoxMd](https://webc.site/zh/ui/BoxMd) vasitəsilə açılır və ünvanındakı `$LANG` cari dillə əvəz olunur. Müqavilə bağlandıqda əvvəlki forma və təsdiq kodunun geri sayımı saxlanılır. Ünvan göstərilmədikdə bütün sətir gizlədilir.

## Üçüncü tərəf girişi

`setProvider(authorize, provider_li)` platformaları siyahıdakı ardıcıllıqla göstərir. İcazə geri çağırması `authorize(type_id, uid)` formatındadır.

- Platforma düyməsinə klik edildikdə `uid` `0` olur. Çıxış edilmiş hesaba yenidən icazə verildikdə eyni platformadakı bir neçə hesabı fərqləndirmək üçün həmin sətirdəki rəqəmsal istifadəçi ID-si ötürülür.
- İcazə uğurlu olduqda `[uid, name]` qaytarılır. Məsələn, «Lin Sya» adlı istifadəçi WeChat vasitəsilə giriş etdikdən sonra əsas sətrdə «Lin Sya», alt sətrdə isə «WeChat» göstərilir.
- İstifadəçi icazəni ləğv etdikdə birbaşa `return` edilir və ya `null` qaytarılır. Pəncərə əvvəlki səhifəni, daxil edilmiş məlumatları və əvvəlki göstərişləri saxlayır; istifadəçi yenidən cəhd edə bilər. Yalnız açıq şəkildə `NOT_REGISTERED` qaytarıldıqda konfiqurasiyaya uyğun olaraq qeydiyyat prosesi başlayılır.
- Platformanın növ ID-si serverdəki hesab qeydlərindəki `method` ilə eynidir; `1`-dən `5`-ədək olmayan, bir-biri ilə üst-üstə düşməyən müsbət tam ədədlərdən istifadə olunur.

```js
const offProvider = setProvider(authorize, [
  ['Şirkət hesabı', 'CompanyLogin', 21],
  ['Tərəfdaş', 'PartnerLogin', 22]
])
```

Hər sətir `[Göstərilən ad, CSS sinfi, Növ ID-si]` formatındadır. İkonalar SVG fon şəkli ilə istifadə olunur. Eyni sinf həm [DropBar](https://webc.site/zh/ui/DropBar) sətrindəki düyməyə, həm də [DropGrid](https://webc.site/zh/ui/DropGrid) açılan panelinə tətbiq edilir.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` doqquz platforma üçün nümunə siyahısını təqdim edir və uyğun üslubları ixrac edir. İşə görə seçmə, sıralama və tip ID-lərinin dəyişdirilməsi mümkündür. Tamamilə özüniz tənzimləmək üçün yalnız `setProvider`-ı import edib öz üslublarınızı təqdim etməyiniz kifayət edir.

## Sessiya və sinxronizasiya

- `onAuth(renderUser, showError?)` ilk abunəlikdə hesabı yoxlayır, daha sonra cari istifadəçi ID-sini və siyahını `renderUser(uid, rows)`-a ötürür. Cari hesab olmadıqda ID `0`-dur. Sorğunun uğursuz olması halında yalnız `showError(error)` çağırılır. Hər iki geri dönüş funksiyasından qaytarılacaq dəyər tələb olunmur.
- `setBroadcast('app:auth')` eyni mənbəli ləvahlarda sinxronizasiyayı aktivləşdirir. Kanal yalnız yeniləmə bildirişləri göndərir; hər səhifə hesabları müstəqil yoxlayır. Tətbiqin başqa yerində sessiya dəyişdirildikdən sonra `await authRefresh()` çağırılır. O, cari yeniləmənin tamamlanmasını gözləyir; siyahı `onAuth` vasitəsilə çatdırılır.
- `init`, `onAuth` və hər `setXxx` müstəqil təmizləmə funksiyası qaytarır. Səhifəni tərk edərkən abunəliyi ləğv etmək üçün `offWatch()` çağırılır. Tətbiqi dəyişərkən konfiqurasiyaları azad etmək üçün `offAccounts()`, `offEmail()` və s. çağırılır.
- Müstəqil giriş nümunəsi üçün adlanmış export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` istifadə edin. `methods(channel)` həmin kanalın geri dönüş funksiyaları massivini qaytarır, `providerLi()` `[təsdiqləmə funksiyası, platforma siyahısı]` qaytarır, `renderAvatar` hesabın avatarını çəkir, `phone_name` isə telefon nömrəsi qələməsinin adındır. Müstəqil nümunənin `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` qaytarılır; modulun defolt exportu `setEmail`, `setSms`, `setProvider` ilə tətbiq səviyyəli nümunəni ortaq istifadə edir.

## Modal və daxili qoşma

`authOpen(dom?)` [Box](https://webc.site/zh/ui/Box)-a bağlanmışdır, defolt olaraq səhifənin kök düyününə qoşulur. Giriş və ya keçid uğurlu olduqda `[uid, name]` qaytarılır; bağlanma, ləğv və ya hələ təşəbbüs edilmədiqdə `false` qaytarılır. Bağlandıqdan sonra fokus bərpa olunur. Səhifə yüklənmə zamanı modalı əl ilə bağlamaq üçün `const [result, close] = authDialog(dom)` çağırıla bilər; eyni nəticəni `await result` ilə əldə etmək olar.

Daxili qoşma üçün defolt export `Auth` istifadə edilir. `const unmount = Auth(dom, onDone)` çağırmaqla qoşulur; uğur zamanı isteğe bağlı geri dönüş funksiyası `onDone([uid, name])` icra olunur. Səhifəni tərk edərkən `unmount()` çağırılır.

## Sorğu giriş tələb etdikdə avtomatik modalın açılması

`webc add api` icra edib tətbiq giriş nöqtəsində [init(url)](https://webc.site/zh/ui/api) çalışdırın. Defolt konfiqurasiya `NeedSignin`-i [Auth.hix](https://webc.site/zh/ui/Auth.hix) vasitəsilə emal edir. Eyni vaxtda olan sorğular bir modalı ortaq istifadə edirlər; hər sorğu öz ilkin xətasını saxlayır. Girişdən sonra iş tərəfi yenidən cəhd edib-etməməyini özüniz qərar verir. Yalnız müstəqil giriş qutusundan istifadə edilərsə RPC konfiqurasiyası tələb olunmur.

Yaradılan giriş RPC-sini hesab API-sinə bağlayanda ilkin qaytarılma dəyərini qoruyun. Giriş API-si qonaq çağırışlarına icazə verməlidir.

```js
setEmail(loginRpc)
```

## Demo hesab və şifrə

Demo real xidmətlərə bağlanmır, həqiqi şifrə daxil etməyin. İlkin hesabları bərpa etmək üçün «Demo sıfırla» düyməsinə basın.

- Mira · `mira@example.com` · şifrə `demo` · cari hesab
- Kai · `kai@example.com` · şifrə `demo` · daxil olub, keçmək üçün klik
- Alex · `demo@example.com` · şifrə `demo` · çıxış edilib, yenidən daxil olmaq üçün klik
- E-poçt giriş səhifəsində `new@example.com` və istənilən demo şifrə daxil edin, göndərdikdən sonra «E-poçt vasitəsilə qeydiyyat» seçin; e-poçt artıq doldurulmuşdur, təxəllüs və şifrəni özünüz təyin edin. Telefondan giriş üçün +86 seçin və `13800000000` daxil edin, şifrə `demo`; SMS girişinə də keçmək mümkündür. Qeydiyyat, şifrənin sıfırlanması və SMS girişində demo təsdiq kodu `123456`-dur. Göndərmə zamanı yalnız Load animasiyası göstərilir; göndərmə zamanı və 60 saniyəlik yenidən göndərmə geri sayma dövründə göndərmə düyməsi söndürülür. Uğurlu göndərişdən sonra düymənin içində «Təsdiq kodu göndərildi» və qalan saniyələr göstərilir, giriş sahəsi doldurulmaya davam edə bilər.
- Üçüncü tərəf hesab girişləri Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab və Facebook təklif edir. Daha çox giriş üsulunu sınamaq üçün düşən oxun klik edin. WeChat demo istifadəçisi «Lin Xiya»dır. Dil dəyişmək yalnız platforma göruntü adlarını dəyişdirir. Bütün təsdiqləmələr yerli simulyasiyadır.

## Koçlavalı sinxronizasiya

Eyni brauzerdə iki demo səhifə açın, hər birində hesab siyahısını əlaqələndirin. Birinci səhifədə Kai-ya keçin; ikinci səhifədəki cari hesab avtomatik ən yuxarıya qalxacaq. Çıxış və ya hesabın silinməsini də sınayın. Doldurulmaqda olan giriş/qeydiyyat formaları daxil edilən məlumatı saxlayacaq.

Demoda eyni mənbəli yerli yaddaş backend simulyasiyası üçün istifadə olunur; hesab siyahısı yalnız rəqəm ID, giriş vəziyyəti və giriş üsulu ortaqdır. Telefon nömrələri ayrıca `webc:phone:auth-demo` altında saxlanılır; «Demo sıfırla» düyməsinə klikləməklə təmizlənir. Təxəllüs və şifrə yalnız cari səhifənin yaddaşında saxlanılır, digər səhifələr özüniz yaratdığınız hesabları «Demo istifadəçi» kimi göstərəcək. Rəsmi inteqrasiyada `setBroadcast` vasitəsilə yayım kanalını konfiqurasiya edin.

## Giriş və hesab idarəetməsi

- Cari hesab həmişə birinci sırada göstərilir. Hesab sətirini və ya sağa oxu klikləməklə həmin hesaba keçin. Çıxış edilmiş hesaba klikləməklə yenidən daxil olun.
- Desktop-də imlec ilə və ya klaviatura fokus ilə hesab sətiri üzərində olanda avatarın yerində əməliyyat düymələri göstərilir. Dəyməli cihazlarda əməliyyat düymələri həmişə görünür. Hesabın sağ tərəfindəki düşən üçbucağa klik edib «Çıxış» seçərək həmin hesabda çıxış edin. Sürətli qütbə klikləməklə çıxış edilmiş hesabın görünən qeydini silmək olar.
- Siyahının aşağı sağındakı «Bütünündən çıxış» cihazda bütün hesablardan çıxışı təmin edir, qeydlər saxlanılır. Bütünündən çıxışdan sonra yalnız «Hesab əlavə et» göstərilir.
- Hesablar çox olduqda siyahı görünüş sahəsi hündürlüyünün ən çox 40% qədər yer tutur; baxış üçün siçan təkərindən, toxunuşdan və ya sürüşdürmə zolağından istifadə edin.
- Solda olan «Hesab əlavə et» düyməsinə klikləməklə giriş formasına keçin; sol yuxarıdakı geri oxun klikləməklə hesab siyahısına qayıtın. Qeydiyyat və ya sıfırlama üçün iki üsul olduqda, formanın geri oxu əvvəl seçim səhifəsinə, sonra ilkin giriş üsuluna qaytarır. SMS girişindən qeydiyyatğa keçdikdə geri qayıtma zamanı telefon nömrəsi saxlanılır, təsdiq kodu isə təmizlənir.
- Üçüncü tərəf giriş düymələri mövcud en əsasında bir sıraya düzülür. Məkan çatışmaz olanda «Daha çox giriş üsulu» klikləməklə ikon paneli açılır, istiqamət düymələri ilə platforma seçilir, Enter ilə giriş edilir.
- E-poçtla giriş və mobil telefonla giriş arasında keçid etmək mümkündür. Keçid zamanı e-poçt və telefon nömrəsi saxlanılır, şifrə və təsdiqləmə kodu təmizlənir. Şifrə uğurla sıfırlandıqdan sonra müvafiq kanal üzrə şifrə ilə giriş rejiminə qayıdılır.
