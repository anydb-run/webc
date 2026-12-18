# Login, Pendaftaran, dan Beralih Antar Akun

Jalankan `webc add Auth`; jika memerlukan halaman pengaturan bawaan, jalankan juga `webc add UserConf`. Pertama, tautkan antarmuka manajemen akun, lalu pilih metode login yang akan dibuka. Email, kata sandi ponsel, SMS, dan otorisasi pihak ketiga dapat diaktifkan secara terpisah.

Status akun dapat dilanggan secara independen. Formulir dan daftar akun hanya dimuat saat kotak login dibuka atau tampilan tertanam dipasang; saat menunggu, tampilkan `Load`. Setelah pop-up ditutup, modul yang terlambat tidak akan dipasang.

## Inisialisasi Manajemen Akun

Lima parameter pertama dari `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` adalah fungsi yang disediakan oleh aplikasi. Dalam contoh, `initSettings` adalah `init` dari [UserConf](https://webc.site/zh/ui/UserConf). Parameter keenam adalah fungsi pemasangan halaman pengaturan; jika dihilangkan, tautan pengaturan akan disembunyikan. Parameter ketujuh adalah alamat Markdown perjanjian pengguna. Jika hanya perlu perjanjian, kirim `undefined` sebagai parameter keenam.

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

## Pengaturan Akun

Menu operasi untuk akun saat ini dan akun lain yang sudah login dapat menampilkan「Pengaturan」. Setelah diklik, profil akun yang dipilih dibuka di lapisan pop-up yang sama, dengan identitas login saat ini tetap dipertahankan. Tombol kembali di pojok kiri atas akan mengembalikan ke daftar, sedangkan tombol tutup di bagian bawah akan menutup pop-up. Akun yang sudah keluar tidak memiliki tautan pengaturan.

`settings(dom, uid, refresh, onBack)` memasang berdasarkan ID pengguna dan mengembalikan fungsi pelepasan. Halaman pengaturan kustom memanggil `onBack()` untuk kembali ke daftar akun. Setelah data berhasil disimpan, panggil `refresh()` untuk memperbarui daftar akun. Dengan menggunakan [UserConf](https://webc.site/zh/ui/UserConf), Anda dapat menambahkan avatar, nama pengguna, beberapa email, beberapa nomor ponsel, kata sandi, dan kolom kustom secara berurutan. Dalam demo, kode verifikasi yang digunakan adalah `123456`, dengan kata sandi asli `demo`. Perubahan hanya disimpan di halaman saat ini.

## Apa yang Dikembalikan Setelah Login Berhasil

Setelah login berhasil menggunakan email dan kata sandi, kata sandi ponsel, kode verifikasi SMS, atau pihak ketiga, semuanya mengembalikan `[uid, name]`. Pendaftaran dan login, serta peralihan akun juga mengembalikan dua nilai ini. `uid` adalah ID pengguna berupa bilangan bulat positif yang dialokasikan oleh server, sedangkan `name` adalah string nama panggilan. Antarmuka menampilkan nama panggilan, tetapi operasi akun selalu menggunakan `uid`.

- `loginEmail(email, password)` berhasil mengembalikan `[1, 'Mira']`.
- `loginPhone(phone, password)` dan `loginSms(phone, code)` saat login ke akun yang sama, keduanya mengembalikan `[4, 'Noah']`.
- `authorize(type_id, uid)` saat otorisasi WeChat berhasil, misalnya mengembalikan `[1042, '林夏']`.

Data di atas adalah data demo. Semua callback backend dapat langsung mengembalikan hasil, atau mengembalikan Promise yang diurai menjadi hasil tersebut. Saat login berhasil, server seharusnya sudah membuat sesi; kueri `accountLi()` berikutnya dapat membaca `uid` dan `name` yang sama, dengan status baris tersebut adalah `CURRENT`.

## Apa yang Dikembalikan oleh Daftar Akun

`accountLi()` mengembalikan array baris akun, dengan format setiap baris `[uid, name, state, method, account?, avatar?]`. Jika tidak ada catatan, mengembalikan `[]`. Jika kueri gagal, error dilempar dan antarmuka menyediakan tombol coba lagi.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` dan `name` konsisten dengan hasil login. Setiap pengguna memiliki satu baris. Jika nomor ponsel yang sama beralih dari login kata sandi ke login SMS, `method` pada baris asli akan diperbarui.
- `state` menunjukkan status akun. `CURRENT` (2) adalah akun saat ini, `SIGNIN` (1) adalah akun lain yang sudah login, dan `EXITED` (0) adalah akun yang sudah keluar. Paling banyak hanya ada satu baris sebagai akun saat ini.
- `method` adalah nomor numerik dari metode login. Email adalah `EMAIL` (1), kata sandi ponsel adalah `PHONE` (5), dan SMS adalah `SMS` (4). Untuk login pihak ketiga, langsung isi dengan ID platform dari `setProvider`.
- `account` adalah string email atau nomor ponsel, yang digunakan untuk tampilan daftar dan pengisian ulang saat login kembali. Nomor ponsel tetap mempertahankan kode area dan nol di depan. Jika akun dan nama panggilan sama, hanya ditampilkan sekali.
- `avatar` adalah alamat gambar [avatar](https://webc.site/zh/ui/Avatar) opsional. Untuk akun pihak ketiga yang memiliki avatar, kolom kelima diisi dengan string kosong; jika tidak ada avatar, baris dapat diakhiri langsung di kolom keempat. Jika alamat tidak dikirim atau gagal dimuat, avatar, inisial nama panggilan, atau gambar placeholder tidak akan ditampilkan. Avatar berada di akhir baris, dan avatar untuk akun yang sudah keluar ditampilkan dalam warna abu-abu.

Misalnya, dalam `[1042, 'Lin Xia', CURRENT, 15]`, `1042` mengidentifikasi pengguna dan `15` mengidentifikasi WeChat. Backend hanya mengembalikan ID platform. Daftar dan tombol login menggunakan nama platform yang sama dari `setProvider`, yang ditampilkan sebagai "Weixin" dalam bahasa Tionghoa dan "WeChat" dalam bahasa Inggris. Antarmuka tidak menampilkan ID pengguna maupun ID platform.

## Beralih, Keluar, dan Menghapus

- `switchAccount(uid)` beralih ke akun yang sudah login atau masuk ke akun saat ini; jika berhasil, mengembalikan `[uid, name]`.
- `signout(uid)` keluar dari satu akun; jika berhasil, mengembalikan `ACCEPTED`, mempertahankan baris tersebut dan mengubah statusnya menjadi `EXITED`.
- `signoutAll()` keluar dari semua akun di perangkat ini; jika berhasil, mengembalikan `ACCEPTED` dan mempertahankan semua catatan.
- `forget(uid)` menghapus catatan tampilan akun yang sudah keluar dari daftar lokal di server; jika berhasil, mengembalikan `ACCEPTED`. Pengguna masih dapat login kembali.

Nilai `ACCEPTED` adalah `1`. Jika operasi di atas ditolak, mengembalikan `REJECTED` (0); jika terjadi pengecualian permintaan, error dilempar. Selama operasi, animasi [Load](https://webc.site/zh/ui/Load) ditampilkan di posisi tombol. Setelah berhasil, daftar akan dikueri ulang; jika gagal, pengguna dapat mencoba lagi.

Menutup pop-up hanya menghentikan penantian di antarmuka. Operasi login, pendaftaran, pengaturan ulang kata sandi, peralihan, keluar, dan penghapusan yang sudah dikirim akan tetap dieksekusi. Setelah perubahan sesi berhasil, Auth akan menyegarkan daftar akun yang masih berlangganan dan memberitahu tab lain. Hanya callback `send` untuk mengirim kode verifikasi yang menerima `AbortSignal`.

## Mengaktifkan Metode Login Sesuai Kebutuhan

Setiap kanal dikonfigurasi sekali. Kegagalan verifikasi login mengembalikan `REJECTED` (0), akun yang belum terdaftar mengembalikan `NOT_REGISTERED` (-1), dan keculian pada permintaan akan melemparkan error. Semua konstanta diimpor dari `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` mengaktifkan login email dengan kata sandi.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` mengonfigurasi login SMS dan kata sandi ponsel secara terpadu.
- Jika hanya menggunakan kata sandi ponsel, panggil `setSms(undefined, loginPhone)`. Jika hanya menggunakan SMS, panggil `setSms(loginSms, undefined, sendSms)`. Halaman login menggunakan [TabLine](https://webc.site/zh/ui/TabLine) untuk beralih antar kanal. Ketika kedua metode login ponsel diaktifkan, beralih melalui [DropChoice](https://webc.site/zh/ui/DropChoice) di samping「Login Ponsel」. Judul tetap tidak berubah, panah menunjukkan metode saat ini. Nomor ponsel dipertahankan, kata sandi dan kode verifikasi dikosongkan.
- Konfigurasi ulang akan menggantikan seluruh kanal. Panggil `offEmail()`, `offSms()`, atau `offProvider()` untuk masing-masing membatalkan seluruh grup callback.

## Kode Area Ponsel

Login kata sandi ponsel, login SMS, pendaftaran, dan reset kata sandi bersama menggunakan [InputPhone](https://webc.site/zh/ui/InputPhone). Dapat memasukkan kode area, nama wilayah, atau kode wilayah dua digit untuk memfilter, atau menempelkan nomor lengkap di kolom nomor ponsel. Saat beralih metode login atau bahasa antarmuka, nomor dan kode area yang sudah diisi tetap dipertahankan.

Auth memanggil `setName('auth')` untuk menyimpan nomor ponsel, kode area, dan wilayah yang terakhir dimasukkan ke `webc:phone:auth` di localStorage lokal. Disinkronkan antar tab asal yang sama, tidak menyimpan kata sandi dan kode verifikasi. Saat login ulang ke akun tertentu, akun tersebut diprioritaskan untuk autofill. Tanpa catatan, kode area default disimpulkan dari bahasa antarmuka saat ini. Setelah nomor ponsel dikosongkan, kode area tetap dipertahankan. Orang lain di perangkat yang sama juga dapat melihat nomor yang tersimpan.

Semua callback ponsel menerima string dengan tanda plus dan kode area. Misalnya memilih +86 dan mengisi `13800000000`, saat mengirim memanggil `sendSms(SMS, '+8613800000000', signal)`, saat verifikasi memanggil `loginSms('+8613800000000', '123456')`. Daftar akun juga di-autofill dengan format tersebut. Setelah beralih kode area, kode verifikasi dikosongkan; kembali ke nomor semula dapat melanjutkan hitung mundur pengiriman ulang sebelumnya.

## Pendaftaran dan Reset Kata Sandi

Email dan ponsel berbagi format callback berikut. `account` adalah email atau nomor ponsel dari kanal saat ini, `code` adalah string kode verifikasi yang mempertahankan nol di depan. Kegagalan verifikasi mengembalikan `REJECTED`, dan keculian pada permintaan akan melemparkan error.

- `send(kind, account, signal)` saat berhasil mengembalikan jumlah detik hingga pengiriman berikutnya diizinkan. Demo secara default mengembalikan `60`; saat integrasi produksi, gunakan detik yang dikembalikan oleh server. `kind` adalah `SMS` (4) untuk login SMS, `SIGNUP` (2) untuk pendaftaran, atau `RESET` (3) untuk reset kata sandi. [InputCode](https://webc.site/zh/ui/InputCode) menghitung waktu terpisah berdasarkan penggunaan, kanal, dan akun; tombol kirim dinonaktifkan selama pengiriman dan hitung mundur.
- `reset(account, newPassword, code)` saat berhasil mengembalikan `ACCEPTED`. Kanal ini memerlukan konfigurasi pengiriman kode verifikasi dan login kata sandi secara bersamaan. Setelah berhasil, kembali ke halaman login kata sandi kanal tersebut.
- `signup(account, name, password, code)` mendaftar dan login, saat berhasil mengembalikan `[uid, name]`. Kanal ini memerlukan konfigurasi pengiriman kode verifikasi. Saat login mengembalikan `NOT_REGISTERED`, dapat masuk ke alur pendaftaran. Jika hanya pendaftaran yang diaktifkan, panggil `setEmail(loginEmail, send, undefined, signup)`.
- Saat mengklik pendaftaran atau reset kata sandi, pintu masuk ditentukan berdasarkan kanal yang tersedia untuk operasi tersebut. Jika keduanya didukung, pilih nomor ponsel atau email terlebih dahulu; jika hanya satu, langsung isi; jika tidak ada kanal yang tersedia, sembunyikan pintu masuk. Setelah kembali ke halaman pemilihan, email dan nomor ponsel masing-masing dipertahankan. Kotak kata sandi menggunakan [InputPassword](https://webc.site/zh/ui/InputPassword).
- Saat `agreementUrl` disediakan, "Perjanjian Pengguna" ditampilkan di bawah tombol pendaftaran. Saat diklik, dokumen dibuka melalui [BoxMd](https://webc.site/zh/ui/BoxMd), `$LANG` dalam alamat diganti dengan bahasa saat ini. Setelah menutup perjanjian, formulir dan hitung mundur kode verifikasi dipertahankan. Jika alamat dihilangkan, seluruh baris disembunyikan.

## Login Pihak Ketiga

`setProvider(authorize, provider_li)` menampilkan platform sesuai urutan daftar. Callback otorisasi adalah `authorize(type_id, uid)`.

- Saat mengklik tombol platform, `uid` bernilai `0`. Saat mengotorisasi ulang dari akun yang sudah logout, masukkan ID pengguna numerik dari baris tersebut untuk membedakan beberapa akun pada platform yang sama.
- Otorisasi berhasil mengembalikan `[uid, name]`. Misalnya, setelah pengguna "Lin Xia" login melalui WeChat, baris utama menampilkan "Lin Xia" dan baris kedua menampilkan "WeChat".
- Saat pengguna membatalkan otorisasi, langsung `return` atau kembalikan `null`. Pop-up mempertahankan halaman, isi formulir, dan pesan sebelumnya, sehingga dapat mencoba lagi. Hanya pengembalian eksplisit `NOT_REGISTERED` yang memicu alur pendaftaran sesuai konfigurasi.
- ID tipe platform harus konsisten dengan `method` dalam catatan akun di server, menggunakan bilangan bulat positif yang tidak berulang dan menghindari `1` hingga `5`.

```js
const offProvider = setProvider(authorize, [
  ['Akun Perusahaan', 'CompanyLogin', 21],
  ['Mitra', 'PartnerLogin', 22]
])
```

Setiap baris berupa `[Nama Tampilan, Nama Kelas CSS, ID Tipe]`. Ikon menggunakan gambar latar SVG. Nama kelas yang sama diterapkan pada tombol inline [DropBar](https://webc.site/zh/ui/DropBar) dan panel pop-up [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` menyediakan daftar contoh untuk sembilan platform dan mengimpor gaya yang menyertainya. Anda dapat memilih, mengurutkan, dan mengubah ID tipe sesuai kebutuhan bisnis. Untuk kustomisasi penuh, cukup impor `setProvider` dan berikan gaya Anda sendiri.

## Sesi dan Sinkronisasi

- `onAuth(renderUser, showError?)` membuat kueri akun saat pertama kali berlangganan, lalu meneruskan ID pengguna saat ini dan daftarnya ke `renderUser(uid, rows)`. Jika tidak ada akun saat ini, ID-nya adalah `0`. Jika kueri gagal, hanya `showError(error)` yang dipanggil. Kedua callback tidak perlu mengembalikan nilai.
- `setBroadcast('app:auth')` mengaktifkan sinkronisasi tab dengan origin yang sama. Saluran ini hanya mengirimkan notifikasi pembaruan, dan setiap halaman membuat kueri akunnya sendiri. Setelah aplikasi mengubah sesi di tempat lain, panggil `await authRefresh()`. Fungsi ini menunggu pembaruan kali ini selesai, dan daftarnya disampaikan melalui `onAuth`.
- `init`, `onAuth`, dan setiap `setXxx` mengembalikan fungsi pembersihan yang terpisah. Saat meninggalkan halaman, panggil `offWatch()` untuk membatalkan langganan. Saat beralih aplikasi, panggil `offAccounts()`, `offEmail()`, dan lainnya untuk melepaskan konfigurasi.
- Gunakan ekspor bernama `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` jika memerlukan instance login yang terisolasi. `methods(channel)` mengembalikan array callback untuk saluran tersebut, `providerLi()` mengembalikan `[fungsi otorisasi, daftar platform]`, `renderAvatar` merender avatar akun, dan `phone_name` adalah nama draf nomor ponsel. Fungsi ini mengembalikan `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` dari instance yang terpisah, sedangkan ekspor default modul berbagi instance tingkat aplikasi dengan `setEmail`, `setSms`, dan `setProvider`.

## Pop-up dan Penyematan

`authOpen(dom?)` telah terikat dengan [Box](https://webc.site/zh/ui/Box) dan secara default dipasang ke simpul root halaman. Jika login atau peralihan berhasil, fungsi ini mengembalikan `[uid, name]`; jika ditutup, dibatalkan, atau belum diinisialisasi, fungsi ini mengembalikan `false`. Fokus dipulihkan setelah ditutup. Jika pop-up perlu ditutup secara manual saat halaman dibongkar, panggil `const [result, close] = authDialog(dom)`, lalu gunakan `await result` untuk mendapatkan hasil yang sama.

Untuk penyematan, gunakan ekspor default `Auth`. Panggil `const unmount = Auth(dom, onDone)` untuk memasangnya. Jika berhasil, callback opsional `onDone([uid, name])` akan dijalankan. Saat meninggalkan halaman, panggil `unmount()`.

## Menampilkan Pop-up Secara Otomatis Saat Permintaan Memerlukan Login

Jalankan `webc add api` dan eksekusi [init(url)](https://webc.site/zh/ui/api) di titik masuk aplikasi. Konfigurasi default menangani `NeedSignin` melalui [Auth.hix](https://webc.site/zh/ui/Auth.hix). Permintaan serentak menggunakan satu pop-up yang sama, dan setiap permintaan mempertahankan kesalahan aslinya. Setelah login, pihak bisnis menentukan apakah permintaan perlu dicoba ulang. RPC tidak perlu dikonfigurasi jika hanya menggunakan kotak login mandiri.

Pertahankan nilai kembalian asli saat mengikat RPC login yang dihasilkan ke antarmuka akun. Antarmuka login harus mengizinkan pemanggilan oleh pengunjung.

```js
setEmail(loginRpc)
```

## Akun dan Kata Sandi Demo

Demo ini tidak terhubung ke layanan nyata, jadi jangan masukkan kata sandi asli. Klik 「Atur Ulang Demo」 untuk memulihkan akun awal.

- Mira · `mira@example.com` · Kata sandi `demo` · Akun saat ini
- Kai · `kai@example.com` · Kata sandi `demo` · Sudah login, klik untuk beralih
- Alex · `demo@example.com` · Kata sandi `demo` · Sudah keluar, klik untuk login kembali
- Di halaman login email, masukkan `new@example.com` dan kata sandi demo apa pun. Setelah dikirim, pilih 「Daftar melalui email」; email sudah terisi, sedangkan nama panggilan dan kata sandi dapat ditentukan sendiri. Untuk login dengan ponsel, pilih +86 dan masukkan `13800000000` dengan kata sandi `demo`, atau beralih ke login SMS. Kode verifikasi demo untuk pendaftaran, pengaturan ulang kata sandi, dan login SMS semuanya adalah `123456`. Selama pengiriman, hanya animasi Load yang ditampilkan, dan tombol kirim dinonaktifkan selama pengiriman serta hitung mundur 60 detik untuk pengiriman ulang. Setelah berhasil dikirim, tombol menampilkan 「Kode verifikasi telah dikirim」 dan sisa detik, sementara kolom input tetap dapat diisi.
- Login akun pihak ketiga mendukung Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab, dan Facebook. Klik panah tarik-turun untuk mencoba lebih banyak metode login. Pengguna demo WeChat adalah 「Lin Xia」. Peralihan bahasa hanya mengubah nama tampilan platform. Semua otorisasi disimulasikan secara lokal.

## Sinkronisasi Multi-tab

Buka dua halaman demo di browser yang sama, lalu buka daftar akun di masing-masing halaman. Di halaman pertama, beralihlah ke Kai; akun saat ini di halaman kedua akan tersinkronisasi dan dipindahkan ke posisi teratas. Coba juga keluar atau menghapus akun. Input pada formulir login dan pendaftaran yang sedang diisi akan tetap dipertahankan.

Demo ini menggunakan penyimpanan lokal dengan origin yang sama untuk menyimulasikan backend. Daftar akun hanya berbagi ID numerik, status login, dan metode login. Nomor ponsel menggunakan `webc:phone:auth-demo` secara terpisah dan dapat dihapus dengan mengeklik 「Atur Ulang Demo」. Nama panggilan dan kata sandi hanya disimpan di memori halaman saat ini, sedangkan halaman lain akan menampilkan akun yang dibuat sendiri sebagai 「Pengguna Demo」. Untuk integrasi produksi, gunakan `setBroadcast` untuk mengonfigurasi saluran siaran.

## Login dan Pengelolaan Akun

- Akun saat ini selalu berada di urutan pertama. Klik baris akun atau panah ke kanan untuk masuk ke akun tersebut. Klik akun yang sudah keluar untuk login kembali.
- Di desktop, saat kursor diarahkan ke baris akun atau baris tersebut difokuskan dengan keyboard, tombol tindakan akan muncul di posisi avatar. Di perangkat layar sentuh, tombol tindakan selalu terlihat. Klik segitiga tarik-turun di sisi kanan akun, lalu pilih 「Keluar」 untuk keluar dari akun tersebut. Klik ikon tempat sampah untuk menghapus catatan tampilan akun yang sudah keluar.
- Opsi 「Keluar Semua」 di kanan bawah daftar akan mengeluarkan semua akun di perangkat ini dengan tetap mempertahankan catatannya. Setelah semua akun keluar, hanya 「Tambah Akun」 yang ditampilkan.
- Jika jumlah akun banyak, daftar akan menempati maksimal 40% dari tinggi viewport. Anda dapat menjelajahinya menggunakan roda mouse, sentuhan, atau menyeret bilah gulir.
- Klik 「Tambah Akun」 di sisi kiri untuk membuka formulir login, lalu klik panah kembali di kiri atas untuk kembali ke daftar akun. Jika ada dua cara untuk mendaftar atau mengatur ulang, panah kembali di formulir akan kembali ke halaman pilihan terlebih dahulu, lalu ke metode login semula. Setelah beralih dari login SMS ke pendaftaran, nomor ponsel akan tetap tersimpan saat kembali, tetapi kode verifikasi akan dihapus.
- Tombol login pihak ketiga disusun dalam satu baris sesuai lebar yang tersedia. Jika ruang tidak mencukupi, klik 「Lebih Banyak Metode Login」 untuk membuka panel ikon, pilih platform dengan tombol panah, lalu tekan Enter untuk login.
- Login melalui email dan login melalui ponsel dapat saling diganti. Saat berganti, email dan nomor ponsel akan tetap disimpan, sedangkan kata sandi dan kode verifikasi akan dihapus. Setelah kata sandi berhasil diatur ulang, pengguna akan kembali ke halaman login dengan kata sandi untuk kanal yang bersangkutan.
