# Giriş vəziyyəti və plaginlərin qeydiyyatı

`user` interfeysiz, stilsiz, sırf skript əsaslı infrastrukturdur; [Auth](../Auth/) və qoşula bilən giriş komponentləri ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) hesab vəziyyətinin, sekmələr arası yayımın və protokol sabitlərinin ortaq istifadəsi üçün nəzərdə tutulub.

## Ümumi vəziyyət və sessiya interfeysləri

- `USER_ID`: cari daxil olmuş istifadəçi ID-si; daxil olunmadıqda `0`
- `USER`: cari istifadəçi sətiri massiv `[uid, name, state, via, account?, avatar?]`; daxil olunmadıqda `null`
- `USER_LI`: lokal hesab siyahısının anlık surəti
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: hesabın backend interfeysinə bağlanma
- `onAuth(renderUser, showError?)`: hesab dəyişikliklərinə abunə olma; ilk abunə zamanı dərhal sorğu işə salınır və ən son anlık surət təkrar təqdim edilir
- `authRefresh()`: cari hesabın anlık surətini yeniləyir və eyni mənşəli sekmələrə bildiriş göndərir
- `setBroadcast(name)`: `BroadcastChannel` vasitəsilə
- `use(...plugin_li)`：Plugin ID-sinə əsasən plugin qeydiyyatdan keçirilir və ya əvəz olunur, yalnız öz qeydiyyatını ləğv edən təmizləmə funksiyası qaytarılır
- `pluginLi()` / `onPlugin(fn)`：Hazırda qeydiyyatdan keçmiş plugin siyahısını oxuyur və ya ona abunə olur
- `sessionNew(onState?)`：Tam təcrid olunmuş sessiya və plugin qeydiyyat nümunəsi yaradılır; nümayiş və çoxnümunəli ssenarilər üçün nəzərdə tutulub

## Protokol sabitləri

Bütün vəziyyət kodları, rejim nömrələri və massiv indeks sabitləri vahid şəkildə `./ui/user/_.js` faylından idxal edilir; sırf massiv demətləri vasitəsilə kommunikasiya tətbiq olunur, obyekt interfeysi yoxdur:

- Nəticə və vəziyyətlər: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Rejim və plugin nömrələri: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugin növləri: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Hesab sətirinin indeksləri: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
