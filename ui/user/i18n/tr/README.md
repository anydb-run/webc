# Giriş durumu ve eklenti kaydı

`user`, [Auth](../Auth/) ve takılabilir giriş bileşenleri ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) ile hesap durumu, sekmeler arası yayın ve protokol sabitlerini paylaşmak için sunulan arayüzsüz, stillendirilmemiş, salt betik tabanlı bir altyapıdır.

## Global durum ve oturum arayüzleri

- `USER_ID`: Mevcut giriş yapmış kullanıcının kimliği; oturum açılmamışsa `0`
- `USER`: Mevcut kullanıcının satır dizisi `[uid, name, state, via, account?, avatar?]`; oturum açılmamışsa `null`
- `USER_LI`: Yerel hesap listesinin anlık görüntüsü
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Hesap arka uç arayüzünü bağlar
- `onAuth(renderUser, showError?)`: Hesap değişikliklerini izler; ilk abonelikte sorgulamayı hemen tetikler ve en son anlık görüntüyü yeniden oynatır
- `authRefresh()`: Mevcut hesap anlık görüntüsünü yeniler ve aynı kökenden gelen sekmeleri bilgilendirir
- `setBroadcast(name)`: `BroadcastChannel` sekmeler arası geçersiz kılma bildirimini etkinleştirir veya devre dışı bırakır
- `use(...plugin_li)`: Eklenti kimliğine göre eklentiyi kaydeder veya değiştirir; yalnızca kendi kaydını iptal eden bir temizleme işlevi döndürür
- `pluginLi()` / `onPlugin(fn)`: Mevcut kayıtlı eklenti listesini okur veya izler
- `sessionNew(onState?)`: Tanıtım ve çoklu örnek senaryoları için tamamen izole bir oturum ve eklenti kaydı örneği oluşturur

## Protokol sabitleri

Tüm durum kodları, mod numaraları ve dizi alt indis sabitleri `./ui/user/_.js` dosyasından içe aktarılır; nesne arayüzü olmaksızın yalnızca dizi demeti iletişimi kullanılır:

- Sonuçlar ve durumlar: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Modlar ve eklenti numaraları: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Eklenti türleri: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Hesap satırı indeksleri: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
