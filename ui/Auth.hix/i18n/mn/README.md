# RPC нэвтрэх шаардлагатай үед нэвтрэх цонхыг автоматаар нээнэ

`webc add Auth.hix`-ийг ажиллуулан [Auth](https://webc.site/zh/ui/Auth) болон RPC адаптерыг суулгана. Нийт сайт дээр [api-ийн init(url)](https://webc.site/zh/ui/api)-ыг аль хэдийн дуудсан бол данхны менежментийг анхдагчжуулж нэвтрэх аргыг сонгох л хэрэгтэй; цонхыг дахин холбох шаардлагагүй.

## Тусгайлан холбох

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Данхны интерфейсийн буцаах утга

Адаптер нь [Auth-ийн данхны интерфейсийг](https://webc.site/zh/ui/Auth) шууд ашиглана. Үүсгэсэн RPC-ийг холбохдоо дараах нь функц бүр амжилттай ажилласны дараах үр дүн юм.

- `accountLi()` нь `[uid, name, state, method, account?, avatar?]`-аас бүрдэх массив буцаана, хоосон жагсаалт бол `[]` буцаана. Гуравдагч талын данхны `method` нь платформын ID бөгөөд платформын нэрийг фронтенд орчуулна. Сонголтын `avatar` нь аватарын хаяг юм.
- `loginEmail(email, password)` болон `switchAccount(uid)` нь `[uid, name]` буцаана. Утасны нууц үг, SMS болон гуравдагч талын нэвтрэлт мөн энэ форматаар ажиллана.
- `signout(uid)`, `signoutAll()` болон `forget(uid)` нь `ACCEPTED` (1) буцаана. Үйлдэл татан бууцлагдвал `REJECTED` (0), нэвтрэх үед данх бүртгэгдээгүй бол `NOT_REGISTERED` (-1) буцаана. Хүсэлтэд алдаа гарвал шууд алдаа гаргана.

## Нэвтрэх цонх ба анхны хүсэлт

- `authHix()` нь `authDialog`-ыг RPC-д холбона. Өөрийн цонх ашиглахдаа `init(dialog)`-ыг дуудна; хоёр арга хоёулаа холболтыг цуцлах функц буцаана.
- `dialog()` нь `[result, close]` буцаана. Нэвтрэлт амжилттай бол `await result`-аас `[uid, name]` авна; цонх хаагдвал `false` авна. `close()` нь зөвхөн интерфейсийг хаах бөгөөд илгээсэн нэвтрэлт үргэлжилнэ.
- `NeedSignin` ирэхэд параллель хүсэлтүүд нэг цонхыг хамтран ашиглана. Хүсэлт бүр анхны төлөвөөрөө алдаатай хэвээр үлдэж, нэвтрэлт амжилттай болсны дараа бизнесийн логик дахин оролдох эсэхийг шийднэ. Данхны менежментийг анхдагчжуулаагүй бол цонх гаргахгүй.
- Сайтыг солихдоо `offDialog()`-ыг дуудаж цонхыг хааж холболтыг цуцална; дараа нь `offEmail()`, `offAccounts()` болон `offRpc()`-ыг дуудаж бусад тохиргоог чөлөөлнө.
