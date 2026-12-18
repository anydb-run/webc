# వ్యాసం సూచిక అవుట్‌లైన్ నావిగేషన్

`Menu` మరియు `scrollSpy` కలయికపై ఆధారపడిన కుడివైపు ఫ్లోటింగ్ అవుట్‌లైన్ కంపోనెంట్; ఇది వ్యాసం కంటైనర్ నుంచి `id` ఉన్న శీర్షికలను స్వయంచాలకంగా స్కాన్ చేయడం, స్క్రోల్‌తో అనుసంధానించి హైలైట్ చేయడం, అలాగే SSG స్టాటిక్ సూచికను నేరుగా హైడ్రేట్ చేయడాన్ని మద్దతు ఇస్తుంది.

## ఉపయోగ ఉదాహరణ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR స్వయంచాలక స్కానింగ్ మరియు రెండరింగ్
const [setSource, setTitle, unmount] = Toc(aside, 'విషయ జాబితా', spyScan(article_el))

// SSG స్టాటిక్ హైడ్రేషన్
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## పారామీటర్లు మరియు ఎగుమతులు

- డిఫాల్ట్‌గా `Toc(dom, title, src, scroll_view = window, offset = 110)`ను ఎగుమతి చేస్తుంది: `src` అనేది ఎల్లప్పుడూ `[[id, label, level, el?], ...]` అనే అరే అయి ఉంటుంది; ఇది `spyScan` అవుట్‌పుట్‌తో సరిపోతుంది. తిరిగి `[setSource, setTitle, unmount]` ఇస్తుంది; కంటైనర్‌ను స్కాన్ చేయాల్సి ఉంటే ముందుగా `spyScan(container)`ను పిలవాలి.
- నామిత ఎగుమతి `tocHydrate(root, scroll_view = window, offset = 110)`：స్టాటిక్‌గా రెండర్ చేసిన `.Menu.Toc` నోడ్‌ను స్వాధీనం చేసుకుని స్క్రోల్ హైలైటింగ్‌తో బంధిస్తుంది; అన్‌మౌంట్ ఫంక్షన్‌ను తిరిగి ఇస్తుంది
