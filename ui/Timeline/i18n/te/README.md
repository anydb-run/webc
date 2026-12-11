# సంవత్సరం ఆధారిత తేదీ కార్డు టైమ్‌లైన్ నావిగేషన్

బ్లాగ్ వ్యాసాల జాబితా మరియు వెర్షన్ లాగ్‌ల కోసం, పై భాగంలో అతుక్కునే సంవత్సర టైమ్‌లైన్ నావిగేషన్. డెస్క్‌టాప్‌లో బయటి నీడ లేని లిక్విడ్ గ్లాస్ కార్డులు మరియు `3px double` ఎంపిక చట్రంతో ప్రదర్శించబడుతుంది; మొబైల్‌లో (`<= 860px`) స్వయంచాలకంగా అడ్డంగా అతుక్కునే స్లైడింగ్ ట్రాక్‌గా మారి, `Side` పూర్తి ఆర్కైవ్ డ్రాయర్‌తో కలిసి పనిచేస్తుంది. CSR రెండరింగ్ మరియు SSG స్టాటిక్ హైడ్రేషన్‌ను మద్దతిస్తుంది.

## ఉపయోగ ఉదాహరణ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'బ్లాగ్',
  [['2026', [['ఇంజిన్ విడుదల', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ప్రోగ్రెసివ్ హైడ్రేషన్‌తో స్టాటిక్ DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## పారామీటర్లు మరియు ఎగుమతి

- డిఫాల్ట్ ఎగుమతి `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ను తిరిగి ఇస్తుంది
- నామిత ఎగుమతి `timelineHydrate(root, pop_dom, onPick)`: మొబైల్‌లో ఎంపిక చేసిన కార్డును మధ్యలో ఉంచి హైలైట్ చేసి, ట్రిగ్గర్ బటన్‌కు ఆర్కైవ్ డ్రాయర్‌ను అమర్చుతుంది; అన్‌మౌంట్ ఫంక్షన్‌ను తిరిగి ఇస్తుంది
