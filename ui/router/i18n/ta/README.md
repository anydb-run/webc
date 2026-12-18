# தூய அரே புரோட்டோகால் அடிப்படையிலான கிளையெண்ட் JSON இன்க்ரிமெண்டல் ரவுட்டர்

ஒரே தளத்திற்குள்ளான இணைப்புகளைத் தடுத்து, தூய அரே தரவை ஏற்றுவதன் மூலம் புதுப்பிப்பின்றிப் பக்கங்களை மாற்றுகிறது; ஒரே நேரத்தில் ரத்துசெய்தல், நினைவகக் கேஷ், ஹோவர் முன்னேற்றம், ஸ்க்ரோல் நிலை நினைவு, 404 தவறு ஏற்பட்டால் அதே இடத்தில் மாற்றம் மற்றும் ஏற்றுதல் முன்னேற்ற ஹுக்குகளை ஆதரிக்கிறது.

## பயன்பாட்டு எடுத்துக்காட்டு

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

## அளவுருக்கள் மற்றும் ஏற்றுதல்கள்

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})` : ரவுட்டரைத் தொடக்கநிலைப்படுத்தி `[go, curState, cacheClear, unmount]` ஐத் திருப்பித் தருகிறது
- தேர்வுசார் அமைப்புகள்: `main` (முக்கியக் கொள்கலன் அல்லது தேர்வாளர், இயல்புநிலை `main.SiteMain`), `skip_li` (முன்னொட்டைத் தவிர்த்தல்), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- நிலைக் குறியீடுகள்: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- ரவுட்டு டபிளின் குறியீடுகள்: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- திருப்பித் தரப்படும் டபிளின் குறியீடுகள்: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
