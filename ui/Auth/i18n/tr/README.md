# Giriş, Kayıt ve Çoklu Hesap Geçiş

`webc add Auth` komutunu çalıştırın; dahili ayarlar sayfası gerekiyorsa `webc add UserConf` komutunu da çalıştırın. Önce hesap yönetimi arayüzünü bağlayın, ardından hangi giriş yöntemlerinin açılacağını seçin. E-posta, telefon şifresi, SMS ve üçüncü taraf kimlik doğrulaması bağımsız olarak etkinleştirilebilir.

Hesap durumları bağımsız olarak izlenebilir. Form ve hesap listesi yalnızca giriş kutusu açıldığında veya gömülü görünüm bağlandığında yüklenir; bekleme sırasında `Load` gösterilir. Açılır pencere kapatıldıktan sonra geciken modüller bağlanmaz.

## Hesap Yönetimini Başlatma

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` fonksiyonunun ilk beş parametresi uygulama tarafından sağlanan fonksiyonlardır. Örnekte `initSettings`, [UserConf](https://webc.site/zh/ui/UserConf) modülünün `init` fonksiyonudur. Altıncı parametre ayarlar sayfasını bağlama fonksiyonudur; atlandığında ayarlar girişi gizlenir. Yedinci parametre kullanıcı sözleşmesinin Markdown adresidir. Yalnızca sözleşme için altıncı parametre olarak `undefined` geçirin.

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

## Hesap Ayarları

Hem mevcut hesabın hem de diğer oturum açılmış hesapların işlem menülerinde "Ayarlar" gösterilebilir. Tıklanınca, mevcut oturum kimliği korunarak seçilen hesabın bilgileri aynı katmanda açılır. Sol üstten listeye dönülür; alttaki kapatma düğmesi açılır pencereyi sonlandırır. Oturumu kapatılmış hesapların ayarlar girişi yoktur.

`settings(dom, uid, refresh, onBack)` fonksiyonu kullanıcı kimliğine göre ayarları bağlar ve ayrıştırma fonksiyonunu döndürür. Özel ayarlar sayfası, hesap listesine dönmek için `onBack()` çağırır. Bilgiler başarıyla kaydedildikten sonra hesap listesini güncellemek için `refresh()` çağrılır. [UserConf](https://webc.site/zh/ui/UserConf) kullanılarak avatar, kullanıcı adı, birden fazla e-posta, birden fazla telefon numarası, şifre ve özel alanlar sırayla eklenebilir. Demoda doğrulama kodu `123456`, orijinal şifre ise `demo`'dur. Değişiklikler yalnızca mevcut sayfada saklanır.

## Giriş Başarılı Olduğunda Ne Döndürülür?

E-posta şifresi, telefon şifresi, SMS doğrulama kodu ve üçüncü taraf girişleri başarılı olduğunda hepsi `[uid, name]` döndürür. Kayıt olup giriş yapmak ve hesap değiştirmek de bu iki değeri döndürür. `uid`, sunucu tarafından atanan pozitif bir tam sayı kullanıcı kimliğidir; `name` ise takma ad dizesidir. Arayüzde takma ad gösterilir, hesap işlemlerinde her zaman `uid` kullanılır.

- `loginEmail(email, password)` başarılı olduğunda `[1, 'Mira']` döndürür.
- `loginPhone(phone, password)` ve `loginSms(phone, code)` ile aynı hesaba giriş yapıldığında ikisi de `[4, 'Noah']` döndürür.
- `authorize(type_id, uid)` WeChat üzerinden kimlik doğrulaması başarılı olduğunda, örneğin `[1042, '林夏']` döndürür.

Yukarıdakiler demo verileridir. Tüm arka uç geri aramaları doğrudan sonucu döndürebilir veya bu sonuca çözümlenen bir Promise döndürebilir. Giriş başarılı olduğunda sunucu oturumu oluşturmuş olmalıdır; bir sonraki `accountLi()` sorgusu aynı `uid` ve `name` değerlerini okuyabilmeli ve bu satırın durumu `CURRENT` olmalıdır.

## Hesap Listesi Ne Döndürür?

`accountLi()`, her biri `[uid, name, state, method, account?, avatar?]` formatında olan hesap satırlarından oluşan bir dizi döndürür. Kayıt yoksa `[]` döndürülür. Sorgu başarısız olursa bir hata fırlatılır ve arayüz yeniden deneme seçeneği sunar.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` ve `name` değerleri giriş sonuçlarıyla tutarlıdır. Her kullanıcı için bir satır bulunur. Aynı telefon numarası şifreli girişten SMS girişine geçtiğinde, orijinal satırın `method` değeri güncellenir.
- `state` hesabın durumunu belirtir. `CURRENT` (2) mevcut hesabı, `SIGNIN` (1) diğer oturum açılmış hesapları, `EXITED` (0) oturumu kapatılmış hesabı ifade eder. En fazla bir satır mevcut hesap olabilir.
- `method`, giriş yönteminin sayısal kodudur. E-posta için `EMAIL` (1), telefon şifresi için `PHONE` (5), SMS için `SMS` (4) kullanılır. Üçüncü taraf girişlerinde doğrudan `setProvider` içindeki platform kimliği yazılır.
- `account`, listede göstermek ve yeniden giriş sırasında otomatik doldurmak için kullanılan e-posta veya telefon numarası dizesidir. Telefon numarasında ülke kodu ve baştaki sıfır korunur. Hesap ile takma ad aynı olduğunda yalnızca bir kez gösterilir.
- `avatar`, isteğe bağlı bir [avatar](https://webc.site/zh/ui/Avatar) resim adresidir. Üçüncü taraf hesaplarında avatar varsa beşinci sütun boş dizeyle doldurulur; avatar yoksa dördüncü sütunda doğrudan sonlandırılabilir. Adres iletilmezse veya yükleme başarısız olursa avatar, takma adın ilk karakteri veya yer tutucu resim gösterilmez. Avatar satırın sonunda yer alır; oturumu kapatılmış hesapların avatarı gri renkte gösterilir.

`[1042, 'Lin Xia', CURRENT, 15]` örneğinde `1042` kullanıcıyı, `15` ise WeChat'i belirtir. Arka uç yalnızca platform kimliğini döndürür; liste ve giriş düğmesi, platform adını belirtmek için ortak olarak `setProvider` kullanır. Çince'de "WeChat", İngilizce'de ise "WeChat" olarak görüntülenir. Arayüzde kullanıcı kimliği veya platform kimliği gösterilmez.

## Geçiş, Oturumu Kapatma ve Kaldırma

- `switchAccount(uid)`, oturum açılmış bir hesaba geçer veya mevcut hesaba girer; başarılı olduğunda `[uid, name]` döndürür.
- `signout(uid)`, bir hesabın oturumunu kapatır; başarılı olduğunda `ACCEPTED` döndürür, ilgili satırı korur ve durumunu `EXITED` olarak değiştirir.
- `signoutAll()`, cihazdaki tüm hesapların oturumunu kapatır; başarılı olduğunda `ACCEPTED` döndürür ve tüm kayıtları korur.
- `forget(uid)`, sunucudan cihazdaki listede oturumu kapatılmış hesabın görüntüleme kaydını kaldırır; başarılı olduğunda `ACCEPTED` döndürür. Kullanıcı daha sonra tekrar giriş yapabilir.

`ACCEPTED` değeri `1`'dir. Yukarıdaki işlemler reddedildiğinde `REJECTED` (0) döndürülür; istisnai durumlarda bir hata fırlatılır. İşlem sırasında düğmenin olduğu yerde [Load](https://webc.site/zh/ui/Load) animasyonu gösterilir. Başarıdan sonra liste yeniden sorgulanır, başarısızlık durumunda ise yeniden deneme yapılabilir.

Açılır pencereyi kapatmak yalnızca arayüzdeki bekleme durumunu sonlandırır. Gönderilmiş olan giriş, kayıt, şifre sıfırlama, geçiş, oturum kapatma ve kaldırma işlemleri yürütülmeye devam eder. Oturum değişikliği başarılı olduktan sonra Auth, hâlâ izlenen hesap listelerini yeniler ve diğer sekmeleri bilgilendirir. Yalnızca doğrulama kodu gönderen `send` geri araması `AbortSignal` alır.

## Giriş Yöntemlerini İsteğe Bağlı Olarak Etkinleştirme

Her kanal yalnızca bir kez yapılandırılır. Giriş doğrulaması başarısızsa `REJECTED` (0), hesap kayıtlı değilse `NOT_REGISTERED` (-1) döndürülür; istisnai bir durum oluştuğunda hata fırlatılır. Tüm sabitler `./ui/Auth/_.js` içinden içe aktarılır.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` E-posta ve parola ile oturum açmayı etkinleştirir.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` SMS ile oturum açma ve telefon parolasıyla oturum açma yapılandırmasını birleştirir.
- Yalnızca telefon parolasıyla oturum açmak için `setSms(undefined, loginPhone)` çağrılabilir. Yalnızca SMS ile oturum açmak için `setSms(loginSms, undefined, sendSms)` çağrılabilir. Oturum açma sayfasında kanallar arasında geçiş yapmak için [TabLine](https://webc.site/zh/ui/TabLine) kullanılır. İki telefonla oturum açma yöntemi de etkinleştirildiğinde, «Telefonla oturum açma» ifadesinin yanındaki [DropChoice](https://webc.site/zh/ui/DropChoice) üzerinden geçiş yapılır. Başlık değişmeden kalır, ok geçerli yöntemi gösterir. Telefon numarası korunur; parola ve doğrulama kodu temizlenir.
- Yeniden yapılandırma, kanalın tamamını değiştirir. İlgili geri çağırma grubunun tamamını kaldırmak için sırasıyla `offEmail()`, `offSms()` veya `offProvider()` çağrılabilir.

## Telefon alan kodu

Telefon parolasıyla oturum açma, SMS ile oturum açma, kaydolma ve parola sıfırlama işlemleri [InputPhone](https://webc.site/zh/ui/InputPhone) bileşenini ortak kullanır. Alan kodu, bölge adı veya iki haneli bölge kodu girilerek filtreleme yapılabilir ya da telefon numarası alanına numaranın tamamı yapıştırılabilir. Oturum açma yöntemi veya arayüz dili değiştirildiğinde girilen numara ve alan kodu korunur.

Auth, `setName('auth')` çağırır ve en son girilen telefon numarasını, alan kodunu ve bölgeyi cihazdaki localStorage alanında `webc:phone:auth` anahtarına kaydeder. Veriler aynı kaynaktaki sekmeler arasında eşitlenir; parola ve doğrulama kodu kaydedilmez. Belirli bir hesapla yeniden oturum açılırken öncelikle o hesabın bilgileri otomatik doldurulur. Kayıt yoksa geçerli arayüz diline göre varsayılan alan kodu belirlenir. Telefon numarası temizlendikten sonra alan kodu korunur. Cihazı ortak kullanan diğer kişiler de kaydedilen numaraları görebilir.

Tüm telefon geri çağırmaları, artı işareti ve alan kodu içeren bir dize alır. Örneğin +86 seçilip `13800000000` girildiğinde, gönderim sırasında `sendSms(SMS, '+8613800000000', signal)`, doğrulama sırasında ise `loginSms('+8613800000000', '123456')` çağrılır. Hesap listesi de bu biçim kullanılarak doldurulur. Alan kodu değiştirildiğinde doğrulama kodu temizlenir; önceki numaraya geri dönüldüğünde eski yeniden gönderme geri sayımına devam edilebilir.

## Kaydolma ve parola sıfırlama

E-posta ve telefon aşağıdaki geri çağırma biçimini ortak kullanır. `account`, geçerli kanalın e-posta adresi veya telefon numarasıdır; `code` ise baştaki sıfırları koruyan doğrulama kodu dizesidir. Doğrulama başarısız olduğunda `REJECTED` döndürülür; istek sırasında bir hata oluştuğunda hata fırlatılır.

- `send(kind, account, signal)` başarılı olduğunda, bir sonraki gönderime izin verilene kadar geçmesi gereken süreyi saniye cinsinden döndürür. Demo varsayılan olarak `60` döndürür; canlı entegrasyonda sunucunun döndürdüğü saniye sayısı esas alınır. `kind`; SMS ile oturum açma için `SMS` (4), kaydolma için `SIGNUP` (2) veya parola sıfırlama için `RESET` (3) olur. [InputCode](https://webc.site/zh/ui/InputCode) kullanım amacı, kanal ve hesap bazında ayrı ayrı zamanlama yapar; gönderim sırasında ve geri sayım boyunca gönder düğmesini devre dışı bırakır.
- `reset(account, newPassword, code)` başarılı olduğunda `ACCEPTED` döndürür. Bu kanal için doğrulama kodu gönderme ve parola ile oturum açma işlevlerinin ikisi de yapılandırılmalıdır. İşlem başarılı olduktan sonra ilgili kanalın parola ile oturum açma sayfasına dönülür.
- `signup(account, name, password, code)` kullanıcıyı kaydeder ve oturum açar; başarılı olduğunda `[uid, name]` döndürür. Bu kanal için doğrulama kodu gönderme işlevi de yapılandırılmalıdır. Oturum açma `NOT_REGISTERED` döndürdüğünde kayıt akışına geçilebilir. Yalnızca kayıt etkinleştirilecekse `setEmail(loginEmail, send, undefined, signup)` çağrılabilir.
- Kaydolma veya parola sıfırlama seçeneğine tıklandığında, giriş noktası bu işlemde kullanılabilen kanallara göre belirlenir. Her ikisi de destekleniyorsa önce telefon numarası veya e-posta seçilir; yalnızca biri destekleniyorsa bilgiler doğrudan girilir; kullanılabilir kanal yoksa giriş noktası gizlenir. Seçim sayfasına dönüldüğünde e-posta ve telefon numarası ayrı ayrı korunur. Parola alanında [InputPassword](https://webc.site/zh/ui/InputPassword) yeniden kullanılır.
- `agreementUrl` sağlandığında, kayıt düğmesinin altında «Kullanıcı Sözleşmesi» görüntülenir. Tıklandığında belge [BoxMd](https://webc.site/zh/ui/BoxMd) aracılığıyla açılır ve adresteki `$LANG` geçerli dille değiştirilir. Sözleşme kapatıldıktan sonra önceki form ve doğrulama kodu geri sayımı korunur. Adres verilmezse satırın tamamı gizlenir.

## Üçüncü taraf hesaplarıyla oturum açma

`setProvider(authorize, provider_li)` platformları listedeki sırayla görüntüler. Yetkilendirme geri çağırması `authorize(type_id, uid)` biçimindedir.

- Platform düğmesine tıklandığında `uid` değeri `0` olur. Oturumu kapatılmış bir hesap üzerinden yeniden yetkilendirme yapılırken, aynı platformdaki birden fazla hesabı ayırt edebilmek için ilgili satırın sayısal kullanıcı kimliği aktarılır.
- Yetkilendirme başarılı olduğunda `[uid, name]` döndürülür. Örneğin «Lin Xia» adlı kullanıcı WeChat ile oturum açtıktan sonra ana satırda «Lin Xia», ikincil satırda ise «WeChat» görüntülenir.
- Kullanıcı yetkilendirmeyi iptal ettiğinde doğrudan `return` kullanılır veya `null` döndürülür. Açılır pencere önceki sayfada kalır, girilen içerikler ve önceki mesaj korunur; işlem yeniden denenebilir. Kayıt akışına yalnızca açıkça `NOT_REGISTERED` döndürüldüğünde, yapılandırmaya göre geçilir.
- Platformun tür kimliği, sunucudaki hesap kaydının `method` alanıyla eşleşmelidir; birbirini tekrar etmeyen ve `1` ile `5` arasındaki değerleri kullanmayan pozitif tam sayılar seçilir.

```js
const offProvider = setProvider(authorize, [
  ['Şirket hesabı', 'CompanyLogin', 21],
  ['İş ortağı', 'PartnerLogin', 22]
])
```

Her satır `[Görünen ad, CSS sınıf adı, tür kimliği]` biçimindedir. Simge olarak SVG arka plan görseli kullanılır. Aynı sınıf adı, hem [DropBar](https://webc.site/zh/ui/DropBar) satır içi düğmelerine hem de [DropGrid](https://webc.site/zh/ui/DropGrid) açılır paneline uygulanır.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` dokuz platform için örnek bir liste sunar ve ilgili stilleri içe aktarır. İş gereksinimlerine göre tür ID'leri seçilebilir, sıralanabilir ve değiştirilebilir. Tam özelleştirmede yalnızca `setProvider` içe aktarılır ve kendi stilleriniz sağlanır.

## Oturum ve senkronizasyon

- `onAuth(renderUser, showError?)` ilk abonelikte hesapları sorgular, ardından mevcut kullanıcı ID'sini ve listeyi `renderUser(uid, rows)` fonksiyonuna iletir. Mevcut hesap yoksa ID `0` olur. Sorgu başarısız olursa yalnızca `showError(error)` çağrılır. İki geri çağırma fonksiyonunun da dönüş değeri gerekmez.
- `setBroadcast('app:auth')` aynı kökenli sekmeler arası senkronizasyonu etkinleştirir. Kanal yalnızca yenileme bildirimi gönderir; her sayfa hesapları kendisi sorgular. Uygulama oturumu başka bir yerde değiştirdikten sonra `await authRefresh()` çağrılır. Bu çağrı, mevcut yenilemenin tamamlanmasını bekler; liste `onAuth` aracılığıyla iletilir.
- `init`, `onAuth` ve her `setXxx` bağımsız bir temizleme fonksiyonu döndürür. Sayfadan ayrılırken aboneliği iptal etmek için `offWatch()` çağrılır. Uygulama değiştirilirken yapılandırmayı serbest bırakmak için `offAccounts()`, `offEmail()` gibi fonksiyonlar çağrılır.
- Yalıtılmış bir oturum açma örneği gerektiğinde adlandırılmış dışa aktarma `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` kullanılır. `methods(channel)` o kanalın geri çağırma dizisini döndürür, `providerLi()` ise `[yetkilendirme fonksiyonu, platform listesi]` döndürür; `renderAvatar` hesap avatarını render eder, `phone_name` ise telefon numarası taslağının adıdır. Bağımsız bir örneğin `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` dizisini döndürür; modülün varsayılan dışa aktarması `setEmail`, `setSms` ve `setProvider` ile uygulama düzeyindeki örneği paylaşır.

## Açılır pencere ve gömülü kullanım

`authOpen(dom?)` bileşeni [Box](https://webc.site/zh/ui/Box) ile önceden bağlanmıştır ve varsayılan olarak sayfanın kök düğümüne eklenir. Oturum açma veya geçiş başarılı olursa `[uid, name]` döndürür; kapatıldığında, iptal edildiğinde veya henüz başlatılmadığında `false` döndürür. Kapatıldıktan sonra odak geri yüklenir. Sayfa kaldırılırken açılır pencereyi elle kapatmak gerekirse `const [result, close] = authDialog(dom)` çağrılır ve aynı sonuç `await result` ile alınır.

Gömülü kullanımda varsayılan dışa aktarma `Auth` kullanılır. `const unmount = Auth(dom, onDone)` çağrısıyla eklenir; başarılı olduğunda isteğe bağlı `onDone([uid, name])` geri çağırması çalıştırılır. Sayfadan ayrılırken `unmount()` çağrılır.

## Oturum açma gerektiren isteklerde otomatik açılır pencere

`webc add api` komutunu çalıştırın ve uygulamanın giriş noktasında [init(url)](https://webc.site/zh/ui/api) fonksiyonunu yürütün. Varsayılan yapılandırma `NeedSignin` durumunu [Auth.hix](https://webc.site/zh/ui/Auth.hix) aracılığıyla yönetir. Eşzamanlı istekler tek bir açılır pencereyi paylaşır; her istek özgün hatasını korur. Oturum açıldıktan sonra yeniden deneme kararı iş mantığına bırakılır. Yalnızca bağımsız oturum açma kutusu kullanılıyorsa RPC yapılandırması gerekmez.

Oluşturulan oturum açma RPC'si hesap arayüzüne bağlanırken özgün dönüş değeri korunur. Oturum açma arayüzü misafirlerin de çağırmasına izin vermelidir.

```js
setEmail(loginRpc)
```

## Demo hesaplar ve şifreler

Demo gerçek bir hizmete bağlanmaz; lütfen gerçek şifre girmeyin. Başlangıç hesaplarını geri yüklemek için «Demoyu Sıfırla» seçeneğine tıklayın.

- Mira · `mira@example.com` · Şifre `demo` · Mevcut hesap
- Kai · `kai@example.com` · Şifre `demo` · Oturum açık, geçiş yapmak için tıklayın
- Alex · `demo@example.com` · Şifre `demo` · Oturum kapatıldı, yeniden oturum açmak için tıklayın
- E-posta ile oturum açma sayfasında `new@example.com` ve herhangi bir demo şifresi girin; gönderdikten sonra «E-posta ile kaydol» seçeneğini seçin. E-posta zaten doldurulmuştur; takma ad ve şifreyi kendiniz belirleyin. Telefonla oturum açma için +86 seçip `13800000000` girin, şifre `demo` olsun; SMS ile oturum açmaya da geçebilirsiniz. Kayıt, şifre sıfırlama ve SMS ile oturum açmanın demo doğrulama kodu `123456`'dır. Gönderim sırasında yalnızca Load animasyonu görünür; gönderim sırasında ve 60 saniyelik yeniden gönderim geri sayımı boyunca gönder düğmesi devre dışıdır. Gönderim başarılı olduğunda düğmede «Doğrulama kodu gönderildi» ve kalan saniye görünür; giriş alanı doldurulmaya devam edilebilir.
- Üçüncü taraf hesapla oturum açma Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab ve Facebook seçeneklerini sunar. Daha fazla oturum açma yöntemini denemek için açılır ok simgesine tıklayın. WeChat demo kullanıcısı «Lin Xia»'dır. Dili değiştirmek yalnızca platformların görünen adlarını değiştirir. Tüm yetkilendirmeler yerel olarak simüle edilir.

## Çoklu sekme senkronizasyonu

Aynı tarayıcıda iki demo sayfası açın ve her birinde hesap listesini açın. İlk sayfada Kai'ye geçtiğinizde ikinci sayfanın mevcut hesabı da eşzamanlı olarak en üste taşınır. Oturum kapatmayı veya hesap kaldırmayı da deneyin. Doldurulmakta olan oturum açma ve kayıt formlarındaki girdiler korunur.

Demo, arka ucu simüle etmek için aynı kökenli yerel depolamayı kullanır; hesap listesi yalnızca sayısal ID'yi, oturum durumunu ve oturum açma yöntemini paylaşır. Telefon numarası ayrı olarak `webc:phone:auth-demo` kullanır ve «Demoyu Sıfırla» seçeneğine tıklanarak temizlenebilir. Takma ad ve şifre yalnızca mevcut sayfanın belleğinde saklanır; diğer sayfalar kendi oluşturdukları hesapları «Demo kullanıcı» olarak gösterir. Gerçek entegrasyonda yayın kanalını yapılandırmak için `setBroadcast` kullanılır.

## Oturum açma ve hesap yönetimi

- Mevcut hesap her zaman ilk sıradadır. Hesap satırına veya sağa ok simgesine tıklayarak o hesaba geçilir. Oturumu kapatılmış bir hesaba tıklandığında yeniden oturum açılabilir.
- Masaüstünde hesap satırının üzerine gelindiğinde veya satır klavyeyle odaklandığında işlem düğmeleri avatarın yerinde görünür. Dokunmatik cihazlarda işlem düğmeleri her zaman görünürdür. Hesabın sağındaki açılır üçgene tıklayıp «Oturumu Kapat» seçeneğini seçerek o hesaptan çıkılır. Çöp kutusuna tıklanarak oturumu kapatılmış hesabın görüntüleme kaydı kaldırılır.
- Listenin altındaki sağ tarafta bulunan «Tümünden Çık» seçeneği bu cihazdaki tüm hesaplardan çıkış yapar, kayıtları korur. Tümünden çıkıldıktan sonra yalnızca «Hesap Ekle» görünür.
- Hesap sayısı fazla olduğunda liste görünüm alanı yüksekliğinin en fazla %40'ını kaplar; kaydırma tekerleği, dokunma veya kaydırma çubuğunu sürükleme ile gezilebilir.
- Soldaki «Hesap Ekle» seçeneğine tıklanarak oturum açma formuna girilir; sol üst köşedeki geri ok simgesine tıklanarak hesap listesine dönülür. Kayıt veya sıfırlamanın iki yolu olduğunda formun geri ok simgesi önce seçim sayfasına, ardından özgün oturum açma yöntemine döner. SMS ile oturum açmadan kayda geçildikten sonra geri dönüldüğünde telefon numarası korunur, doğrulama kodu temizlenir.
- Üçüncü taraf oturum açma düğmeleri kullanılabilir genişliğe göre tek bir satırda dizilir. Alan yetersiz olduğunda «Daha fazla oturum açma yöntemi» seçeneğine tıklanarak simge paneli açılır, yön tuşlarıyla platform seçilir ve Enter'a basılarak oturum açılır.
- E-posta ve telefonla giriş arasında geçiş yapılabilir. Geçiş sırasında e-posta adresi ve telefon numarası korunurken şifre ile doğrulama kodu temizlenir. Şifre başarıyla sıfırlandıktan sonra ilgili kanalın şifreyle giriş ekranına geri dönülür.
