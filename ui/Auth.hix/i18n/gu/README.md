# RPC માટે લૉગિન જરૂરી હોય ત્યારે લૉગિન ડાયલૉગ સ્વચાલિત રીતે ખુલે છે

`webc add Auth.hix` ચલાવી [Auth](https://webc.site/zh/ui/Auth) અને RPC એડેપ્ટર ઇન્સ્ટોલ કરો. સમગ્ર સાઇટે [apiનું init(url)](https://webc.site/zh/ui/api) કૉલ કર્યું હોય ત્યારે, માત્ર એકાઉન્ટ મેનેજમેન્ટ ઇનિશિયલાઇઝ કરીને લૉગિન પદ્ધતિ પસંદ કરવાની રહેશે; પૉપ-અપને વારંવાર બાઇન્ડ કરવાની જરૂર નહીં.

## અલગથી એકીકરણ

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## એકાઉન્ટ ઇન્ટરફેસનું રિટર્ન મૂલ્ય

એડેપ્ટર સીધું [Authનું એકાઉન્ટ ઇન્ટરફેસ](https://webc.site/zh/ui/Auth) વાપરે છે. એકીકરણ દ્વારા બનતા RPCમાં, નીચે દરેક ફંક્શન સફળ થયા પછીના પરિણામો આપેલા છે.

- `accountLi()` `[uid, name, state, method, account?, avatar?]`થી બનેલી એરે પરત કરે છે; ખાલી યાદી માટે `[]` પરત કરાય છે. તૃતીય-પક્ષ એકાઉન્ટના `method` પ્લેટફોર્મ ID છે, અને પ્લેટફોર્મનું નામ ફ્રન્ટએન્ડ દ્વારા અનુવાદિત થાય છે. વૈકલ્પિક `avatar` એવાટારનું સરનામો છે.
- `loginEmail(email, password)` અને `switchAccount(uid)` `[uid, name]` પરત કરે છે. મોબાઇલ પાસવર્ડ, SMS અને તૃતીય-પક્ષ લૉગિન પણ આ જ ફોર્મેટ વાપરે છે.
- `signout(uid)`, `signoutAll()` અને `forget(uid)` `ACCEPTED`(1) પરત કરે છે. ઓપરેશન નકારાય તો `REJECTED`(0) પરત કરાય છે; લૉગિન વખતે એકાઉન્ટ રજિસ્ટર્ડ ન હોય તો `NOT_REGISTERED`(-1) પરત કરાય છે. અનુરોધમાં ત્રુટિ હોય તો તે સીધી થ્રો થાય છે.

## લૉગિન પૉપ-અપ અને મૂળ અનુરોધ

- `authHix()` `authDialog`ને RPC સાથે બાઇન્ડ કરે છે. કસ્ટમ પૉપ-અપ માટે `init(dialog)` કૉલ કરો; બંને પદ્ધતિઓ અનલૉગિન ફંક્શન પરત કરે છે.
- `dialog()` `[result, close]` પરત કરે છે. લૉગિન સફળ થાય ત્યારે `await result`થી `[uid, name]` મળે છે અને બંધ કરતાં `false` મળે છે. `close()` માત્ર UI બંધ કરે છે; પહેલેથી સબમિટ થયેલું લૉગિન અનુરોધ ચાલુ રહે છે.
- `NeedSignin` મળતાં, સમકાલીન અનુરોધો એક જ પૉપ-અપ શેર કરે છે. દરેક અનુરોધ હજુ તેની મૂળ સ્થિતિમાં નિષ્ફળ જાય છે; લૉગિન સફળ થયા પછી પુનઃપ્રયાસ કરવો કે નહીં તે વ્યવસાયિક તર્ક નક્કી કરે છે. એકાઉન્ટ મેનેજમેન્ટ ઇનિશિયલાઇઝ ન થયું હોય તો પૉપ-અપ દર્શાવાતું નથી.
- સાઇટ બદલતાં `offDialog()` કૉલ કરીને પૉપ-અપ બંધ કરો અને બાઇન્ડિંગ રિવર્સ કરો; ત્યારબાદ `offEmail()`, `offAccounts()` અને `offRpc()` કૉલ કરીને અન્ય કૉન્ફિગરેશનો મુક્ત કરો.
