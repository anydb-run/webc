# Log Masuk, Pendaftaran & Pertukaran Akaun Berganda

Jalankan `webc add Auth`, dan jalankan `webc add UserConf` jika halaman tetapan terbina dalam diperlukan. Pasangkan antara muka pengurusan akaun terlebih dahulu, kemudian pilih kaedah log masuk yang hendak dibuka. E-mel, kata laluan telefon, SMS, dan pengesahan pihak ketiga boleh didayakan secara bebas.

Status akaun boleh dilanggan secara bebas. Borang dan senarai akaun hanya dimuatkan apabila kotak log masuk dibuka atau papanan terbenam dipasang; semasa menunggu, `Load` dipaparkan. Selepas tetingkap modals ditutup, modul lewat tidak akan dipasang.

## Inisialisasi Pengurusan Akaun

Lima parameter pertama `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` ialah fungsi yang disediakan oleh aplikasi. Dalam contoh, `initSettings` ialah `init` bagi [UserConf](https://webc.site/zh/ui/UserConf). Parameter keenam ialah fungsi pemasangan halaman tetapan; jika dikosongkan, pintasan tetapan disembunyikan. Parameter ketujuh ialah alamat Markdown persetujuan pengguna. Jika hanya persetujuan diperlukan, hantar `undefined` pada kedudukan keenam.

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

## Tetapan Akaun

Menu operasi untuk akaun semasa dan akaun lain yang sedang log masuk boleh memaparkan 「Tetapan」. Setelah diklik, profil akaun yang dipilih dibuka dalam lapisan tetingkap yang sama, mengekalkan identiti log masuk semasa. Tetingkap kiri atas kembali ke senarai, butang tutup di bahagian bawah menamatkan tetingkap modals. Akaun yang telah dilog keluar tidak mempunyai pintasan tetapan.

`settings(dom, uid, refresh, onBack)` dipasang mengikut ID pengguna dan memulangkan fungsi nyahpemasangan. Halaman tetapan tersuai memanggil `onBack()` untuk kembali ke senarai akaun. Selepas profil disimpan dengan jayanya, panggil `refresh()` untuk mengemas kini senarai akaun. Menggunakan [UserConf](https://webc.site/zh/ui/UserConf), anda boleh menambah avatar, nama pengguna, beberapa e-mel, beberapa nombor telefon, kata laluan, dan medan tersuai mengikut urutan. Dalam demonstrasi, kod pengesahan ialah `123456`, dan kata laluan asal ialah `demo`. Perubahan hanya disimpan dalam halaman semasa.

## Apa Yang Dipulangkan Apabila Log Masuk Berjaya

Selepas log masuk berjaya melalui e-mel, kata laluan telefon, kod pengesahan SMS, atau log masuk pihak ketiga, semua memulangkan `[uid, name]`. Pendaftaran dan log masuk, serta pertukaran akaun, juga memulangkan dua nilai ini. `uid` ialah ID pengguna integer positif yang diagihkan oleh pelayan, dan `name` ialah rantaian nama panggilan. Antara muka memaparkan nama panggilan, manakala operasi akaun sentiasa menggunakan `uid`.

- `loginEmail(email, password)` memulangkan `[1, 'Mira']` apabila berjaya.
- Apabila `loginPhone(phone, password)` dan `loginSms(phone, code)` log masuk ke akaun yang sama, kedua-duanya memulangkan `[4, 'Noah']`.
- `authorize(type_id, uid)` apabila pengesahan WeChat berjaya, sebagai contoh memulangkan `[1042, '林夏']`.

Di atas ialah data demonstrasi. Semua balikan pelayar belakang boleh memulangkan keputusan secara langsung, atau memulangkan Promise yang tertafsir kepada keputusan tersebut. Apabila log masuk berjaya, pelayan harus telah membina sesi, dan paultan `accountLi()` seterusnya dapat membaca `uid` dan `name` yang sama, dengan status baris tersebut sebagai `CURRENT`.

## Apa Yang Dipulangkan Oleh Senarai Akaun

`accountLi()` memulangkan array baris akaun, dengan format setiap baris `[uid, name, state, method, account?, avatar?]`. Apabila tiada rekod, `[]` dipulangkan. Apabila pertanyaan gagal, ralat dilemparkan dan antara muka menyediakan pilihan cuba semula.

```js
const rows = [
  [1042, '林夏', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` dan `name` sepadan dengan keputusan log masuk. Setiap pengguna satu baris. Apabila nombor telefon yang sama diubah daripada log masuk kata laluan ke log masuk SMS, `method` pada baris asal dikemas kini.
- `state` menunjukkan status akaun. `CURRENT`（2）ialah akaun semasa, `SIGNIN`（1）ialah akaun log masuk lain, `EXITED`（0）ialah akaun yang telah dilog keluar. Paling banyak satu baris ialah akaun semasa.
- `method` ialah nombor pengenalan kaedah log masuk. E-mel ialah `EMAIL`（1）, kata laluan telefon ialah `PHONE`（5）, SMS ialah `SMS`（4）. Untuk log masuk pihak ketiga, masukkan terus ID platform dalam `setProvider`.
- `account` ialah rantaian e-mel atau nombor telefon, untuk paparan senarai dan pengisian semula semasa log masuk semula. Nombor telefon mengekalkan kod wilayah dan sifar pendahulu. Apabila akaun sama dengan nama panggilan, hanya dipaparkan sekali.
- `avatar` ialah alamat imej [avatar](https://webc.site/zh/ui/Avatar) pilihan. Untuk akaun pihak ketiga dengan avatar, ruangan kelima diisi rantaian kosong; tanpa avatar, boleh ditamatkan terus pada ruangan keempat. Apabila alamat tidak dihantar atau pemuatan gagal, avatar, huruf pertama nama panggilan, atau imej placeholder tidak dipaparkan. Avatar terletak di hujung baris, dan avatar untuk akaun yang telah dilog keluar dipaparkan dalam warna kelabu.

Sebagai contoh dalam `[1042, '林夏', CURRENT, 15]`, `1042` mengenal pasti pengguna, dan `15` mengenal pasti WeChat. Pelayar belakang hanya memulangkan ID platform; senarai dan butang log masuk perkongsian nama platform daripada `setProvider`, paparan Cina memaparkan 「微信」, paparan Inggeris memaparkan 「WeChat」. Antara muka tidak memaparkan ID pengguna atau ID platform.

## Pertukaran, Log Keluar & Penyingkiran

- `switchAccount(uid)` bertukar ke akaun yang telah log masuk atau masuk ke akaun semasa, memulangkan `[uid, name]` apabila berjaya.
- `signout(uid)` log keluar satu akaun, memulangkan `ACCEPTED` apabila berjaya, mengekalkan baris tersebut dan mengubah status kepada `EXITED`.
- `signoutAll()` log keluar semua akaun pada peranti ini, memulangkan `ACCEPTED` apabila berjaya, mengekalkan semua rekod.
- `forget(uid)` menyahsuai rekod paparan akaun yang telah dilog keluar daripada senarai peranti ini di pelayan, memulangkan `ACCEPTED` apabila berjaya. Pengguna masih boleh log masuk semula.

Nilai `ACCEPTED` ialah `1`. Apabila operasi di atas ditolak, `REJECTED`（0）dipulangkan; apabila permintaan tidak dijangka, ralat dilemparkan. Semasa operasi, butang memaparkan animasi [Load](https://webc.site/zh/ui/Load) pada kedudukan asalnya. Selepas berjaya, senarai dipaultan semula; apabila gagal, cuba semula dibenarkan.

Menutup tetingkap modals hanya menamatkan menunggu antara muka. Operasi log masuk, pendaftaran, set semula kata laluan, pertukaran, log keluar, dan penyingkiran yang telah dihantar akan terus dilaksanakan. Selepas perubahan sesi berjaya, Auth akan mengemas kini senarai akaun yang masih dilanggan dan memaklumkan tab lain. Hanya balikan `send` untuk menghantar kod pengesahan menerima `AbortSignal`.

## Dayakan Kaedah Log Masuk Mengikut Keperluan

Setiap saluran dikonfigurasikan sekali. Kegagalan pengesahan log masuk mengembalikan `REJECTED` (0), akaun belum didaftarkan mengembalikan `NOT_REGISTERED` (-1), ralat dibuang apabila berlaku anomali permintaan. Semua pemalar diimport dari `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` mengaktifkan log masuk e-mel dan kata laluan.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` menyelaraskan konfigurasi log masuk SMS dan kata laluan telefon.
- Hanya kata laluan telefon boleh dipanggil melalui `setSms(undefined, loginPhone)`. Hanya SMS boleh dipanggil melalui `setSms(loginSms, undefined, sendSms)`. Halaman log masuk menggunakan [TabLine](https://webc.site/zh/ui/TabLine) untuk menukar saluran. Apabila kedua-dua cara log masuk telefon diaktifkan, pertukaran dilakukan melalui [DropChoice](https://webc.site/zh/ui/DropChoice) di sebelah "Log Masuk Telefon". Tajuk kekal tidak berubah, anak panah menunjukkan cara semasa. Nombor telefon dikekalkan, kata laluan dan kod pengesahan dikosongkan.
- Pengkonfigurasian semula akan menggantikan seluruh saluran. Memanggil `offEmail()`, `offSms()` atau `offProvider()` boleh masing-masing mendaftarkan keluar keseluruhan kumpulan callback.

## Kod Negara Telefon

Log masuk kata laluan telefon, log masuk SMS, pendaftaran dan set semula kata laluan berkongsi [InputPhone](https://webc.site/zh/ui/InputPhone). Anda boleh masukkan kod negara, nama wilayah atau kod wilayah dua huruf untuk menapis, atau tampal nombor lengkap di ruang nombor telefon. Nombor dan kod negara yang telah diisi dikekalkan apabila cara log masuk atau bahasa antara muka ditukar.

Auth memanggil `setName('auth')`, menyimpan nombor telefon, kod negara dan wilayah yang terakhir dimasukkan ke dalam `webc:phone:auth` pada localStorage peranti ini. Disinkronkan antara tab sama asal; kata laluan dan kod pengesahan tidak disimpan. Apabila log masuk semula dengan akaun tertentu, nombor akaun tersebut diberi keutamaan untuk diisi semula. Tiada rekod, kod negara lalai dijangka berdasarkan bahasa antara muka semasa. Kosongkan nombor telefon tetapi kekalkan kod negara. Orang lain di peranti berkongsi juga boleh melihat nombor yang disimpan.

Semua callback telefon menerima rentetan dengan tanda tambah dan kod negara. Sebagai contoh, pilih +86 dan isi `13800000000`, semasa menghantar panggil `sendSms(SMS, '+8613800000000', signal)`, semasa pengesahan panggil `loginSms('+8613800000000', '123456')`. Senarai akaun juga diisi semula dalam format ini. Tukar kod negara akan mengosongkan kod pengesahan; tukar kembali ke nombor asal boleh meneruskan kiraan muktamat penghantaran semula yang asal.

## Pendaftaran dan Set Semula Kata Laluan

E-mel dan telefon berkongsi format callback berikut. `account` ialah e-mel atau nombor telefon bagi saluran semasa, `code` ialah rentetan kod pengesahan dengan sifar terdahulu dikekalkan. Gagal pengesahan mengembalikan `REJECTED`, ralat dibuang apabila berlaku anomali permintaan.

- `send(kind, account, signal)` apabila berjaya mengembalikan bilangan saat ke penghantaran yang dibenarkan seterusnya. Demo secara lalai mengembalikan `60`; apabila disambungkan secara rasmi, ikut bilangan saat yang dikembalikan oleh pelayan. `kind` ialah SMS log masuk `SMS` (4), pendaftaran `SIGNUP` (2) atau set semula kata laluan `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) mengira masa mengikut kegunaan, saluran dan akaun masing-masing; butang hantar dilumpuhkan semasa penghantaran dan semasa kiraan muktamat.
- `reset(account, newPassword, code)` apabila berjaya mengembalikan `ACCEPTED`. Saluran ini memerlukan konfigurasi penghantaran kod pengesahan dan log masuk kata laluan serentak. Setelah berjaya, kembali ke halaman log masuk kata laluan saluran tersebut.
- `signup(account, name, password, code)` mendaftarkan dan log masuk, apabila berjaya mengembalikan `[uid, name]`. Saluran ini memerlukan konfigurasi penghantaran kod pengesahan. Apabila log masuk mengembalikan `NOT_REGISTERED`, boleh memasuki alur pendaftaran. Apabila hanya pendaftaran diaktifkan, boleh panggil `setEmail(loginEmail, send, undefined, signup)`.
- Apabila butang daftar atau set semula kata laluan diketik, laluan ditentukan berdasarkan saluran yang tersedia untuk operasi semasa. Jika kedua-dua disokong, pilih nombor telefon atau e-mel dahulu; jika hanya satu, isi terus; jika tiada saluran tersedia, sembunyikan laluan. Selepas kembali ke halaman pilihan, e-mel dan nombor telefon masing-masing dikekalkan. Kotak kata laluan menggunakan semula [InputPassword](https://webc.site/zh/ui/InputPassword).
- Apabila `agreementUrl` disediakan, "Perjanjian Pengguna" dipaparkan di bawah butang daftar. Selepas diketik, dokumen dibuka melalui [BoxMd](https://webc.site/zh/ui/BoxMd); `$LANG` dalam alamat akan diganti dengan bahasa semasa. Selepas menutup perjanjian, borang asal dan kiraan muktamat kod pengesahan dikekalkan. Jika alamat diabaikan, seluruh baris disembunyikan.

## Log Masuk Pihak Ketiga

`setProvider(authorize, provider_li)` memaparkan platform mengikut urutan senarai. Callback pengesahan ialah `authorize(type_id, uid)`.

- Apabila butang platform diketik, `uid` ialah `0`. Apabila mengesahkan semula dari akaun yang telah log keluar, hantar ID pengguna digital baris tersebut untuk membezakan beberapa akaun pada platform yang sama.
- Pengesahan berjaya mengembalikan `[uid, name]`. Sebagai contoh, apabila pengguna "Lin Xia" log masuk melalui WeChat, baris utama memaparkan "Lin Xia", baris kedua memaparkan "WeChat".
- Apabila pengguna membatalkan pengesahan, terus `return` atau kembalikan `null`. Tetingkap kekal pada halaman asal, kandungan yang telah diisi dan pesan asal, boleh cuba semula. Hanya apabila `NOT_REGISTERED` dikembalikan secara eksplisit barulah alur pendaftaran dimasuki mengikut konfigurasi.
- ID jenis platform sepadan dengan `method` dalam rekod akaun pelayan, gunakan integer positif yang tidak berulang dan mengelak `1` hingga `5`.

```js
const offProvider = setProvider(authorize, [
  ['Akaun Syarikat', 'CompanyLogin', 21],
  ['Rakan Kongsi', 'PartnerLogin', 22]
])
```

Setiap baris ialah `[nama paparan, kelas CSS, ID jenis]`. Ikon menggunakan latar belakang SVG. Nama kelas yang sama digunakan serentak untuk butang dalam [DropBar](https://webc.site/zh/ui/DropBar) dan panel timbul [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` menyediakan senarai contoh sembilan platform dan import gaya yang disertakan. Boleh memilih, menyusun, dan mengubah suai ID mengikut keperluan perniagaan. Untuk penyesuaian penuh, cukup import `setProvider` dan sediakan gaya sendiri.

## Sesi dan Selar

- `onAuth(renderUser, showError?)` menanya akaun pada langganan pertama, kemudian menghantar ID pengguna semasa dan senarai kepada `renderUser(uid, rows)`. Apabila tiada akaun semasa, ID ialah `0`. Kegagalan pertanyaan hanya memanggil `showError(error)`. Kedua-dua balikan tidak memerlukan nilai return.
- `setBroadcast('app:auth')` mengaktifkan penyelarasan tab sumber sama. Saluran hanya menghantar makluman muat semula, setiap halaman bertanya akaun sendiri. Setelah aplikasi mengubah sesi di tempat lain, panggil `await authRefresh()`. Ia menunggu pembaruan ini selesai, senarai disampaikan melalui `onAuth`.
- `init`, `onAuth` dan setiap `setXxx` mengembalikan fungsi pembersihan bebas. Apabila keluar halaman, panggil `offWatch()` untuk membatalkan langganan. Apabila menukar aplikasi, panggil `offAccounts()`, `offEmail()` dll. untuk melepaskan konfigurasi.
- Untuk instans log masuk terasing, gunakan output bernama `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` mengembalikan array balikan saluran tersebut, `providerLi()` mengembalikan `[fungsi kebenaran, senarai platform]`, `renderAvatar` merender avatar akaun, `phone_name` ialah nama draf nombor telefon. Mengembalikan `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` bagi instans bebas; output lalai modul berkongsi instans peringkat aplikasi dengan `setEmail`, `setSms`, `setProvider`.

## Dialog dan Pemandangan Tersemat

`authOpen(dom?)` sudah terikat [Box](https://webc.site/zh/ui/Box), secara lalai dipasang pada nod akar halaman. Log masuk atau pertukaran berjaya mengembalikan `[uid, name]`, penutupan, pembatalan atau belum diinisialisasi mengembalikan `false`. Fokus dipulihkan setelah ditutup. Jika dialog perlu ditutup secara manual semasa pembongkaran halaman, panggil `const [result, close] = authDialog(dom)`, gunakan `await result` untuk memperoleh keputusan yang sama.

Untuk pemandangan tersemat, gunakan output lalai `Auth`. Panggil `const unmount = Auth(dom, onDone)` untuk pemasangan, balikan pilih `onDone([uid, name])` dilaksanakan pada kejayaan. Keluar halaman, panggil `unmount()`.

## Akaun dan Kata Laluan Demo

Demo tidak disambungkan ke perkhidmatan sebenar, sila jangan masukkan kata laluan sebenar. Klik「Set Semula Demo」untuk memulihkan akaun asal.

- Mira · `mira@example.com` · kata laluan `demo` · akaun semasa
- Kai · `kai@example.com` · kata laluan `demo` · telah log masuk, klik untuk bertukar
- Alex · `demo@example.com` · kata laluan `demo` · telah logout, klik untuk log masuk semula
- Pada halaman log masuk e-mel, masukkan `new@example.com` dan mana-mana kata laluan demo, setelah hantar pilih「Daftar melalui e-mel」, e-mel telah diisi, nama dan kata laluan ditentukan sendiri. Untuk log masuk telefon, pilih +86 dan masukkan `13800000000`, kata laluan `demo`, boleh juga bertukar ke log masuk SMS. Kod pengesahan demo untuk pendaftaran, set semula kata laluan dan log masuk SMS semuanya `123456`. Semasa penghantaran, hanya animasi Load dipaparkan, butang hantar dilumpuhkan semasa penghantaran dan dalam kiraan detik 60 saat hantar semula. Setelah penghantaran berjaya, butang memaparkan「Kod pengesahan dihantar」dan baki saat, ruangan input boleh terus diisi.
- Log masuk akaun pihak ketiga menyediakan Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab dan Facebook. Klik anak panah rantaian untuk mengalami cara log masuk lain. Pengguna demo WeChat ialah「Lin Xia」. Penukaran bahasa hanya mengubah nama paparan platform. Semua kebenaran ialah simulasi tempatan.

## Penyelarasan Pelbagai Tab

Buka dua halaman demo pada pelayar yang sama, masing-masing buka senarai akaun. Pada halaman pertama, bertukar ke Kai, akaun semasa pada halaman kedua akan diselaraskan ke atas. Cuba juga logout atau hapus akaun. Borang log masuk dan pendaftaran yang sedang diisi akan mengekalkan input.

Demo menggunakan storan setempat sumber sama untuk mensimulasikan latar belakang, senarai akaun hanya berkongsi ID nombor, status log masuk dan kaedah log masuk. Nombor telefon menggunakan `webc:phone:auth-demo` secara berasingan, klik「Set Semula Demo」untuk mengosongkan. Nama dan kata laluan hanya disimpan dalam memori halaman semasa, halaman lain akan memaparkan akaun bina sendiri sebagai「Pengguna Demo」. Untuk sambungan rasmi, gunakan `setBroadcast` untuk mengkonfigurasikan saluran siaran.

## Log Masuk dan Pengurusan Akaun

- Akaun semasa sentiasa berada di tempat pertama. Klik baris akaun atau anak panah ke kanan untuk masuk ke akaun tersebut. Klik akaun yang telah logout untuk log masuk semula.
- Pada hujung meja, semasa hover atau fokus papan kekunci pada baris akaun, butang tindakan dipaparkan pada tempat asal avatar. Pada peranti skrin sentuh, butang tindakan sentiasa kelihatan. Klik segitiga rantaian di sebelah kanan akaun, pilih「Logout」untuk keluar dari akaun tersebut. Klik tong sampah untuk membuang rekod paparan akaun yang telah logout.
- 「Logout Semua」di kanan bawah senarai akan logout semua akaun pada mesin ini, mengekalkan rekod. Setelah logout semua, hanya「Tambah Akaun」dipaparkan.
- Apabila akaun banyak, senarai mengambil setinggi 40% ketinggian paparan, boleh menggunakan roda skrol, sentuhan atau drag bar skrol untuk menatal.
- Klik「Tambah Akaun」di sebelah kiri untuk masuk ke borang log masuk, klik anak panah balik di sudut kiri atas untuk kembali ke senarai akaun. Apabila pendaftaran atau set semula mempunyai dua kaedah, anak panah balik borang akan kembali ke halaman pemilihan dahulu, kemudian kembali ke kaedah log masuk asal. Selepas log masuk SMS bertukar ke pendaftaran dan kembali, nombor telefon dikekalkan, kod pengesahan dikosongkan.
- Butang log masuk pihak ketiga disusun dalam satu baris mengikut lebar yang boleh digunakan. Apabila ruang tidak mencukupi, klik「Lebih Banyak Kaedah Log Masuk」untuk melapangkan panel ikon, gunakan anak panah untuk memilih platform, tekan Enter untuk log masuk.
- Pertukaran antara log masuk e-mel dan log masuk telefon boleh dilakukan. Semasa pertukaran, e-mel dan nombor telefon dikekalkan, manakala kata laluan dan kod pengesahan dikosongkan. Setelah kata laluan berjaya diset semula, kembali ke log masuk kata laluan pada saluran yang berkaitan.
