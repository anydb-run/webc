# బహుభాషా స్విచ్ బటన్ మరియు వర్చువల్ స్క్రోల్ ఎంపిక పాప్-అప్ విండో

`@i18n.site/lang` భాషా జాబితాను ఏకీకృతం చేసి, `Box` మరియు `Scroll`లతో కలిపి పునఃలోడ్ లేకుండా భాషను మార్చే అనుభవాన్ని అందిస్తుంది.

## ఉపయోగ ఉదాహరణ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ఇంటర్‌ఫేస్ వివరణ

- డిఫాల్ట్‌గా `I18n(dom, code_li, pop_dom, onPick)`ను ఎగుమతి చేస్తుంది: భాషా ఐకాన్ బటన్‌ను మౌంట్ చేసి `unmount()`ను తిరిగి ఇస్తుంది
- నామకరణ ఎగుమతి `i18nOpen(pop_dom, code_li, onPick, onClose)`：నేరుగా భాష ఎంపిక విండోను పాప్-అప్ చేయండి
