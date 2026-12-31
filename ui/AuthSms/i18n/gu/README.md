# મોબાઇલ અને SMS લૉગિન પ્લગઇન

[Auth](../Auth/) માટેનું સ્વતંત્ર મોબાઇલ ચેનલ પ્લગઇન, જે જરૂર મુજબ SMS લૉગિન, ફોન પાસવર્ડ લૉગિન, વેરિફિકેશન કોડ મોકલવા, પાસવર્ડ રીસેટ અને રજિસ્ટ્રેશન કૉલબૅકને ઇન્જેક્ટ કરે છે.

## ઉપયોગ

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- પેરામીટર્સ સ્થાન પ્રમાણે પસાર કરવા: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`。
- ફોન પાસવર્ડ લૉગિન અને SMS લૉગિન બંને એકસાથે સક્રિય હોય ત્યારે, ટોચના ટૅબમાં જરૂર મુજબ [DropChoice](../DropChoice/) ડાયનેમિક રીતે લોડ થઈને અલગ-અલગ વિધિઓ વચ્ચે સ્વિચ કરવાની સુવિધા આપે છે.
- જો માત્ર એક જ વિધિ સક્રિય હોય, તો `DropChoice` લોડ થતું નથી.
- [InputPhone](../InputPhone/) મોબાઇલ ફોર્મ ખોલવામાં આવે ત્યારે જ ડાયનેમિક `import` દ્વારા જરૂર મુજબ લોડ થાય છે.
