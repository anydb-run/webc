# సున్నా-రిఫ్రెష్ SSG పేజీ సాఫ్ట్ నావిగేషన్ మరియు ఐల్యాండ్ జీవితచక్రం

`ui/link` మరియు Fetch + DOMParser ఆధారిత ప్రోగ్రెసివ్ ఎన్‌హాన్స్‌మెంట్ PJAX ఇంజిన్ (వెబ్‌కు మాత్రమే వర్తిస్తుంది): అదే డొమెయిన్ లక్ష్య HTMLను స్వయంచాలకంగా పొందుతుంది, హెడర్ శైలులు మరియు అవసరానుసారం మాడ్యూల్ స్క్రిప్ట్‌లను సమకాలీకరిస్తుంది, పాత పేజీ ఐల్యాండ్‌ను అన్‌మౌంట్ చేసి కొత్త పేజీ ఐల్యాండ్‌ను మౌంట్ చేస్తుంది.

## ఉపయోగ ఉదాహరణలు

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ఎగుమతీకరించిన ఇంటర్‌ఫేస్‌లు మరియు కాన్ఫిగరేషన్ స్థిరాంకాలు

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` రూపంలో కాన్ఫిగరేషన్‌ను అందిస్తుంది (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` తిరిగి ఇస్తుంది
- `pjaxHook(key, mountFn)`: అనేక ఎంట్రీ బండిల్‌లకు మధ్య పేజీ ఐల్యాండ్ మౌంట్ కాల్‌బ్యాక్‌ను ఐడెంపొటెంట్‌గా నమోదు చేస్తుంది `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: ప్రోగ్రామాటిక్‌గా సైట్‌లోని రిఫ్రెష్ లేని నావిగేషన్‌ను ప్రేరేపిస్తుంది
