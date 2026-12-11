# పారదర్శక ఫ్లోటింగ్ స్టికీ నావిగేషన్ బార్

పారదర్శక, అంచులు లేని ద్వి-పక్ష సాక్‌ల నావిగేషన్ బార్, దిగువ కంటెంట్‌తో ఎడమ-కుడి దిశలో సరిపోలేలా `Lg` లేఅౌట్ టోకెన్‌ల `--w-max` మరియు `--pad-x` లను పంచుకుంటుంది; స్క్రోల్ కంటైనర్‌లో కిందకు స్క్రోల్ చేస్తే స్వయంచాలకంగా దాచిపోయి, పైకి స్క్రోల్ చేస్తే కనిపించేలా మద్దతు ఇస్తుంది, మరియు `rx.hook(true)` ఆధారంగా `[onNav, navEmit]` ను ఎగుప్తీ చేసి మొత్తం పేజీలో `--nav-top` వంటి బాహ్య స్థితులతో సమన్వయం పనిచేయడానికి అందిస్తుంది.

## ఉపయోగ ఉదాహరణ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## పారామీటర్లు మరియు ఎగుప్తులు

- డిఫాల్ట్ ఎగుప్తి `Nav(dom, scroll_view, onState)`: ఎడమ-కుడి సాక్‌లను మరియు స్క్రోల్ ఆధారిత దాచడం-కనిపించడం లిస్టనర్‌లను మౌంట్ చేస్తుంది, `[left, right, unmount]` ను తిరిగి ఇస్తుంది
- నామకారణ ఎగుప్తులు `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ఇప్పటికే ఉన్న నావిగేషన్ నోడ్‌లను బైండ్ చేసి, దాచడం-కనిపించడం స్థితి సూచనలను పంచుకుంటాయి
