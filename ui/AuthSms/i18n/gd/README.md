# Plugan loga a-steach le fòn-làimhe agus theacsa

Plugan neo-eisimeileach slighe fòn-làimhe airson [Auth](../Auth/), a' cur a-steach logadh a-steach le theacsa, logadh a-steach le facal-faire fòn-làimhe, seoladh còd dearbhaidh, ath-rèiteachadh facal-faire agus ath-thòimheil clàraidh ris a rèir feuma.

## Cleachdadh

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Tha na paramadairean air an cur a-steach a rèir àite: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Nuair a thèid logadh a-steach le facal-faire fòn-làimhe agus logadh a-steach le theacsa an comas aig an aon àm, thèid [DropChoice](../DropChoice/) a luchdadh gu dinimigeach ris a rèir feuma anns na tabaichean gu h-àrd gus eadar-ghluasad eadar na dòighean fo-sgrios a chumhachdachadh.
- Nuair nach eil ach aon dòigh air a cur an comas, cha tèid `DropChoice` a luchdadh.
- Thèid [InputPhone](../InputPhone/) a luchdadh ris a rèir feuma tro `import` dinimigeach dìreach nuair a thèid foirm an fhòn a fosgladh.
