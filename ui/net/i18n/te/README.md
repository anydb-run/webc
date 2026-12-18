# సమగ్ర నెట్‌వర్క్ మరియు ఇంటర్‌ఫేస్ కాన్ఫిగరేషన్

`@i18n.site/icode/hix/net.js` ఆధారిత సున్నితమైన సమగ్ర కాన్ఫిగరేషన్ మరియు అభ్యర్థన సాధనాల మాడ్యూల్, `globalThis.fetch`ను మార్చదు.

- `netConf(opt_li)`：`[కీ స్థిరాంకం, విలువ]` ట్యూపుల్ జాబితా ప్రకారం సమగ్ర API ప్రీఫిక్స్, ట్రాన్స్‌మిషన్ లేయర్, క్యాప్చా ప్రాసెసర్ మరియు దోష కాల్‌బ్యాక్‌లను కాన్ఫిగర్ చేస్తుంది
- `apiUrl(path)`：సాపేక్ష పథాన్ని సమగ్ర `NET_API`（`CONF[NET_BASE]`）ప్రీఫిక్స్‌తో కలుపుతుంది; పూర్తి చిరునామాను అలాగే తిరిగి ఇస్తుంది
- `fReq` / `fTxt` / `fJson` / `fBin`：డిఫాల్ట్‌గా క్రెడెన్షియల్‌లను మోసుకెళ్లి, ప్రస్తుత `@webc.site/i18n` భాషా హెడర్ `accept-language`ను స్వయంచాలకంగా జోడిస్తుంది; నెట్‌వర్క్ లేదా విఫల స్థితిలో `NET_ON_ERR`ను స్వయంచాలకంగా ట్రిగ్గర్ చేస్తుంది
- `fRaw(url, init)`：`apiUrl`ను కలుపుతూ, క్రెడెన్షియల్‌లు మరియు `accept-language`ను మోసుకెళ్లి `[status, Uint8Array]`ను తిరిగి ఇస్తుంది; స్థితి కోడ్‌ను స్వయంగా వేరుచేయాల్సిన బైనరీ ఇంటరాక్షన్ కంపోనెంట్‌లకు ఉపయోగపడుతుంది
- `optPick(opt_li, key)`: `[[కీ, విలువ], ...]` జాబితాలో చివరి లిఖనం ఓవర్‌రాని క్రమంలో సెట్టింగ్ ఐటమ్‌లను చదవడం

## సెట్టింగ్ ఐటమ్ స్థిరాంకాలు

- `NET_API`: ప్రధాన API ముగ్గ, `set(NET_BASE, val)` లోకి రాయడం
- `NET_FETCH`: కస్టమ్ ట్రాన్స్‌పర్ట్ ఫంక్షన్ `(url, init) => Promise<Response>`, `null` ఇస్తే native `fetch` పునరుద్ధరించబడుతుంది
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` కు రిజిస్టర్ చేయబడే కెప్చా ప్రాసెసింగ్ ఫంక్షన్
- `NET_ON_ERR`: గ్లోబల్ ఎర్ర్ కాల్‌బ్యాక్ `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// గ్లోబల్ ఇంటర్‌ఫేస్ ముగ్గ, కెప్చా పాప్-అప్, ఎర్ర్ హెచ్చరికలను సెట్ చేయడం
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
