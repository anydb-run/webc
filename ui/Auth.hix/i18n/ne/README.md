# RPC ले लगइन आवश्यक पर्दा स्वतः लगइन फ्रेम खोल्छ

`webc add Auth.hix` चलाएर [Auth](https://webc.site/zh/ui/Auth) र RPC एडाप्टर इन्स्टल गर्नुहोस्। सम्पूर्ण साइटले [api को init(url)](https://webc.site/zh/ui/api) कल गरिसकेपछि, केवल खाता व्यवस्थापन इनिसियलाइज गरी लगइन विधि छान्नुहोस्; पपअप दोहोर्‍याएर बाँध्नुपर्दैन।

## छुट्टै एकीकरण

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## खाता इन्टरफेसको रिटर्न मान

एडाप्टरले सिधै [Auth को खाता इन्टरफेस](https://webc.site/zh/ui/Auth) प्रयोग गर्छ। जन्मिने RPC लाई एकीकरण गर्दा, यहाँ प्रत्येक फलन सफल भएपछि दिने परिणामहरू छन्।

- `accountLi()` ले `[uid, name, state, method, account?, avatar?]` ले बनेको ऐरे फर्काउँछ; खाली सूचीका लागि `[]` फर्काइन्छ। तेस्रो-पक्ष खाताको `method` प्लेटफर्म ID हो, र प्लेटफर्मको नाम फ्रन्टएन्डले अनुवाद गर्छ। वैकल्पिक `avatar` अवतारको ठेगाना हो।
- `loginEmail(email, password)` र `switchAccount(uid)` ले `[uid, name]` फर्काउँछन्। मोबाइल पासवर्ड, SMS र तेस्रो-पक्ष लगइनले पनि यही प्रारूप प्रयोग गर्छन्।
- `signout(uid)`, `signoutAll()` र `forget(uid)` ले `ACCEPTED` (1) फर्काउँछन्। कारबाही अस्वीकार भएमा `REJECTED` (0), लगइनका बेला खाता दर्ता नभएको अवस्थामा `NOT_REGISTERED` (-1) फर्काइन्छ। अनुरोधमा अपवाद आएको अवस्थामा सिधै एक्सेप्सन थ्रो हुन्छ।

## लगइन पपअप र मूल अनुरोध

- `authHix()` ले `authDialog` लाई RPC सँग बाँध्छ। अनुकूलित पपअप प्रयोग गर्दा `init(dialog)` कल गर्नुहोस्; दुवै विधिले डिसइनिसियलाइज गर्ने फलन फर्काउँछन्।
- `dialog()` ले `[result, close]` फर्काउँछ। लगइन सफल भएमा `await result` बाट `[uid, name]` प्राप्त हुन्छ, र बन्द गर्दा `false` प्राप्त हुन्छ। `close()` ले केवल इन्टरफेस बन्द गर्छ; पहिले नै पठाइएको लगइन कार्यान्वयन जारी रहन्छ।
- `NeedSignin` प्राप्त हुँदा समानान्तर अनुरोधहरूले एउटै पपअप साझा गर्छन्। प्रत्येक अनुरोध मूल अवस्थामै असफल हुन्छ, तर लगइन सफल भएपछि पुनःप्रयास गर्ने कि नगर्ने निर्णय व्यावसायिक लजिकले गर्छ। खाता व्यवस्थापन इनिसियलाइज नभएको अवस्थामा पपअप देखाइन्छैन।
- साइट स्विच गर्दा `offDialog()` कल गरी पपअप बन्द गर्नुहोस् र बाँधनी डिसइनिसियलाइज गर्नुहोस्; त्यसपछि `offEmail()`, `offAccounts()` र `offRpc()` कल गरी अन्य कन्फिगरेसनहरू रिलिज गर्नुहोस्।
