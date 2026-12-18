# Kirish, ro'yxatdan o'tish va ko'p hisob almashish

`webc add Auth` ni ishga tushiring; agar ichki sozlamalar sahifasi kerak bo'lsa, `webc add UserConf` ni ham ishga tushiring. Avval hisob boshqaruvi interfeysini bog'lang, so'ng qanday kirish usullarini ochishni tanlang. Elektron pochta, telefon paroli, SMS va uchinchi tomon autentifikatsiyasini mustaqil ravishda yoqish mumkin.

Hisob holatini mustaqil obuna qilish mumkin. Kirish oynasi ochilganda yoki ichki ko'rinish ulanganda formalar va hisoblar ro'yxati yuklanadi, kutinganda `Load` ko'rsatiladi. Pop-up yopilgach, kechikkan modullar ulanmaydi.

## Hisob boshqaruvini dasturlash

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` ning birinchi besh parametri ilova tomonidan taqdim etiladigan funksiyalardir. Misolda `initSettings` — [UserConf](https://webc.site/zh/ui/UserConf) ning `init` funksiyasidir. Oltinchi parametr — sozlamalar sahifasini ulash funksiyasi; u ko'rsatilmaganda sozlamalar kirish ochilmaydi. Yettinchi parametr — foydalanuvchi shartnomasi Markdown manzili. Faqat shartnoma kerak bo'lsa, oltinchi o'ringa `undefined` o'tkazing.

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

## Hisob sozlamalari

Joriy hisob va boshqa kirgan hisoblarning amallar menyusida «Sozlamalar» ko'rsatilishi mumkin. Bosilganda tanlangan hisob ma'lumotlari shu bir pop-up qatlamida ochiladi, joriy kirgan foydalanuvchi holati saqlanadi. Yuqori chap burchakda ro'yxatga qaytish, pastda pop-upni yopish tugmasi. Chiqarilgan hisobda sozlamalar kirish ochilmaydi.

`settings(dom, uid, refresh, onBack)` foydalanuvchi IDsi bo'yicha sahifani ulaydi va uzish funksiyasini qaytaradi. Maxsus sozlamalar sahifasi `onBack()` ni chaqirganda hisoblar ro'yxatiga qaytadi. Ma'lumotlar muvaffaqiyatli saqlanganda `refresh()` orqali hisoblar ro'yxati yangilanadi. [UserConf](https://webc.site/zh/ui/UserConf) yordamida rasm, foydalanuvchi nomi, bir nechta elektron pochta manzili, bir nechta telefon raqami, parol va maxsus maydonlarni ketma-ket qo'shish mumkin. Namoyishda tasdiqlash kodi `123456`, dastlabki parol `demo`. O'zgarishlar faqat joriy sahifada saqlanadi.

## Kirish muvaffaqiyati nimalarni qaytaradi

Elektron pochta paroli, telefon paroli, SMS tasdiqlash kodi va uchinchi tomon orqali muvaffaqiyatli kirilganda, har bir

- `loginEmail(email, password)` muvaffaqiyatli bo‘lganda `[1, 'Mira']` ni qaytaradi.
- `loginPhone(phone, password)` va `loginSms(phone, code)` orqali bir xil hisobga kirilganda, ikkalasi ham `[4, 'Noah']` ni qaytaradi.
- `authorize(type_id, uid)` WeChat orqali autentifikatsiyani muvaffaqiyatli bajarilganda, masalan, `[1042, '林夏']` ni qaytaradi.

Yuqoridagilar namoyish ma’lumotlaridir. Barcha backend qaytishlari bevosita natijani yoki ushbu natijaga tahlil qilinadigan Promise’ni qaytarishi mumkin. Kirish muvaffaqiyatli bo‘lganda server sessiyani allaqachon yaratgan bo‘lishi kerak; keyingi `accountLi()` so‘rovi xuddi shu `uid` va `name`’ni o‘qiy oladi, bunda ushbu qator holati `CURRENT` bo‘ladi.

## Hisoblar ro‘yxatida nima qaytariladi

`accountLi()` hisob qatorlaridan iborat massivni qaytaradi; har bir qator `[uid, name, state, method, account?, avatar?]` formatida bo‘ladi. Rekordlar bo‘lmasa, `[]` qaytariladi. So‘rov muvaffaqiyatsiz bo‘lsa, xato tashlanadi va interfeys qayta urinish imkonini beradi.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` va `name` kirish natijasidagilarga mos keladi. Har bir foydalanuvchi uchun bitta qator bo‘ladi. Bir xil telefon raqami parol orqali kirishdan SMS orqali kirishga o‘tkazilganda, avvalgi qatorning `method` qiymati yangilanadi.
- `state` hisob holatini bildiradi. `CURRENT` (2) — hozirgi hisob, `SIGNIN` (1) — kirgan boshqa hisoblar, `EXITED` (0) — chiqarilgan hisoblar. Hozirgi hisobdan faqat bittasi bo‘lishi mumkin.
- `method` kirish usulining raqamli kodi. Elektron pochta — `EMAIL` (1), telefon paroli — `PHONE` (5), SMS — `SMS` (4). Uchinchi tomon orqali kirishda `setProvider` ichidagi platforma IDsi bevosita yoziladi.
- `account` — elektron pochta yoki telefon raqami matni; u ro‘yxatda ko‘rsatilish va qayta kirish paytida avvalgi ma’lumot sifatida to‘ldirilish uchun ishlatiladi. Telefon raqamida davlat kodi va boshidagi nol saqlanib qoladi. Hisob nomi laqab bilan bir xil bo‘lsa, u faqat bir marta ko‘rsatiladi.
- `avatar` — ixtiyoriy [rasm](https://webc.site/zh/ui/Avatar) manzili. Uchinchi tomon hisobida rasm mavjud bo‘lsa, beshinchi ustun bo‘sh qoldiriladi; rasm bo‘lmasa, to‘rtinchi ustun bilan tugatish mumkin. Manzil yuborilmaganda yoki yuklanish muvaffaqiyatsiz bo‘lganda rasm, laqabning bosh harfi yoki o‘rinbosar rasm ko‘rsatilmaydi. Rasm qator oxirida joylashadi, chiqarilgan hisobning rasmida kulrang ko‘rsatiladi.

Misol uchun `[1042, 'Lin Xia', CURRENT, 15]` da `1042` foydalanuvchini, `15` esa WeChat'ni belgilaydi. Backend faqat platforma ID'sini qaytaradi; ro'yxat va kirish tugmasi `setProvider` ichidagi platforma nomidan birgalikda foydalanadi. Xitoycha ko'rinishda «Vexin», inglizcha ko'rinishda «WeChat» deb ko'rsatiladi. Interfeys foydalanuvchi ID'si yoki platforma ID'sini ko'rsatmaydi.

## Almashtirish, chiqish va o‘chirish

- `switchAccount(uid)` kirgan hisobga o‘tadi yoki hozirgi hisobga kiradi; muvaffaqiyatli bo‘lganda `[uid, name]` ni qaytaradi.
- `signout(uid)` bir hisobdan chiqadi; muvaffaqiyatli bo‘lganda `ACCEPTED` ni qaytaradi, ushbu qator saqlanib qoladi va uning holati `EXITED` ga o‘zgaradi.
- `signoutAll()` ushbu qurilmadagi barcha hisoblardan chiqadi; muvaffaqiyatli bo‘lganda `ACCEPTED` ni qaytaradi, barcha rekordlar saqlanib qoladi.
- `forget(uid)` serverdan ushbu qurilmadagi ro‘yxatda chiqarilgan hisobning ko‘rsatilish rekordini o‘chiradi; muvaffaqiyatli bo‘lganda `ACCEPTED` ni qaytaradi. Foydalanuvchi keyinchalik hisobga qayta kirishi mumkin.

`ACCEPTED` qiymati `1` ga teng. Yuqoridagi amallar rad etilganda `REJECTED` (0) qaytariladi, so‘rovda xato yuz bersa, xato tashlanadi. Amal davomida tugma joyida [Load](https://webc.site/zh/ui/Load) animatsiyasi ko‘rsatiladi. Muvaffaqiyatli tugagach ro‘yxat qayta so‘raladi, muvaffaqiyatsiz bo‘lsa qayta urinish mumkin.

Pop-upni yopish faqat interfeysdagi kutishni to‘xtatadi. Yuborilgan kirish, ro‘yxatdan o‘tish, parolni tiklash, almashtirish, chiqish va o‘chirish amallari bajarilishda davom etadi. Sessiya o‘zgarishi muvaffaqiyatli tugagach, Auth hali ham obuna bo‘lgan hisoblar ro‘yxatini yangilaydi va boshqa yorliqlarga xabar beradi. Faqat tasdiqlash kodini yuboradigan `send` qaytish funksiyasi `AbortSignal`’ni qabul qiladi.

## Kirish usullarini zarur bo‘lganda yoqish

Har bir kanal uchun bir marta sozlanadi. Kirish tekshiruvi muvaffaqiyatsiz boʻlsa `REJECTED` (0) qaytariladi, hisob roʻyxatdan oʻtkazilmagan boʻlsa `NOT_REGISTERED` (-1) qaytariladi, soʻrov xatoligida xato tashlanadi. Doimiy qiymatlar barchasi `./ui/Auth/_.js` dan import qilinadi.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` elektron pochta orqali parol bilan kirishni yoqadi.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` SMS va telefon paroli orqali kirishni birlashtirib sozlaydi.
- Faqat telefon paroli uchun `setSms(undefined, loginPhone)` chaqiriladi. Faqat SMS uchun `setSms(loginSms, undefined, sendSms)` chaqiriladi. Kirish sahifasida [TabLine](https://webc.site/zh/ui/TabLine) orqali kanallarni almashtirish mumkin. Ikkala telefon kirish usuli ham yoqilgan boʻlsa, «Telefon orqali kirish» yonidagi [DropChoice](https://webc.site/zh/ui/DropChoice) orqali almashtiriladi. Sarlavha oʻzgarmaydi, strelka joriy usulni koʻrsatadi. Telefon raqami saqlanadi, parol va tasdiqlash kodi tozalanadi.
- Qayta sozlash butun kanalni almashtiradi. `offEmail()`, `offSms()` yoki `offProvider()` chaqirilganda mos guruhdagi barcha callback'lar bekor qilinadi.

## Telefon raqamning hudud raqami

Telefon paroli orqali kirish, SMS orqali kirish, roʻyxatdan oʻtish va parolni tiklash [InputPhone](https://webc.site/zh/ui/InputPhone) dan birga foydalanadi. Hudud raqami, mintaqa nomi yoki ikki xonali mintaqa kodi kiritish mumkin, shuningdek telefon raqami maydoniga toʻliq raqamni nusxalab joylashtirish mumkin. Kirish usuli yoki interfeys tili oʻzgarsa, kiritilgan raqam va hudud raqami saqlanadi.

Auth `setName('auth')` ni chaqiradi va soʻnggi kiritilgan telefon raqami, hudud raqami va mintaqani lokal localStorage dagi `webc:phone:auth` da saqlaydi. Bir xil manbali tablar oʻrtasida sinxronlashadi, parol va tasdiqlash kodi saqlanmaydi. Aniq hisobga qayta kirishda shu hisobni avval toʻldiradi. Yozuv boʻlmasa, joriy interfeys tili asosida default hudud raqamini aniqlaydi. Telefon raqamini tozalagach hudud raqami saqlanadi. Umumiy qurilmada boshqalar ham saqlangan raqamni koʻradi.

Barcha telefon callback'lari pljus belgisi va hudud raqamiga ega boʻlgan qatorni qabul qiladi. Masalan, +86 tanlanib `13800000000` kiritilsa, yuborishda `sendSms(SMS, '+8613800000000', signal)` chaqiriladi, tekshirishda `loginSms('+8613800000000', '123456')` chaqiriladi. Hisoblar roʻyxati ham shu formatda toʻldiriladi. Hudud raqami oʻzgargach tasdiqlash kodi tozalanadi, asl raqamga qaytsa avvalgi qayta yuborish teskari sanashi davom etadi.

## Roʻyxatdan oʻtish va parolni tiklash

Elektron pochta va telefon quyidagi callback formatidan birga foydalanadi. `account` — joriy kanal elektron pochta yoki telefon raqami, `code` — oldindagi nollarni saqlagan tasdiqlash kodi qatori. Tekshiruv muvaffaqiyatsiz boʻlsa `REJECTED` qaytariladi, soʻrov xatoligida xato tashlanadi.

- `send(kind, account, signal)` muvaffaqiyatli boʻlsa keyingi ruxsat etilgan yuborishgacha qolgan soniyani qaytaradi. Demo rejimida standart `60` qaytariladi, rasmiy integratsiyada server qaytargan soniyalar asos olinadi. `kind` — SMS orqali kirish `SMS` (4), roʻyxatdan oʻtish `SIGNUP` (2) yoki parolni tiklash `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) maqsad, kanal va hisob boʻyicha alohida taymer olib boradi; yuborish davomida va teskari sanash ichida yuborish tugmasi bloklangan.
- `reset(account, newPassword, code)` muvaffaqiyatli boʻlsa `ACCEPTED` qaytaradi. Shu kanal uchun tasdiqlash kodini yuborish va parol orqali kirish birga sozlanishi kerak. Muvaffaqiyatli boʻlsa shu kanalning parol orqali kirish sahifasiga qaytiladi.
- `signup(account, name, password, code)` roʻyxatdan oʻtkazib kiradi, muvaffaqiyatli boʻlsa `[uid, name]` qaytaradi. Shu kanal uchun tasdiqlash kodini yuborish sozlanishi kerak. Kirish `NOT_REGISTERED` qaytarsa roʻyxatdan oʻtish jarayoniga oʻtish mumkin. Faqat roʻyxatdan oʻtish yoqilgan boʻlsa, `setEmail(loginEmail, send, undefined, signup)` chaqiriladi.
- Roʻyxatdan oʻtish yoki parolni tiklash tugmasiga bosilganda, joriy amaliyot uchun mavjud kanallar asosida kirish nuqtasi aniqlanadi. Ikkalasi ham qoʻllab-quvvatlanganda avval telefon raqami yoki elektron pochta tanlanadi, faqat bittasi boʻlsa toʻgʻridan-toʻgʻri kiriladi, foydalanish mumkin boʻlgan kanal boʻlmasa kirish nuqtasi yashiriladi. Tanlov sahifasiga qaytgach elektron pochta va telefon raqami alohida saqlanadi. Parol maydoni [InputPassword](https://webc.site/zh/ui/InputPassword) dan qayta foydalaniladi.
- `agreementUrl` berilganda, roʻyxatdan oʻtish tugmasi ostida «Foydalanuvchi shartnomasi» koʻrsatiladi. Bosilgach [BoxMd](https://webc.site/zh/ui/BoxMd) orqali hujjat ochiladi, manzildagi `$LANG` joriy tilga almashtiriladi. Shartnomani yopgach asl forma va tasdiqlash kodi teskari sanashi saqlanadi. Manzil keltirilmagan boʻlsa butun qator yashiriladi.

## Uchinchi tomon orqali kirish

`setProvider(authorize, provider_li)` platformalarni roʻyxat tartibida koʻrsatadi. Ilova callback'i `authorize(type_id, uid)`.

- Platforma tugmasiga bosilganda `uid` — `0`. Chiqilgan hisobdan qayta ilova berilganda shu qatordagi raqamli foydalanuvchi ID siyrtadi, shunda bir platformadagi bir nechta hisoblarni farqlash mumkin.
- Illova muvaffaqiyatli boʻlsa `[uid, name]` qaytariladi. Masalan, foydalanuvchi «Lin Xia» WeChat orqali kirsang, asosiy qatorda «Lin Xia», ikkinchi qatorda «WeChat» koʻrsatiladi.
- Foydalanuvchi ilovanisi bekor qilsa toʻgʻridan-toʻgʻri `return` yoki `null` qaytariladi. Oyna asl sahifa, kiritilgan ma'lumotlar va asl eslatmani saqlab qoladi, qayta urinish mumkin. Faqat aniq `NOT_REGISTERED` qaytilganda sozlanishga muvofiq roʻyxatdan oʻtish jarayoniga kiriladi.
- Platforma tur ID si serverdagi hisob yozuvidagi `method` bilan mos boʻladi; bir-biridan farq qiluvchi va `1` dan `5` gacha sonlarni chetlab oʻtgan musbat butun sonlar ishlatiladi.

```js
const offProvider = setProvider(authorize, [
  ['Korporativ hisob', 'CompanyLogin', 21],
  ['Hamkor', 'PartnerLogin', 22]
])
```

Har bir qator `[Koʻrsatiladigan nom, CSS klass nomi, Tur ID]` shaklida. Belgilar SVG fon rasmidan foydalanadi. Bir xil klass nomi bir vaqtda [DropBar](https://webc.site/zh/ui/DropBar) qator ichidagi tugmalarga va [DropGrid](https://webc.site/zh/ui/DropGrid) chiqadigan panelga qoʻllaniladi.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` to'qqiz platforma uchun namunaviy ro'yxatlarni taqdim etadi va mos stillardarni import qiladi. Biznes ehtiyojlariga ko'ra tanlash, tartiblash va tur ID larini o'zgartirish mumkin. To'liq moslashni sozlash uchun faqat `setProvider` ni import qilib o'z stilingizni taqdim etish kifoya.

## Sessiya va sinxronlash

- `onAuth(renderUser, showError?)` birinchi obuna paytida akkauntlarni so'roq qiladi, so'ng joriy foydalanuvchi ID va ro'yxatni `renderUser(uid, rows)` ga o'tkazadi. Joriy akkaunt bo'lmasa ID `0` bo'ladi. So'rov xatolik bo'lsa faqat `showError(error)` chaqiriladi. Ikkala callback ham qaytarish qiymatini talab qilmaydi.
- `setBroadcast('app:auth')` bir xil manbali teglarning sinxronlashini yoqadi. Kanal faqat yangilash bildirishnomasini yuboradi, har bir sahifa o'zi akkauntlarni so'roq qiladi. Ilova boshqa joyda sessiyani o'zgartirgach `await authRefresh()` chaqiriladi. U shu yangilanish tugashini kutadi, ro'yxat `onAuth` orqali yetkaziladi.
- `init`, `onAuth` va har bir `setXxx` alohida tozalash funksiyasini qaytaradi. Sahifadan chiqishda obunani bekor qilish uchun `offWatch()` chaqiriladi. Ilovani almashtirishda `offAccounts()`, `offEmail()` va boshqalari sozlamalarni bo'shatadi.
- Alohada login instansiyasi kerak bo'lganda nomlangan eksport `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` dan foydalaniladi. `methods(channel)` shu kanal uchun callbacklar massivini qaytaradi, `providerLi()` `[avtorizatsiya funksiya, platforma ro'yxati]` ni qaytaradi, `renderAvatar` akkaunt avatarini chizadi, `phone_name` telefon raqami taslagi nomidir. Alohi instansiyani qaytaradi: `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Modul standart eksporti `setEmail`, `setSms`, `setProvider` bilan ilova darajadagi instantsiyani umumiy ishlatadi.

## Oyna va ichki joylashtirish

`authOpen(dom?)` [Box](https://webc.site/zh/ui/Box) ga bog'langan, standart holatda sahifa ildiz tuguniga o'rnatiladi. Login yoki almashtirish muvaffaqiyatli bo'lsa `[uid, name]` qaytariladi, yopish, bekor qilish yoki hali boshlanmagan bo'lsa `false` qaytariladi. Yopgandan so'ng fokus tiklanadi. Sahifa ochirilganda oynani qo'lda yopish kerak bo'lsa, `const [result, close] = authDialog(dom)` chaqiriladi, `await result` orqali bir xil natija olinadi.

Ichki joylashtirish uchun standart eksport `Auth` dan foydalaniladi. `const unmount = Auth(dom, onDone)` chaqiriladi, muvaffaqiyatda ixtiyoriy callback `onDone([uid, name])` ijro etiladi. Sahifadan chiqishda `unmount()` chaqiriladi.

## So'rov login talab qilganda avtomatik ochilish

`webc add api` ni ishga tushiring va ilova kirish nuqtasida [init(url)](https://webc.site/zh/ui/api) ni bajaring. Standart sozlamalar [Auth.hix](https://webc.site/zh/ui/Auth.hix) orqali `NeedSignin` ni qayta ishlaydi. Bir vaqtda bo'lgan so'rovlar bir oynani umumiy ishlatadi, har bir so'rov asl xatoni saqlaydi. Logindan keyin takrorlashni biznes hal qiladi. Faqat alohida login oynasidan foydalanilsa RPC sozlash shart emas.

Generatsiya qilingan login RPC ni akkaunt interfeysiga bog'lashda asl qaytariladigan qiymat saqlanadi. Login interfeysi mehmonlarni chaqirishni ruxsat etishi kerak.

```js
setEmail(loginRpc)
```

## Demo akkauntlar va parollar

Demo haqiqiy xizmatlarga ulanmaydi, haqiqiy parolni kiritmang. «Demo ni tiklash» ni bossangiz dastlabki akkauntlar tiklanadi.

- Mira · `mira@example.com` · parol `demo` · joriy akkaunt
- Kai · `kai@example.com` · parol `demo` · login qilgan, bossangiz almashtiradi
- Alex · `demo@example.com` · parol `demo` · chiqqan, bossangiz qayta login qilish mumkin
- Email login sahifasida `new@example.com` va istalgan demo parolni kiriting, yuborishdan keyin «Email orqali ro'yxatdan o'tish» ni tanlang, email allaqachon to'ldirilgan, laqab va parolni o'zingiz belgilaysiz. Telefon login uchun +86 ni tanlab `13800000000` ni kiriting, parol `demo`, SMS login'ga o'tish ham mumkin. Ro'yxatdan o'tish, parolni tiklash va SMS login uchun demo tasdiqlash kodi `123456`. Yuborish payti faqat Load animatsiyasi ko'rsatiladi, yuborish vaqti va 60 soniyalik qayta yuborish taymeri ichida yuborish tugmasi o'chirilgan. Muvaffaqiyatli yuborilgandan keyin tugma ichida «Tasdiqlash kodi yuborildi» va qolgan soniyalar ko'rsatiladi, kirish maydoni davom etish mumkin.
- Uchinchi tomon akkauntlari orqali login imkoniyati Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab va Facebook uchun mavjud. Ochiq tushirish strelkasini bossangiz boshqa login ushlarini sinab ko'rasiz. WeChat demo foydalanuvchisi «Lin Xia». Tilni o'zgartirish faqat platforma ko'rsatilish nomini o'zgartiradi. Barcha avtorizatsiyalar lokal simulyatsiya.

## Bir necha teg sinxronlashi

Bir xil brauzerda ikkita demo sahifa oching, har birida akkauntlar ro'yxatini oching. Birinchi sahifada Kai'ga o'ting, ikkinchi sahifada joriy akkaunt avtomatik tepaga ko'tariladi. Chiqish yoki akkauntni o'chirishni ham sinab ko'ring. To'ldirilayotgan login va ro'yxatdan o'tish formalar kirilgan ma'lumotlarni saqlaydi.

Demo bir xil manbali lokal saqlashda orqa tomonni simulyatsiya qiladi, akkauntlar ro'yxati faqat raqamli ID, login holati va login ushni umumiy ishlatadi. Telefon raqami alohida `webc:phone:auth-demo` dan foydalanadi, «Demo ni tiklash» ni bossangiz tozalanadi. Laqab va parol faqat joriy sahifa xotirasida saqlanadi, boshqa sahifalar o'z-o'zidan yaratilgan akkauntni «Demo foydalanuvchi» deb ko'rsatadi. Rasmiy ulashda `setBroadcast` orqali broadcast kanalini sozlang.

## Login va akkaunt boshqaruvi

- Joriy akkaunt doim birinchi o'rinda. Akkaunt qatoriga yoki o'ngga strelkaga bossangiz shu akkauntga kirishadi. Chiqqan akkauntga bossangiz qayta login qilish mumkin.
- Desktopda akkaunt qatoriga sichqoncha keltirilganda yoki klaviatura orqali fokus qilinganda, avatar joyida amal tugmalari ko'rsatiladi. Sensor ekranda amal tugmalari doim ko'rinadi. Akkaunt o'ng tomonidagi tushiruvchi uchburchakni bosib «Chiqish» ni tanlasangiz shu akkaundan chiqasiz. Savatni bossangiz chiqqan akkauntning ko'rsatish yodlanishini o'chirish mumkin.
- Ro'yxat pastki o'ng tomondagi «Barchasidan chiqish» barcha lokal akkauntlardan chiqadi, yodlanish saqlanadi. Barchasidan chiqqandan keyin faqat «Akkaunt qo'shish» ko'rsatiladi.
- Akkauntlar ko'p bo'lsa, ro'yxat ko'rinish maydoni balandligining 40% dan oshmaydi, g'altak, sensor yoki slayder orqali ko'rish mumkin.
- Chap tomondagi «Akkaunt qo'shish» ni bossangiz login formasi ochiladi, chap yuqoridagi orqaga strelkani bossangiz akkauntlar ro'yxatiga qaytasiz. Ro'yxatdan o'tish yoki tiklash ikki xil uslda bo'lsa, formadagi orqaga strelka avval tanlash sahifasiga, so'ngra asl login ushiga qaytadi. SMS login'dan ro'yxatdan o'tishga o'tgandan keyin orqaga qaytsangiz telefon raqami saqlanadi, tasdiqlash kodi tozalanadi.
- Uchinchi tomon tugmalari mavjud kenglik bo'yicha bitta qatorda joylashadi. Joy yetarli bo'lmasa «Boshqa login ushlari» ni bossangiz ikonka paneli ochiladi, strelka tugmalari orqali platformani tanlang, Enter bosib login qiling.
- Email va telefon orqali kirish oʻrtasida almashish mumkin. Almashishda email manzil va telefon raqami saqlanadi, parol va tasdiqlash kodi tozalanadi. Parolni qayta oʻrnatish muvaffaqiyatli boʻlgach, mos kanaldagi parol orqali kirishga qaytadi.
