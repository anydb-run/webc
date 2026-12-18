# RPC साठी लॉगिन आवश्यक असताना लॉगिन बॉक्स स्वयंचलितपणे उघडावा

`webc add Auth.hix` चालवून [Auth](https://webc.site/zh/ui/Auth) आणि RPC ॲडॅप्टर इन्स्टॉल करा. संपूर्ण साइटवर [api चा init(url)](https://webc.site/zh/ui/api) कॉल केलेला असल्यास, केवळ खाते व्यवस्थापन इनिशियलाइझ करून लॉगिन पद्धत निवडा; पॉप-अप पुन्हा बाइंड करण्याची आवश्यकता नाही.

## स्वतंत्र जोडणी

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## खाता इंटरफेसचे रिटर्न मूल्य

ॲडॅप्टर थेट [Auth चा खाता इंटरफेस](https://webc.site/zh/ui/Auth) वापरतो. तयार केलेल्या RPC कडे जोडणी करताना, प्रत्येक फंक्शन यशस्वी झाल्यानंतरचे परिणाम खालीलप्रमाणे आहेत.

- `accountLi()` मध्ये `[uid, name, state, method, account?, avatar?]` यांचा समावेश असलेली अॅरे परतते; रिकामी सूची असल्यास `[]` परतते. तृतीय-पक्ष खात्यांसाठी `method` हे प्लॅटफॉर्म ID असते, तर प्लॅटफॉर्मचे नाव फ्रंटएंडद्वारे अनुवादित होते. ऐच्छिक `avatar` हा अवतारचा पत्ता असतो.
- `loginEmail(email, password)` आणि `switchAccount(uid)` मध्ये `[uid, name]` परतते. मोबाइल पासवर्ड, एसएमएस आणि तृतीय-पक्ष लॉगिनसाठीही हेच स्वरूप वापरले जाते.
- `signout(uid)`, `signoutAll()` आणि `forget(uid)` मध्ये `ACCEPTED`（1） परतते. कार्यवाही नाकारल्यास `REJECTED`（0）, तर लॉगिन करताना खाते नोंदणीकृत नसल्यास `NOT_REGISTERED`（-1） परतते. विनंतीमध्ये अपवाद झाल्यास तो थेट थ्रो केला जातो.

## लॉगिन पॉप-अप आणि मूळ विनंती

- `authHix()` हे `authDialog` RPC शी बाइंड करते. स्वतःचा पॉप-अप तयार करताना `init(dialog)` कॉल करा; दोन्ही पद्धतींमध्ये लॉगआउट फंक्शन परतते.
- `dialog()` मध्ये `[result, close]` परतते. लॉगिन यशस्वी झाल्यास `await result` मधून `[uid, name]` मिळते; बंद केल्यास `false` मिळते. `close()` केवळ इंटरफेस बंद करते, तर आधीच सबमिट केलेले लॉगिन कार्यवाही पुढे सुरू राहते.
- `NeedSignin` प्राप्त झाल्यास, समकालिक विनंत्या एकच पॉप-अप सामायिक करतात. प्रत्येक विनंती मूळ स्थितीतच अपयशी ठरते; लॉगिन यशस्वी झाल्यानंतर पुन्हा प्रयत्न करायचे की नाही हे व्यवसायलॉजिकने ठरवते. खाते व्यवस्थापन इनिशियलाइझ केलेले नसल्यास पॉप-अप दाखवला जात नाही.
- साइट बदलताना `offDialog()` कॉल करून पॉप-अप बंद करा आणि बाइंडिंग रद्द करा; त्यानंतर `offEmail()`, `offAccounts()` आणि `offRpc()` कॉल करून इतर कॉन्फिगरेशन रिलीज करा.
