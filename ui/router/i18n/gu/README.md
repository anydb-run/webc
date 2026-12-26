# ક્લાયન્ટ રાઉટિંગ અને પેજ સ્વિચિંગ

ચાર આવશ્યક ફંક્શનથી રાઉટિંગ સ્થાપિત કરો. વૈકલ્પિક વ્યવહાર સેટ કર્યા પછી, `mount(main)` કૉલ કરી મુખ્ય કન્ટેનરને બાઇન્ડ કરો અને સાઇટ-ઇન્ટર્નલ લિંક ઇન્ટરસેપ્ટ કરવા શરૂ કરો.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## ચાર આવશ્યક ફંક્શન

- `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]` return કરે છે, ક્રમશઃ ભાષા, પેજ ઓળખ, એન્કર અને કૉનિકલ પાથ.
- `pageLoad(lang, out, signal)` પેજ ડેટા પ્રાપ્ત કરે છે અને `[RT_OK, page_li, side_li?]` return કરે છે. પેજ મળી ન આવે ત્યારે `[RT_NOT_FOUND, page_li]` return કરે છે, નેટવર્ક નિષ્ફળતા પર `[RT_NET_ERR, err]` return કરે છે.
- `viewLoad(page_li, is_nf, signal)` વ્યૂ મોડ્યૂલ લોડ કરે છે, `is_nf` દર્શાવે છે કે તે 404 પેજ છે કે નહીં.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` વ્યૂ માઉન્ટ કરે છે, આ પેજ માટેનું અનમાઉન્ટ ફંક્શન return કરી શકે છે.

## વૈકલ્પિક વર્તન

- `setKeepScroll(['ui/index'])` પૃષ્ઠ ઓળખ પ્રમાણે સ્ક્રોલ પોઝિશન યાદ રાખવાની યાદી નિર્ધારિત કરે છે. છતી પડવા પર પાઠ અને ક્વેરી પેરામિટર પ્રમાણે સ્થાન સંગ્રહાય છે, સામાન્ય લિંક પર પાછા આવતી વેળા વ્યૂ માઉન્ટ થવાની તરત પછી તે પુનઃસ્થાપિત થાય છે. એન્ચર ધરાવતા લિંક ટાર્ગેટ પર પ્રાથમિક રીતે પહોંચાડે છે, બ્રાઉઝર ફોરવર્ડ અને બેક પૂરતું છતી પડતાંનું સ્થાન પુનઃસ્થાપિત થાય છે.
- `setSkip(prefix_li)` છતી કરવાના પાઠ પૂર્વભાગ સેટ કરે છે. `setHashRoute(true)` ઓફલાઇન એન્ચર રૂટિંગ માટે વપરાય છે. `setCache(false)`, `setPrefetch(false)` વાતો વાતાનુક્રમે પૃષ્ઠ કૅશ અને હોવર પ્રીફેચ બંધ કરે છે.
- `setOnStart(fn)` રિક્વેસ્ટ પહેલાં `fn(url)` ચલાવે છે, લોડિંગ ઈન્ડિકેટર રોકવાનું ફંક્શન વાપસી કરી શકાય. `setInitialCleanup(fn)` પ્રારંભિક પૃષ્ઠની ડન-માઉન્ટ લોજિક પ્રદાન કરે છે.
- `setOnSwap(fn)` વ્યૂ બદલાવ પહેલાં `fn(page_li, side_li, route_li, is_nf, signal)` ચલાવે છે. `setOnDone(fn)` પૂર્ણ થયા બાદ `fn(url, canonicalPath, hash, is_nf)` ચલાવે છે. `setOnError(fn)` `fn(url, err)` પ્રાપ્ત કરે છે.

## પૃષ્ઠ કાર્યવહાર

`go(url, force?)` નૌગરેશન શરૂ કરે છે, `curState()` વર્તમાન સ્થાન વંચી લે છે, `cacheClear()` કૅશ ખાલી કરે છે. એપ્લિકેશન છતી પડતી વેળા `unmount()` કૌલ કરાય છે, ચાલુ રિક્વેસ્ટો રોકે, લિસ્ટનર દૂર કરે અને વર્તમાન પૃષ્ઠ ડન-માઉન્ટ કરે છે.
