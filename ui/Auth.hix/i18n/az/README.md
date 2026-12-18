# RPC daxilolma tələb etdikdə avtomatik olaraq giriş pəncərəsi açılır

`webc add Auth.hix` əmrini icra edərək [Auth](https://webc.site/zh/ui/Auth) ilə RPC adapterini quraşdırın. Bütün saytda [api-nin init(url)](https://webc.site/zh/ui/api) metodu artıq çağırılıbsa, yalnız hesab idarəetməsini ilkinləşdirmək və giriş üsulunu seçmək kifayətdir; pop-up pəncərəsini təkrar bağlamağa ehtiyac yoxdur.

## Ayrı qoşulma

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Hesab interfeysinin qaytarılan dəyəri

Adapter birbaşa [Auth-un hesab interfeysindən](https://webc.site/zh/ui/Auth) istifadə edir. Yaradılan RPC-yə qoşularkən, aşağıda hər funksiyanın uğurla tamamlandıqdan sonra qaytarılan nəticələr göstərilir.

- `accountLi()` `[uid, name, state, method, account?, avatar?]` elementlərindən ibarət massiv qaytarır; boş siyahı `[]` qaytarır. Üçüncü tərəf hesablarının `method` dəyəri platforma ID-sidir, platforma adı isə frontend tərəfindən tərcümə edilir. İxtiyari `avatar` istifadəçi avatarının ünvanıdır.
- `loginEmail(email, password)` və `switchAccount(uid)` `[uid, name]` qaytarır. Telefon parolu, SMS və üçüncü tərəf girişləri də bu formatdan istifadə edir.
- `signout(uid)`, `signoutAll()` və `forget(uid)` `ACCEPTED` (1) qaytarır. Əməliyyat rədd edildikdə `REJECTED` (0), giriş zamanı hesab qeydiyyata alınmamışdırsa `NOT_REGISTERED` (-1) qaytarılır. Sorğu zamanı istisna birbaşa atılır.

## Giriş pop-up pəncərəsi və ilkin sorğu

- `authHix()` `authDialog`-u RPC-yə bağlayır. Fərdi pop-up pəncərəsi üçün `init(dialog)` çağırılır; hər iki üsul da ləğv funksiyasını qaytarır.
- `dialog()` `[result, close]` qaytarır. Giriş uğurlu olduqda `await result` `[uid, name]` nəticəsini verir, pəncərə bağlandıqda isə `false` qaytarır. `close()` yalnız interfeysi bağlayır; artıq təqdim olunmuş giriş əməliyyatı isə icra olunmağa davam edir.
- `NeedSignin` alındıqda eyni anda edilən sorğular eyni pop-up pəncərəsini paylaşır. Hər bir sorğu yenə də ilkin vəziyyətinə uyğun olaraq uğursuz sayılır; giriş uğurlu olduqdan sonra yenidən cəhdin edilib-edilməyəcəyinə biznes məntiqi qərar verir. Hesab idarəetməsi ilkinləşdirilmədikdə pop-up pəncərəsi açılmır.
- Sayt dəyişdirildikdə pop-up pəncərəsini bağlamaq və bağlanmanı ləğv etmək üçün `offDialog()` çağırılır, daha sonra digər konfiqurasiyaları sərbəst buraxmaq üçün `offEmail()`, `offAccounts()` və `offRpc()` çağırılır.
