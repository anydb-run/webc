# పూర్తిగా అరే ప్రోటోకాల్‌పై ఆధారపడిన క్లయింట్ JSON ఇన్‌క్రిమెంటల్ రౌటర్

ఒకే డొమైన్‌లోని సైట్ లింక్‌లను ఇంటర్‌సెప్ట్ చేసి, పూర్తి అరే డేటాను లోడ్ చేయడం ద్వారా పేజీని రిఫ్రెష్ చేయకుండా మార్చగలదు; కాంకరెంట్ క్యాన్సల్, మెమరీ క్యాష్, హోవర్ ప్రీఫెచ్, స్క్రోల్ స్థానం మెమరీ, 404 స్థానిక మార్పు మరియు లోడింగ్ ప్రోగ్రెస్ హుక్‌లను మద్దతు ఇస్తుంది.

## ఉపయోగ ఉదాహరణ

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## పారామీటర్లు మరియు ఎగుమతి

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：రౌటర్‌ను ప్రారంభించి `[go, curState, cacheClear, unmount]`ను తిరిగి ఇస్తుంది
- ఐచ్ఛిక కాన్ఫిగరేషన్‌లు：`main`（ప్రధాన కంటైనర్ లేదా సెలెక్టర్, డిఫాల్ట్‌గా `main.SiteMain`）、`skip_li`（ప్రీఫిక్స్‌ను వదిలేయడం）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- స్థితి కోడ్‌లు：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- రౌటింగ్ టుపుల్ ఇండెక్స్‌లు：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- తిరిగి ఇచ్చే టుపుల్ ఇండెక్స్‌లు：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
